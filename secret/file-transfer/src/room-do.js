/**
 * TransferRoom — シグナリング専用 Durable Object
 *
 * DECISION: ファイル本体・バイナリは扱わない。JSON 制御のみ。
 * ペイロード上限で誤ってファイルが載る経路を塞ぐ。
 */

const TTL_MS = 5 * 60 * 1000;
const MAX_CODE_FAILS = 5;
/** シグナリング1メッセージの上限（ファイル転送経路にしない） */
const MAX_SIGNAL_BYTES = 16 * 1024;

/**
 * @typedef {{ role: 'send' | 'recv', codeOk: boolean }} PeerMeta
 */

export class TransferRoom {
  /**
   * @param {DurableObjectState} state
   * @param {Env} env
   */
  constructor(state, env) {
    this.state = state;
    this.env = env;
    /** @type {Map<WebSocket, PeerMeta>} */
    this.peers = new Map();
    /** @type {{ token: string, code: string, createdAt: number, expiresAt: number, fails: number, used: boolean } | null} */
    this.meta = null;
  }

  async ensureMeta() {
    if (this.meta) return this.meta;
    const stored = await this.state.storage.get('meta');
    this.meta = stored || null;
    return this.meta;
  }

  async persistMeta() {
    if (this.meta) await this.state.storage.put('meta', this.meta);
  }

  /**
   * @param {Request} request
   */
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === 'POST' && url.pathname.endsWith('/init')) {
      return this.handleInit(request);
    }

    if (request.headers.get('Upgrade') === 'websocket') {
      return this.handleWs(request);
    }

    return json({ error: 'not_found' }, 404);
  }

  /**
   * @param {Request} request
   */
  async handleInit(request) {
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: 'bad_json' }, 400);
    }
    const token = String(body.token || '');
    const code = String(body.code || '');
    if (!/^[a-z0-9]{10,16}$/.test(token) || !/^\d{6}$/.test(code)) {
      return json({ error: 'bad_params' }, 400);
    }
    const now = Date.now();
    this.meta = {
      token,
      code,
      createdAt: now,
      expiresAt: now + TTL_MS,
      fails: 0,
      used: false,
    };
    await this.persistMeta();
    await this.state.storage.setAlarm(this.meta.expiresAt);
    return json({ ok: true, expiresAt: this.meta.expiresAt });
  }

  async alarm() {
    await this.state.storage.deleteAll();
    for (const ws of this.peers.keys()) {
      try {
        ws.close(4001, 'expired');
      } catch {
        /* ignore */
      }
    }
    this.peers.clear();
    this.meta = null;
  }

  /**
   * @param {Request} request
   */
  async handleWs(request) {
    const meta = await this.ensureMeta();
    if (!meta) return json({ error: 'no_room' }, 404);
    if (Date.now() > meta.expiresAt) {
      await this.alarm();
      return json({ error: 'expired' }, 410);
    }
    if (meta.used) return json({ error: 'used' }, 410);

    const url = new URL(request.url);
    const role = url.searchParams.get('role') === 'recv' ? 'recv' : 'send';
    const code = String(url.searchParams.get('code') || '');

    if (code !== meta.code) {
      meta.fails += 1;
      await this.persistMeta();
      if (meta.fails >= MAX_CODE_FAILS) {
        await this.alarm();
        return json({ error: 'locked' }, 429);
      }
      return json({ error: 'bad_code', left: MAX_CODE_FAILS - meta.fails }, 403);
    }

    const pair = [...this.peers.values()];
    if (pair.some((p) => p.role === role && p.codeOk)) {
      return json({ error: 'role_taken' }, 409);
    }

    const pair2 = new WebSocketPair();
    const [client, server] = Object.values(pair2);
    server.accept();
    const peer = { role, codeOk: true };
    this.peers.set(server, peer);

    server.addEventListener('message', (ev) => {
      void this.onMessage(server, ev);
    });
    server.addEventListener('close', () => {
      this.peers.delete(server);
    });

    server.send(
      JSON.stringify({
        type: 'hello',
        role,
        expiresAt: meta.expiresAt,
        peers: [...this.peers.values()].map((p) => p.role),
      }),
    );
    this.broadcast(
      { type: 'peer', roles: [...this.peers.values()].map((p) => p.role) },
      server,
    );

    return new Response(null, { status: 101, webSocket: client });
  }

  /**
   * @param {WebSocket} from
   * @param {MessageEvent} ev
   */
  async onMessage(from, ev) {
    const meta = await this.ensureMeta();
    if (!meta || Date.now() > meta.expiresAt) {
      from.close(4001, 'expired');
      return;
    }
    if (typeof ev.data !== 'string') {
      from.send(JSON.stringify({ type: 'error', error: 'binary_forbidden' }));
      return;
    }
    if (ev.data.length > MAX_SIGNAL_BYTES) {
      from.send(JSON.stringify({ type: 'error', error: 'signal_too_large' }));
      return;
    }
    let msg;
    try {
      msg = JSON.parse(ev.data);
    } catch {
      from.send(JSON.stringify({ type: 'error', error: 'bad_json' }));
      return;
    }
    const t = msg && msg.type;
    // DECISION: offer/answer/ice/done のみ中継。ファイル名・サイズはクライアント同士の制御JSONに限定可だがサーバは保存しない
    if (t !== 'offer' && t !== 'answer' && t !== 'ice' && t !== 'done' && t !== 'progress') {
      from.send(JSON.stringify({ type: 'error', error: 'unknown_type' }));
      return;
    }
    if (t === 'done') {
      meta.used = true;
      await this.persistMeta();
    }
    this.broadcast(msg, from);
  }

  /**
   * @param {object} msg
   * @param {WebSocket | null} except
   */
  broadcast(msg, except) {
    const raw = JSON.stringify(msg);
    if (raw.length > MAX_SIGNAL_BYTES) return;
    for (const ws of this.peers.keys()) {
      if (ws === except) continue;
      try {
        ws.send(raw);
      } catch {
        this.peers.delete(ws);
      }
    }
  }
}

/**
 * @param {unknown} data
 * @param {number} [status]
 */
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}
