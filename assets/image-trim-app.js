/**
 * image-trim.html — 指定サイズ（cover-fit）· 固定枠（source crop）
 */
import { markCopyButtonDone, triggerCopyFlash } from './sg-copy-feedback.js';

const MAX_LONG_EDGE = 2048;
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const ZOOM_MAX_RATIO = 3;
const FRAME_PRESETS_KEY = 'sg_image_trim_frame_presets_v1';
const FRAME_ACTIVE_KEY = 'sg_image_trim_frame_active_v1';
const MAX_FRAME_PRESETS = 5;
const MIN_CROP = 8;

const PRESETS = {
  'ig-feed-square': { category: 'sns', group: 'SNS', label: 'Instagram 1:1', w: 1080, h: 1080 },
  'ig-feed-portrait': { category: 'sns', group: 'SNS', label: 'Instagram 4:5', w: 1080, h: 1350 },
  'story-9x16': { category: 'sns', group: 'SNS', label: 'ストーリー 9:16', w: 1080, h: 1920 },
  'x-horizontal': { category: 'sns', group: 'SNS', label: 'X 横', w: 1200, h: 675 },
  'x-portrait': { category: 'sns', group: 'SNS', label: 'X 縦', w: 1080, h: 1350 },
  'youtube-thumb': { category: 'sns', group: 'SNS', label: 'YouTube 16:9', w: 1280, h: 720 },
  'slack-share-16x9': { category: 'work', group: '書類・仕事', label: '社内共有 16:9', w: 1280, h: 720 },
  'doc-share-4x3': { category: 'work', group: '書類・仕事', label: '資料貼り 4:3', w: 1600, h: 1200 },
  'a4-portrait': { category: 'work', group: '書類・仕事', label: 'A4縦', w: 2100, h: 2970 },
  ogp: { category: 'web', group: 'Web', label: 'OGP', w: 1200, h: 630 },
  'web-banner': { category: 'web', group: 'Web', label: 'Webバナー 3:1', w: 1200, h: 400 },
  avatar: { category: 'web', group: 'Web', label: 'アバター 1:1', w: 512, h: 512 },
};

const els = {
  dropZone: document.getElementById('drop-zone'),
  dropPanel: document.getElementById('drop-panel'),
  fileInput: document.getElementById('file-input'),
  error: document.getElementById('trim-error'),
  editor: document.getElementById('editor-panel'),
  canvas: document.getElementById('trim-canvas'),
  canvasHost: document.getElementById('canvas-host'),
  zoomSlider: document.getElementById('zoom-slider'),
  zoomLabel: document.getElementById('zoom-label'),
  presetHint: document.getElementById('preset-hint'),
  status: document.getElementById('editor-status'),
  btnDownload: document.getElementById('btn-download'),
  btnCopy: document.getElementById('btn-copy'),
  btnResetView: document.getElementById('btn-reset-view'),
  btnClear: document.getElementById('btn-clear'),
  outputSizePanel: document.getElementById('output-size-panel'),
  fixedFramePanel: document.getElementById('fixed-frame-panel'),
  coverControls: document.getElementById('cover-controls'),
  canvasFootnoteCover: document.getElementById('canvas-footnote-cover'),
  canvasFootnoteFixed: document.getElementById('canvas-footnote-fixed'),
  framePresetSelect: document.getElementById('frame-preset-select'),
  framePresetHint: document.getElementById('frame-preset-hint'),
  frameSaveForm: document.getElementById('frame-save-form'),
  framePresetName: document.getElementById('frame-preset-name'),
  btnSaveFrame: document.getElementById('btn-save-frame'),
  btnDeleteFrame: document.getElementById('btn-delete-frame'),
  btnFrameSaveConfirm: document.getElementById('btn-frame-save-confirm'),
  btnFrameSaveCancel: document.getElementById('btn-frame-save-cancel'),
};

const ctx = els.canvas.getContext('2d');

/** @type {ImageBitmap|null} */
let bitmap = null;
let imgW = 0;
let imgH = 0;
let sourceName = 'image.png';
let presetId = 'ig-feed-square';
let frameW = PRESETS['ig-feed-square'].w;
let frameH = PRESETS['ig-feed-square'].h;
let activeCategory = 'sns';
/** @type {'cover'|'fixed'} */
let trimMode = 'cover';
/** scale in output-pixel space: drawn size = imgW * scale */
let scale = 1;
let offsetX = 0;
let offsetY = 0;

/** fixed mode — source-pixel crop rect */
let cropX = 0;
let cropY = 0;
let cropW = 0;
let cropH = 0;
/** display px per source px */
let previewScale = 1;
let activeFramePresetId = '';

let dragActive = false;
let dragStartX = 0;
let dragStartY = 0;
let dragOriginOffsetX = 0;
let dragOriginOffsetY = 0;
/** @type {null|{ kind: string, handle?: string, startSx: number, startSy: number, origX: number, origY: number, origW: number, origH: number }} */
let fixedDrag = null;
let rafPending = false;
let lastTapAt = 0;

