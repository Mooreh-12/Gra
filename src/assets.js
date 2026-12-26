import * as THREE from 'three';

// ─────────────────────────────────────────────────────────────
//  Tekstury PBR (CC0, Poly Haven) + pomocnicze tekstury canvas
// ─────────────────────────────────────────────────────────────

export const TEXTURE_SETS = {
  asphalt: 'asphalt',
  pavers: 'pavers',
  grass: 'grass',
  gravel: 'gravel',
  plaster: 'plaster',
  roofClay: 'roof_clay',
  roofGrey: 'roof_grey',
  bark: 'bark',
  wood: 'wood',
  brick: 'brick',
  concrete: 'concrete',
};

export const TEXTURE_CREDITS = [
  ['asphalt', 'asphalt_04'], ['pavers', 'concrete_pavers_02'], ['grass', 'leafy_grass'],
  ['gravel', 'bicolour_gravel'], ['plaster', 'painted_plaster_wall'], ['roof_clay', 'clay_roof_tiles_02'],
  ['roof_grey', 'grey_roof_tiles'], ['bark', 'bark_brown_02'], ['wood', 'wood_planks'],
  ['brick', 'brick_4'], ['concrete', 'concrete_pavement_02'],
];

export async function loadAssets(renderer, onProgress = () => {}) {
  const base = import.meta.env.BASE_URL || '/';
  const prefix = base.endsWith('/') ? base : `${base}/`;
  const loader = new THREE.TextureLoader();
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const assets = {};
  const jobs = [];
  let total = 0;
  let done = 0;

  for (const [key, file] of Object.entries(TEXTURE_SETS)) {
    assets[key] = {};
    for (const kind of ['diff', 'nor', 'arm']) {
      total += 1;
      const url = `${prefix}textures/${file}_${kind}.jpg`;
      jobs.push(
        loader.loadAsync(url).then((tex) => {
          tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
          tex.anisotropy = maxAniso;
          tex.colorSpace = kind === 'diff' ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.name = `${key}_${kind}`;
          assets[key][kind] = tex;
        }).catch((err) => {
          console.warn(`Nie udało się wczytać tekstury ${url}`, err);
          assets[key][kind] = null;
        }).finally(() => {
          done += 1;
          onProgress(done / total);
        }),
      );
    }
  }
  await Promise.all(jobs);
  return assets;
}

export function cloneTexture(tex, repeatX = 1, repeatY = 1, rotation = 0, offsetX = 0, offsetY = 0) {
  if (!tex) return null;
  const t = tex.clone();
  t.repeat.set(repeatX, repeatY);
  t.rotation = rotation;
  t.offset.set(offsetX, offsetY);
  t.needsUpdate = true;
  return t;
}

export function pbrMaterial(assets, key, opts = {}) {
  const set = assets[key] || {};
  const rx = opts.repeat?.[0] ?? 1;
  const ry = opts.repeat?.[1] ?? 1;
  const rot = opts.rotation ?? 0;
  const ox = opts.offset?.[0] ?? 0;
  const oy = opts.offset?.[1] ?? 0;
  const ns = opts.normalScale ?? 1;
  const mat = new THREE.MeshStandardMaterial({
    map: cloneTexture(set.diff, rx, ry, rot, ox, oy),
    normalMap: cloneTexture(set.nor, rx, ry, rot, ox, oy),
    roughnessMap: cloneTexture(set.arm, rx, ry, rot, ox, oy),
    color: opts.color ?? 0xffffff,
    roughness: opts.roughness ?? 1,
    metalness: opts.metalness ?? 0,
    normalScale: new THREE.Vector2(ns, ns),
    side: opts.side ?? THREE.FrontSide,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    envMapIntensity: opts.envMapIntensity ?? 0.75,
  });
  if (opts.polygonOffset) {
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = -1;
    mat.polygonOffsetUnits = -1;
  }
  return mat;
}

export function standard(color, roughness = 0.8, metalness = 0, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...opts });
}

export function physical(color, roughness = 0.35, metalness = 0.4, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness, metalness,
    clearcoat: 0.8, clearcoatRoughness: 0.12,
    envMapIntensity: 1.15,
    ...opts,
  });
}

