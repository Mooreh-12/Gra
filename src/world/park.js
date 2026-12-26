import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { canvasTexture, getLeafBumpTexture, cloneTexture, makeRng, standard } from '../assets.js';

const FLOWER_COLORS = [0xe65d6e, 0xf18b3d, 0xf3c94b, 0xf6f0e4, 0xc865b2, 0xe2543f, 0xf4a7bd];

// ─────────────────────────────────────────────────────────────
//  Drzewa
// ─────────────────────────────────────────────────────────────
function makeFoliageGeo() {
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = 1 + 0.075 * Math.sin(v.x * 4.1 + 1.7) + 0.06 * Math.cos(v.y * 5.3 + v.z * 3.7) + 0.045 * Math.sin(v.z * 6.3);
    v.multiplyScalar(n);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}
let foliageGeo = null;

export function addTree(ctx, x, z, scale = 1, opts = {}) {
  const { scene, mats } = ctx;
  if (!foliageGeo) foliageGeo = makeFoliageGeo();
  const rng = makeRng(Math.round(x * 131 + z * 67 + 11));
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  g.rotation.y = opts.rotY ?? rng() * Math.PI * 2;
  scene.add(g);
  const cast = opts.cast !== false;
  const simple = !!opts.simple;
  const trunkH = 3.1;
  const trunk = ctx.cyl(g, mats.bark, 0.19, 0.33, trunkH, 10, 0, trunkH / 2, 0, { cast, recv: true });
  ctx.cyl(g, mats.bark, 0.33, 0.52, 0.34, 10, 0, 0.17, 0, { cast, recv: true });
  // korona
  const blobs = simple ? [
    { p: [0, 4.55, 0], s: [2.05, 1.85, 2.0], m: 'leafA' },
    { p: [1.25, 4.05, 0.3], s: [1.45, 1.25, 1.35], m: 'leafB' },
    { p: [-1.25, 4.1, -0.2], s: [1.42, 1.25, 1.35], m: 'leafC' },
    { p: [0.15, 5.2, -0.75], s: [1.35, 1.15, 1.3], m: 'leafB' },
    { p: [-0.25, 3.9, 0.95], s: [1.25, 1.05, 1.2], m: 'leafD' },
  ] : [
    { p: [0, 4.55, 0], s: [2.0, 1.78, 1.95], m: 'leafA' },
    { p: [1.25, 4.05, 0.35], s: [1.45, 1.22, 1.35], m: 'leafB' },
    { p: [-1.28, 4.1, -0.2], s: [1.42, 1.24, 1.36], m: 'leafC' },
    { p: [0.22, 5.2, -0.78], s: [1.36, 1.12, 1.28], m: 'leafB' },
    { p: [-0.35, 3.82, 1.02], s: [1.24, 1.02, 1.18], m: 'leafD' },
    { p: [0.98, 5.32, 0.78], s: [1.1, 0.95, 1.06], m: 'leafA' },
  ];
  for (const b of blobs) {
    const m = ctx.mesh(g, foliageGeo, mats[b.m], b.p[0], b.p[1], b.p[2], cast, true);
    m.scale.set(b.s[0], b.s[1], b.s[2]);
    m.rotation.set(rng() * 0.6, rng() * Math.PI * 2, rng() * 0.6);
  }
  if (!simple) {
    const targets = [[1.05, 3.8, 0.35], [-1.05, 3.85, -0.25], [0.25, 3.95, -0.95], [-0.3, 3.65, 1.0]];
    for (const t of targets) {
      ctx.limb(g, mats.bark, new THREE.Vector3(0, 2.3, 0), new THREE.Vector3(t[0], t[1], t[2]), 0.115, 0.06, 7, cast);
    }
  }
  if (opts.pit) {
    const pit = ctx.mesh(scene, new THREE.RingGeometry(0.52, 0.82, 22), mats.iron, x, 0.092, z, false, false);
    pit.rotation.x = -Math.PI / 2;
  }
  if (opts.collider !== false) {
    ctx.addCircleCol(x, z, (opts.trunkR ?? 0.36) * scale + 0.12, 'tree');
  }
  return g;
}