function showError(message) {
  els.error.textContent = message;
  els.error.classList.remove('hidden');
}

function clearError() {
  els.error.textContent = '';
  els.error.classList.add('hidden');
}

function setStatus(message) {
  els.status.textContent = message;
}

function hasImage() {
  return !!bitmap;
}

function hasValidCrop() {
  return cropW >= MIN_CROP && cropH >= MIN_CROP;
}

function updateUpscaleWarning() {
  const warn = document.getElementById('upscale-warning');
  if (!warn) return;
  if (!bitmap || trimMode !== 'cover') {
    warn.classList.add('hidden');
    return;
  }
  if (coverMinScale() > 1) {
    warn.classList.remove('hidden');
  } else {
    warn.classList.add('hidden');
  }
}

function coverMinScale() {
  if (!bitmap) return 1;
  return Math.max(frameW / imgW, frameH / imgH);
}

function clampOffsets() {
  const dw = imgW * scale;
  const dh = imgH * scale;
  const minX = frameW - dw;
  const minY = frameH - dh;
  offsetX = Math.min(0, Math.max(minX, offsetX));
  offsetY = Math.min(0, Math.max(minY, offsetY));
}

function setScale(next, keepCenter = true) {
  const min = coverMinScale();
  const max = min * ZOOM_MAX_RATIO;
  const clamped = Math.min(max, Math.max(min, next));
  if (keepCenter && bitmap) {
    const cx = frameW / 2;
    const cy = frameH / 2;
    const imgCx = (cx - offsetX) / scale;
    const imgCy = (cy - offsetY) / scale;
    scale = clamped;
    offsetX = cx - imgCx * scale;
    offsetY = cy - imgCy * scale;
  } else {
    scale = clamped;
  }
  clampOffsets();
  syncZoomUi();
}

function syncZoomUi() {
  const min = coverMinScale();
  const pct = Math.round((scale / min) * 100);
  els.zoomLabel.textContent = `${pct}%`;
  els.zoomSlider.min = '100';
  els.zoomSlider.max = String(Math.round(ZOOM_MAX_RATIO * 100));
  els.zoomSlider.value = String(pct);
}

function coverFitCenter() {
  scale = coverMinScale();
  offsetX = (frameW - imgW * scale) / 2;
  offsetY = (frameH - imgH * scale) / 2;
  clampOffsets();
  syncZoomUi();
}

function defaultCropRect() {
  const margin = 0.1;
  const w = Math.max(MIN_CROP, Math.round(imgW * (1 - 2 * margin)));
  const h = Math.max(MIN_CROP, Math.round(imgH * (1 - 2 * margin)));
  return {
    x: Math.round((imgW - w) / 2),
    y: Math.round((imgH - h) / 2),
    w,
    h,
  };
}

function clampCropRect() {
  if (!bitmap) return;
  cropW = Math.max(MIN_CROP, Math.min(cropW, imgW));
  cropH = Math.max(MIN_CROP, Math.min(cropH, imgH));
  cropX = Math.round(Math.min(Math.max(0, cropX), imgW - cropW));
  cropY = Math.round(Math.min(Math.max(0, cropY), imgH - cropH));
}

/**
 * @param {{ x: number, y: number, w: number, h: number, anchorW: number, anchorH: number }} preset
 * @param {number} newW
 * @param {number} newH
 */
function scalePresetRect(preset, newW, newH) {
  const scaleX = newW / preset.anchorW;
  const scaleY = newH / preset.anchorH;
  return {
    x: Math.round(preset.x * scaleX),
    y: Math.round(preset.y * scaleY),
    w: Math.round(preset.w * scaleX),
    h: Math.round(preset.h * scaleY),
  };
}

