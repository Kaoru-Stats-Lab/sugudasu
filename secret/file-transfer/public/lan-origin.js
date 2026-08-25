/**
 * ローカル開発: 127.0.0.1 はスマホから届かない。
 * 同一Wi-Fi向けに LAN アドレスへ差し替えた origin を返す。
 *
 * 優先順:
 * 1. ?host= / localStorage ft-share-host（手動）
 * 2. /dev-lan.json（npm run dev が Node で書く）
 * 3. WebRTC host candidate（スコア付き · 169.254/172.17 を避ける）
 */

const STORAGE_KEY = 'ft-share-host';

/**
 * @returns {boolean}
 */
export function isLoopbackHost() {
  const h = location.hostname;
  return h === 'localhost' || h === '127.0.0.1' || h === '[::1]';
}

/**
 * @param {string} ip
 * @returns {number} 高いほど Wi-Fi 共有向き
 */
export function scoreLanIp(ip) {
  if (!ip || ip.startsWith('127.')) return -100;
  if (ip.startsWith('169.254.')) return -50; // APIPA / 仮想
  if (ip.startsWith('172.17.')) return -20; // Docker 定番
  if (ip.startsWith('172.18.') || ip.startsWith('172.19.')) return -10;
  if (ip.startsWith('192.168.')) return 100;
  if (ip.startsWith('10.')) return 80;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) return 40;
  return 0;
}

/**
 * @returns {string}
 */
function hostFromQueryOrStorage() {
  const q = new URLSearchParams(location.search).get('host');
  if (q && /^\d{1,3}(?:\.\d{1,3}){3}$/.test(q)) {
    try {
      localStorage.setItem(STORAGE_KEY, q);
    } catch {
      /* ignore */
    }
    return q;
  }
  try {
    const s = localStorage.getItem(STORAGE_KEY) || '';
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(s)) return s;
  } catch {
    /* ignore */
  }
  return '';
}

/**
 * npm run dev が書く静的ヒント。
 * @returns {Promise<string>}
 */
async function hostFromDevLanJson() {
  try {
    const res = await fetch('/dev-lan.json', { cache: 'no-store' });
    if (!res.ok) return '';
    const data = await res.json();
    const ip = String(data.ip || '');
    return scoreLanIp(ip) > 0 ? ip : '';
  } catch {
    return '';
  }
}

/**
 * WebRTC host candidate を集め、スコア最大を返す。
 * @returns {Promise<{ ip: string, candidates: string[] }>}
 */
export function detectLanIpv4() {
  return new Promise((resolve) => {
    /** @type {Set<string>} */
    const found = new Set();
    /** @type {RTCPeerConnection} */
    let pc;
    const finish = () => {
      try {
        pc?.close();
      } catch {
        /* ignore */
      }
      const list = [...found];
      list.sort((a, b) => scoreLanIp(b) - scoreLanIp(a));
      resolve({ ip: list[0] || '', candidates: list });
    };

    try {
      pc = new RTCPeerConnection({ iceServers: [] });
      pc.createDataChannel('lan');
    } catch {
      resolve({ ip: '', candidates: [] });
      return;
    }
    pc.onicecandidate = (ev) => {
      if (!ev.candidate) {
        finish();
        return;
      }
      const cand = ev.candidate.candidate || '';
      const m = /\b(\d{1,3}(?:\.\d{1,3}){3})\b/.exec(cand);
      if (!m) return;
      const ip = m[1];
      if (scoreLanIp(ip) <= 0) return;
      found.add(ip);
    };
    void pc
      .createOffer()
      .then((offer) => pc.setLocalDescription(offer))
      .catch(() => finish());
    window.setTimeout(finish, 2500);
  });
}

/**
 * QR・コピー用の origin（ループバックなら LAN IP に置換を試みる）。
 * @returns {Promise<{ origin: string, rewritten: boolean, lanIp: string, source: string, candidates: string[] }>}
 */
export async function resolveShareOrigin() {
  if (!isLoopbackHost()) {
    return {
      origin: location.origin,
      rewritten: false,
      lanIp: location.hostname,
      source: 'location',
      candidates: [],
    };
  }

  const port = location.port || (location.protocol === 'https:' ? '443' : '80');
  /** @param {string} ip @param {string} source @param {string[]} [candidates] */
  const asOrigin = (ip, source, candidates = []) => ({
    origin: `${location.protocol}//${ip}${port ? `:${port}` : ''}`,
    rewritten: true,
    lanIp: ip,
    source,
    candidates,
  });

  const manual = hostFromQueryOrStorage();
  if (manual) return asOrigin(manual, 'manual');

  const fromFile = await hostFromDevLanJson();
  if (fromFile) return asOrigin(fromFile, 'dev-lan.json');

  const { ip, candidates } = await detectLanIpv4();
  if (ip) return asOrigin(ip, 'webrtc', candidates);

  return {
    origin: location.origin,
    rewritten: false,
    lanIp: '',
    source: 'none',
    candidates,
  };
}
