/**
 * セッション UI + WebRTC DataChannel
 * DECISION: iceServers 空 = ホスト（同一LAN）候補のみ。STUN/TURN は既定OFF。
 * QR: vendored uqr (MIT) · CDNなし · 部屋URL+#c=コード を載せる
 */
import { encode } from '/vendor/uqr.mjs';
import { isLoopbackHost, resolveShareOrigin } from '/lan-origin.js';

const MAX_FILE_BYTES = 50 * 1024 * 1024;
const CHUNK = 16 * 1024;

const token = location.pathname.split('/').filter(Boolean)[1] || '';
const els = {
  gate: document.getElementById('panel-gate'),
  room: document.getElementById('panel-room'),
  send: document.getElementById('panel-send'),
  recv: document.getElementById('panel-recv'),
  gateCode: document.getElementById('gate-code'),
  btnEnter: document.getElementById('btn-enter'),
  gateStatus: document.getElementById('gate-status'),
  roomCode: document.getElementById('room-code'),
  roomUrl: document.getElementById('room-url'),
  roomStatus: document.getElementById('room-status'),
  btnCopy: document.getElementById('btn-copy-url'),
  qrCanvas: /** @type {HTMLCanvasElement | null} */ (document.getElementById('qr-canvas')),
  file: document.getElementById('file-input'),
  btnSend: document.getElementById('btn-send'),
  sendBar: document.getElementById('send-bar'),
  sendStatus: document.getElementById('send-status'),
  recvBar: document.getElementById('recv-bar'),
  recvStatus: document.getElementById('recv-status'),
};

/** @type {WebSocket | null} */
let ws = null;
/** @type {RTCPeerConnection | null} */
let pc = null;
/** @type {RTCDataChannel | null} */
let channel = null;
/** @type {'send'|'recv'|null} */
let myRole = null;
/** @type {string} */
let roomCodeValue = '';
/** スマホ共有用（LAN書き換え後の /s/{token}） */
let shareBase = `${location.origin}/s/${token}`;

els.btnCopy?.addEventListener('click', async () => {
  const share = roomCodeValue ? `${shareBase}#c=${roomCodeValue}` : shareBase;
  try {
    await navigator.clipboard.writeText(share);
    setStatus(els.roomStatus, 'URLをコピーしました', 'ok');
  } catch {
    setStatus(els.roomStatus, 'コピーできませんでした', 'err');
  }
});

els.btnEnter?.addEventListener('click', () => {
  const code = String(els.gateCode?.value || '').replace(/\D/g, '').slice(0, 6);
  if (code.length !== 6) {
    setStatus(els.gateStatus, '6桁を入力してください', 'err');
    return;
  }
  void enterRoom('recv', code);
});

els.file?.addEventListener('change', () => {
  const f = els.file.files?.[0];
  if (!f) {
    if (els.btnSend) els.btnSend.disabled = true;
    return;
  }
  if (f.size > MAX_FILE_BYTES) {
    setStatus(els.sendStatus, `上限は ${Math.floor(MAX_FILE_BYTES / 1024 / 1024)}MB です`, 'err');
    if (els.btnSend) els.btnSend.disabled = true;
    return;
  }
  if (els.btnSend) els.btnSend.disabled = !channel || channel.readyState !== 'open';
  setStatus(els.sendStatus, `${f.name}（${formatSize(f.size)}）`);
});

els.btnSend?.addEventListener('click', () => {
  const f = els.file?.files?.[0];
  if (!f || !channel || channel.readyState !== 'open') return;
  void sendFile(f);
});

void boot();

async function boot() {
  if (!token) {
    setStatus(els.gateStatus, 'URLが不正です', 'err');
    return;
  }
  const share = await resolveShareOrigin();
  shareBase = `${share.origin}/s/${token}`;
  if (els.roomUrl) els.roomUrl.textContent = shareBase;
  if (isLoopbackHost() && !share.rewritten) {
    setStatus(
      els.gateStatus,
      '127.0.0.1 のままではスマホに届きません。ターミナルの 192.168.…:8787 で開き直すか ?host=192.168.x.x を付けてください。',
      'err',
    );
  } else if (share.rewritten && isLoopbackHost()) {
    // まだアドレスバーが 127 なら、共有用に LAN へ誘導（リロード）
    const want = `${share.origin}${location.pathname}${location.search}${location.hash}`;
    if (location.href !== want) {
      location.replace(want);
      return;
    }
  }

  const raw = sessionStorage.getItem(`ft:${token}`);
  if (raw) {
    try {
      const cached = JSON.parse(raw);
      if (cached?.code && cached?.role === 'send') {
        void enterRoom('send', cached.code);
        return;
      }
    } catch {
      /* fall through */
    }
  }
  const hashCode = parseCodeFromHash();
  if (hashCode) {
    void enterRoom('recv', hashCode);
    return;
  }
  els.gate?.classList.remove('hidden');
}