function loadFramePresets() {
  try {
    const raw = localStorage.getItem(FRAME_PRESETS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** @param {Array<object>} list */
function saveFramePresets(list) {
  localStorage.setItem(FRAME_PRESETS_KEY, JSON.stringify(list));
}

function getStoredActiveFramePresetId() {
  return localStorage.getItem(FRAME_ACTIVE_KEY) || '';
}

function setStoredActiveFramePresetId(id) {
  if (id) localStorage.setItem(FRAME_ACTIVE_KEY, id);
  else localStorage.removeItem(FRAME_ACTIVE_KEY);
}

function renderFramePresetSelect() {
  if (!els.framePresetSelect) return;
  const presets = loadFramePresets();
  const current = activeFramePresetId || getStoredActiveFramePresetId();
  els.framePresetSelect.innerHTML = '<option value="">— 枠を選ぶ —</option>';
  presets.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = p.name;
    els.framePresetSelect.appendChild(opt);
  });
  els.framePresetSelect.value = presets.some((p) => p.id === current) ? current : '';
  activeFramePresetId = els.framePresetSelect.value;
  if (els.btnDeleteFrame) {
    els.btnDeleteFrame.disabled = !activeFramePresetId;
  }
}

function updateFramePresetHint() {
  if (!els.framePresetHint) return;
  if (!hasValidCrop()) {
    els.framePresetHint.textContent = '矩形: —';
    return;
  }
  const name = loadFramePresets().find((p) => p.id === activeFramePresetId)?.name;
  const prefix = name ? `${name} · ` : '';
  els.framePresetHint.textContent = `${prefix}矩形: ${cropX}, ${cropY} · ${cropW}×${cropH} px`;
}

/**
 * @param {{ x: number, y: number, w: number, h: number }} rect
 */
function applyCropRect(rect) {
  cropX = rect.x;
  cropY = rect.y;
  cropW = rect.w;
  cropH = rect.h;
  clampCropRect();
  updateFramePresetHint();
}

/** @param {object} preset */
function applyFramePreset(preset) {
  const scaled = scalePresetRect(preset, imgW, imgH);
  applyCropRect(scaled);
}

function initFixedCropOnLoad() {
  activeFramePresetId = getStoredActiveFramePresetId();
  renderFramePresetSelect();
  const preset = loadFramePresets().find((p) => p.id === activeFramePresetId);
  if (preset) applyFramePreset(preset);
  else applyCropRect(defaultCropRect());
}

function drawCropped(targetCtx, destW, destH) {
  if (!bitmap) return;
  const sx = destW / frameW;
  const sy = destH / frameH;
  targetCtx.clearRect(0, 0, destW, destH);
  targetCtx.drawImage(
    bitmap,
    offsetX * sx,
    offsetY * sy,
    imgW * scale * sx,
    imgH * scale * sy
  );
}

function layoutCoverPreviewSize() {
  const hostW = Math.max(280, els.canvasHost.clientWidth - 16);
  const maxH = Math.min(480, Math.max(200, window.innerHeight * 0.5));
  const aspect = frameW / frameH;
  let dw = hostW;
  let dh = dw / aspect;
  if (dh > maxH) {
    dh = maxH;
    dw = dh * aspect;
  }
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  els.canvas.width = Math.round(dw * dpr);
  els.canvas.height = Math.round(dh * dpr);
  els.canvas.style.width = `${Math.round(dw)}px`;
  els.canvas.style.height = `${Math.round(dh)}px`;
}

function layoutFixedPreviewSize() {
  const hostW = Math.max(280, els.canvasHost.clientWidth - 16);
  const maxH = Math.min(480, Math.max(200, window.innerHeight * 0.5));
  previewScale = Math.min(hostW / imgW, maxH / imgH);
  const dw = imgW * previewScale;
  const dh = imgH * previewScale;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  els.canvas.width = Math.round(dw * dpr);
  els.canvas.height = Math.round(dh * dpr);
  els.canvas.style.width = `${Math.round(dw)}px`;
  els.canvas.style.height = `${Math.round(dh)}px`;
}

function paintCoverPreview() {
  layoutCoverPreviewSize();
  const w = els.canvas.width;
  const h = els.canvas.height;
  ctx.save();
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);
  drawCropped(ctx, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = Math.max(2, Math.round(w / 320));
  ctx.strokeRect(1, 1, w - 2, h - 2);
  ctx.restore();
}

function paintFixedPreview() {
  if (!bitmap) return;
  layoutFixedPreviewSize();
  const dpr = els.canvas.width / (els.canvas.clientWidth || 1);
  const dw = imgW * previewScale;
  const dh = imgH * previewScale;
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.drawImage(bitmap, 0, 0, dw, dh);

  if (hasValidCrop()) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
    const rx = cropX * previewScale;
    const ry = cropY * previewScale;
    const rw = cropW * previewScale;
    const rh = cropH * previewScale;
    ctx.fillRect(0, 0, dw, ry);
    ctx.fillRect(0, ry + rh, dw, dh - (ry + rh));
    ctx.fillRect(0, ry, rx, rh);
    ctx.fillRect(rx + rw, ry, dw - (rx + rw), rh);

    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(rx + 0.5, ry + 0.5, rw - 1, rh - 1);
    ctx.setLineDash([]);
  }
  ctx.restore();
}

function paintPreview() {
  if (!bitmap) return;
  els.canvas.classList.toggle('mode-fixed', trimMode === 'fixed');
  if (trimMode === 'fixed') paintFixedPreview();
  else paintCoverPreview();
}

function schedulePaint() {
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(() => {
    rafPending = false;
    paintPreview();
  });
}

function updateActionButtons() {
  const on = hasImage();
  const exportReady = on && (trimMode === 'cover' || hasValidCrop());
  els.btnDownload.disabled = !exportReady;
  els.btnResetView.disabled = !on;
  els.zoomSlider.disabled = !on || trimMode !== 'cover';
  const canCopy = exportReady && !!navigator.clipboard && !!window.ClipboardItem;
  els.btnCopy.disabled = !canCopy;
}

