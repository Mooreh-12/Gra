import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mergeByMaterial, paintGeometry } from './optimize.js';
import { PARKING } from './world/shop.js';
import { physical, standard, makeRng, numberPlateTexture } from './assets.js';

const CAR_SPECS = {
  hatch: { len: 3.95, wid: 1.74, bodyH: 0.62, cabinLen: 2.05, cabinH: 0.6, cabinZ: -0.3, wheelR: 0.32 },
  sedan: { len: 4.5, wid: 1.78, bodyH: 0.6, cabinLen: 2.0, cabinH: 0.56, cabinZ: -0.18, wheelR: 0.32 },
  suv: { len: 4.35, wid: 1.84, bodyH: 0.78, cabinLen: 2.3, cabinH: 0.72, cabinZ: -0.32, wheelR: 0.36 },
  van: { len: 4.95, wid: 1.94, bodyH: 1.18, cabinLen: 2.95, cabinH: 0.86, cabinZ: -0.28, wheelR: 0.36 },
};

const CAR_COLORS = [
  '#c64f3d', '#2f6b8f', '#e0ad46', '#5c7a5a', '#ece6da',
  '#414a55', '#8d5b9a', '#d97b4a', '#3c8a86', '#b33a4a',
];

let plateCounter = 1000;

// ── Wspólna geometria kół (1 siatka z kolorami wierzchołków na koło) ──
const wheelGeoCache = new Map();
let wheelMergedMat = null;
function getWheelMaterial() {
  if (!wheelMergedMat) {
    wheelMergedMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.7, metalness: 0.32,
    });
  }
  return wheelMergedMat;
}

function getWheelGeometry(type, spec) {
  if (wheelGeoCache.has(type)) return wheelGeoCache.get(type);
  const { wheelR } = spec;
  const parts = [];
  const push = (geo, color) => {
    let g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) {
      if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    }
    paintGeometry(g, color);
    parts.push(g);
  };
  const tire = new THREE.CylinderGeometry(wheelR, wheelR, 0.23, 14);
  tire.rotateZ(Math.PI / 2);
  push(tire, 0x151617);
  const hub = new THREE.CylinderGeometry(wheelR * 0.56, wheelR * 0.56, 0.238, 8);
  hub.rotateZ(Math.PI / 2);
  push(hub, 0xb9bdc0);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI;
    const spoke = new THREE.BoxGeometry(0.245, 0.045, 0.045);
    spoke.translate(0, Math.cos(a) * wheelR * 0.3, Math.sin(a) * wheelR * 0.3);
    push(spoke, 0x202328);
  }
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  wheelGeoCache.set(type, merged);
  return merged;
}

