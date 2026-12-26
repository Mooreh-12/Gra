import * as THREE from 'three';
import {
  WORLD, POIS, NEIGHBORS, BREEDS, DOG_NAMES, TEMPERAMENTS, UPGRADES, UPGRADE_DEFAULTS,
  economy, formatPln, packLabel, dogAcc, dogPast,
} from './config.js';
import {
  createHuman, updateHumanRig, createDogMesh, updateDogRig, Leash,
} from './characters.js';
import { canvasTexture, makeRng } from './assets.js';
import { resolveCollisions } from './world/core.js';
import { createTraffic } from './cars.js';
import { createPedestrians } from './pedestrians.js';

const SAVE_KEY = 'lapa-w-lape-save-v1';
const GROUND_Y = 0.075;

const STATE_COLORS = {
  pickup: '#efb04a',
  walk: '#39a99a',
  return: '#63aa62',
};

const DOG_SLOTS = [
  { x: -0.78, back: 0.42 },
  { x: 0.78, back: 0.42 },
  { x: -1.28, back: 1.15 },
  { x: 1.28, back: 1.15 },
];

// ─────────────────────────────────────────────────────────────
//  Pomocnicze
// ─────────────────────────────────────────────────────────────
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function damp(cur, target, rate, dt) { return cur + (target - cur) * (1 - Math.exp(-rate * dt)); }
function angleLerp(cur, target, rate, dt) {
  const d = Math.atan2(Math.sin(target - cur), Math.cos(target - cur));
  return cur + d * (1 - Math.exp(-rate * dt));
}

function loadState() {
  const base = {
    v: 1,
    cash: economy.startCash,
    upgrades: { ...UPGRADE_DEFAULTS },
    stats: { jobs: 0, earned: 0, spent: 0, poopsCleaned: 0, incidents: 0, distance: 0 },
    sound: true,
    discovered: [],
  };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return base;
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return base;
    base.cash = Number.isFinite(data.cash) ? Math.max(0, Math.round(data.cash)) : base.cash;
    base.sound = data.sound !== false;
    base.discovered = Array.isArray(data.discovered) ? data.discovered.filter((x) => typeof x === 'string') : [];
    for (const def of UPGRADES) {
      const lvl = data.upgrades?.[def.id];
      base.upgrades[def.id] = Number.isFinite(lvl) ? clamp(Math.floor(lvl), 0, def.costs.length) : 0;
    }
    for (const k of Object.keys(base.stats)) {
      if (Number.isFinite(data.stats?.[k])) base.stats[k] = data.stats[k];
    }
    return base;
  } catch (err) {
    return base;
  }
}

function writeSave(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (err) { /* prywatny tryb / brak miejsca */ }
}