function setPreset(id) {
  const p = PRESETS[id];
  if (!p) return;
  presetId = id;
  frameW = p.w;
  frameH = p.h;
  document.querySelectorAll('.trim-preset').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.getAttribute('data-preset') === id ? 'true' : 'false');
  });
  els.presetHint.textContent = `出力: ${frameW}×${frameH} px（${p.group} · ${p.label}）`;
  const wInput = document.getElementById('custom-width');
  const hInput = document.getElementById('custom-height');
  if (wInput) wInput.value = String(frameW);
  if (hInput) hInput.value = String(frameH);
  if (bitmap && trimMode === 'cover') {
    coverFitCenter();
    schedulePaint();
  }
  updateUpscaleWarning();
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll('.trim-category').forEach((btn) => {
    btn.setAttribute('aria-selected', btn.getAttribute('data-category') === category ? 'true' : 'false');
  });
  document.querySelectorAll('.trim-preset').forEach((btn) => {
    const itemCategory = btn.getAttribute('data-category');
    btn.classList.toggle('hidden', category !== 'all' && itemCategory !== category);
  });
}

function applyCustomSize() {
  const wInput = document.getElementById('custom-width');
  const hInput = document.getElementById('custom-height');
  if (!wInput || !hInput) return;
  const w = Math.round(Number(wInput.value));
  const h = Math.round(Number(hInput.value));
  if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1 || w > 8192 || h > 8192) {
    showError('カスタムサイズは 1〜8192 px の整数で入力してください。');
    return;
  }
  clearError();
  presetId = 'custom';
  frameW = w;
  frameH = h;
  document.querySelectorAll('.trim-preset').forEach((btn) => btn.setAttribute('aria-pressed', 'false'));
  els.presetHint.textContent = `出力: ${frameW}×${frameH} px（カスタム）`;
  if (bitmap && trimMode === 'cover') {
    coverFitCenter();
    schedulePaint();
  }
  updateUpscaleWarning();
}

function updateModeUi() {
  if (els.outputSizePanel) els.outputSizePanel.classList.toggle('hidden', trimMode !== 'cover');
  if (els.fixedFramePanel) els.fixedFramePanel.classList.toggle('hidden', trimMode !== 'fixed');
  if (els.coverControls) els.coverControls.classList.toggle('hidden', trimMode !== 'cover');
  if (els.canvasFootnoteCover) els.canvasFootnoteCover.classList.toggle('hidden', trimMode !== 'cover');
  if (els.canvasFootnoteFixed) els.canvasFootnoteFixed.classList.toggle('hidden', trimMode !== 'fixed');
  if (els.btnResetView) {
    els.btnResetView.textContent = trimMode === 'fixed' ? '枠を中央へ' : 'リセット';
  }
  updateModeStatus();
  updateUpscaleWarning();
  updateActionButtons();
}

function updateModeStatus() {
  if (!bitmap) return;
  if (trimMode === 'fixed') {
    setStatus('ドラッグで範囲指定 · 矢印キーで 1px 調整（Shift で 10px）');
  } else {
    setStatus('画像をドラッグで位置合わせ · ホイールで拡大');
  }
}

function setMode(mode) {
  trimMode = mode === 'fixed' ? 'fixed' : 'cover';
  updateModeUi();
  if (bitmap) {
    if (trimMode === 'fixed') initFixedCropOnLoad();
    else coverFitCenter();
    schedulePaint();
  }
}

async function decodeToBitmap(file) {
  if (typeof createImageBitmap !== 'function') {
    throw new Error('このブラウザでは画像の読み込みに対応していません。');
  }
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    try {
      return await createImageBitmap(file);
    } catch {
      throw new Error('画像を読み込めませんでした。PNG / JPEG / WebP などでお試しください（HEIC は非対応）。');
    }
  }
}

async function downscaleIfNeeded(src) {
  const longEdge = Math.max(src.width, src.height);
  if (longEdge <= MAX_LONG_EDGE) return src;
  const ratio = MAX_LONG_EDGE / longEdge;
  const w = Math.max(1, Math.round(src.width * ratio));
  const h = Math.max(1, Math.round(src.height * ratio));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext('2d');
  if (!c) throw new Error('画像の縮小に失敗しました。');
  c.drawImage(src, 0, 0, w, h);
  src.close();
  return createImageBitmap(canvas);
}

function imageFileFromClipboard(dt) {
  if (!dt) return null;
  const items = Array.from(dt.items || []);
  for (const item of items) {
    if (item.kind === 'file' && item.type.startsWith('image/')) {
      const f = item.getAsFile();
      if (f) return f;
    }
  }
  return null;
}