/** @returns {string} */
function parseCodeFromHash() {
  const h = String(location.hash || '').replace(/^#/, '');
  const m = /(?:^|&)c=(\d{6})(?:&|$)/.exec(h);
  return m ? m[1] : '';
}

/**
 * @param {'send'|'recv'} role
 * @param {string} code
 */
async function enterRoom(role, code) {
  myRole = role;
  roomCodeValue = code;
  setStatus(els.gateStatus, '接続中…');
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${proto}//${location.host}/s/${token}/ws?role=${role}&code=${encodeURIComponent(code)}`;
  ws = new WebSocket(wsUrl);
  ws.addEventListener('open', () => {
    els.gate?.classList.add('hidden');
    els.room?.classList.remove('hidden');
    if (els.roomCode) els.roomCode.textContent = code;
    const shareUrl = `${shareBase}#c=${code}`;
    if (els.roomUrl) els.roomUrl.textContent = shareUrl;
    renderQr(shareUrl);
    if (role === 'send') els.send?.classList.remove('hidden');
    else els.recv?.classList.remove('hidden');
    const loopback = /127\.0\.0\.1|localhost/.test(shareBase);
    setStatus(
      els.roomStatus,
      loopback
        ? 'QRが 127.0.0.1 のままです。LAN IP でページを開き直してください。'
        : '相手を待っています（同じWi-FiでQRまたはURL）',
      loopback ? 'err' : '',
    );
  });
  ws.addEventListener('message', (ev) => {
    void onSignal(String(ev.data || ''));
  });
  ws.addEventListener('close', (ev) => {
    const why =
      ev.code === 4001
        ? '部屋の有効期限が切れました'
        : '接続が閉じました';
    setStatus(els.roomStatus, why, 'err');
  });
  ws.addEventListener('error', () => {
    setStatus(els.gateStatus, '接続できませんでした（コード違い・期限切れの可能性）', 'err');
  });
}

/**
 * 部屋URL（#c=コード付き）を canvas に描画。CDNなし · uqr MIT。
 * @param {string} text
 */
function renderQr(text) {
  const canvas = els.qrCanvas;
  if (!canvas) return;
  try {
    const qr = encode(text, { ecc: 'M', border: 2 });
    const size = qr.size;
    const scale = Math.max(1, Math.floor(180 / size));
    const px = size * scale;
    canvas.width = px;
    canvas.height = px;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = '#0f172a';
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (qr.data[y][x]) ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
  } catch {
    setStatus(els.roomStatus, 'QRの生成に失敗しました（URLは使えます）', 'err');
  }
}

/**
 * @param {string} raw
 */
async function onSignal(raw) {
  let msg;
  try {
    msg = JSON.parse(raw);
  } catch {
    return;
  }
  if (msg.type === 'error') {
    const map = {
      bad_code: 'コードが違います',
      locked: '試行回数超過で部屋が無効になりました',
      role_taken: 'その役割はすでに使われています',
      signal_too_large: '制御メッセージが大きすぎます',
      binary_forbidden: '不正なデータ',
    };
    setStatus(els.roomStatus, map[msg.error] || msg.error || 'エラー', 'err');
    return;
  }
  if (msg.type === 'hello' || msg.type === 'peer') {
    const roles = msg.roles || msg.peers || [];
    if (roles.includes('send') && roles.includes('recv')) {
      setStatus(els.roomStatus, '相手とつながりました。転送を開始できます。', 'ok');
      if (myRole === 'send') await ensurePeerConnection(true);
    }
    return;
  }
  if (!pc && (msg.type === 'offer' || msg.type === 'answer' || msg.type === 'ice')) {
    await ensurePeerConnection(false);
  }
  if (msg.type === 'offer' && myRole === 'recv') {
    await pc.setRemoteDescription(msg.sdp);
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    signal({ type: 'answer', sdp: pc.localDescription });
  } else if (msg.type === 'answer' && myRole === 'send') {
    await pc.setRemoteDescription(msg.sdp);
  } else if (msg.type === 'ice' && msg.candidate) {
    try {
      await pc.addIceCandidate(msg.candidate);
    } catch {
      /* ignore late */
    }
  }
}

/**
 * @param {boolean} asOfferer
 */
async function ensurePeerConnection(asOfferer) {
  if (pc) return;
  // DECISION: STUN/TURN なし。同一LANの host candidate のみ。
  pc = new RTCPeerConnection({ iceServers: [] });
  pc.onicecandidate = (ev) => {
    if (ev.candidate) signal({ type: 'ice', candidate: ev.candidate.toJSON() });
  };
  pc.onconnectionstatechange = () => {
    if (pc.connectionState === 'failed') {
      setStatus(
        els.roomStatus,
        '同一Wi-Fi内での直接通信が制限されている可能性があります（AP分離等）。TURN中継は未提供です。',
        'err',
      );
    }
  };
  if (asOfferer) {
    channel = pc.createDataChannel('file', { ordered: true });
    wireChannel(channel);
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    signal({ type: 'offer', sdp: pc.localDescription });
  } else {
    pc.ondatachannel = (ev) => {
      channel = ev.channel;
      wireChannel(channel);
    };
  }
}

/**
 * @param {RTCDataChannel} ch
 */
function wireChannel(ch) {
  ch.binaryType = 'arraybuffer';
  ch.onopen = () => {
    if (myRole === 'send' && els.btnSend && els.file?.files?.[0]) {
      els.btnSend.disabled = false;
    }
    setStatus(myRole === 'send' ? els.sendStatus : els.recvStatus, '転送路が開きました', 'ok');
  };
  ch.onmessage = (ev) => {
    void onChannelMessage(ev.data);
  };
}

/** @type {{ name: string, size: number, type: string, received: number, chunks: ArrayBuffer[] } | null} */
let recvState = null;

/**
 * @param {any} data
 */
async function onChannelMessage(data) {
  if (typeof data === 'string') {
    const meta = JSON.parse(data);
    if (meta.t === 'meta') {
      recvState = {
        name: String(meta.name || 'download.bin'),
        size: Number(meta.size) || 0,
        type: String(meta.type || 'application/octet-stream'),
        received: 0,
        chunks: [],
      };
      setStatus(els.recvStatus, `受信中: ${recvState.name}`);
      return;
    }
    if (meta.t === 'end' && recvState) {
      const blob = new Blob(recvState.chunks, { type: recvState.type });
      downloadBlob(blob, recvState.name);
      setStatus(els.recvStatus, '受信しました', 'ok');
      setBar(els.recvBar, 100);
      signal({ type: 'done' });
      recvState = null;
    }
    return;
  }
  if (data instanceof ArrayBuffer && recvState) {
    recvState.chunks.push(data);
    recvState.received += data.byteLength;
    const pct = recvState.size ? Math.min(100, (100 * recvState.received) / recvState.size) : 0;
    setBar(els.recvBar, pct);
  }
}

/**
 * @param {File} file
 */
async function sendFile(file) {
  if (!channel || channel.readyState !== 'open') return;
  if (els.btnSend) els.btnSend.disabled = true;
  setStatus(els.sendStatus, '送信中…');
  channel.send(JSON.stringify({ t: 'meta', name: file.name, size: file.size, type: file.type || 'application/octet-stream' }));
  let offset = 0;
  while (offset < file.size) {
    const slice = file.slice(offset, offset + CHUNK);
    const buf = await slice.arrayBuffer();
    // 背圧
    while (channel.bufferedAmount > 2 * 1024 * 1024) {
      await sleep(20);
    }
    channel.send(buf);
    offset += buf.byteLength;
    setBar(els.sendBar, (100 * offset) / file.size);
  }
  channel.send(JSON.stringify({ t: 'end' }));
  setStatus(els.sendStatus, '送信しました', 'ok');
  signal({ type: 'done' });
}

/**
 * @param {object} msg
 */
function signal(msg) {
  if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg));
}

/**
 * @param {Blob} blob
 * @param {string} name
 */
function downloadBlob(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30_000);
}

/**
 * @param {HTMLElement | null} el
 * @param {number} pct
 */
function setBar(el, pct) {
  if (el) el.style.width = `${Math.max(0, Math.min(100, pct))}%`;
}

/**
 * @param {HTMLElement | null} el
 * @param {string} text
 * @param {'err'|'ok'|''} [kind]
 */
function setStatus(el, text, kind = '') {
  if (!el) return;
  el.textContent = text;
  el.classList.toggle('is-err', kind === 'err');
  el.classList.toggle('is-ok', kind === 'ok');
}

/**
 * @param {number} n
 */
function formatSize(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

/**
 * @param {number} ms
 */
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