// ── Deterministyczny generator losowy ─────────────────────────
export function makeRng(seed = 1234567) {
  let s = seed >>> 0;
  return () => {
    s += 0x6D2B79F5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTexture(width, height, draw, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  if (opts.srgb !== false) tex.colorSpace = THREE.SRGBColorSpace;
  if (opts.wrap) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  }
  tex.anisotropy = opts.anisotropy ?? 4;
  tex.needsUpdate = true;
  return tex;
}

// ── Tekstura futra (kolor + puch) ─────────────────────────────
const furCache = new Map();
export function getFurTexture(baseHex, streakHex, density = 700, seed = 1) {
  const key = `${baseHex}_${streakHex}_${density}_${seed}`;
  if (furCache.has(key)) return furCache.get(key);
  const tex = canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);
    const rnd = makeRng(seed * 7919 + 13);
    for (let i = 0; i < density; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const len = 4 + rnd() * 11;
      const dx = (rnd() - 0.5) * 3;
      ctx.strokeStyle = rnd() > 0.42 ? streakHex : baseHex;
      ctx.globalAlpha = 0.12 + rnd() * 0.3;
      ctx.lineWidth = 0.8 + rnd() * 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dx, y + len * 0.5, x + dx * 1.5, y + len);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, { wrap: true });
  furCache.set(key, tex);
  return tex;
}

export function furMaterial(baseHex, streakHex, density, seed, bump = 0.035, roughness = 0.92) {
  const map = getFurTexture(baseHex, streakHex, density, seed);
  return new THREE.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: bump,
    roughness,
    metalness: 0,
    color: 0xffffff,
    envMapIntensity: 0.35,
  });
}

// ── Tekstura listowia (bump) ──────────────────────────────────
let leafBump = null;
export function getLeafBumpTexture() {
  if (leafBump) return leafBump;
  leafBump = canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#8a8a8a';
    ctx.fillRect(0, 0, w, h);
    const rnd = makeRng(4242);
    for (let i = 0; i < 1500; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      const r = 2 + rnd() * 6;
      const g = 90 + Math.floor(rnd() * 140);
      ctx.fillStyle = `rgba(${g},${g},${g},${0.35 + rnd() * 0.35})`;
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * (0.45 + rnd() * 0.4), rnd() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }, { srgb: false, wrap: true });
  return leafBump;
}

// ── Tekstury znaków i tablic ──────────────────────────────────
export function signTexture(text, opts = {}) {
  const w = opts.width ?? 1024;
  const h = opts.height ?? 256;
  return canvasTexture(w, h, (ctx) => {
    if (opts.bg) {
      ctx.fillStyle = opts.bg;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
    if (opts.border) {
      ctx.strokeStyle = opts.border;
      ctx.lineWidth = opts.borderWidth ?? 12;
      ctx.strokeRect(7, 7, w - 14, h - 14);
    }
    const lines = Array.isArray(text) ? text : [text];
    const family = opts.font ?? 'Manrope, Arial, sans-serif';
    let fontSize = opts.fontSize ?? Math.floor(h * 0.58 / lines.length);
    ctx.textAlign = opts.align ?? 'center';
    ctx.textBaseline = 'middle';
    const totalH = lines.reduce((sum, line) => sum + (line.size ?? fontSize) * 1.05, 0);
    let y = (h - totalH) / 2;
    for (const line of lines) {
      const value = typeof line === 'string' ? line : line.text;
      const size = typeof line === 'string' ? fontSize : (line.size ?? fontSize);
      ctx.font = `${line.weight ?? opts.weight ?? 800} ${size}px ${family}`;
      ctx.fillStyle = (typeof line === 'object' && line.color) ? line.color : (opts.color ?? '#ffffff');
      const x = ctx.textAlign === 'center' ? w / 2 : (opts.padX ?? 34);
      ctx.fillText(value, x, y + size * 0.52);
      y += size * 1.05;
    }
  });
}

export function numberPlateTexture(text, opts = {}) {
  return canvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = opts.bg ?? '#f6f4ee';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1b2a5c';
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    if (opts.eu !== false) {
      ctx.fillStyle = '#1e4ea6';
      ctx.fillRect(8, 8, 36, h - 16);
      ctx.fillStyle = '#ffd84a';
      ctx.font = '700 22px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('PL', 26, 40);
    }
    ctx.fillStyle = '#1b1d26';
    ctx.font = '800 40px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2 + 16, h / 2 + 3);
  });
}

// ── Miękki sprite chmury / dymu ───────────────────────────────
let cloudTexture = null;
export function getCloudTexture() {
  if (cloudTexture) return cloudTexture;
  cloudTexture = canvasTexture(256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rnd = makeRng(9001);
    for (let i = 0; i < 22; i++) {
      const x = 34 + rnd() * (w - 68);
      const y = 52 + rnd() * 38;
      const r = 24 + rnd() * 30;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.5)');
      g.addColorStop(0.55, 'rgba(255,255,255,0.22)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  return cloudTexture;
}