function createCarMesh(ctx, opts = {}) {
  const spec = CAR_SPECS[opts.type ?? 'hatch'] || CAR_SPECS.hatch;
  const { len, wid, bodyH, cabinLen, cabinH, cabinZ, wheelR } = spec;
  const color = opts.color ?? CAR_COLORS[0];
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const paint = physical(color, 0.3, 0.42, {
    envMapIntensity: 1.25, clearcoat: 0.9, clearcoatRoughness: 0.1,
  });
  const paintDark = standard(new THREE.Color(color).multiplyScalar(0.62), 0.55, 0.3);
  const trimDark = standard(0x202328, 0.62, 0.25);
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x18262f, roughness: 0.06, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.04,
    envMapIntensity: 1.6,
  });
  const hubMat = standard(0xb9bdc0, 0.32, 0.82);
  const headMat = standard(0xfff8e2, 0.25, 0.1, { emissive: 0xffe7ad, emissiveIntensity: 1.25 });
  const tailMat = standard(0x9c1a16, 0.35, 0.1, { emissive: 0xff2a1c, emissiveIntensity: 0.55 });
  const plateMat = new THREE.MeshStandardMaterial({
    map: numberPlateTexture(`WX ${(plateCounter++ % 9000) + 1000 + (opts.plateOffset ?? 0)}`),
    roughness: 0.5, metalness: 0.05,
  });

  const add = (parent, geo, mat, x = 0, y = 0, z = 0, cast = true, recv = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    parent.add(m);
    return m;
  };

  const clearY = 0.34;
  const bodyY = clearY + bodyH * 0.5;
  // dolna bryła nadwozia
  add(body, new RoundedBoxGeometry(wid, bodyH, len, 2, 0.2), paint, 0, bodyY, 0);
  // nadkola / dolny pas
  add(body, new RoundedBoxGeometry(wid + 0.03, 0.2, len * 0.98, 1, 0.07), paintDark, 0, clearY + 0.52, 0, false, true);
  // zderzaki
  const bumperZ = len / 2 - 0.03;
  add(body, new RoundedBoxGeometry(wid * 0.99, 0.22, 0.18, 2, 0.07), trimDark, 0, clearY + 0.36, bumperZ, true, true);
  add(body, new RoundedBoxGeometry(wid * 0.99, 0.22, 0.18, 2, 0.07), trimDark, 0, clearY + 0.36, -bumperZ, true, true);
  // atrapa chłodnicy
  add(body, new RoundedBoxGeometry(wid * 0.46, 0.17, 0.06, 1, 0.025), trimDark, 0, clearY + 0.72, len / 2 + 0.005, false, false);
  for (let i = -1; i <= 1; i++) {
    add(body, new THREE.BoxGeometry(wid * 0.42, 0.018, 0.02), hubMat, 0, clearY + 0.72 + i * 0.045, len / 2 + 0.04, false, false);
  }
  // światła
  const lightX = wid / 2 - 0.32;
  const ly = clearY + bodyH * 0.72;
  for (const sx of [-1, 1]) {
    add(body, new RoundedBoxGeometry(0.34, 0.15, 0.07, 1, 0.035), headMat, sx * lightX, ly, len / 2 + 0.012, false, false);
    add(body, new RoundedBoxGeometry(0.31, 0.14, 0.07, 1, 0.035), tailMat, sx * lightX, ly, -len / 2 - 0.012, false, false);
    if (opts.type === 'van' || opts.type === 'suv') {
      add(body, new RoundedBoxGeometry(0.26, 0.1, 0.05, 1, 0.025), headMat, sx * lightX, ly - 0.16, len / 2 + 0.015, false, false);
    }
  }
  // tablice
  const plateFront = add(body, new THREE.PlaneGeometry(0.5, 0.125), plateMat, 0, clearY + 0.42, len / 2 + 0.078, false, false);
  plateFront.castShadow = false;
  const plateRear = add(body, new THREE.PlaneGeometry(0.5, 0.125), plateMat, 0, clearY + 0.55, -len / 2 - 0.078, false, false);
  plateRear.rotation.y = Math.PI;
  plateRear.castShadow = false;

  // kabina (szyby) + dach + słupki
  const cabinY = bodyY + bodyH / 2 + cabinH / 2 - 0.04;
  add(body, new RoundedBoxGeometry(wid * 0.85, cabinH, cabinLen, 2, 0.19), glass, 0, cabinY, cabinZ, true, true);
  const roofY = bodyY + bodyH / 2 + cabinH - 0.02;
  add(body, new RoundedBoxGeometry(wid * 0.83, 0.1, cabinLen * 0.9, 2, 0.055), paint, 0, roofY, cabinZ - 0.02, true, true);
  // słupki
  for (const sx of [-1, 1]) {
    const px = sx * (wid * 0.425 + 0.004);
    for (const pz of [cabinZ + cabinLen * 0.43, cabinZ - cabinLen * 0.43, cabinZ + 0.02]) {
      add(body, new THREE.BoxGeometry(0.045, cabinH * 0.92, pz === cabinZ + 0.02 ? 0.09 : 0.11), paint, px, cabinY, pz, false, false);
    }
    // lusterko
    add(body, new RoundedBoxGeometry(0.14, 0.1, 0.2, 1, 0.04), paint, sx * (wid / 2 + 0.09), bodyY + bodyH / 2 + 0.14, cabinZ + cabinLen * 0.36, true, true);
  }
  // klamki
  for (const sx of [-0.5, 0.5]) {
    for (const pz of [cabinZ + 0.1, cabinZ - cabinLen * 0.3]) {
      add(body, new THREE.BoxGeometry(0.02, 0.035, 0.16), hubMat, sx * wid * 0.93, bodyY + 0.1, pz, false, false);
    }
  }
  // relingi dachowe dla SUV-a
  if (opts.type === 'suv') {
    for (const sx of [-1, 1]) {
      add(body, new RoundedBoxGeometry(0.05, 0.06, cabinLen * 0.76, 1, 0.025), hubMat, sx * wid * 0.33, roofY + 0.07, cabinZ, true, true);
    }
  }
  // napis / pas na vanie
  if (opts.type === 'van') {
    add(body, new RoundedBoxGeometry(wid * 0.035, 0.34, len * 0.5, 1, 0.02), standard(0xd98f2c, 0.5), wid / 2 + 0.005, bodyY + 0.12, 0.1, false, false);
    add(body, new RoundedBoxGeometry(wid * 0.035, 0.34, len * 0.5, 1, 0.02), standard(0xd98f2c, 0.5), -wid / 2 - 0.005, bodyY + 0.12, 0.1, false, false);
  }

  // koła — wspólna scalona geometria (tarcza + felga + szprychy w 1 siatce)
  const wheels = [];
  const axleZ = len / 2 - 0.86;
  const wheelX = wid / 2 - 0.085;
  const wheelGeo = getWheelGeometry(opts.type ?? 'hatch', spec);
  const wheelMat = getWheelMaterial();
  for (const sx of [-1, 1]) {
    for (const sz of [-axleZ, axleZ]) {
      const wg = new THREE.Group();
      wg.position.set(sx * wheelX, wheelR, sz);
      root.add(wg);
      const wm = new THREE.Mesh(wheelGeo, wheelMat);
      wm.castShadow = true;
      wm.receiveShadow = true;
      wg.add(wm);
      wheels.push(wg);
    }
  }

  // scal stałe części nadwozia według materiału (kilkanaście → 8-9 siatek)
  mergeByMaterial([body]);
  // parkujące auta nie kręcą kołami — scal całe auto
  if (opts.static) mergeByMaterial([root]);

  return {
    root, body, wheels, paint, headMat, tailMat, dims: spec, len, wid,
    setBrake(on) {
      tailMat.emissiveIntensity = on ? 1.9 : 0.55;
    },
  };
}