async function loadFile(file) {
  clearError();
  if (!file) return;
  if (!file.type.startsWith('image/') && !/\.(png|jpe?g|webp|gif)$/i.test(file.name || '')) {
    showError('対応していない形式です。PNG / JPEG / WebP / GIF をお使いください。');
    return;
  }
  if (file.size > MAX_FILE_BYTES) {
    showError(`1ファイル ${Math.round(MAX_FILE_BYTES / (1024 * 1024))}MB までです。`);
    return;
  }
  try {
    let next = await decodeToBitmap(file);
    next = await downscaleIfNeeded(next);
    if (bitmap) bitmap.close();
    bitmap = next;
    imgW = bitmap.width;
    imgH = bitmap.height;
    sourceName = file.name || 'pasted-image.png';
    els.dropZone.classList.add('hidden');
    if (els.dropPanel) els.dropPanel.classList.add('hidden');
    els.editor.classList.remove('hidden');
    if (trimMode === 'fixed') initFixedCropOnLoad();
    else coverFitCenter();
    updateActionButtons();
    updateModeStatus();
    schedulePaint();
    updateUpscaleWarning();
  } catch (err) {
    showError(err && err.message ? err.message : '画像の読み込みに失敗しました。');
    updateActionButtons();
  }
}

function clearImage() {
  if (bitmap) bitmap.close();
  bitmap = null;
  imgW = 0;
  imgH = 0;
  cropW = 0;
  cropH = 0;
  fixedDrag = null;
  els.editor.classList.add('hidden');
  els.dropZone.classList.remove('hidden');
  if (els.dropPanel) els.dropPanel.classList.remove('hidden');
  if (els.frameSaveForm) els.frameSaveForm.classList.add('hidden');
  updateActionButtons();
  clearError();
  updateUpscaleWarning();
}

function exportCoverCanvas() {
  const out = document.createElement('canvas');
  out.width = frameW;
  out.height = frameH;
  const octx = out.getContext('2d');
  if (!octx || !bitmap) return null;
  drawCropped(octx, frameW, frameH);
  return out;
}

function exportFixedCanvas() {
  if (!bitmap || !hasValidCrop()) return null;
  const out = document.createElement('canvas');
  out.width = cropW;
  out.height = cropH;
  const octx = out.getContext('2d');
  if (!octx) return null;
  octx.drawImage(bitmap, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
  return out;
}

function exportCanvas() {
  return trimMode === 'fixed' ? exportFixedCanvas() : exportCoverCanvas();
}

function outputFilename() {
  const base = (sourceName || 'image').split(/[/\\]/).pop() || 'image';
  const stem = base.replace(/\.[^.]+$/, '') || 'image';
  if (trimMode === 'fixed') return `${stem}-frame-${cropW}x${cropH}.png`;
  return `${stem}-${frameW}x${frameH}.png`;
}

function ensureExportReady() {
  if (!bitmap) {
    showError('画像を貼り付けてください');
    return false;
  }
  if (trimMode === 'fixed' && !hasValidCrop()) {
    showError('切り出す範囲を指定してください');
    return false;
  }
  return true;
}

function downloadPng() {
  if (!ensureExportReady()) return;
  const out = exportCanvas();
  if (!out) return;
  out.toBlob((blob) => {
    if (!blob) {
      showError('PNG の生成に失敗しました。');
      return;
    }
    if (globalThis.SG_ANALYTICS?.downloadBlobTracked) {
      globalThis.SG_ANALYTICS.downloadBlobTracked(blob, outputFilename(), 'download');
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = outputFilename();
      a.click();
      URL.revokeObjectURL(url);
    }
    setStatus('PNG を保存しました。');
  }, 'image/png');
}

async function copyPng() {
  if (!ensureExportReady()) return;
  const out = exportCanvas();
  if (!out) return;
  try {
    const blob = await new Promise((resolve, reject) => {
      out.toBlob((b) => (b ? resolve(b) : reject(new Error('blob'))), 'image/png');
    });
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    triggerCopyFlash();
    markCopyButtonDone(els.btnCopy, {
      copiedLabel: 'コピーしました',
      fallbackLabel: 'コピー',
      trackOutcome: 'copy',
    });
    setStatus('コピーしました');
  } catch {
    showError('このブラウザでは画像コピーに対応していません。PNGを保存をお試しください');
  }
}

function pointerToFrameDelta(dx, dy) {
  const dispW = els.canvas.clientWidth || frameW;
  const ratio = frameW / dispW;
  return { dx: dx * ratio, dy: dy * ratio };
}

function clientToSource(clientX, clientY) {
  const rect = els.canvas.getBoundingClientRect();
  const cx = clientX - rect.left;
  const cy = clientY - rect.top;
  return {
    x: cx / previewScale,
    y: cy / previewScale,
  };
}

function pointInCrop(sx, sy) {
  return sx >= cropX && sx <= cropX + cropW && sy >= cropY && sy <= cropY + cropH;
}

function hitTestHandle(sx, sy) {
  if (!hasValidCrop()) return null;
  const threshold = 12 / previewScale;
  /** @type {Record<string, [number, number]>} */
  const points = {
    nw: [cropX, cropY],
    n: [cropX + cropW / 2, cropY],
    ne: [cropX + cropW, cropY],
    e: [cropX + cropW, cropY + cropH / 2],
    se: [cropX + cropW, cropY + cropH],
    s: [cropX + cropW / 2, cropY + cropH],
    sw: [cropX, cropY + cropH],
    w: [cropX, cropY + cropH / 2],
  };
  for (const [name, [px, py]] of Object.entries(points)) {
    if (Math.abs(sx - px) <= threshold && Math.abs(sy - py) <= threshold) return name;
  }
  return null;
}

function resizeCropByHandle(handle, sx, sy, origX, origY, origW, origH) {
  let x = origX;
  let y = origY;
  let w = origW;
  let h = origH;
  if (handle.includes('e')) w = sx - origX;
  if (handle.includes('s')) h = sy - origY;
  if (handle.includes('w')) {
    w = origX + origW - sx;
    x = sx;
  }
  if (handle.includes('n')) {
    h = origY + origH - sy;
    y = sy;
  }
  if (w < MIN_CROP) {
    if (handle.includes('w')) x = origX + origW - MIN_CROP;
    w = MIN_CROP;
  }
  if (h < MIN_CROP) {
    if (handle.includes('n')) y = origY + origH - MIN_CROP;
    h = MIN_CROP;
  }
  applyCropRect({ x, y, w, h });
}

function onCoverPointerDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const now = Date.now();
  if (now - lastTapAt < 320) {
    coverFitCenter();
    schedulePaint();
    lastTapAt = 0;
    return;
  }
  lastTapAt = now;
  dragActive = true;
  els.canvas.classList.add('is-dragging');
  els.canvas.setPointerCapture(e.pointerId);
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  dragOriginOffsetX = offsetX;
  dragOriginOffsetY = offsetY;
}

function onFixedPointerDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const { x: sx, y: sy } = clientToSource(e.clientX, e.clientY);
  if (sx < 0 || sy < 0 || sx > imgW || sy > imgH) return;
  els.canvas.setPointerCapture(e.pointerId);

  const handle = hitTestHandle(sx, sy);
  if (handle) {
    fixedDrag = {
      kind: 'resize',
      handle,
      startSx: sx,
      startSy: sy,
      origX: cropX,
      origY: cropY,
      origW: cropW,
      origH: cropH,
    };
    els.canvas.classList.add('is-resizing');
    return;
  }

  if (hasValidCrop() && pointInCrop(sx, sy)) {
    fixedDrag = {
      kind: 'move',
      startSx: sx,
      startSy: sy,
      origX: cropX,
      origY: cropY,
      origW: cropW,
      origH: cropH,
    };
    els.canvas.classList.add('is-dragging', 'can-move');
    return;
  }

  fixedDrag = {
    kind: 'create',
    startSx: sx,
    startSy: sy,
    origX: sx,
    origY: sy,
    origW: 0,
    origH: 0,
  };
  applyCropRect({ x: sx, y: sy, w: MIN_CROP, h: MIN_CROP });
  els.canvas.classList.add('is-dragging');
}

function onPointerDown(e) {
  if (!bitmap) return;
  if (trimMode === 'fixed') onFixedPointerDown(e);
  else onCoverPointerDown(e);
}

function onPointerMove(e) {
  if (!bitmap) return;
  if (trimMode === 'fixed' && fixedDrag) {
    const { x: sx, y: sy } = clientToSource(e.clientX, e.clientY);
    if (fixedDrag.kind === 'move') {
      const dx = sx - fixedDrag.startSx;
      const dy = sy - fixedDrag.startSy;
      applyCropRect({
        x: fixedDrag.origX + dx,
        y: fixedDrag.origY + dy,
        w: fixedDrag.origW,
        h: fixedDrag.origH,
      });
    } else if (fixedDrag.kind === 'create') {
      const x = Math.min(fixedDrag.startSx, sx);
      const y = Math.min(fixedDrag.startSy, sy);
      const w = Math.max(MIN_CROP, Math.abs(sx - fixedDrag.startSx));
      const h = Math.max(MIN_CROP, Math.abs(sy - fixedDrag.startSy));
      applyCropRect({ x, y, w, h });
    } else if (fixedDrag.kind === 'resize' && fixedDrag.handle) {
      resizeCropByHandle(
        fixedDrag.handle,
        sx,
        sy,
        fixedDrag.origX,
        fixedDrag.origY,
        fixedDrag.origW,
        fixedDrag.origH
      );
    }
    updateActionButtons();
    schedulePaint();
    return;
  }
  if (!dragActive) return;
  const { dx, dy } = pointerToFrameDelta(e.clientX - dragStartX, e.clientY - dragStartY);
  offsetX = dragOriginOffsetX + dx;
  offsetY = dragOriginOffsetY + dy;
  clampOffsets();
  schedulePaint();
}

