import '@fontsource-variable/fraunces';
import '@fontsource-variable/manrope';
import './styles.css';
import * as THREE from 'three';
import { POIS, NEIGHBORS, UPGRADES, economy, formatPln, dogAcc } from './config.js';
import { loadAssets } from './assets.js';
import { createContext } from './world/core.js';
import { buildTerrain } from './world/terrain.js';
import { buildWater } from './world/water.js';
import { buildHouses } from './world/houses.js';
import { buildShop, SHOP, PARKING } from './world/shop.js';
import { buildParkLife } from './world/park.js';
import { batchStaticWorld } from './world/batch.js';
import { GameAudio } from './audio.js';
import { Game } from './game.js';
import { HIT_RADIUS } from './pedestrians.js';
import { ICONS } from './icons.js';

// ─────────────────────────────────────────────────────────────
//  Pomocnicze
// ─────────────────────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
const clamp01 = (v) => Math.max(0, Math.min(1, v));

const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (isTouch) document.body.classList.add('touch');

const ui = {
  started: false,
  menuOpen: false,
  helpOpen: false,
  sheetOpen: false,
  activeTab: 'jobs',
  lastVersion: -1,
  lastCash: null,
  lastPromptKey: '',
  warningShown: false,
  resetArmed: false,
  resetTimer: 0,
  frozen: false,
  sigs: { ads: '', jobs: '', upgrades: '' },
};

let renderer = null;
let scene = null;
let camera = null;
let ctx = null;
let game = null;
let audio = null;