function drawPaw(ctx, cx, cy, s, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 11 * s, 21 * s, 17 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  for (const [ox, oy, r] of [[-24, -10, 9], [-9, -23, 9.5], [9, -23, 9.5], [24, -10, 9]]) {
    ctx.beginPath();
    ctx.ellipse(cx + ox * s, cy + oy * s, r * s, r * 1.28 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function makeMarkerLabel(title, sub, accent) {
  return canvasTexture(512, 160, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    ctx.roundRect(6, 6, w - 12, h - 12, 34);
    ctx.fillStyle = 'rgba(15, 36, 30, 0.93)';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.stroke();
    // medalion z łapą
    ctx.beginPath();
    ctx.arc(72, 80, 44, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    drawPaw(ctx, 72, 78, 1.05, '#15392f');
    // tekst
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    let size = 38;
    ctx.font = `700 ${size}px "Fraunces Variable", Georgia, serif`;
    while (ctx.measureText(title).width > 348 && size > 24) {
      size -= 2;
      ctx.font = `700 ${size}px "Fraunces Variable", Georgia, serif`;
    }
    ctx.fillStyle = '#fbf4e4';
    ctx.fillText(title, 132, 64);
    ctx.font = '600 22px "Manrope Variable", Arial, sans-serif';
    ctx.fillStyle = 'rgba(251, 244, 228, 0.78)';
    ctx.fillText(sub, 133, 107, 352);
  });
}

let stinkTexture = null;
function getStinkTexture() {
  if (stinkTexture) return stinkTexture;
  stinkTexture = canvasTexture(96, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    const strands = [[26, '#9bd06c'], [48, '#e9f5c9'], [70, '#9bd06c']];
    for (let i = 0; i < strands.length; i++) {
      const [x, col] = strands[i];
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x, h - 8);
      ctx.bezierCurveTo(x - 14, h * 0.72, x + 14, h * 0.5, x, h * 0.28);
      ctx.bezierCurveTo(x - 10, h * 0.14, x + 8, h * 0.06, x + 2, 4);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
  return stinkTexture;
}

class Game {
  constructor({ scene, camera, ctx, houses, housesWorld, water, audio }) {
    this.scene = scene;
    this.camera = camera;
    this.ctx = ctx;
    this.colliders = ctx.colliders;
    this.audio = audio;
    this.water = water;
    this.houses = houses;
    this.housePickups = houses.map((h) => ({ x: h.pickup.x, z: h.pickup.z }));
    this.rng = makeRng(20251226);

    this.state = loadState();
    this.soundOn = this.state.sound !== false;
    if (audio) audio.setEnabled(this.soundOn);

    // callbacki podpinane przez UI
    this.onToast = null;
    this.onFloat = null;
    this.onInteractionChange = null;

    this.simTime = 0;
    this.uiVersion = 0;
    this.adSeq = 0;
    this.jobSeq = 0;
    this.poopSeq = 0;
    this.activeJobs = [];
    this.ads = [];
    this.pack = [];
    this.waitingDogs = new Map();
    this.poops = [];
    this.interaction = null;
    this.nearPoop = null;
    this.warning = { active: false, level: 0, distance: 0 };
    this.incidentFlash = 0;
    this.incidentLock = -10;
    this.discovered = new Set(this.state.discovered);
    this._poopHintShown = false;
    this._tmpPos = { x: 0, z: 0 };
    this._tmpV = new THREE.Vector3();

    // ── gracz ────────────────────────────────────────────────
    const start = WORLD.start;
    const rig = createHuman({
      jacket: '#e2a13a', pants: '#27364c', beanie: '#1e6a70', pom: '#f3e4c6',
      shoes: '#7b593c', sole: '#ece3d2', hasBackpack: true, backpack: '#35473c',
      skin: '#d7a37d', hair: '#3a2a20',
    });
    this.scene.add(rig.root);
    this.player = {
      x: start.x, z: start.z, heading: start.heading, speed: 0,
      rig, bend: 0, cleanTimer: 0, moving: false,
    };
    rig.root.position.set(this.player.x, GROUND_Y, this.player.z);
    rig.root.rotation.y = this.player.heading;

    this.input = { x: 0, y: 0 };
    this.cam = {
      yaw: 0, pitch: 0.34, dist: 6.3, lastInput: -10, obstruct: 1,
      target: new THREE.Vector3(this.player.x, 1.34, this.player.z),
    };

    // ── zasoby znaczników i odchodów ──────────────────────────
    this.markerGeos = {
      ring: new THREE.RingGeometry(1.16, 1.42, 48),
      inner: new THREE.RingGeometry(0.56, 0.65, 40),
      disc: new THREE.CircleGeometry(1.12, 40),
      beam: new THREE.CylinderGeometry(0.42, 0.74, 5.6, 22, 1, true),
    };
    this.poopAssets = {
      blob: new THREE.SphereGeometry(1, 14, 10),
      mat: new THREE.MeshStandardMaterial({ color: 0x5a3a24, roughness: 0.62, metalness: 0.02, envMapIntensity: 0.45 }),
      mat2: new THREE.MeshStandardMaterial({ color: 0x6e482d, roughness: 0.58, metalness: 0.02, envMapIntensity: 0.5 }),
      shadowGeo: new THREE.CircleGeometry(0.22, 18),
      shadowMat: new THREE.MeshBasicMaterial({ color: 0x1a241c, transparent: true, opacity: 0.24, depthWrite: false }),
      ringGeo: new THREE.RingGeometry(0.42, 0.53, 28),
      ringMat: new THREE.MeshBasicMaterial({ color: 0xffd36b, transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide }),
      stinkMat: new THREE.SpriteMaterial({ map: getStinkTexture(), transparent: true, opacity: 0.72, depthWrite: false }),
    };

    // ── przechodnie i ruch uliczny ────────────────────────────
    this.npc = createPedestrians(ctx, {
      getPlayer: () => this.player,
      getHasDogs: () => this.pack.length > 0,
      onIncident: (walker, distance) => this.handleIncident(walker, distance),
      onGreet: () => { if (this.audio) this.audio.greet(); },
    });
    this.traffic = createTraffic(ctx, {
      getPlayer: () => this.player,
      getPedestrians: () => this.npc.pedestrians,
      onHorn: () => { if (this.audio) this.audio.horn(); },
    });

    // ── pierwsze ogłoszenia ───────────────────────────────────
    this.refreshAds();
    this.updateCamera(0.016, 1);
  }

  get capacity() {
    return 2 + (this.state.upgrades.capacity ?? 0);
  }

  // ── zapis / dźwięk ─────────────────────────────────────────
  save() {
    this.state.discovered = [...this.discovered];
    writeSave(this.state);
  }

  setSound(on) {
    this.soundOn = !!on;
    this.state.sound = this.soundOn;
    if (this.audio) this.audio.setEnabled(this.soundOn);
    this.save();
  }

  resetProgress() {
    try { localStorage.removeItem(SAVE_KEY); } catch (err) { /* ignore */ }
  }

  // ── wypłata / zlecenia ─────────────────────────────────────
  payoutInfo(job) {
    const up = this.state.upgrades;
    const packCount = Math.max(1, this.pack.length);
    const packBonus = 1 + economy.packBonusPerDog * Math.max(0, packCount - 1);
    const marketing = 1 + 0.12 * up.marketing;
    const gross = job.basePay * packBonus * marketing;
    let leftovers = 0;
    for (const p of this.poops) {
      if (p.ownerJobId === job.id) leftovers += 1;
    }
    const penaltyRate = Math.min(0.6, economy.incidentPenalty * (job.incidents + leftovers));
    return {
      gross: Math.round(gross),
      leftovers,
      penaltyRate,
      payout: Math.max(0, Math.round(gross * (1 - penaltyRate))),
      packBonus,
      marketing,
      packCount,
    };
  }

  makeAd(usedOwners, usedDogs) {
    const rng = this.rng;
    const freeOwners = NEIGHBORS.filter((n) => !usedOwners.has(n.id));
    const owner = (freeOwners.length ? freeOwners : NEIGHBORS)[Math.floor(rng() * (freeOwners.length || NEIGHBORS.length))];
    let breed, name, temperament, key, tries = 0;
    do {
      breed = BREEDS[Math.floor(rng() * BREEDS.length)];
      name = DOG_NAMES[Math.floor(rng() * DOG_NAMES.length)];
      temperament = TEMPERAMENTS[Math.floor(rng() * TEMPERAMENTS.length)];
      key = name;
      tries += 1;
    } while (usedDogs.has(key) && tries < 40);
    usedDogs.add(key);
    const poi = POIS[Math.floor(rng() * POIS.length)];
    const pickup = this.housePickups[owner.id];
    const dist = Math.hypot(poi.x - pickup.x, poi.z - pickup.z);
    const basePay = Math.max(14, Math.round((12 + dist * 0.34 + breed.size * 4) / 2) * 2);
    return {
      id: `ad${++this.adSeq}`, owner, ownerIndex: owner.id,
      dog: { name, breed, temperament }, poi, dist: Math.round(dist), basePay,
      seed: 1 + Math.floor(rng() * 99999), accepted: false,
    };
  }

  refreshAds() {
    const usedOwners = new Set();
    const usedDogs = new Set();
    for (const job of this.activeJobs) {
      usedOwners.add(job.ownerIndex);
      usedDogs.add(job.dog.name);
    }
    this.ads = this.ads.filter((a) => !a.accepted);
    for (const ad of this.ads) {
      usedOwners.add(ad.ownerIndex);
      usedDogs.add(ad.dog.name);
    }
    while (this.ads.length < economy.maxAds) {
      const ad = this.makeAd(usedOwners, usedDogs);
      this.ads.push(ad);
      usedOwners.add(ad.ownerIndex);
    }
  }

  acceptAd(adId) {
    const ad = this.ads.find((a) => a.id === adId && !a.accepted);
    if (!ad) return { ok: false, reason: 'missing', message: 'To ogłoszenie nie jest już aktualne.' };
    if (this.activeJobs.length >= this.capacity) {
      if (this.audio) this.audio.deny();
      const msg = `Twój pakiet jest pełny (${this.activeJobs.length}/${this.capacity}). Odprowadź psa albo kup dodatkową smycz.`;
      this.onToast?.(msg, 'warn');
      return { ok: false, reason: 'full', message: msg };
    }
    ad.accepted = true;
    const job = {
      id: `job${++this.jobSeq}`, adId: ad.id,
      owner: ad.owner, ownerIndex: ad.ownerIndex, dog: ad.dog, poi: ad.poi,
      basePay: ad.basePay, seed: ad.seed, dist: ad.dist,
      state: 'pickup', incidents: 0, cleaned: 0, pickedUp: false,
      markerState: null, marker: null, mapColorState: null,
      acceptedAt: this.simTime,
    };
    this.activeJobs.push(job);
    this.spawnWaitingDog(job);
    this.syncMarkers();
    this.refreshAds();
    this.uiVersion += 1;
    if (this.audio) this.audio.accept();
    this.onToast?.(
      `Przyjęto zlecenie: ${job.dog.name} (${job.dog.breed.name}). Odbierz psa od ${job.owner.gen ?? job.owner.short}, dom nr ${job.owner.houseNo}.`,
      'good',
    );
    this.save();
    return { ok: true, job };
  }

  buyUpgrade(id) {
    const def = UPGRADES.find((u) => u.id === id);
    if (!def) return { ok: false, reason: 'missing' };
    const lvl = this.state.upgrades[id] ?? 0;
    if (lvl >= def.costs.length) return { ok: false, reason: 'max' };
    const cost = def.costs[lvl];
    if (this.state.cash < cost) {
      if (this.audio) this.audio.deny();
      return { ok: false, reason: 'cash', message: `Brakuje ${formatPln(cost - this.state.cash)} na „${def.name}”.` };
    }
    this.state.cash -= cost;
    this.state.upgrades[id] = lvl + 1;
    this.state.stats.spent += cost;
    this.uiVersion += 1;
    if (this.audio) this.audio.upgrade();
    const extra = id === 'capacity' ? ` Możesz teraz prowadzić ${packLabel(this.capacity)} naraz.` : '';
    this.onToast?.(`${def.name}: poziom ${lvl + 1}. ${def.effect}.${extra}`, 'good');
    this.save();
    return { ok: true, level: lvl + 1, cost };
  }

  // ── znaczniki zleceń ───────────────────────────────────────
  createMarker() {
    const g = new THREE.Group();
    g.visible = false;
    this.scene.add(g);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false });
    const discMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false });
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(this.markerGeos.ring, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.13;
    ring.renderOrder = 3;
    g.add(ring);
    const inner = new THREE.Mesh(this.markerGeos.inner, ringMat);
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.135;
    inner.renderOrder = 3;
    g.add(inner);
    const disc = new THREE.Mesh(this.markerGeos.disc, discMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.115;
    disc.renderOrder = 2;
    g.add(disc);
    const beam = new THREE.Mesh(this.markerGeos.beam, beamMat);
    beam.position.y = 3.0;
    beam.renderOrder = 4;
    g.add(beam);
    const spriteMat = new THREE.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.y = 3.55;
    sprite.scale.set(3.3, 1.03, 1);
    sprite.renderOrder = 40;
    g.add(sprite);
    return { group: g, ring, inner, disc, beam, sprite, ringMat, discMat, beamMat, spriteMat, colorState: null };
  }

  ensureMarker(job) {
    if (!job.marker) job.marker = this.createMarker();
    if (job.markerState === job.state) return;
    job.markerState = job.state;
    const m = job.marker;
    const accent = STATE_COLORS[job.state];
    const col = new THREE.Color(accent);
    m.ringMat.color.copy(col);
    m.discMat.color.copy(col);
    m.beamMat.color.copy(col);
    let title, sub;
    if (job.state === 'pickup') {
      title = `Odbiór: ${job.dog.name}`;
      sub = `${job.owner.short} • dom nr ${job.owner.houseNo}`;
    } else if (job.state === 'walk') {
      title = `Cel: ${job.poi.name}`;
      sub = `${job.dog.name} • ${job.dog.breed.name}`;
    } else {
      title = `Odprowadzenie: ${job.dog.name}`;
      sub = `${job.owner.short} • dom nr ${job.owner.houseNo}`;
    }
    const tex = makeMarkerLabel(title, sub, accent);
    if (m.spriteMat.map) m.spriteMat.map.dispose();
    m.spriteMat.map = tex;
    m.spriteMat.needsUpdate = true;
    const scale = job.state === 'walk' ? 1.18 : 1;
    m.ring.userData.baseScale = scale;
    m.inner.userData.baseScale = scale;
  }

  syncMarkers() {
    const ids = new Set(this.activeJobs.map((j) => j.id));
    for (const job of this.activeJobs) this.ensureMarker(job);
    for (const job of [...this._markerCleanup ?? []]) {
      if (!ids.has(job.id) && job.marker) this.disposeMarker(job);
    }
    this._markerCleanup = [];
  }

  disposeMarker(job) {
    const m = job.marker;
    if (!m) return;
    this.scene.remove(m.group);
    m.ringMat.dispose();
    m.discMat.dispose();
    m.beamMat.dispose();
    if (m.spriteMat.map) m.spriteMat.map.dispose();
    m.spriteMat.dispose();
    job.marker = null;
  }

  targetForJob(job) {
    if (job.state === 'walk') return { x: job.poi.x, z: job.poi.z, radius: job.poi.radius };
    const pickup = this.housePickups[job.ownerIndex];
    return { x: pickup.x, z: pickup.z, radius: 2.35 };
  }

  updateMarkers(time) {
    for (const job of this.activeJobs) {
      const m = job.marker;
      if (!m) continue;
      const tgt = this.targetForJob(job);
      m.group.visible = true;
      m.group.position.set(tgt.x, 0, tgt.z);
      const base = m.ring.userData.baseScale ?? 1;
      const pulse = (1 + Math.sin(time * 3.1 + job.seed) * 0.055) * base;
      m.ring.scale.set(pulse, pulse, 1);
      m.inner.scale.setScalar(1 + Math.sin(time * 3.1 + job.seed + 1.2) * 0.12);
      m.inner.rotation.z = time * 0.55;
      m.beam.rotation.y = time * 0.4;
      m.beamMat.opacity = 0.12 + Math.sin(time * 2.7 + job.seed) * 0.035;
      m.sprite.position.y = 3.55 + Math.sin(time * 2.1 + job.seed) * 0.08;
    }
  }

  // ── psy: oczekujące i w pakiecie ──────────────────────────
  spawnWaitingDog(job) {
    const pickup = this.housePickups[job.ownerIndex];
    const x = pickup.x + 0.52;
    const z = pickup.z - 0.38;
    const rig = createDogMesh(job.dog.breed, { seed: job.seed, headTilt: job.seed % 2 ? 0.06 : -0.05 });
    rig.root.position.set(x, GROUND_Y, z);
    rig.root.rotation.y = 0.25;
    this.scene.add(rig.root);
    this.waitingDogs.set(job.id, {
      rig, x, z, heading: 0.25, baseHeading: 0.25, seed: job.seed, jobId: job.id, job,
    });
  }

  updateWaitingDogs(dt, time) {
    const p = this.player;
    for (const wd of this.waitingDogs.values()) {
      const d = Math.hypot(p.x - wd.x, p.z - wd.z);
      let th = wd.baseHeading;
      if (d < 8.5) th = Math.atan2(p.x - wd.x, p.z - wd.z);
      wd.heading = angleLerp(wd.heading, th, 4.5, dt);
      wd.rig.root.position.set(wd.x, GROUND_Y, wd.z);
      wd.rig.root.rotation.y = wd.heading;
      updateDogRig(wd.rig, dt, 0, { time: time + wd.seed * 0.1, excite: d < 5 ? 0.85 : 0.32, pose: 'walk' });
    }
  }

  pickupJob(job) {
    if (job.state !== 'pickup') return;
    const wd = this.waitingDogs.get(job.id);
    this.waitingDogs.delete(job.id);
    if (!wd) return;
    const rig = wd.rig;
    job.state = 'walk';
    job.pickedUp = true;
    job.pickedAt = this.simTime;
    const dog = {
      job, rig, x: wd.x, z: wd.z, heading: wd.heading, speed: 0,
      slot: this.pack.length % DOG_SLOTS.length, seed: job.seed,
      pullPhase: (job.seed % 100) * 0.63 + this.pack.length * 1.9,
      tug: job.dog.breed.tug * job.dog.temperament.tug,
      poopDist: 0,
      poopThreshold: (24 + (job.seed % 12)) / Math.max(0.8, job.dog.temperament.poop),
      poseTimer: 0, poopPending: false, excite: 0.9,
      leash: new Leash(this.scene, '#c9573e', 0.012),
    };
    this.pack.push(dog);
    this.syncMarkers();
    this.uiVersion += 1;
    if (this.audio) this.audio.pickup();
    this.onFloat?.({ x: wd.x, y: 1.75, z: wd.z }, `${job.dog.name} dołącza!`, 'info');
    this.onToast?.(
      `${job.dog.name} dołącza do spaceru. Zaprowadź pupila do miejsca „${job.poi.name}”, a potem odprowadź pod dom.`,
      'good',
    );
  }

  deliverJob(job) {
    if (job.state !== 'return') return;
    const info = this.payoutInfo(job);
    const dogIndex = this.pack.findIndex((d) => d.job === job);
    if (dogIndex >= 0) {
      const dog = this.pack[dogIndex];
      dog.leash.dispose();
      this.scene.remove(dog.rig.root);
      this.pack.splice(dogIndex, 1);
    }
    this.disposeMarker(job);
    this.activeJobs = this.activeJobs.filter((j) => j !== job);
    job.state = 'done';
    this.state.cash += info.payout;
    this.state.stats.jobs += 1;
    this.state.stats.earned += info.payout;
    this.uiVersion += 1;
    if (this.audio) this.audio.deliver();
    this.onFloat?.({ x: this.player.x, y: 2.05, z: this.player.z }, `+${formatPln(info.payout)}`, 'money');
    let msg = `${job.dog.name} ${dogPast(job.dog.name, 'wrócił', 'wróciła')} do ${job.owner.gen ?? job.owner.short}. Wynagrodzenie: ${formatPln(info.payout)}.`;
    if (info.penaltyRate > 0.001) {
      const parts = [];
      if (job.incidents > 0) parts.push(`incydenty: ${job.incidents}`);
      if (info.leftovers > 0) parts.push(`niesprzątnięte kupy: ${info.leftovers}`);
      msg += ` Potrącono ${Math.round(info.penaltyRate * 100)}% (${parts.join(', ')}).`;
    }
    this.onToast?.(msg, info.penaltyRate > 0.001 ? 'warn' : 'money');
    this.refreshAds();
    this.interaction = null;
    this.onInteractionChange?.(null);
    this.save();
  }

  // ── kupy ───────────────────────────────────────────────────
  spawnPoop(dog) {
    const back = 0.3;
    const fwdX = Math.sin(dog.heading), fwdZ = Math.cos(dog.heading);
    const rightX = Math.cos(dog.heading), rightZ = -Math.sin(dog.heading);
    const x = dog.x - fwdX * back + rightX * 0.1 + (this.rng() - 0.5) * 0.12;
    const z = dog.z - fwdZ * back + rightZ * 0.1 + (this.rng() - 0.5) * 0.12;
    const a = this.poopAssets;
    const g = new THREE.Group();
    g.position.set(x, GROUND_Y, z);
    const shadow = new THREE.Mesh(a.shadowGeo, a.shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.012;
    g.add(shadow);
    const b1 = new THREE.Mesh(a.blob, a.mat);
    b1.scale.set(0.115, 0.085, 0.115);
    b1.position.y = 0.075;
    b1.castShadow = true;
    g.add(b1);
    const b2 = new THREE.Mesh(a.blob, a.mat2);
    b2.scale.set(0.078, 0.07, 0.078);
    b2.position.set(0.025, 0.145, -0.015);
    b2.rotation.y = 0.5;
    b2.castShadow = true;
    g.add(b2);
    const b3 = new THREE.Mesh(a.blob, a.mat);
    b3.scale.set(0.046, 0.048, 0.046);
    b3.position.set(0.0, 0.205, 0.0);
    b3.castShadow = true;
    g.add(b3);
    const ring = new THREE.Mesh(a.ringGeo, a.ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    ring.visible = false;
    ring.renderOrder = 3;
    g.add(ring);
    const sprite = new THREE.Sprite(a.stinkMat);
    sprite.position.set(0.03, 0.62, 0);
    sprite.scale.set(0.34, 0.46, 1);
    g.add(sprite);
    this.scene.add(g);
    const poop = {
      id: ++this.poopSeq, group: g, sprite, ring,
      x, z, ownerJobId: dog.job.id, ownerName: dog.job.dog.name, job: dog.job,
      age: 0, cleaned: false, phase: this.rng() * 6.28,
    };
    this.poops.push(poop);
    while (this.poops.length > 28) {
      const old = this.poops.shift();
      this.scene.remove(old.group);
      if (this.nearPoop === old) this.nearPoop = null;
    }
    if (!this._poopHintShown) {
      this._poopHintShown = true;
      this.onToast?.(`${dog.job.dog.name} ${dogPast(dog.job.dog.name, 'zrobił', 'zrobiła')} kupę! Podejdź i posprzątaj, żeby dostać napiwek i uniknąć potrącenia.`, 'info');
    }
  }

  cleanPoop(poop) {
    if (poop.cleaned) return;
    poop.cleaned = true;
    this.scene.remove(poop.group);
    this.poops = this.poops.filter((p) => p !== poop);
    if (this.nearPoop === poop) this.nearPoop = null;
    const up = this.state.upgrades;
    const tip = economy.baseTip + economy.bagsTip * (up.bags ?? 0);
    this.state.cash += tip;
    this.state.stats.poopsCleaned += 1;
    if (poop.job) poop.job.cleaned += 1;
    this.player.cleanTimer = 0.55;
    for (const d of this.pack) d.excite = Math.max(d.excite, 0.75);
    this.uiVersion += 1;
    if (this.audio) this.audio.clean();
    this.onFloat?.({ x: poop.x, y: 0.55, z: poop.z }, `+${formatPln(tip)}`, 'money');
    this.onToast?.(`Posprzątano kupę (${poop.ownerName}). Napiwek: +${formatPln(tip)}.`, 'money');
    this.interaction = null;
    this.onInteractionChange?.(null);
    this.save();
  }

  updatePoops(dt, time) {
    for (const p of this.poops) {
      p.age += dt;
      p.sprite.position.y = 0.6 + Math.sin(time * 2.1 + p.phase) * 0.035;
      p.sprite.position.x = Math.sin(time * 1.3 + p.phase) * 0.025;
      p.sprite.material.rotation = 0;
      const active = this.nearPoop === p;
      p.ring.visible = active;
      if (active) {
        const s = 1 + Math.sin(time * 5.5) * 0.09;
        p.ring.scale.set(s, s, 1);
        p.ring.rotation.z = time * 1.1;
      }
    }
  }

  // ── gracz ──────────────────────────────────────────────────
  updatePlayer(dt, time) {
    const p = this.player;
    const up = this.state.upgrades;
    const ix = this.input.x, iy = this.input.y;
    let mag = Math.hypot(ix, iy);
    const active = mag > 0.06 && p.cleanTimer <= 0.15;
    if (mag > 1) { this.input.x /= mag; this.input.y /= mag; mag = 1; }

    const camYaw = this.cam.yaw;
    const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw);
    const rightX = Math.cos(camYaw), rightZ = -Math.sin(camYaw);

    const packCount = this.pack.length;
    const treatsFactor = Math.max(0.1, 1 - 0.18 * (up.treats ?? 0));
    const speedBase = economy.speedBase * (1 + 0.11 * (up.shoes ?? 0));
    const packSlow = clamp(1 - economy.packSlowPerDog * Math.max(0, packCount - 1) * treatsFactor, 0.48, 1);
    const maxSpeed = speedBase * packSlow;

    let dirX = 0, dirZ = 0;
    if (active) {
      const nx = (ix / (mag || 1)) * mag, ny = (iy / (mag || 1)) * mag;
      dirX = fwdX * ny + rightX * nx;
      dirZ = fwdZ * ny + rightZ * nx;
      // psy ciągną w różne strony — im więcej psów i im mniej smaczków, tym mocniej
      let pullX = 0, pullZ = 0;
      for (const dog of this.pack) {
        const w = 0.6 + 0.25 * Math.sin(time * 0.41 + dog.pullPhase * 1.7);
        pullX += Math.sin(time * 0.63 + dog.pullPhase) * w * dog.tug;
        pullZ += Math.cos(time * 0.47 + dog.pullPhase * 1.25) * 0.6 * w * dog.tug;
      }
      dirX += rightX * pullX * 0.072 * treatsFactor + fwdX * pullZ * 0.035 * treatsFactor;
      dirZ += rightZ * pullX * 0.072 * treatsFactor + fwdZ * pullZ * 0.035 * treatsFactor;
      const dl = Math.hypot(dirX, dirZ) || 1;
      dirX /= dl; dirZ /= dl;
    }

    const targetSpeed = active ? maxSpeed * mag : 0;
    p.speed = damp(p.speed, targetSpeed, active ? 10 : 14, dt);
    if (p.speed < 0.01 && !active) p.speed = 0;
    p.moving = p.speed > 0.15;

    if (p.moving) {
      const step = p.speed * dt;
      const pos = this._tmpPos;
      pos.x = p.x + dirX * step;
      pos.z = p.z + dirZ * step;
      resolveCollisions(pos, 0.36, this.colliders);
      resolveCollisions(pos, 0.36, this.colliders);
      pos.x = clamp(pos.x, -WORLD.bound + 1, WORLD.bound - 1);
      pos.z = clamp(pos.z, -WORLD.bound + 1, WORLD.bound - 1);
      const realStep = Math.hypot(pos.x - p.x, pos.z - p.z);
      this.state.stats.distance += realStep;
      p.x = pos.x; p.z = pos.z;
      const targetHeading = Math.atan2(dirX, dirZ);
      p.heading = angleLerp(p.heading, targetHeading, 11, dt);
    }

    if (p.cleanTimer > 0) p.cleanTimer = Math.max(0, p.cleanTimer - dt);
    const targetBend = p.cleanTimer > 0 ? 1 : 0;
    p.bend = damp(p.bend, targetBend, 14, dt);

    p.rig.root.position.set(p.x, GROUND_Y, p.z);
    p.rig.root.rotation.y = p.heading;
    updateHumanRig(p.rig, dt, p.speed, { time, bend: p.bend });

    // odkrywanie miejsc w parku
    for (const poi of POIS) {
      if (this.discovered.has(poi.id)) continue;
      if (Math.hypot(p.x - poi.x, p.z - poi.z) < poi.radius) {
        this.discovered.add(poi.id);
        this.onToast?.(`Odkryto: ${poi.area}. To dobre miejsce na spacer z psem!`, 'info');
        this.uiVersion += 1;
        this.save();
      }
    }
  }

  updatePack(dt, time) {
    const p = this.player;
    const up = this.state.upgrades;
    const treatsFactor = Math.max(0.1, 1 - 0.18 * (up.treats ?? 0));
    const fwdX = Math.sin(p.heading), fwdZ = Math.cos(p.heading);
    const rightX = Math.cos(p.heading), rightZ = -Math.sin(p.heading);
    const pScale = 1;

    for (let i = 0; i < this.pack.length; i++) {
      const dog = this.pack[i];
      dog.slot = i;
      const slot = DOG_SLOTS[Math.min(i, DOG_SLOTS.length - 1)];
      const sway = Math.sin(time * 0.85 + dog.pullPhase) * 0.2 * (0.55 + dog.tug * 0.5) * (0.45 + 0.55 * treatsFactor)
        + Math.sin(time * 0.45 + dog.seed) * 0.09;
      const surge = Math.sin(time * 0.6 + dog.pullPhase * 1.4) * 0.13 * dog.tug;
      const tx = p.x - fwdX * (slot.back - surge) + rightX * (slot.x + sway);
      const tz = p.z - fwdZ * (slot.back - surge) + rightZ * (slot.x + sway);
      const prevX = dog.x, prevZ = dog.z;

      let ddx = tx - dog.x, ddz = tz - dog.z;
      const dist = Math.hypot(ddx, ddz);
      if (dist > 5.4) {
        dog.x = tx; dog.z = tz; dog.speed = 0;
      } else if (dist > 0.03) {
        const maxCatch = Math.max(4.1, p.speed * 1.75 + 1.0);
        const want = Math.min(maxCatch, dist * 3.2);
        dog.speed = damp(dog.speed, want, 8, dt);
        let step = Math.min(dist, dog.speed * dt);
        if (dog.poseTimer > 0) step *= 0.35;
        dog.x += (ddx / dist) * step;
        dog.z += (ddz / dist) * step;
        const pos = this._tmpPos;
        pos.x = dog.x; pos.z = dog.z;
        resolveCollisions(pos, 0.2, this.colliders);
        dog.x = clamp(pos.x, -WORLD.bound + 1.5, WORLD.bound - 1.5);
        dog.z = clamp(pos.z, -WORLD.bound + 1.5, WORLD.bound - 1.5);
      } else {
        dog.speed = damp(dog.speed, 0, 10, dt);
      }

      const realSpeed = dt > 0 ? Math.min(6.5, Math.hypot(dog.x - prevX, dog.z - prevZ) / dt) : 0;
      let targetHeading = p.heading;
      if (realSpeed > 0.3) targetHeading = Math.atan2(dog.x - prevX, dog.z - prevZ);
      dog.heading = angleLerp(dog.heading, targetHeading, 9, dt);

      // robienie kupy
      if (realSpeed > 0.7 && dog.poseTimer <= 0) {
        dog.poopDist += realSpeed * dt;
        if (dog.poopDist >= dog.poopThreshold) {
          dog.poopDist = 0;
          dog.poopThreshold = (24 + (this.rng() * 13)) / Math.max(0.8, dog.job.dog.temperament.poop);
          dog.poseTimer = 0.95;
          dog.poopPending = true;
        }
      }
      if (dog.poseTimer > 0) {
        dog.poseTimer -= dt;
        if (dog.poseTimer <= 0) {
          dog.poseTimer = 0;
          if (dog.poopPending) {
            dog.poopPending = false;
            this.spawnPoop(dog);
          }
        }
      }
      dog.excite = damp(dog.excite, 0.26 + (realSpeed > 0.5 ? 0.08 : 0), 2.5, dt);

      dog.rig.root.position.set(dog.x, GROUND_Y, dog.z);
      dog.rig.root.rotation.y = dog.heading;
      updateDogRig(dog.rig, dt, realSpeed, {
        time: time + dog.seed * 0.01,
        excite: dog.excite,
        pose: dog.poseTimer > 0 ? 'poop' : 'walk',
      });

      // smycz: ręka gracza → obroża psa
      const hand = this._tmpV;
      hand.set(
        p.x + rightX * 0.31 * pScale + fwdX * 0.08,
        GROUND_Y + 1.03,
        p.z + rightZ * 0.31 * pScale + fwdZ * 0.08,
      );
      const anchor = this._tmpAnchorV || (this._tmpAnchorV = new THREE.Vector3());
      dog.rig.leashAnchor.getWorldPosition(anchor);
      dog.leash.update(hand, anchor, 0.95);
    }
  }

  // ── postęp zleceń: dojście z psem do celu spaceru ─────────
  updateJobsProgress() {
    const p = this.player;
    for (const job of this.activeJobs) {
      if (job.state !== 'walk') continue;
      if (Math.hypot(p.x - job.poi.x, p.z - job.poi.z) <= job.poi.radius) {
        job.state = 'return';
        this.ensureMarker(job);
        this.uiVersion += 1;
        if (this.audio) this.audio.pickup();
        this.onFloat?.({ x: p.x, y: 2.05, z: p.z }, 'Cel osiągnięty!', 'good');
        this.onToast?.(
          `${job.dog.name} ${dogPast(job.dog.name, 'dotarł', 'dotarła')} do miejsca „${job.poi.name}”. Odprowadź ${dogAcc(job.dog.name)} teraz do ${job.owner.gen ?? job.owner.short}.`,
          'good',
        );
      }
    }
  }

  // ── zdarzenia u przechodniów ───────────────────────────────
  handleIncident(walker, distance) {
    if (this.simTime - this.incidentLock < 0.5) return;
    this.incidentLock = this.simTime;
    if (this.audio) this.audio.bark();
    this.state.stats.incidents += 1;
    const p = this.player;
    const dx = p.x - walker.x, dz = p.z - walker.z;
    const len = Math.hypot(dx, dz) || 1;
    const push = Math.max(0.7, 2.25 - distance);
    const pos = { x: p.x + (dx / len) * push, z: p.z + (dz / len) * push };
    resolveCollisions(pos, 0.36, this.colliders);
    p.x = clamp(pos.x, -WORLD.bound + 1, WORLD.bound - 1);
    p.z = clamp(pos.z, -WORLD.bound + 1, WORLD.bound - 1);
    this.incidentFlash = 1;
    this.uiVersion += 1;
    const pct = Math.round(economy.incidentPenalty * 100);
    if (this.activeJobs.length > 0) {
      for (const job of this.activeJobs) job.incidents = Math.min(5, job.incidents + 1);
      this.onToast?.(
        `Konflikt z psem przechodnia! Twoje psy są roztrzęsione — ${pct}% potrącenia z wynagrodzenia każdego zlecenia. Odejdź od niego!`,
        'bad',
      );
    } else {
      const fine = 2;
      this.state.cash = Math.max(0, this.state.cash - fine);
      this.onToast?.(`Konflikt z psem przechodnia! Trzymaj dystans — grzywna ${fine} zł.`, 'bad');
    }
    this.onFloat?.({ x: p.x, y: 2.15, z: p.z }, 'Uwaga!', 'bad');
    this.save();
  }

  updateWarning(dt) {
    const p = this.player;
    let nearest = null, nearestD = Infinity;
    for (const w of this.npc.dogWalkers) {
      const d = Math.hypot(p.x - w.x, p.z - w.z);
      if (w.alertActive && d < nearestD) {
        nearestD = d; nearest = w;
      }
    }
    if (nearest) {
      this.warning = { active: true, level: nearest.alert, distance: nearestD, walker: nearest };
    } else {
      this.warning = { active: false, level: 0, distance: 0, walker: null };
    }
    if (this.incidentFlash > 0) this.incidentFlash = Math.max(0, this.incidentFlash - dt * 1.6);
  }

  // ── interakcje ─────────────────────────────────────────────
  updateInteraction() {
    const p = this.player;
    const prevKey = this.interaction?.key ?? '';
    let next = null;
    let bestD = Infinity;

    // 1) odprowadzenie psa
    for (const job of this.activeJobs) {
      if (job.state !== 'return') continue;
      const pickup = this.housePickups[job.ownerIndex];
      const d = Math.hypot(p.x - pickup.x, p.z - pickup.z);
      if (d < 2.4 && d < bestD) {
        bestD = d;
        const info = this.payoutInfo(job);
        next = {
          type: 'deliver', job, key: `deliver:${job.id}`,
          label: `Odprowadź ${dogAcc(job.dog.name)}`,
          short: `Odprowadź ${dogAcc(job.dog.name)}`,
          sub: `${job.owner.gen ?? job.owner.short} • +${formatPln(info.payout)}`,
        };
      }
    }
    // 2) odbiór psa
    if (!next) {
      bestD = Infinity;
      for (const job of this.activeJobs) {
        if (job.state !== 'pickup') continue;
        const pickup = this.housePickups[job.ownerIndex];
        const d = Math.hypot(p.x - pickup.x, p.z - pickup.z);
        if (d < 2.55 && d < bestD) {
          bestD = d;
          next = {
            type: 'pickup', job, key: `pickup:${job.id}`,
            label: `Odbierz ${dogAcc(job.dog.name)}`,
            short: `Odbierz ${dogAcc(job.dog.name)}`,
            sub: `${job.owner.gen ?? job.owner.short} • dom nr ${job.owner.houseNo}`,
          };
        }
      }
    }
    // 3) sprzątanie (najbliższa kupa w zasięgu worka)
    const reach = 1.55 + economy.bagsRadius * (this.state.upgrades.bags ?? 0);
    let nearPoop = null, nearD = reach;
    for (const poop of this.poops) {
      const d = Math.hypot(p.x - poop.x, p.z - poop.z);
      if (d < nearD) { nearD = d; nearPoop = poop; }
    }
    this.nearPoop = nearPoop;
    if (!next && nearPoop) {
      const up = this.state.upgrades;
      const tip = economy.baseTip + economy.bagsTip * (up.bags ?? 0);
      next = {
        type: 'poop', poop: nearPoop, key: `poop:${nearPoop.id}`,
        label: 'Posprzątaj kupę',
        short: 'Posprzątaj',
        sub: `${nearPoop.ownerName} • napiwek +${formatPln(tip)}`,
      };
    }

    this.interaction = next;
    const key = next?.key ?? '';
    if (key !== prevKey) this.onInteractionChange?.(next);
  }

  interact() {
    const it = this.interaction;
    if (!it) return false;
    if (it.type === 'pickup') this.pickupJob(it.job);
    else if (it.type === 'deliver') this.deliverJob(it.job);
    else if (it.type === 'poop') this.cleanPoop(it.poop);
    this.updateInteraction();
    return true;
  }

  // ── kamera ─────────────────────────────────────────────────
  rotateCamera(dx, dy) {
    this.cam.yaw -= dx * 0.0046;
    this.cam.pitch = clamp(this.cam.pitch + dy * 0.0032, 0.12, 1.02);
    this.cam.lastInput = performance.now() / 1000;
  }

  zoomCamera(delta) {
    this.cam.dist = clamp(this.cam.dist + delta * 0.0024, 3.7, 10.5);
  }

  updateCamera(dt, simFactor = 1) {
    const p = this.player;
    const cam = this.cam;
    const now = performance.now() / 1000;
    const movingForward = Math.hypot(this.input.x, this.input.y) > 0.3 && this.input.y > 0.2;
    if (simFactor > 0 && movingForward && now - cam.lastInput > 2.2) {
      const targetYaw = p.heading + Math.PI;
      cam.yaw = angleLerp(cam.yaw, targetYaw, 1.4, dt);
    }
    const target = new THREE.Vector3(p.x, 1.34, p.z);
    cam.target.lerp(target, 1 - Math.exp(-12 * dt));
    const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    const ox = Math.sin(cam.yaw) * cp * cam.dist;
    const oz = Math.cos(cam.yaw) * cp * cam.dist;
    const oy = sp * cam.dist;

    // Kamera nie wchodzi w ściany domów ani sklepu — skraca dystans przed przeszkodą.
    let free = 1;
    const margin = 0.32;
    const sx = cam.target.x, sz = cam.target.z;
    const dx = ox, dz = oz;
    for (const c of this.colliders) {
      if (c.type !== 'box' || (c.tag !== 'house' && c.tag !== 'shop')) continue;
      const minX = c.minX - margin, maxX = c.maxX + margin;
      const minZ = c.minZ - margin, maxZ = c.maxZ + margin;
      let t0 = 0, t1 = 1, hit = true;
      if (Math.abs(dx) < 1e-6) {
        if (sx < minX || sx > maxX) hit = false;
      } else {
        let a = (minX - sx) / dx, b = (maxX - sx) / dx;
        if (a > b) { const tmp = a; a = b; b = tmp; }
        t0 = Math.max(t0, a); t1 = Math.min(t1, b);
        if (t0 > t1) hit = false;
      }
      if (hit) {
        if (Math.abs(dz) < 1e-6) {
          if (sz < minZ || sz > maxZ) hit = false;
        } else {
          let a = (minZ - sz) / dz, b = (maxZ - sz) / dz;
          if (a > b) { const tmp = a; a = b; b = tmp; }
          t0 = Math.max(t0, a); t1 = Math.min(t1, b);
          if (t0 > t1) hit = false;
        }
      }
      if (hit && t0 < free) free = Math.max(0, t0);
    }
    // Drzewa: nie pozwól kamerze wejść w koronę (promień korony wokół pnia).
    const segLen2 = dx * dx + dz * dz;
    if (segLen2 > 1e-6) {
      for (const c of this.colliders) {
        if (c.type !== 'circle' || c.tag !== 'tree') continue;
        const R = c.r + 1.05;
        const fx = sx - c.x, fz = sz - c.z;
        const cc = fx * fx + fz * fz - R * R;
        if (cc <= 0) continue;
        const b = 2 * (fx * dx + fz * dz);
        const disc = b * b - 4 * segLen2 * cc;
        if (disc <= 0) continue;
        const t0 = (-b - Math.sqrt(disc)) / (2 * segLen2);
        if (t0 > 0 && t0 < free) free = t0;
      }
    }
    const minFree = 1.9 / cam.dist;
    free = Math.max(free, minFree);
    if (free < cam.obstruct || simFactor === 0) cam.obstruct = Math.min(cam.obstruct, free);
    else cam.obstruct = damp(cam.obstruct, free, 3.2, dt);
    if (Math.abs(cam.obstruct - free) < 0.002) cam.obstruct = free;

    const k = cam.obstruct;
    const cx = cam.target.x + ox * k;
    const cy = Math.max(0.7, cam.target.y + oy * k);
    const cz = cam.target.z + oz * k;
    this.camera.position.set(cx, cy, cz);
    this.camera.lookAt(cam.target.x, cam.target.y + 0.12, cam.target.z);
  }

  // ── pętla gry ──────────────────────────────────────────────
  update(dt, time, paused = false) {
    this.rawDt = dt;
    this.time = time;
    if (!paused) {
      const step = Math.min(dt, 0.05);
      this.simTime += step;
      // wejście gracza (klawiatura lub joystick ustawiają this.input przed update)
      this.updatePlayer(step, this.simTime);
      this.updateJobsProgress();
      this.updatePack(step, this.simTime);
      this.updateWaitingDogs(step, this.simTime);
      this.updateMarkers(this.simTime);
      this.npc.update(step, this.simTime);
      this.traffic.update(step, this.simTime);
      this.updateWarning(step);
      this.updateInteraction();
      this.updatePoops(step, this.simTime);
    }
    this.water?.update(paused ? 0 : Math.min(dt, 0.05), this.simTime);
    this.ctx.updateSun(this.player.x, this.player.z);
    this.updateCamera(dt, paused ? 0 : 1);
  }
}

export { Game, SAVE_KEY };