function onPointerUp(e) {
  if (fixedDrag) {
    fixedDrag = null;
    els.canvas.classList.remove('is-dragging', 'can-move', 'is-resizing');
    updateActionButtons();
    try {
      els.canvas.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    return;
  }
  if (!dragActive) return;
  dragActive = false;
  els.canvas.classList.remove('is-dragging');
  try {
    els.canvas.releasePointerCapture(e.pointerId);
  } catch {
    /* ignore */
  }
}

function onWheel(e) {
  if (!bitmap || trimMode !== 'cover') return;
  e.preventDefault();
  const factor = e.deltaY < 0 ? 1.06 : 1 / 1.06;
  setScale(scale * factor, true);
  schedulePaint();
}

function nudgeCrop(dx, dy) {
  applyCropRect({ x: cropX + dx, y: cropY + dy, w: cropW, h: cropH });
  updateActionButtons();
  schedulePaint();
}

function showFrameSaveForm() {
  if (!bitmap || !hasValidCrop()) {
    showError('切り出す範囲を指定してください');
    return;
  }
  clearError();
  if (!els.frameSaveForm) return;
  els.frameSaveForm.classList.remove('hidden');
  const existing = loadFramePresets().find((p) => p.id === activeFramePresetId);
  if (els.framePresetName) {
    els.framePresetName.value = existing?.name || '';
    els.framePresetName.focus();
  }
}

function hideFrameSaveForm() {
  if (els.frameSaveForm) els.frameSaveForm.classList.add('hidden');
}

function confirmSaveFramePreset() {
  if (!bitmap || !hasValidCrop()) {
    showError('切り出す範囲を指定してください');
    return;
  }
  const name = (els.framePresetName?.value || '').trim();
  if (!name) {
    showError('枠の名前を入力してください');
    return;
  }
  if (name.length > 24) {
    showError('枠の名前は24文字までです');
    return;
  }
  let presets = loadFramePresets();
  const existingIdx = presets.findIndex((p) => p.id === activeFramePresetId);
  const byNameIdx = presets.findIndex((p) => p.name === name);
  const payload = {
    id: existingIdx >= 0 ? presets[existingIdx].id : (globalThis.crypto?.randomUUID?.() || `sg-${Date.now()}`),
    name,
    x: cropX,
    y: cropY,
    w: cropW,
    h: cropH,
    anchorW: imgW,
    anchorH: imgH,
    updatedAt: new Date().toISOString(),
  };
  if (existingIdx >= 0) presets[existingIdx] = payload;
  else if (byNameIdx >= 0) presets[byNameIdx] = { ...presets[byNameIdx], ...payload, id: presets[byNameIdx].id };
  else {
    if (presets.length >= MAX_FRAME_PRESETS) presets = presets.slice(presets.length - MAX_FRAME_PRESETS + 1);
    presets.push(payload);
  }
  saveFramePresets(presets);
  activeFramePresetId = payload.id;
  setStoredActiveFramePresetId(payload.id);
  renderFramePresetSelect();
  updateFramePresetHint();
  hideFrameSaveForm();
  clearError();
  setStatus(`枠「${name}」を保存しました`);
}

function deleteActiveFramePreset() {
  if (!activeFramePresetId) return;
  const presets = loadFramePresets().filter((p) => p.id !== activeFramePresetId);
  saveFramePresets(presets);
  activeFramePresetId = '';
  setStoredActiveFramePresetId('');
  renderFramePresetSelect();
  updateFramePresetHint();
  setStatus('保存枠を削除しました');
}

function onFramePresetSelectChange() {
  activeFramePresetId = els.framePresetSelect?.value || '';
  setStoredActiveFramePresetId(activeFramePresetId);
  if (els.btnDeleteFrame) els.btnDeleteFrame.disabled = !activeFramePresetId;
  const preset = loadFramePresets().find((p) => p.id === activeFramePresetId);
  if (preset && bitmap) {
    applyFramePreset(preset);
    schedulePaint();
    updateActionButtons();
  }
  updateFramePresetHint();
}

// —— events ——
els.dropZone.addEventListener('click', () => els.fileInput.click());
els.dropZone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    els.fileInput.click();
  }
});
els.fileInput.addEventListener('change', () => {
  const f = els.fileInput.files && els.fileInput.files[0];
  if (f) {
    try { globalThis.SG_ANALYTICS?.trackFileAccepted?.('file_pick'); } catch (_) { /* ignore */ }
    loadFile(f);
  }
  els.fileInput.value = '';
});
els.dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  els.dropZone.classList.add('is-dragover');
});
els.dropZone.addEventListener('dragleave', () => {
  els.dropZone.classList.remove('is-dragover');
});
els.dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  els.dropZone.classList.remove('is-dragover');
  const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (f) {
    try { globalThis.SG_ANALYTICS?.trackFileAccepted?.('file_drop'); } catch (_) { /* ignore */ }
    loadFile(f);
  }
});

document.addEventListener('paste', (e) => {
  const f = imageFileFromClipboard(e.clipboardData);
  if (!f) return;
  e.preventDefault();
  try { globalThis.SG_ANALYTICS?.trackFileAccepted?.('clipboard_image'); } catch (_) { /* ignore */ }
  loadFile(f);
});