const JOB_STATES = {
  pickup: { label: 'Odbiór', color: '#efb04a', bg: 'rgba(239,176,74,0.22)', fg: '#7a4b07', step: 0 },
  walk: { label: 'Spacer', color: '#39a99a', bg: 'rgba(57,169,154,0.18)', fg: '#145f57', step: 1 },
  return: { label: 'Odprowadzenie', color: '#63aa62', bg: 'rgba(99,170,98,0.2)', fg: '#2b6a33', step: 2 },
};
const JOB_STEPS = ['Odbiór', 'Spacer', 'Powrót'];
const AVATAR_TINTS = ['#2a7868', '#a65d3a', '#3b6790', '#7b5a3c', '#8a4b6a', '#4f7a44', '#9a6a24'];
const TOAST_ICONS = { good: ICONS.check, money: ICONS.coin, warn: ICONS.warn, bad: ICONS.warn, info: ICONS.pin };

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((el) => {
    const key = el.dataset.icon;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function initials(name) {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

// ─────────────────────────────────────────────────────────────
//  Ładowanie i pasek postępu
// ─────────────────────────────────────────────────────────────
function setProgress(frac, label = 'Wczytywanie osiedla…') {
  const pct = Math.round(clamp01(frac) * 100);
  const bar = $('loadBar');
  const txt = $('loadText');
  if (bar) bar.style.width = `${pct}%`;
  if (txt) txt.textContent = `${label} ${pct}%`;
}

function showFatal(err) {
  console.error(err);
  const card = document.querySelector('.loading-card');
  if (!card) return;
  const detail = err && err.message ? String(err.message) : String(err || 'Nieznany błąd');
  card.innerHTML = `
    <span class="big-mark" style="font-size:34px;font-weight:800">!</span>
    <h1>Nie udało się uruchomić gry</h1>
    <p>Twoja przeglądarka nie mogła utworzyć sceny WebGL. Włącz akcelerację sprzętową lub otwórz grę w aktualnej wersji Chrome, Edge albo Safari.</p>
    <small style="opacity:.6;word-break:break-word">${esc(detail)}</small>`;
}

async function fontsReady() {
  if (!document.fonts) return;
  const sample = 'Łapa w Łapę ąćęłńóśźż ĄĆĘŁŃÓŚŹŻ';
  try {
    await Promise.all([
      document.fonts.load('700 32px "Fraunces Variable"', sample),
      document.fonts.load('600 24px "Fraunces Variable"', sample),
      document.fonts.load('800 24px "Manrope Variable"', sample),
      document.fonts.load('600 16px "Manrope Variable"', sample),
    ]);
    await document.fonts.ready;
  } catch (err) {
    /* czcionki systemowe przejmą rolę */
  }
}

// ─────────────────────────────────────────────────────────────
//  Powiadomienia i unoszące się napisy
// ─────────────────────────────────────────────────────────────
function showToast(message, type = 'info') {
  const tone = ['good', 'money', 'warn', 'bad', 'info'].includes(type) ? type : 'info';
  const box = $('toasts');
  if (!box) return;
  const el = document.createElement('div');
  el.className = `toast toast-${tone}`;
  const ico = document.createElement('span');
  ico.className = 'toast-ico';
  ico.innerHTML = TOAST_ICONS[tone] || ICONS.pin;
  const txt = document.createElement('span');
  txt.textContent = String(message);
  el.append(ico, txt);
  box.appendChild(el);
  while (box.children.length > 4) box.firstElementChild.remove();
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  window.setTimeout(() => {
    el.classList.remove('show');
    window.setTimeout(() => el.remove(), 340);
  }, tone === 'info' ? 5400 : 4800);
}

const floats = [];
const _floatVec = new THREE.Vector3();

function addFloat(pos, text, type = 'info') {
  if (!pos) return;
  const layer = $('floatLayer');
  if (!layer) return;
  const el = document.createElement('div');
  el.className = `float-text float-${type}`;
  el.textContent = text;
  el.style.opacity = '0';
  layer.appendChild(el);
  if (floats.length > 14) {
    const old = floats.shift();
    old.el.remove();
  }
  floats.push({ el, x: pos.x, y: pos.y, z: pos.z, born: performance.now(), life: 1650 });
}

function updateFloats(now) {
  if (!camera) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = floats.length - 1; i >= 0; i--) {
    const f = floats[i];
    const t = (now - f.born) / f.life;
    if (t >= 1) {
      f.el.remove();
      floats.splice(i, 1);
      continue;
    }
    _floatVec.set(f.x, f.y + t * 0.8, f.z).project(camera);
    if (_floatVec.z > 1 || _floatVec.z < -1) {
      f.el.style.opacity = '0';
      continue;
    }
    const sx = (_floatVec.x * 0.5 + 0.5) * w;
    const sy = (-_floatVec.y * 0.5 + 0.5) * h;
    const fade = t < 0.12 ? t / 0.12 : t > 0.72 ? Math.max(0, (1 - t) / 0.28) : 1;
    const scale = 0.82 + Math.min(1, t / 0.16) * 0.18;
    f.el.style.opacity = fade.toFixed(3);
    f.el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
  }
}

// ─────────────────────────────────────────────────────────────
//  Renderowanie paneli
// ─────────────────────────────────────────────────────────────
function renderAds(force = false) {
  const ads = game.ads;
  const full = game.activeJobs.length >= game.capacity;
  const sig = `${ads.map((a) => a.id).join(',')}|${full ? 1 : 0}|${game.activeJobs.length}`;
  if (!force && sig === ui.sigs.ads) return;
  ui.sigs.ads = sig;

  const box = $('adsList');
  if (!ads.length) {
    box.innerHTML = '<div class="ad-card"><div class="job-goal">Wszystkie ogłoszenia są chwilowo zajęte. Dokończ aktywne zlecenie, a sąsiedzi znów się odezwą.</div></div>';
    return;
  }
  box.innerHTML = ads.map((ad) => {
    const t = ad.dog.temperament;
    const pull = ad.dog.breed.tug * t.tug;
    const hint = pull > 1.15 ? 'Ciągnie mocno' : pull < 0.72 ? 'Spokojny chód' : 'Lubi równy krok';
    return `<article class="ad-card">
      <div class="ad-top">
        <div class="owner">
          <span class="avatar" style="--tint:${AVATAR_TINTS[ad.ownerIndex % AVATAR_TINTS.length]}">${esc(initials(ad.owner.short))}</span>
          <div>
            <b>${esc(ad.owner.short)}</b>
            <small>Dom nr ${esc(ad.owner.houseNo)} • ${Math.round(ad.dist)} m trasy</small>
          </div>
        </div>
        <div class="pay">+${esc(formatPln(ad.basePay))}<small>podstawa</small></div>
      </div>
      <div class="dog-row">
        <span class="breed-dot" style="background:${esc(ad.dog.breed.coat)}"></span>
        <div>
          <b>${esc(ad.dog.name)}</b>
          <span>${esc(ad.dog.breed.name)}</span>
        </div>
        <span class="pill temp" title="${esc(t.desc)}">${esc(t.label)}</span>
      </div>
      <div class="ad-meta">
        <span class="poi-chip">${ICONS.pin}${esc(ad.poi.name)}</span>
      </div>
      <div class="card-foot">
        <span class="hint">${hint}</span>
        <button class="btn btn-accept" data-accept="${esc(ad.id)}" ${full ? 'disabled' : ''}>${full ? 'Pełny pakiet' : 'Przyjmij zlecenie'}</button>
      </div>
    </article>`;
  }).join('');
}

function renderJobs(force = false) {
  const jobs = game.activeJobs;
  const parts = jobs.map((job) => {
    const info = game.payoutInfo(job);
    return `${job.id}:${job.state}:${job.incidents}:${info.payout}:${info.leftovers}`;
  });
  const sig = `${parts.join('|')}#${game.pack.length}/${game.capacity}`;
  if (!force && sig === ui.sigs.jobs) return;
  ui.sigs.jobs = sig;

  const sec = $('activeJobsSection');
  sec.hidden = jobs.length === 0;
  $('activeCount').textContent = String(jobs.length);
  $('activeJobsList').innerHTML = jobs.map((job) => {
    const meta = JOB_STATES[job.state] || JOB_STATES.pickup;
    const info = game.payoutInfo(job);
    let goal;
    if (job.state === 'pickup') {
      goal = `Idź do domu <b>${esc(job.owner.gen ?? job.owner.short)}</b> (nr ${esc(job.owner.houseNo)}) i odbierz <b>${esc(dogAcc(job.dog.name))}</b>.`;
    } else if (job.state === 'walk') {
      goal = `Zaprowadź <b>${esc(dogAcc(job.dog.name))}</b> do miejsca <b>${esc(job.poi.name)}</b>.`;
    } else {
      goal = `Odprowadź <b>${esc(dogAcc(job.dog.name))}</b> pod dom <b>${esc(job.owner.gen ?? job.owner.short)}</b>.`;
    }
    const steps = JOB_STEPS.map((name, i) => {
      const cls = i < meta.step ? 'done' : i === meta.step ? 'current' : '';
      return `<span class="jstep ${cls}"><span class="jdot">${i < meta.step ? '✓' : i + 1}</span>${name}</span>`;
    }).join('');
    const pen = economy.incidentPenalty * 100;
    const warnParts = [];
    if (job.incidents > 0) warnParts.push(`Incydenty: ${job.incidents} (−${Math.round(pen * job.incidents)}%)`);
    if (info.leftovers > 0) warnParts.push(`Kupy: ${info.leftovers} (−${Math.round(pen * info.leftovers)}%)`);
    const warn = warnParts.length
      ? `<span class="job-warn">${warnParts.join(' • ')}</span>`
      : `<span>Stawka bazowa: ${esc(formatPln(job.basePay))}</span>`;
    return `<article class="job-card" style="--jc:${meta.color}">
      <div class="job-top">
        <div class="job-dog">
          <b>${esc(job.dog.name)}</b>
          <small>${esc(job.dog.breed.name)} • ${esc(job.owner.short)}</small>
        </div>
        <span class="state-pill" style="background:${meta.bg};color:${meta.fg}">${meta.label}</span>
      </div>
      <div class="job-steps">${steps}</div>
      <div class="job-goal">${goal}</div>
      <div class="job-meta">${warn}<span class="job-pay">Wypłata: ${esc(formatPln(info.payout))}</span></div>
    </article>`;
  }).join('');
}

function renderUpgrades(force = false) {
  const up = game.state.upgrades;
  const cash = game.state.cash;
  const sig = `${cash}|${UPGRADES.map((d) => up[d.id] ?? 0).join(',')}`;
  if (!force && sig === ui.sigs.upgrades) return;
  ui.sigs.upgrades = sig;

  $('walletLine').innerHTML = `W portfelu masz <b>${esc(formatPln(cash))}</b>. Ulepszenia działają od razu i zapisują się automatycznie.`;
  $('upgradesList').innerHTML = UPGRADES.map((def) => {
    const lvl = up[def.id] ?? 0;
    const maxed = lvl >= def.costs.length;
    const cost = maxed ? null : def.costs[lvl];
    const afford = cost !== null && cash >= cost;
    const pips = def.costs.map((_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('');
    const lvlLabel = maxed ? 'MAX' : `Poziom ${lvl + 1} / ${def.costs.length}`;
    const btnLabel = maxed ? 'Ulepszone' : `Ulepsz • ${formatPln(cost)}`;
    return `<article class="upgrade-card ${maxed ? 'maxed' : ''}" style="--accent:${def.color}">
      <div class="up-head">
        <span class="up-ico">${def.icon}</span>
        <div class="up-title"><b>${esc(def.name)}</b><small>${esc(def.tag)}</small></div>
        <span class="lvl">${lvlLabel}</span>
      </div>
      <p class="up-desc">${esc(def.desc)}</p>
      <div class="up-pips">${pips}</div>
      <div class="up-foot">
        <span class="up-effect">${esc(def.effect)}</span>
        <button class="btn btn-upgrade" data-upgrade="${esc(def.id)}" ${maxed || !afford ? 'disabled' : ''}>${esc(btnLabel)}</button>
      </div>
    </article>`;
  }).join('');
}

function syncUI(force = false) {
  if (!game) return;
  if (force) {
    ui.sigs.ads = ui.sigs.jobs = ui.sigs.upgrades = '';
    ui.lastVersion = game.uiVersion;
  } else if (game.uiVersion !== ui.lastVersion) {
    ui.lastVersion = game.uiVersion;
  } else {
    updateDynamicUI();
    return;
  }

  renderJobs(force);
  renderAds(force);
  renderUpgrades(force);
  if (ui.menuOpen) renderMenuStats();
  updateSoundUI();
  updateDynamicUI();
}

function updateDynamicUI() {
  if (!game) return;
  const cash = game.state.cash;
  if (cash !== ui.lastCash) {
    const el = $('cashVal');
    el.textContent = formatPln(cash);
    if (ui.lastCash !== null) {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    }
    ui.lastCash = cash;
  }
  $('packVal').textContent = `${game.pack.length} / ${game.capacity}`;
  const adsCount = game.ads.length;
  $('adsBadge').textContent = String(adsCount);
  const navBadge = $('navAdsBadge');
  navBadge.textContent = String(adsCount);
  navBadge.hidden = adsCount === 0;
}

function updatePromptUI() {
  if (!game) return;
  const it = game.interaction;
  const key = it ? `${it.key}|${it.label}|${it.sub}` : '';
  if (key === ui.lastPromptKey) return;
  ui.lastPromptKey = key;

  const prompt = $('prompt');
  const touchBtn = $('btnInteractTouch');
  if (!it) {
    prompt.hidden = true;
    touchBtn.hidden = true;
    return;
  }
  $('promptKey').textContent = 'E';
  $('promptLabel').textContent = it.label;
  $('promptSub').textContent = it.sub;
  prompt.hidden = false;
  $('touchLabel').textContent = it.short || it.label;
  touchBtn.hidden = false;
}

function updateWarningUI() {
  if (!game) return;
  const w = game.warning;
  const active = !!w.active;
  const banner = $('warningBanner');
  if (active !== ui.warningShown) {
    ui.warningShown = active;
    banner.hidden = !active;
    document.body.classList.toggle('has-warning', active);
    if (!active) banner.classList.remove('critical');
  }
  if (active) {
    const level = clamp01(w.level || 0);
    $('warnFill').style.transform = `scaleX(${level.toFixed(3)})`;
    const critical = w.distance < HIT_RADIUS + 0.45;
    banner.classList.toggle('critical', critical);
    $('warnText').textContent = critical
      ? 'Za blisko! Odsuń się natychmiast'
      : `Odejdź od psa przechodnia • ${w.distance.toFixed(1)} m`;
  }
  const vignette = $('dangerVignette');
  const flash = game.incidentFlash || 0;
  const op = Math.max(flash * 0.9, active ? (w.level || 0) * 0.36 : 0);
  vignette.style.opacity = clamp01(op).toFixed(3);
}

// ─────────────────────────────────────────────────────────────
//  Minimapa
// ─────────────────────────────────────────────────────────────
const mmCanvas = $('minimap');
const mmCtx = mmCanvas ? mmCanvas.getContext('2d') : null;
const MAP_HALF = 59;
let lastMinimapDraw = -1;

function rrPath(c, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.lineTo(x + w - rr, y);
  c.quadraticCurveTo(x + w, y, x + w, y + rr);
  c.lineTo(x + w, y + h - rr);
  c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  c.lineTo(x + rr, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - rr);
  c.lineTo(x, y + rr);
  c.quadraticCurveTo(x, y, x + rr, y);
  c.closePath();
}

let mmBgCanvas = null;

function buildMinimapBackground(c, W, H, S, X, Y) {
  // tło trawy
  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#88a56b');
  bg.addColorStop(1, '#628151');
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // delikatna siatka
  c.strokeStyle = 'rgba(255,255,255,0.05)';
  c.lineWidth = 1;
  for (let i = 1; i < 8; i++) {
    const p = (W / 8) * i;
    c.beginPath(); c.moveTo(p, 0); c.lineTo(p, H); c.stroke();
    c.beginPath(); c.moveTo(0, p); c.lineTo(W, p); c.stroke();
  }

  // park
  rrPath(c, X(-57.5), Y(-57.5), 47.5 * S, 49.6 * S, 10 * S);
  c.fillStyle = 'rgba(56, 100, 61, 0.58)';
  c.fill();

  // jezdnia
  c.fillStyle = '#474d55';
  c.fillRect(0, Y(-4.2), W, 8.4 * S);
  c.strokeStyle = 'rgba(244, 205, 105, 0.8)';
  c.lineWidth = Math.max(1.4, 0.32 * S);
  c.setLineDash([3 * S, 3 * S]);
  c.beginPath(); c.moveTo(0, Y(0)); c.lineTo(W, Y(0)); c.stroke();
  c.setLineDash([]);

  // chodniki
  c.fillStyle = 'rgba(236, 227, 210, 0.9)';
  c.fillRect(0, Y(4.2), W, 3.2 * S);
  c.fillRect(0, Y(-7.4), W, 3.2 * S);

  // zebry
  c.fillStyle = '#fbf6ea';
  for (const cx of [-17.5, 40.6]) {
    for (let k = -2; k <= 2; k++) {
      c.fillRect(X(cx - 1.35), Y(k * 1.55 - 0.36), 2.7 * S, 0.72 * S);
    }
  }

  // alejki parkowe
  c.strokeStyle = 'rgba(240, 230, 211, 0.85)';
  c.lineWidth = 2.1 * S;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const path = (pts) => {
    c.beginPath();
    pts.forEach(([x, z], i) => (i === 0 ? c.moveTo(X(x), Y(z)) : c.lineTo(X(x), Y(z))));
    c.stroke();
  };
  path([[-17.5, -7.4], [-17.6, -12], [-21, -18], [-26, -25], [-32, -33]]);
  path([[-33, -34], [-27, -39], [-19.1, -45.1]]);
  path([[-33, -34], [-40, -39], [-46.2, -45]]);

  // staw
  c.beginPath();
  c.ellipse(X(-47), Y(-19), 6.1 * S, 5.0 * S, 0, 0, Math.PI * 2);
  c.fillStyle = '#4f93ad';
  c.fill();
  c.strokeStyle = 'rgba(240, 247, 240, 0.5)';
  c.lineWidth = 1.5;
  c.stroke();

  // plac fontanny
  c.beginPath();
  c.arc(X(-33), Y(-34), 8.9 * S, 0, Math.PI * 2);
  c.fillStyle = '#dcd0bb';
  c.fill();
  c.beginPath();
  c.arc(X(-33), Y(-34), 3.3 * S, 0, Math.PI * 2);
  c.fillStyle = '#63a6bf';
  c.fill();
  c.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  c.lineWidth = 1.5;
  c.stroke();

  // plac zabaw i psi wybieg
  c.beginPath();
  c.arc(X(-19.1), Y(-45.1), 5.6 * S, 0, Math.PI * 2);
  c.fillStyle = 'rgba(216, 190, 141, 0.92)';
  c.fill();
  c.beginPath();
  c.arc(X(-46.2), Y(-45), 5.8 * S, 0, Math.PI * 2);
  c.fillStyle = 'rgba(154, 186, 113, 0.88)';
  c.fill();
  c.strokeStyle = 'rgba(255, 255, 255, 0.42)';
  c.lineWidth = 1.5;
  c.stroke();

  // parking
  c.fillStyle = '#555b62';
  c.fillRect(X(PARKING.xMin), Y(PARKING.zMin), (PARKING.xMax - PARKING.xMin) * S, (PARKING.zMax - PARKING.zMin) * S);
  c.fillStyle = 'rgba(255, 255, 255, 0.5)';
  for (let x = PARKING.xMin + 1.5; x < PARKING.xMax - 1; x += 3.4) {
    c.fillRect(X(x), Y(PARKING.zMin + 1.2), 0.22 * S, 3.2 * S);
  }

  // sklep Psi Raj
  rrPath(c, X(SHOP.x - SHOP.w / 2), Y(SHOP.z - SHOP.d / 2), SHOP.w * S, SHOP.d * S, 2.6 * S);
  c.fillStyle = '#f2e7d2';
  c.fill();
  c.strokeStyle = 'rgba(21, 57, 47, 0.5)';
  c.lineWidth = 1.4;
  c.stroke();

  // domy sąsiadów
  for (const nb of NEIGHBORS) {
    const hw = 8.4 * S;
    const hd = 7.1 * S;
    rrPath(c, X(nb.x) - hw / 2, Y(16.4) - hd / 2, hw, hd, 2.4 * S);
    c.fillStyle = nb.roof === 'clay' ? '#e8c4a8' : '#d8dad3';
    c.fill();
    c.strokeStyle = 'rgba(21, 57, 47, 0.52)';
    c.lineWidth = 1.3;
    c.stroke();
    c.fillStyle = nb.doorColor;
    c.fillRect(X(nb.x + nb.doorOffset) - 1.4, Y(12.85) - 1.6, 2.8, 3.2);
  }

  // punkty spacerowe
  for (const poi of POIS) {
    c.beginPath();
    c.arc(X(poi.x), Y(poi.z), 1.15 * S, 0, Math.PI * 2);
    c.fillStyle = '#fff6e4';
    c.fill();
    c.strokeStyle = '#15392f';
    c.lineWidth = 1.8;
    c.stroke();
    c.beginPath();
    c.arc(X(poi.x), Y(poi.z), 0.46 * S, 0, Math.PI * 2);
    c.fillStyle = '#2a9088';
    c.fill();
  }

  // ramka
  c.strokeStyle = 'rgba(10, 28, 22, 0.26)';
  c.lineWidth = 3;
  c.strokeRect(1.5, 1.5, W - 3, H - 3);
}

function drawMinimap(time) {
  if (!mmCtx || !game) return;
  if (lastMinimapDraw >= 0 && time - lastMinimapDraw < 1 / 30) return;
  lastMinimapDraw = time;

  const c = mmCtx;
  const W = mmCanvas.width;
  const H = mmCanvas.height;
  const S = W / (MAP_HALF * 2);
  const X = (x) => (x + MAP_HALF) * S;
  const Y = (z) => (z + MAP_HALF) * S;

  // statyczne tło (drogi, park, budynki) rysowane raz i buforowane
  if (!mmBgCanvas || mmBgCanvas.width !== W || mmBgCanvas.height !== H) {
    mmBgCanvas = document.createElement('canvas');
    mmBgCanvas.width = W;
    mmBgCanvas.height = H;
    buildMinimapBackground(mmBgCanvas.getContext('2d'), W, H, S, X, Y);
  }
  c.drawImage(mmBgCanvas, 0, 0);

  // cele aktywnych zleceń
  const pulse = 0.5 + 0.5 * Math.sin(time * 4.2);
  for (const job of game.activeJobs) {
    const tgt = game.targetForJob(job);
    const col = (JOB_STATES[job.state] || JOB_STATES.pickup).color;
    const tx = X(tgt.x);
    const ty = Y(tgt.z);
    const r = (1.9 + pulse * 0.9) * S;
    c.beginPath();
    c.arc(tx, ty, r + 1.5 * S, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(10, 28, 22, 0.5)';
    c.lineWidth = 4;
    c.stroke();
    c.beginPath();
    c.arc(tx, ty, r, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255, 255, 255, 0.22)';
    c.fill();
    c.strokeStyle = col;
    c.lineWidth = 3.2;
    c.stroke();
    c.beginPath();
    c.arc(tx, ty, 1.0 * S, 0, Math.PI * 2);
    c.fillStyle = col;
    c.fill();
  }

  // przechodnie
  for (const ped of game.npc.pedestrians) {
    const px = X(ped.x);
    const py = Y(ped.z);
    if (ped.kind === 'dog') {
      const danger = ped.alertActive;
      const r = (danger ? 1.35 + pulse * 0.45 : 1.05) * S;
      c.beginPath();
      c.arc(px, py, r + 1.5 * S, 0, Math.PI * 2);
      c.fillStyle = danger ? 'rgba(255, 80, 50, 0.3)' : 'rgba(255, 138, 69, 0.22)';
      c.fill();
      c.beginPath();
      c.arc(px, py, r, 0, Math.PI * 2);
      c.fillStyle = danger ? '#ff5a3c' : '#ff9a4c';
      c.fill();
      c.strokeStyle = '#fff3e3';
      c.lineWidth = 1.4;
      c.stroke();
    } else {
      c.beginPath();
      c.arc(px, py, 0.9 * S, 0, Math.PI * 2);
      c.fillStyle = '#7fe3cb';
      c.fill();
      c.strokeStyle = 'rgba(15, 44, 36, 0.65)';
      c.lineWidth = 1.2;
      c.stroke();
    }
  }

  // gracz — bursztynowa strzałka
  const p = game.player;
  const px = X(p.x);
  const py = Y(p.z);
  const fx = Math.sin(p.heading);
  const fz = Math.cos(p.heading);
  const sx = fz;
  const sz = -fx;
  const tipX = px + fx * 2.6 * S;
  const tipY = py + fz * 2.6 * S;
  const blX = px - fx * 1.45 * S - sx * 1.65 * S;
  const blY = py - fz * 1.45 * S - sz * 1.65 * S;
  const brX = px - fx * 1.45 * S + sx * 1.65 * S;
  const brY = py - fz * 1.45 * S + sz * 1.65 * S;
  c.beginPath();
  c.arc(px, py, 3.6 * S, 0, Math.PI * 2);
  c.fillStyle = 'rgba(239, 176, 74, 0.2)';
  c.fill();
  c.beginPath();
  c.moveTo(tipX, tipY);
  c.lineTo(blX, blY);
  c.lineTo(brX, brY);
  c.closePath();
  c.fillStyle = '#ffc45c';
  c.fill();
  c.strokeStyle = '#12362c';
  c.lineWidth = 2.4;
  c.lineJoin = 'round';
  c.stroke();
  c.beginPath();
  c.arc(px, py, 0.62 * S, 0, Math.PI * 2);
  c.fillStyle = '#12362c';
  c.fill();


}

// ─────────────────────────────────────────────────────────────
//  Menu, pomoc, zakładki
// ─────────────────────────────────────────────────────────────
function isSimPaused() {
  return !ui.started || ui.menuOpen || ui.helpOpen || ui.sheetOpen;
}

function clearInputs() {
  keys.clear();
  joyEnd();
  endDrag();
}

function openHelp() {
  ui.helpOpen = true;
  clearInputs();
  const modal = $('helpModal');
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeHelp() {
  if (!ui.helpOpen) return;
  ui.helpOpen = false;
  const modal = $('helpModal');
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function renderMenuStats() {
  if (!game) return;
  const s = game.state.stats;
  const dist = s.distance >= 1000 ? `${(s.distance / 1000).toFixed(2).replace('.', ',')} km` : `${Math.round(s.distance)} m`;
  const items = [
    ['Wykonane zlecenia', String(s.jobs)],
    ['Zarobione razem', formatPln(s.earned)],
    ['Posprzątane kupy', String(s.poopsCleaned)],
    ['Incydenty z psami', String(s.incidents)],
    ['Przebyty dystans', dist],
    ['Psy w pakiecie', `${game.pack.length} / ${game.capacity}`],
  ];
  $('menuStats').innerHTML = items.map(([k, v]) => `<div class="stat"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('');
}

function openMenu() {
  if (!game || !ui.started) return;
  clearInputs();
  if (ui.sheetOpen) closeSheet();
  ui.menuOpen = true;
  disarmReset();
  renderMenuStats();
  updateSoundUI();
  const modal = $('menuModal');
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
  if (!ui.menuOpen) return;
  ui.menuOpen = false;
  disarmReset();
  const modal = $('menuModal');
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

function setTab(tab) {
  ui.activeTab = tab === 'upgrades' ? 'upgrades' : 'jobs';
  document.querySelectorAll('.tab').forEach((btn) => {
    const on = btn.dataset.tab === ui.activeTab;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  $('pane-jobs').hidden = ui.activeTab !== 'jobs';
  $('pane-upgrades').hidden = ui.activeTab !== 'upgrades';
  $('sheetTitle').textContent = ui.activeTab === 'jobs' ? 'Zlecenia' : 'Ulepszenia';
  updateNavActive();
}

function updateNavActive() {
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', ui.sheetOpen && btn.dataset.tab === ui.activeTab);
  });
}

function openSheet(tab) {
  if (tab) setTab(tab);
  clearInputs();
  ui.sheetOpen = true;
  document.body.classList.add('sheet-open');
  updateNavActive();
}

function closeSheet() {
  if (!ui.sheetOpen) return;
  ui.sheetOpen = false;
  document.body.classList.remove('sheet-open');
  updateNavActive();
}

function handleNav(tab) {
  if (ui.sheetOpen && ui.activeTab === tab) closeSheet();
  else openSheet(tab);
}

function updateSoundUI() {
  if (!game) return;
  const on = game.soundOn;
  const btn = $('btnSound');
  btn.innerHTML = on ? ICONS.soundOn : ICONS.soundOff;
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  btn.title = on ? 'Wycisz dźwięk' : 'Włącz dźwięk';
  const mb = $('menuSoundBtn');
  if (mb) mb.textContent = `Dźwięk: ${on ? 'włączony' : 'wyłączony'}`;
}

function toggleSound() {
  if (!game) return;
  game.setSound(!game.soundOn);
  updateSoundUI();
  if (game.soundOn && audio) {
    audio.unlock();
    audio.click();
  }
  showToast(game.soundOn ? 'Dźwięk włączony.' : 'Dźwięk wyłączony.', 'info');
}

function disarmReset() {
  ui.resetArmed = false;
  if (ui.resetTimer) {
    window.clearTimeout(ui.resetTimer);
    ui.resetTimer = 0;
  }
  const btn = $('btnReset');
  if (btn) {
    btn.classList.remove('confirm');
    btn.textContent = 'Rozpocznij od nowa';
  }
}

function armReset() {
  const btn = $('btnReset');
  if (!btn || !game) return;
  if (!ui.resetArmed) {
    ui.resetArmed = true;
    btn.classList.add('confirm');
    btn.textContent = 'Kliknij ponownie, aby skasować postęp';
    if (ui.resetTimer) window.clearTimeout(ui.resetTimer);
    ui.resetTimer = window.setTimeout(disarmReset, 4500);
  } else {
    game.resetProgress();
    window.location.reload();
  }
}

function startGame() {
  if (ui.started || !game) return;
  ui.started = true;
  document.body.classList.add('started');
  const start = $('startOverlay');
  start.classList.add('hidden');
  start.setAttribute('aria-hidden', 'true');
  if (audio) {
    audio.unlock();
    if (game.soundOn) audio.accept();
  }
  if (ui.sheetOpen) closeSheet();
  syncUI(true);
  window.setTimeout(() => {
    showToast('Wybierz ogłoszenie w panelu „Zlecenia” i idź do domu sąsiada oznaczonego żółtym znacznikiem.', 'info');
  }, 700);
  window.setTimeout(() => {
    if (!ui.started) return;
    if (isTouch) showToast('Lewy drążek służy do ruchu, a przeciąganie ekranu obraca kamerę.', 'info');
    else showToast('Wskazówka: trzymaj W, aby iść przed siebie — kamera po chwili podąży za Tobą.', 'info');
  }, 5600);
}

function triggerInteract() {
  if (!game || isSimPaused()) return;
  if (game.interact()) syncUI(true);
}

// ─────────────────────────────────────────────────────────────
//  Wejście: klawiatura, mysz, dotyk
// ─────────────────────────────────────────────────────────────
const keys = new Set();
const MOVE_CODES = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
const joy = { active: false, id: null, x: 0, y: 0, cx: 0, cy: 0, radius: 38 };
const camDrag = { active: false, id: null, lastX: 0, lastY: 0 };
let joyEl = null;
let knobEl = null;
let canvasEl = null;

function joyStart(e) {
  if (!joyEl || joy.active) return;
  e.preventDefault();
  joy.active = true;
  joy.id = e.pointerId;
  const r = joyEl.getBoundingClientRect();
  joy.cx = r.left + r.width / 2;
  joy.cy = r.top + r.height / 2;
  joy.radius = r.width * 0.31;
  try { joyEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  joyEl.classList.add('active');
  joyMove(e);
}

function joyMove(e) {
  if (!joy.active || e.pointerId !== joy.id) return;
  e.preventDefault();
  let dx = e.clientX - joy.cx;
  let dy = e.clientY - joy.cy;
  const len = Math.hypot(dx, dy);
  const maxV = joy.radius;
  if (len > maxV) {
    dx = (dx / len) * maxV;
    dy = (dy / len) * maxV;
  }
  if (knobEl) knobEl.style.transform = `translate(-50%, -50%) translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  const nx = dx / maxV;
  const ny = -dy / maxV;
  const mag = Math.hypot(nx, ny);
  const dead = 0.14;
  if (mag < dead) {
    joy.x = 0;
    joy.y = 0;
  } else {
    const scaled = Math.min(1, (mag - dead) / (1 - dead));
    joy.x = (nx / mag) * scaled;
    joy.y = (ny / mag) * scaled;
  }
}

function joyEnd(e) {
  if (!joy.active) return;
  if (e && e.pointerId !== undefined && e.pointerId !== joy.id) return;
  joy.active = false;
  joy.id = null;
  joy.x = 0;
  joy.y = 0;
  if (joyEl) joyEl.classList.remove('active');
  if (knobEl) knobEl.style.transform = 'translate(-50%, -50%)';
}

function endDrag(e) {
  if (!camDrag.active) return;
  if (e && e.pointerId !== undefined && e.pointerId !== camDrag.id) return;
  camDrag.active = false;
  camDrag.id = null;
  if (canvasEl) canvasEl.classList.remove('dragging');
}

function syncInput() {
  if (!game) return;
  if (isSimPaused()) {
    game.input.x = 0;
    game.input.y = 0;
    return;
  }
  let x = 0;
  let y = 0;
  if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) y += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) y -= 1;
  if (joy.x !== 0 || joy.y !== 0) {
    x = joy.x;
    y = joy.y;
  }
  const mag = Math.hypot(x, y);
  if (mag > 1) {
    x /= mag;
    y /= mag;
  }
  game.input.x = x;
  game.input.y = y;
}

function onKeyDown(e) {
  const tgt = e.target;
  if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.isContentEditable)) return;

  if (MOVE_CODES.has(e.code)) {
    if (ui.started && !ui.menuOpen && !ui.helpOpen && !ui.sheetOpen) {
      keys.add(e.code);
      e.preventDefault();
    }
    return;
  }
  if (e.repeat) return;
  if (e.code === 'Escape') {
    if (ui.helpOpen) { e.preventDefault(); closeHelp(); }
    else if (ui.menuOpen) { e.preventDefault(); closeMenu(); }
    else if (ui.sheetOpen) { e.preventDefault(); closeSheet(); }
    else if (ui.started) { e.preventDefault(); openMenu(); }
    return;
  }
  const onControl = tgt && (tgt.tagName === 'BUTTON' || tgt.tagName === 'A' || tgt.getAttribute?.('role') === 'tab');
  if (e.code === 'KeyE' || (e.code === 'Space' && !onControl)) {
    if (ui.started && !ui.menuOpen && !ui.helpOpen && !ui.sheetOpen) {
      e.preventDefault();
      triggerInteract();
    }
  }
}

function onKeyUp(e) {
  keys.delete(e.code);
}

function onCanvasPointerDown(e) {
  if (!ui.started || ui.menuOpen || ui.helpOpen || ui.sheetOpen) return;
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  if (camDrag.active) return;
  camDrag.active = true;
  camDrag.id = e.pointerId;
  camDrag.lastX = e.clientX;
  camDrag.lastY = e.clientY;
  if (canvasEl) {
    canvasEl.classList.add('dragging');
    try { canvasEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }
}

function onCanvasPointerMove(e) {
  if (!camDrag.active || e.pointerId !== camDrag.id) return;
  const dx = e.clientX - camDrag.lastX;
  const dy = e.clientY - camDrag.lastY;
  camDrag.lastX = e.clientX;
  camDrag.lastY = e.clientY;
  if (game && !isSimPaused()) {
    const sens = e.pointerType === 'touch' ? 1.2 : 1;
    game.rotateCamera(dx * sens, dy * sens);
  }
}

function wireUI() {
  canvasEl = $('scene');
  joyEl = $('joystick');
  knobEl = $('joyKnob');

  $('btnHelp').innerHTML = ICONS.help;
  $('btnMenu').innerHTML = ICONS.menu;

  // start / pomoc / menu
  $('btnStart').addEventListener('click', startGame);
  $('btnStartHelp').addEventListener('click', openHelp);
  $('btnHelp').addEventListener('click', () => {
    if (audio) audio.click();
    openHelp();
  });
  $('btnMenu').addEventListener('click', () => {
    if (audio) audio.click();
    openMenu();
  });
  $('btnSound').addEventListener('click', toggleSound);
  $('menuSoundBtn').addEventListener('click', toggleSound);
  $('menuHelpBtn').addEventListener('click', openHelp);
  $('btnReset').addEventListener('click', armReset);
  document.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', () => {
      const which = el.dataset.close;
      if (which === 'help') closeHelp();
      else if (which === 'menu') closeMenu();
    });
  });

  // zakładki i arkusz mobilny
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (audio) audio.click();
      setTab(btn.dataset.tab);
    });
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (audio) audio.click();
      handleNav(btn.dataset.tab);
    });
  });
  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetBackdrop').addEventListener('click', closeSheet);

  // listy: delegacja zdarzeń
  $('adsList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accept]');
    if (!btn || btn.disabled || !game) return;
    const res = game.acceptAd(btn.dataset.accept);
    if (res && res.ok) syncUI(true);
  });
  $('upgradesList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-upgrade]');
    if (!btn || btn.disabled || !game) return;
    const res = game.buyUpgrade(btn.dataset.upgrade);
    if (res && !res.ok && res.message) showToast(res.message, 'warn');
    syncUI(true);
  });

  // interakcja
  $('prompt').addEventListener('click', triggerInteract);
  $('btnInteractTouch').addEventListener('click', (e) => {
    e.preventDefault();
    triggerInteract();
  });

  // klawiatura
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => {
    keys.clear();
    joyEnd();
    endDrag();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      keys.clear();
      joyEnd();
      endDrag();
    }
  });

  // kamera: mysz i dotyk na scenie 3D
  canvasEl.addEventListener('pointerdown', onCanvasPointerDown);
  canvasEl.addEventListener('pointermove', onCanvasPointerMove);
  canvasEl.addEventListener('pointerup', endDrag);
  canvasEl.addEventListener('pointercancel', endDrag);
  canvasEl.addEventListener('lostpointercapture', endDrag);
  canvasEl.addEventListener('wheel', (e) => {
    if (game && !isSimPaused()) {
      e.preventDefault();
      game.zoomCamera(e.deltaY);
    }
  }, { passive: false });
  canvasEl.addEventListener('contextmenu', (e) => e.preventDefault());

  // joystick
  if (joyEl) {
    joyEl.addEventListener('pointerdown', joyStart);
    joyEl.addEventListener('pointermove', joyMove);
    joyEl.addEventListener('pointerup', joyEnd);
    joyEl.addEventListener('pointercancel', joyEnd);
    joyEl.addEventListener('lostpointercapture', joyEnd);
  }

  setTab('jobs');
}

