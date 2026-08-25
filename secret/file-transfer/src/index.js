/**
 * sugudasu-file-transfer — Secret Worker
 * シグナリング + 静的UI。ファイル本体は扱わない。
 */
import { TransferRoom } from './room-do.js';

export { TransferRoom };

const NOINDEX = {
  'x-robots-tag': 'noindex, nofollow',
  'referrer-policy': 'no-referrer',
};

/**
 * @param {Request} request
 * @param {Env} env
 * @param {ExecutionContext} ctx
 */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /\n', {
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          ...NOINDEX,
        },
      });
    }

    if (request.method === 'POST' && path === '/api/session') {
      return createSession(request, env);
    }

    // WebSocket → Durable Object
    const wsMatch = path.match(/^\/s\/([a-z0-9]{10,16})\/ws$/);
    if (wsMatch && request.headers.get('Upgrade') === 'websocket') {
      const token = wsMatch[1];
      const id = env.ROOMS.idFromName(token);
      const stub = env.ROOMS.get(id);
      return stub.fetch(request);
    }

    // セッションページ
    const sMatch = path.match(/^\/s\/([a-z0-9]{10,16})\/?$/);
    if (sMatch && request.method === 'GET') {
      return withNoindex(await env.ASSETS.fetch(new URL('/session.html', url.origin)));
    }

    if (path === '/' || path === '/index.html') {
      return withNoindex(await env.ASSETS.fetch(new URL('/index.html', url.origin)));
    }

    // その他静的
    const assetRes = await env.ASSETS.fetch(request);
    return withNoindex(assetRes);
  },
};

/**
 * @param {Request} request
 * @param {Env} env
 */
async function createSession(request, env) {
  const token = randomToken(12);
  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000).padStart(6, '0');
  const id = env.ROOMS.idFromName(token);
  const stub = env.ROOMS.get(id);
  const initUrl = new URL(request.url);
  initUrl.pathname = `/s/${token}/init`;
  const initRes = await stub.fetch(
    new Request(initUrl.toString(), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ token, code }),
    }),
  );
  if (!initRes.ok) {
    return json({ error: 'init_failed' }, 500);
  }
  const initBody = await initRes.json();
  const origin = new URL(request.url).origin;
  return json({
    token,
    code,
    path: `/s/${token}`,
    url: `${origin}/s/${token}`,
    expiresAt: initBody.expiresAt,
  });
}

/**
 * @param {number} len
 */
function randomToken(len) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  let out = '';
  for (let i = 0; i < len; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

/**
 * @param {Response} res
 */
function withNoindex(res) {
  const headers = new Headers(res.headers);
  headers.set('x-robots-tag', 'noindex, nofollow');
  headers.set('referrer-policy', 'no-referrer');
  headers.set('cache-control', 'no-store');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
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
      ...NOINDEX,
    },
  });
}