// ─────────────────────────────────────────────────────────────
//  Ławki, kosze, latarnie
// ─────────────────────────────────────────────────────────────
export function addBench(ctx, x, z, rotY, opts = {}) {
  const { scene, mats } = ctx;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  scene.add(g);
  for (const zs of [-0.2, -0.04, 0.12]) {
    ctx.rbox(g, mats.benchWood, 1.72, 0.055, 0.13, 0.02, 0, 0.47, zs, { cast: true });
  }
  for (const yb of [0.64, 0.8, 0.96]) {
    ctx.rbox(g, mats.benchWood, 1.72, 0.125, 0.055, 0.018, 0, yb, -0.295 - (yb - 0.64) * 0.12, { cast: true, rot: [-0.13, 0, 0] });
  }
  for (const sx of [-0.76, 0.76]) {
    ctx.limb(g, mats.iron, new THREE.Vector3(sx, 0.04, -0.24), new THREE.Vector3(sx, 0.47, -0.24), 0.036, 0.032, 7, true);
    ctx.limb(g, mats.iron, new THREE.Vector3(sx, 0.04, 0.22), new THREE.Vector3(sx, 0.47, 0.22), 0.036, 0.032, 7, true);
    ctx.limb(g, mats.iron, new THREE.Vector3(sx, 0.46, -0.3), new THREE.Vector3(sx, 0.46, 0.27), 0.04, 0.04, 7, true);
    ctx.limb(g, mats.iron, new THREE.Vector3(sx, 0.46, -0.29), new THREE.Vector3(sx, 1.02, -0.345), 0.035, 0.032, 7, true);
    ctx.limb(g, mats.iron, new THREE.Vector3(sx, 0.66, 0.25), new THREE.Vector3(sx, 0.66, -0.33), 0.035, 0.035, 7, true);
    ctx.limb(g, mats.iron, new THREE.Vector3(sx, 0.48, 0.23), new THREE.Vector3(sx, 0.66, 0.25), 0.03, 0.03, 6, true);
  }
  if (opts.collider !== false) {
    const ox = 0.48;
    const c = Math.cos(rotY), s = Math.sin(rotY);
    for (const o of [-ox, ox]) {
      ctx.addCircleCol(x + c * o, z - s * o, 0.56, 'bench');
    }
  }
  return g;
}

export function addBin(ctx, x, z) {
  const { scene, mats } = ctx;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  scene.add(g);
  ctx.cyl(g, mats.darkGreen, 0.26, 0.22, 0.72, 14, 0, 0.4, 0, { cast: true });
  ctx.cyl(g, mats.iron, 0.29, 0.29, 0.075, 14, 0, 0.79, 0, { cast: true });
  ctx.sphere(g, mats.iron, 0.11, 0.08, 0.11, 0, 0.87, 0, { cast: true });
  ctx.box(g, mats.darkGreen, 0.38, 0.06, 0.3, 0, 0.05, 0, { cast: true });
  ctx.addCircleCol(x, z, 0.34, 'bin');
  return g;
}

export function addLamp(ctx, x, z, opts = {}) {
  const { scene, mats } = ctx;
  const h = opts.height ?? 3.7;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  scene.add(g);
  ctx.cyl(g, mats.iron, 0.16, 0.22, 0.26, 10, 0, 0.13, 0, { cast: true });
  ctx.cyl(g, mats.iron, 0.045, 0.085, h, 10, 0, 0.26 + h / 2, 0, { cast: true });
  ctx.cyl(g, mats.iron, 0.12, 0.06, 0.12, 10, 0, 0.26 + h + 0.04, 0, { cast: true });
  // latarnia
  const ly = 0.26 + h + 0.3;
  ctx.cyl(g, mats.lampGlow, 0.15, 0.2, 0.36, 6, 0, ly, 0, { cast: false, recv: false });
  ctx.cyl(g, mats.iron, 0.035, 0.25, 0.17, 6, 0, ly + 0.27, 0, { cast: true });
  ctx.sphere(g, mats.brass, 0.045, 0.055, 0.045, 0, ly + 0.39, 0, { cast: false });
  ctx.cyl(g, mats.iron, 0.19, 0.09, 0.08, 6, 0, ly - 0.21, 0, { cast: true });
  if (opts.collider !== false) ctx.addCircleCol(x, z, 0.2, 'lamp');
  return g;
}