// ─────────────────────────────────────────────────────────────
//  Rozmiar okna i pętla gry
// ─────────────────────────────────────────────────────────────
// ── Adaptacyjna jakość (płynność na słabszych GPU / telefonach) ──
const maxPixelRatio = () => Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
const MIN_PX_SCALE = 0.65;
let pxScale = 1;
let shadowEvery = 1;
let frameIndex = 0;
let perfWindowTime = 0;
let perfWindowFrames = 0;
let perfBadWindows = 0;
let perfGoodWindows = 0;

function applyRenderScale() {
  if (!renderer) return;
  renderer.setPixelRatio(Math.max(0.75, maxPixelRatio() * pxScale));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
}

function tuneQuality(frameDt, paused) {
  if (!renderer || paused || document.hidden) return;
  perfWindowTime += frameDt;
  perfWindowFrames += 1;
  if (perfWindowTime < 1.2) return;
  const avg = perfWindowTime / perfWindowFrames;
  perfWindowTime = 0;
  perfWindowFrames = 0;
  if (avg > 0.027) {
    // za mało klatek: najpierw rzadsza aktualizacja cieni, potem skala renderu
    perfGoodWindows = 0;
    perfBadWindows += 1;
    if (perfBadWindows < 2) return;
    perfBadWindows = 0;
    if (shadowEvery === 1 && pxScale <= 0.9) {
      shadowEvery = 2;
    } else if (pxScale > MIN_PX_SCALE) {
      pxScale = Math.max(MIN_PX_SCALE, pxScale - 0.15);
      applyRenderScale();
    } else if (shadowEvery === 1) {
      shadowEvery = 2;
    }
  } else if (avg < 0.0175) {
    perfBadWindows = 0;
    perfGoodWindows += 1;
    if (perfGoodWindows < 4) return;
    perfGoodWindows = 0;
    if (shadowEvery > 1) shadowEvery = 1;
    else if (pxScale < 1) {
      pxScale = Math.min(1, pxScale + 0.1);
      applyRenderScale();
    }
  }
}