// ─────────────────────────────────────────────────────────────
//  Parkujące auta + dostawczak + ruch uliczny
// ─────────────────────────────────────────────────────────────
export function createTraffic(ctx, opts = {}) {
  const rng = makeRng(654321);
  const group = new THREE.Group();
  ctx.scene.add(group);
  const getPlayer = opts.getPlayer ?? (() => null);
  const getPedestrians = opts.getPedestrians ?? (() => []);
  const onHorn = opts.onHorn ?? (() => {});
  const crosswalks = [-17.5, 40.6];

  // ── parkujące samochody na parkingu „Psi Raj” ─────────────
  const parkedSpecs = [
    { x: PARKING.parked[0], type: 'hatch', color: '#d7d1c5' },
    { x: PARKING.parked[1], type: 'suv', color: '#3c6e8f' },
    { x: PARKING.parked[2], type: 'sedan', color: '#a9433a' },
    { x: PARKING.parked[3], type: 'hatch', color: '#e0ad46' },
    { x: PARKING.vanX, type: 'van', color: '#ece6da' },
  ];
  for (let i = 0; i < parkedSpecs.length; i++) {
    const sp = parkedSpecs[i];
    const car = createCarMesh(ctx, { type: sp.type, color: sp.color, plateOffset: 300 + i * 17, static: true });
    const px = sp.x + (rng() - 0.5) * 0.16;
    const pz = PARKING.vanZ - 0.05 + (rng() - 0.5) * 0.1;
    car.root.position.set(px, 0.055, pz);
    car.root.rotation.y = Math.PI + (rng() - 0.5) * 0.05;
    car.setBrake(false);
    group.add(car.root);
    ctx.addBoxCol(px - car.wid / 2 - 0.12, px + car.wid / 2 + 0.12, pz - car.len / 2 - 0.12, pz + car.len / 2 + 0.12, 'parked-car');
  }

  // ── ruch uliczny ──────────────────────────────────────────
  const laneZ = 2.0;
  const traffic = [];
  const types = ['hatch', 'sedan', 'suv', 'hatch', 'sedan'];
  const initial = [
    { dir: 1, x: -48 }, { dir: 1, x: -10 }, { dir: 1, x: 28 },
    { dir: -1, x: 46 }, { dir: -1, x: 4 },
  ];
  for (let i = 0; i < initial.length; i++) {
    const color = CAR_COLORS[(i * 3 + 1) % CAR_COLORS.length];
    const type = types[i % types.length];
    const mesh = createCarMesh(ctx, { type, color, plateOffset: 500 + i * 23 });
    mesh.root.rotation.y = initial[i].dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    group.add(mesh.root);
    const cruise = 7.4 + rng() * 2.6;
    const entry = {
      mesh, dir: initial[i].dir, laneZ: initial[i].dir > 0 ? laneZ : -laneZ,
      x: initial[i].x, speed: cruise * 0.8, cruise, hornTimer: 0, wait: 0,
      colorIdx: (i * 3 + 1) % CAR_COLORS.length, typeIdx: i % types.length,
    };
    mesh.root.position.set(entry.x, 0.052, entry.laneZ);
    traffic.push(entry);
  }

  const tmpRoot = new THREE.Group();

  const update = (dt, time) => {
    // zbierz pieszych i gracza, którzy mogą wymusić hamowanie
    const walkers = [];
    const p = getPlayer();
    if (p) walkers.push({ x: p.x, z: p.z, isPlayer: true });
    for (const ped of getPedestrians()) walkers.push({ x: ped.x, z: ped.z, isPlayer: false });

    const nearCrosswalk = (c) => walkers.some((w) => Math.abs(w.x - c) < 2.7 && Math.abs(w.z) < 5.4);

    for (const car of traffic) {
      if (car.wait > 0) {
        car.wait -= dt;
        car.mesh.root.visible = false;
        if (car.wait <= 0) {
          // nowe wjazd na mapę z przeciwnej strony
          car.dir = rng() > 0.5 ? 1 : -1;
          car.laneZ = car.dir > 0 ? laneZ : -laneZ;
          car.x = -car.dir * (70 + rng() * 4);
          car.cruise = 7.4 + rng() * 2.8;
          car.speed = car.cruise;
          car.colorIdx = Math.floor(rng() * CAR_COLORS.length);
          car.typeIdx = Math.floor(rng() * types.length);
          car.mesh.paint.color.set(CAR_COLORS[car.colorIdx]);
          car.mesh.root.rotation.y = car.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
          car.hornTimer = 0;
          car.mesh.root.visible = true;
          car.mesh.root.position.set(car.x, 0.052, car.laneZ);
        }
        continue;
      }

      const halfLen = car.mesh.len / 2;
      let target = car.cruise;
      let limitStep = Infinity;
      let braking = false;

      // przejścia dla pieszych
      for (const c of crosswalks) {
        const stopX = c - car.dir * (1.75 + halfLen + 0.35);
        const dStop = (stopX - car.x) * car.dir;
        if (dStop < -1.2 || dStop > 14) continue;
        if (nearCrosswalk(c)) {
          if (dStop > -1.2) {
            limitStep = Math.min(limitStep, Math.max(0, dStop - 0.25));
            const t = Math.max(0, (dStop - 0.5) * 0.85);
            if (t < target) { target = t; braking = true; }
          }
        }
      }

      // osoba na pasie ruchu przed autem
      for (const w of walkers) {
        const lateral = Math.abs(w.z - car.laneZ);
        if (lateral > 1.55) continue;
        const dObj = (w.x - car.x) * car.dir;
        const gap = dObj - halfLen; // od zderzaka do osoby
        if (gap > -0.4 && gap < 9.5) {
          const t = Math.max(0, (gap - 1.7) * 1.05);
          if (t < target) { target = t; braking = true; }
          if (gap > 1.2) limitStep = Math.min(limitStep, Math.max(0, gap - 1.25));
          else limitStep = 0;
        }
      }

      // płynna zmiana prędkości
      if (target < car.speed) car.speed = Math.max(target, car.speed - 12 * dt);
      else car.speed = Math.min(target, car.speed + 3.2 * dt);
      if (limitStep !== Infinity) {
        if (limitStep <= 0.001) { car.speed = Math.min(car.speed, 0.4); }
      }
      let step = car.speed * dt;
      if (limitStep !== Infinity) step = Math.min(step, limitStep);
      if (step <= 0.0001) { step = 0; car.speed = Math.min(car.speed, 0.15); }
      car.x += car.dir * step;
      car.mesh.setBrake(braking || car.speed < 0.4);
      car.mesh.root.position.set(car.x, 0.052, car.laneZ);
      const spin = step / car.mesh.dims.wheelR;
      for (const w of car.mesh.wheels) w.rotation.x += spin;

      // trąbienie na gracza, który blokuje jezdnię
      if (p && car.speed < 0.3) {
        const dObj = (p.x - car.x) * car.dir;
        if (dObj > 0 && dObj < halfLen + 5 && Math.abs(p.z - car.laneZ) < 1.7) {
          car.hornTimer += dt;
          if (car.hornTimer > 1.6) {
            car.hornTimer = -3;
            onHorn(car);
          }
        } else if (car.hornTimer > 0) car.hornTimer = 0;
      } else if (car.hornTimer > 0) car.hornTimer = 0;

      // zjazd z mapy → oczekiwanie → ponowny wjazd
      if (Math.abs(car.x) > 70) {
        car.wait = 1.2 + rng() * 2.8;
        car.mesh.root.visible = false;
      }
    }
  };

  return { update, traffic, parkedRoot: group };
}

export { createCarMesh };