// ─────────────────────────────────────────────────────────────
//  Tablice informacyjne
// ─────────────────────────────────────────────────────────────
function parkMapTexture() {
  return canvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = '#f2e9d5'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1c4338'; ctx.fillRect(0, 0, w, 64);
    ctx.fillStyle = '#f5eddc'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 32px "Fraunces Variable", Georgia, serif';
    ctx.fillText('Park Czterech Łap', w / 2, 33);
    // mapa
    ctx.fillStyle = '#cfe0b3'; ctx.fillRect(18, 78, w - 36, h - 96);
    ctx.strokeStyle = '#1c4338'; ctx.lineWidth = 3; ctx.strokeRect(18, 78, w - 36, h - 96);
    // staw
    ctx.fillStyle = '#7db9c6'; ctx.beginPath(); ctx.ellipse(95, 148, 46, 34, 0, 0, Math.PI * 2); ctx.fill();
    // plac fontanny
    ctx.fillStyle = '#ead8bd'; ctx.beginPath(); ctx.arc(248, 212, 52, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5b9eae'; ctx.beginPath(); ctx.arc(248, 212, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d8b88c'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(248, 212, 44, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(382, 354); ctx.lineTo(315, 286); ctx.lineTo(290, 244); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(205, 200); ctx.lineTo(152, 178); ctx.lineTo(105, 180); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(258, 258); ctx.lineTo(322, 308); ctx.lineTo(392, 318); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(212, 206); ctx.lineTo(140, 250); ctx.lineTo(88, 304); ctx.stroke();
    // opisy
    ctx.fillStyle = '#1c3b31'; ctx.font = '700 15px "Manrope Variable", Arial, sans-serif';
    ctx.fillText('Staw', 95, 148); ctx.fillText('Fontanna', 248, 212);
    ctx.fillText('Plac zabaw', 392, 300); ctx.fillText('Psi wybieg', 88, 326); ctx.fillText('Wejście', 392, 360);
    ctx.fillStyle = '#c45b3a'; ctx.beginPath(); ctx.arc(382, 354, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c4338'; ctx.font = '700 13px "Manrope Variable", Arial, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Jesteś tutaj', 300, 374);
  });
}

function addParkSign(ctx, x, z, rotY, lines, opts = {}) {
  const { scene, mats } = ctx;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  scene.add(g);
  ctx.cyl(g, mats.wood, 0.045, 0.055, 2.15, 8, 0, 1.08, 0, { cast: true });
  const tex = canvasTexture(480, 120, (c, w, h) => {
    c.fillStyle = '#1b4338'; c.beginPath(); c.roundRect(0, 0, w, h, 16); c.fill();
    c.strokeStyle = '#e3b054'; c.lineWidth = 6; c.stroke();
    c.fillStyle = '#f6efe1'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '700 38px "Manrope Variable", Arial, sans-serif';
    c.fillText(lines, w / 2, h / 2 + 3);
  });
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65 });
  ctx.rbox(g, mats.wood, 1.52, 0.4, 0.07, 0.05, 0, 1.92, 0.05, { cast: true });
  ctx.mesh(g, new THREE.PlaneGeometry(1.46, 0.36), mat, 0, 1.92, 0.092, false, false);
  ctx.mesh(g, new THREE.PlaneGeometry(1.46, 0.36), mat, 0, 1.92, 0.006, false, false).rotation.y = Math.PI;
  if (opts.collider !== false) ctx.addCircleCol(x, z, 0.2, 'sign');
  return g;
}