function onResize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  applyRenderScale();
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  if (w > 920 && ui.sheetOpen) closeSheet();
}

let lastFrame = performance.now();

function frame(now) {
  if (!ui.frozen) requestAnimationFrame(frame);
  if (!game) return;
  const rawDt = Math.max(0.001, (now - lastFrame) / 1000);
  const dt = Math.min(0.05, rawDt);
  lastFrame = now;
  const t = now / 1000;
  const paused = isSimPaused();

  if (shadowEvery > 1) {
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = (frameIndex % shadowEvery) === 0;
  } else if (!renderer.shadowMap.autoUpdate) {
    renderer.shadowMap.autoUpdate = true;
  }
  frameIndex += 1;

  syncInput();
  game.update(dt, t, paused);
  renderer.render(scene, camera);
  tuneQuality(Math.min(rawDt, 0.1), paused);

  syncUI();
  updatePromptUI();
  updateWarningUI();
  updateFloats(now);
  drawMinimap(t);
}

// Deterministyczne kroczenie symulacji (diagnostyka, testy E2E, tryb oszczędzania baterii)
function stepSim(seconds = 1 / 60, opts = {}) {
  if (!game) return;
  const { render = true, paused = false, update = true } = opts;
  const steps = Math.max(1, Math.round(seconds * 60));
  const base = performance.now();
  for (let i = 0; i < steps; i++) {
    if (update) {
      const t = (base + (i * 1000) / 60) / 1000;
      syncInput();
      game.update(1 / 60, t, paused);
    }
  }
  if (render) {
    if (!renderer.shadowMap.autoUpdate) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
  }
  syncUI();
  updatePromptUI();
  updateWarningUI();
  updateFloats(performance.now());
  drawMinimap(performance.now() / 1000);
}