document.querySelectorAll('.trim-preset').forEach((btn) => {
  btn.addEventListener('click', () => {
    setPreset(btn.getAttribute('data-preset'));
  });
});
document.querySelectorAll('.trim-category').forEach((btn) => {
  btn.addEventListener('click', () => {
    setCategory(btn.getAttribute('data-category') || 'all');
  });
});
const applyCustomBtn = document.getElementById('btn-apply-custom');
if (applyCustomBtn) applyCustomBtn.addEventListener('click', applyCustomSize);
const customW = document.getElementById('custom-width');
const customH = document.getElementById('custom-height');
if (customW) {
  customW.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') applyCustomSize();
  });
}
if (customH) {
  customH.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') applyCustomSize();
  });
}

els.zoomSlider.addEventListener('input', () => {
  if (!bitmap || trimMode !== 'cover') return;
  const pct = Number(els.zoomSlider.value) || 100;
  setScale(coverMinScale() * (pct / 100), true);
  schedulePaint();
});

els.btnDownload.addEventListener('click', () => downloadPng());
els.btnCopy.addEventListener('click', () => copyPng());
els.btnResetView.addEventListener('click', () => {
  if (!bitmap) return;
  if (trimMode === 'fixed') {
    const preset = loadFramePresets().find((p) => p.id === activeFramePresetId);
    if (preset) applyFramePreset(preset);
    else applyCropRect(defaultCropRect());
    schedulePaint();
    updateActionButtons();
    setStatus('枠を中央付近に戻しました');
    return;
  }
  coverFitCenter();
  schedulePaint();
  setStatus('中央 · 最小拡大に戻しました。');
});
els.btnClear.addEventListener('click', () => clearImage());

els.canvas.addEventListener('pointerdown', onPointerDown);
els.canvas.addEventListener('pointermove', onPointerMove);
els.canvas.addEventListener('pointerup', onPointerUp);
els.canvas.addEventListener('pointercancel', onPointerUp);
els.canvas.addEventListener('wheel', onWheel, { passive: false });
els.canvas.addEventListener('dblclick', (e) => {
  if (!bitmap || trimMode !== 'cover') return;
  e.preventDefault();
  coverFitCenter();
  schedulePaint();
});

if (els.framePresetSelect) {
  els.framePresetSelect.addEventListener('change', onFramePresetSelectChange);
}
if (els.btnSaveFrame) els.btnSaveFrame.addEventListener('click', showFrameSaveForm);
if (els.btnFrameSaveConfirm) els.btnFrameSaveConfirm.addEventListener('click', confirmSaveFramePreset);
if (els.btnFrameSaveCancel) els.btnFrameSaveCancel.addEventListener('click', hideFrameSaveForm);
if (els.btnDeleteFrame) els.btnDeleteFrame.addEventListener('click', deleteActiveFramePreset);
if (els.framePresetName) {
  els.framePresetName.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') confirmSaveFramePreset();
    if (e.key === 'Escape') hideFrameSaveForm();
  });
}

document.addEventListener('keydown', (e) => {
  if (trimMode !== 'fixed' || !bitmap) return;
  if (!(e.target instanceof HTMLElement)) return;
  if (e.target.closest('input, textarea, select, button')) return;
  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  const step = e.shiftKey ? 10 : 1;
  if (e.key === 'ArrowUp') nudgeCrop(0, -step);
  if (e.key === 'ArrowDown') nudgeCrop(0, step);
  if (e.key === 'ArrowLeft') nudgeCrop(-step, 0);
  if (e.key === 'ArrowRight') nudgeCrop(step, 0);
});

window.addEventListener('resize', () => {
  if (bitmap) schedulePaint();
  if (globalThis.SUGUDASU_SEGMENT?.syncPill) {
    globalThis.SUGUDASU_SEGMENT.syncPill(document.getElementById('trim-mode-segment'));
  }
});

const initialMode = new URLSearchParams(window.location.search).get('mode') === 'fixed' ? 'fixed' : 'cover';
const modeSegment = globalThis.SUGUDASU_SEGMENT?.mount({
  segmentId: 'trim-mode-segment',
  order: ['cover', 'fixed'],
  initial: initialMode,
  hintId: 'trim-mode-hint',
  hints: {
    cover: 'SNS · 資料向けの<strong>決まった出力サイズ</strong>に合わせます。',
    fixed: '同じウィンドウのスクショを貼るたび、<strong>保存した切り出し枠</strong>を当てはめます。',
  },
  modeClassMap: {
    cover: 'sg-segment--mode-cover',
    fixed: 'sg-segment--mode-fixed',
  },
  onChange: (value) => setMode(value),
});

setCategory('sns');
setPreset('ig-feed-square');
renderFramePresetSelect();
if (modeSegment) setMode(modeSegment.getValue());
else setMode(initialMode);
updateActionButtons();