function addWasteStation(ctx, x, z, rotY) {
  const { scene, mats } = ctx;
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  scene.add(g);
  ctx.cyl(g, mats.iron, 0.045, 0.06, 1.35, 8, 0, 0.68, 0, { cast: true });
  ctx.rbox(g, mats.darkGreen, 0.46, 0.62, 0.3, 0.04, 0, 1.15, 0, { cast: true });
  ctx.box(g, mats.frame, 0.32, 0.32, 0.02, 0, 1.18, 0.165, { recv: false });
  ctx.cyl(g, mats.wood, 0.09, 0.09, 0.34, 10, 0.43, 1.22, 0.02, { rot: [Math.PI / 2, 0, 0], cast: false });
  const tex = canvasTexture(256, 128, (c, w, h) => {
    c.fillStyle = '#f4ecdc'; c.beginPath(); c.roundRect(0, 0, w, h, 12); c.fill();
    c.fillStyle = '#1c4338'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 27px "Manrope Variable", Arial, sans-serif'; c.fillText('WORKI', w / 2, 44);
    c.fillText('NA KUPĘ', w / 2, 84);
  });
  ctx.mesh(g, new THREE.PlaneGeometry(0.4, 0.24), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), 0, 1.45, 0.19, false, false);
  ctx.addCircleCol(x, z, 0.2, 'station');
  return g;
}

// ─────────────────────────────────────────────────────────────
//  Kwiaty (InstancedMesh)
// ─────────────────────────────────────────────────────────────
export function finalizeFlowers(ctx) {
  const data = ctx.flowerData;
  if (!data.length) return;
  const geo = new THREE.SphereGeometry(1, 7, 5);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0, envMapIntensity: 0.3 });
  const inst = new THREE.InstancedMesh(geo, mat, data.length);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const col = new THREE.Color();
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    pos.set(d.x, d.y, d.z);
    scale.set(d.s, d.s * 1.25, d.s);
    m4.compose(pos, q, scale);
    inst.setMatrixAt(i, m4);
    inst.setColorAt(i, col.setHex(d.color));
  }
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  inst.castShadow = false;
  inst.receiveShadow = false;
  ctx.scene.add(inst);
}

