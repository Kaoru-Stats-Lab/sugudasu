/** 入口 — 部屋作成 / コードから遷移 */
import { isLoopbackHost, resolveShareOrigin } from '/lan-origin.js';

const createBtn = document.getElementById('btn-create');
const createStatus = document.getElementById('create-status');
const joinCode = document.getElementById('join-code');
const joinBtn = document.getElementById('btn-join-code');
const lanHint = document.getElementById('lan-hint');

void showLanHint();

createBtn?.addEventListener('click', async () => {
  createBtn.disabled = true;
  setStatus(createStatus, '部屋を用意しています…');
  try {
    const share = await resolveShareOrigin();
    if (isLoopbackHost() && !share.rewritten) {
      setStatus(
        createStatus,
        'LAN IP が取れません。下の案内の URL（192.168.…:8787）で開き直してから部屋を作ってください。',
        'err',
      );
      createBtn.disabled = false;
      return;
    }
    const res = await fetch('/api/session', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'failed');
    sessionStorage.setItem(
      `ft:${data.token}`,
      JSON.stringify({ code: data.code, role: 'send' }),
    );
    if (share.rewritten) {
      location.href = `${share.origin}${data.path}`;
    } else {
      location.href = data.path;
    }
  } catch {
    setStatus(createStatus, '作成に失敗しました。しばらくして再度どうぞ。', 'err');
    createBtn.disabled = false;
  }
});

joinBtn?.addEventListener('click', () => {
  const code = String(joinCode?.value || '').replace(/\D/g, '').slice(0, 6);
  if (code.length !== 6) {
    setStatus(createStatus, '6桁の数字を入力してください。', 'err');
    return;
  }
  setStatus(
    createStatus,
    '受け取りは、送り側のQRを読むか、表示URLを開いてください。',
    'err',
  );
});

async function showLanHint() {
  if (!lanHint || !isLoopbackHost()) return;
  const share = await resolveShareOrigin();
  lanHint.hidden = false;
  if (share.rewritten) {
    const open = `${share.origin}/`;
    lanHint.innerHTML =
      `<strong>スマホ用:</strong> LAN は <code>${share.lanIp}</code>（${share.source}）。` +
      `先に <a href="${open}"><code>${open}</code></a> で開き直してから「部屋を作る」。` +
      `届かないときはファイアウォールでポート 8787 を許可。`;
  } else {
    lanHint.innerHTML =
      '<strong>注意:</strong> いま <code>127.0.0.1</code> です。QRはスマホから届きません。' +
      '<code>npm run dev</code> を入れ直し、ターミナルの <code>http://192.168.…:8787</code> で開き直してください。' +
      '手動指定: <code>?host=192.168.1.17</code>';
  }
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