// ─────────────────────────────────────────────────────────────
//  Start aplikacji
// ─────────────────────────────────────────────────────────────
async function boot() {
  hydrateIcons();
  setProgress(0.02, 'Przygotowanie sceny…');
  await fontsReady();

  try {
    renderer = new THREE.WebGLRenderer({
      canvas: $('scene'),
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    showFatal(err);
    return;
  }
  applyRenderScale();
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 420);

  setProgress(0.06, 'Wczytywanie tekstur PBR…');
  const assets = await loadAssets(renderer, (p) => setProgress(0.06 + p * 0.56, 'Wczytywanie tekstur PBR…'));

  setProgress(0.64, 'Budowanie terenu i ulic…');
  await nextFrame();
  ctx = createContext(scene, renderer, assets);
  // na telefonach wystarczy mniejsza mapa cieni (oszczędność pamięci i pasma)
  if (ctx.sun && ctx.sun.shadow) {
    const sm = isTouch ? 1024 : 2048;
    ctx.sun.shadow.mapSize.set(sm, sm);
  }
  const terrain = buildTerrain(ctx);

  setProgress(0.7, 'Wlewanie wody do fontanny i stawu…');
  await nextFrame();
  const water = buildWater(ctx);

  setProgress(0.76, 'Budowanie domów sąsiadów…');
  await nextFrame();
  const houses = buildHouses(ctx);

  setProgress(0.83, 'Otwieranie sklepu Psi Raj…');
  await nextFrame();
  buildShop(ctx);

  setProgress(0.89, 'Sadzenie drzew i kwiatów w parku…');
  await nextFrame();
  buildParkLife(ctx, terrain.PLAZA, water.FOUNTAIN);

  setProgress(0.92, 'Optymalizacja osiedla…');
  await nextFrame();
  const batchStats = batchStaticWorld(scene);

  setProgress(0.95, 'Sprowadzanie przechodniów i samochodów…');
  await nextFrame();
  audio = new GameAudio(true);
  game = new Game({ scene, camera, ctx, houses, water, audio });
  game.onToast = showToast;
  game.onFloat = addFloat;
  game.onInteractionChange = () => { ui.lastPromptKey = '__force__'; };

  // uchwyt diagnostyczny (konsola przeglądarki, testy E2E)
  window.__lapa = {
    game, renderer, scene, camera, ctx, audio, ui, world: { terrain, water }, batchStats,
    freeze() { ui.frozen = true; },
    resume() { ui.frozen = false; lastFrame = performance.now(); requestAnimationFrame(frame); },
    step(seconds = 1 / 60, opts = {}) { stepSim(seconds, opts); },
    get quality() { return { pxScale, shadowEvery, pixelRatio: renderer.getPixelRatio() }; },
  };

  wireUI();
  syncUI(true);
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => window.setTimeout(onResize, 220));
  onResize();

  setProgress(1, 'Gotowe!');
  // pierwsza klatka pod overlayem, aby scena była gotowa przed startem
  game.update(0.016, performance.now() / 1000, true);
  renderer.render(scene, camera);
  drawMinimap(performance.now() / 1000);
  await new Promise((resolve) => window.setTimeout(resolve, 260));

  const loading = $('loadingOverlay');
  loading.classList.add('hidden');
  loading.setAttribute('aria-hidden', 'true');
  const start = $('startOverlay');
  start.classList.remove('hidden');
  start.setAttribute('aria-hidden', 'false');

  lastFrame = performance.now();
  requestAnimationFrame(frame);
}

boot().catch(showFatal);