// ─────────────────────────────────────────────────────────────
//  Roślinność i mała architektura
// ─────────────────────────────────────────────────────────────
export function buildParkLife(ctx, plaza, fountain) {
  const { scene, mats } = ctx;
  const fx = fountain.x, fz = fountain.z;

  // drzewa parkowe
  const parkTrees = [
    [-11.9, -12.0, 1.02], [-29.0, -13.0, 0.95], [-38.5, -12.2, 0.9], [-54.0, -12.5, 0.82],
    [-12.8, -25.0, 1.05], [-53.2, -29.0, 0.95], [-43.3, -30.5, 0.9], [-26.8, -54.0, 1.0],
    [-36.0, -53.3, 0.88], [-53.8, -54.5, 0.95], [-11.6, -38.5, 1.0], [-11.7, -51.5, 0.92],
    [-31.5, -10.7, 0.78],
  ];
  for (const [x, z, s] of parkTrees) addTree(ctx, x, z, s);

  // drzewa uliczne
  const streetTrees = [
    [-36.5, 6.82, 0.95], [-21.0, 6.82, 1.0], [-5.2, 6.82, 0.92], [11.0, 6.82, 1.0],
    [27.3, 6.82, 0.96], [43.0, 6.82, 0.94], [54.0, 6.82, 0.86],
    [-5.9, -6.82, 0.95], [8.8, -6.82, 0.9], [31.2, -6.82, 0.96], [48.7, -6.82, 0.88],
  ];
  for (const [x, z, s] of streetTrees) addTree(ctx, x, z, s, { pit: true });

  // drzewka w ogrodach sąsiadów
  if (ctx._yardTrees) {
    for (const t of ctx._yardTrees) {
      addTree(ctx, t.x, t.z, t.scale, { collider: false, simple: true });
    }
  }

  // drzewa tła (poza granicami osiedla – bez kolizji i cieni)
  const farTrees = [
    [-62, -58, 1.6], [-50, -62, 1.45], [-34, -63, 1.55], [-16, -62, 1.5], [2, -63, 1.65],
    [22, -63, 1.5], [42, -62, 1.6], [58, -58, 1.55], [63, -40, 1.5], [63, -22, 1.65],
    [63, -2, 1.5], [63, 20, 1.6], [62, 42, 1.5], [58, 60, 1.55], [40, 63, 1.6],
    [20, 62, 1.5], [0, 63, 1.65], [-20, 62, 1.5], [-40, 63, 1.6], [-58, 60, 1.5],
    [-63, 42, 1.55], [-63, 20, 1.6], [-62, 0, 1.5], [-62, -22, 1.65], [-62, -42, 1.55],
  ];
  for (const [x, z, s] of farTrees) {
    addTree(ctx, x, z, s, { simple: true, cast: false, collider: false, rotY: (x * 0.7 + z) % 6.28 });
  }

  // ── ławeczki, latarnie i kosze wokół placu ────────────────
  const cardinals = [0, Math.PI / 2, Math.PI, Math.PI * 1.5];
  for (const a of cardinals) {
    const bx = fx + Math.cos(a) * 10.0, bz = fz + Math.sin(a) * 10.0;
    addBench(ctx, bx, bz, Math.atan2(-Math.cos(a), -Math.sin(a)));
    // kwietnik za ławką
    const bedR = 11.75;
    const tx = fx + Math.cos(a) * bedR, tz = fz + Math.sin(a) * bedR;
    const rx = Math.abs(Math.cos(a)) > 0.5 ? 1.35 : 0.46;
    const rz = Math.abs(Math.cos(a)) > 0.5 ? 0.46 : 1.35;
    ctx.addFlowerPatch(tx, tz, rx, rz, 24, FLOWER_COLORS);
  }
  for (const deg of [67.5, 112.5, 247.5, 292.5]) {
    const a = (deg * Math.PI) / 180;
    addLamp(ctx, fx + Math.cos(a) * 9.42, fz + Math.sin(a) * 9.42);
  }

  // ławki i kosze przy stawie, placu zabaw i sklepie
  addBench(ctx, -36.2, -22.1, Math.atan2(-10.8, 3.1));
  addBin(ctx, -35.0, -23.0);
  addLamp(ctx, -37.2, -26.6, { height: 3.4 });
  addBench(ctx, -8.4, 8.9, Math.PI);
  addBin(ctx, -7.3, 8.9);

  // tablice i stacja z workami
  const mapGroup = new THREE.Group();
  mapGroup.position.set(-13.35, 0, -9.3);
  mapGroup.rotation.y = -0.22;
  scene.add(mapGroup);
  ctx.cyl(mapGroup, mats.wood, 0.055, 0.065, 2.05, 8, -0.62, 1.02, 0, { cast: true });
  ctx.cyl(mapGroup, mats.wood, 0.055, 0.065, 2.05, 8, 0.62, 1.02, 0, { cast: true });
  ctx.rbox(mapGroup, mats.wood, 1.58, 1.14, 0.09, 0.035, 0, 1.52, 0, { cast: true });
  const mapMat = new THREE.MeshStandardMaterial({ map: parkMapTexture(), roughness: 0.6 });
  ctx.mesh(mapGroup, new THREE.PlaneGeometry(1.46, 1.06), mapMat, 0, 1.52, 0.052, false, false);
  ctx.mesh(mapGroup, new THREE.PlaneGeometry(1.46, 1.06), mapMat, 0, 1.52, -0.052, false, false).rotation.y = Math.PI;
  ctx.rbox(mapGroup, mats.darkGreen, 1.66, 0.1, 0.24, 0.03, 0, 2.16, 0, { cast: true });
  ctx.addBoxCol(-14.2, -12.5, -9.48, -9.12, 'map');

  addWasteStation(ctx, -15.25, -10.4, 0.3);
  addParkSign(ctx, -22.8, -15.4, Math.PI - 0.25, '← Staw   •   Fontanna →');
  addParkSign(ctx, -27.9, -25.6, 0.35, '↑ Fontanna   •   Psi wybieg ←');

  // kwietniki przy wejściu do parku
  ctx.addFlowerPatch(-22.6, -10.6, 1.35, 0.55, 26, FLOWER_COLORS);
  ctx.addFlowerPatch(-12.6, -11.4, 1.0, 0.5, 18, FLOWER_COLORS);

  // dodatkowe kwietniki przed placem zabaw / wybiegiem
  ctx.addFlowerPatch(-24.5, -40.7, 0.75, 0.4, 12, FLOWER_COLORS);
  ctx.addFlowerPatch(-39.4, -40.0, 0.7, 0.4, 12, FLOWER_COLORS);

  finalizeFlowers(ctx);
}
