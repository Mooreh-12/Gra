import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { getFurTexture, furMaterial, standard, getCloudTexture } from './assets.js';
import { mergeColoredBones, mergeByMaterial } from './optimize.js';

// ─────────────────────────────────────────────────────────────
//  Smoczek (dynamiczna lina) renderowany jako cienka tuba
// ─────────────────────────────────────────────────────────────
const _leashP = new THREE.Vector3();
const _leashP1 = new THREE.Vector3();
const _leashP2 = new THREE.Vector3();
const _leashT = new THREE.Vector3();
const _leashN = new THREE.Vector3();
const _leashB = new THREE.Vector3();
const _leashTmp = new THREE.Vector3();
const _leashPrevT = new THREE.Vector3();

export class Leash {
  constructor(scene, color = '#d24b34', radius = 0.013) {
    this.scene = scene;
    this.radius = radius;
    this.material = new THREE.MeshStandardMaterial({
      color, roughness: 0.72, metalness: 0.02, envMapIntensity: 0.4,
    });
    this.segments = 10;
    this.radial = 5;
    const count = (this.segments + 1) * (this.radial + 1);
    this._positions = new Float32Array(count * 3);
    this._normals = new Float32Array(count * 3);
    const indices = [];
    for (let j = 1; j <= this.segments; j++) {
      for (let i = 1; i <= this.radial; i++) {
        const a = (this.radial + 1) * (j - 1) + (i - 1);
        const b = (this.radial + 1) * j + (i - 1);
        const c = (this.radial + 1) * j + i;
        const d = (this.radial + 1) * (j - 1) + i;
        indices.push(a, b, d, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(this._positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    const norAttr = new THREE.BufferAttribute(this._normals, 3);
    norAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('normal', norAttr);
    geo.setIndex(indices);
    this._geo = geo;
    this.mesh = new THREE.Mesh(geo, this.material);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    scene.add(this.mesh);
    this._initialized = false;
  }

  update(start, end, slack = 1) {
    const P = _leashP, P1 = _leashP1, P2 = _leashP2;
    P.copy(start);
    P2.copy(end);
    const dist = P.distanceTo(P2);
    if (dist < 1e-4) return;
    const sag = THREE.MathUtils.clamp(0.06 + dist * 0.05, 0.03, 0.55) * slack;
    P1.copy(P).add(P2).multiplyScalar(0.5);
    P1.y = (P.y + P2.y) * 0.5 - sag * 2;

    const segs = this.segments, radial = this.radial;
    const pos = this._positions, nor = this._normals;
    const r = this.radius;

    // styczna początkowa → normalna startowa
    _leashT.subVectors(P1, P).multiplyScalar(2);
    if (_leashT.lengthSq() < 1e-8) _leashT.set(0, 1, 0);
    _leashT.normalize();
    const ax = Math.abs(_leashT.x), ay = Math.abs(_leashT.y), az = Math.abs(_leashT.z);
    if (ax <= ay && ax <= az) _leashN.set(0, -_leashT.z, _leashT.y);
    else if (ay <= az) _leashN.set(-_leashT.z, 0, _leashT.x);
    else _leashN.set(-_leashT.y, _leashT.x, 0);
    _leashN.normalize();
    _leashPrevT.copy(_leashT);

    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const it = 1 - t;
      // punkt na krzywej Béziera (stopień 2)
      const px = it * it * P.x + 2 * it * t * P1.x + t * t * P2.x;
      const py = it * it * P.y + 2 * it * t * P1.y + t * t * P2.y;
      const pz = it * it * P.z + 2 * it * t * P1.z + t * t * P2.z;
      // styczna
      _leashT.set(
        (P1.x - P.x) * 2 * it + (P2.x - P1.x) * 2 * t,
        (P1.y - P.y) * 2 * it + (P2.y - P1.y) * 2 * t,
        (P1.z - P.z) * 2 * it + (P2.z - P1.z) * 2 * t,
      );
      if (_leashT.lengthSq() < 1e-8) _leashT.copy(_leashPrevT);
      else _leashT.normalize();
      // transport równoległy normalnej
      if (j > 0) {
        const dot = _leashN.dot(_leashT);
        _leashN.addScaledVector(_leashT, -dot);
        if (_leashN.lengthSq() < 1e-8) {
          if (ax <= ay && ax <= az) _leashN.set(0, -_leashT.z, _leashT.y);
          else if (ay <= az) _leashN.set(-_leashT.z, 0, _leashT.x);
          else _leashN.set(-_leashT.y, _leashT.x, 0);
        }
        _leashN.normalize();
      }
      _leashB.crossVectors(_leashT, _leashN).normalize();
      _leashPrevT.copy(_leashT);
      for (let i = 0; i <= radial; i++) {
        const v = (i / radial) * Math.PI * 2;
        const cx = Math.cos(v), sx = Math.sin(v);
        _leashTmp.set(0, 0, 0).addScaledVector(_leashN, cx).addScaledVector(_leashB, sx);
        const idx = (j * (radial + 1) + i) * 3;
        pos[idx] = px + _leashTmp.x * r;
        pos[idx + 1] = py + _leashTmp.y * r;
        pos[idx + 2] = pz + _leashTmp.z * r;
        nor[idx] = _leashTmp.x;
        nor[idx + 1] = _leashTmp.y;
        nor[idx + 2] = _leashTmp.z;
      }
    }
    this._geo.attributes.position.needsUpdate = true;
    this._geo.attributes.normal.needsUpdate = true;
    this._initialized = true;
  }

  dispose() {
    this.scene.remove(this.mesh);
    this._geo.dispose();
    this.material.dispose();
  }
}

// ─────────────────────────────────────────────────────────────
//  Człowiek — grywalna postać oraz przechodnie
// ─────────────────────────────────────────────────────────────
export const HUMAN_PALETTES = [
  { jacket: '#e2a13a', pants: '#27364c', beanie: '#1e6a70', pom: '#f3e4c6', shoes: '#7b593c', sole: '#ece3d2' },
  { jacket: '#3f6f8c', pants: '#3c3f48', beanie: null, hair: '#3a2a20', shoes: '#4e4238', sole: '#d9d1c4' },
  { jacket: '#8c5a46', pants: '#4a4e57', beanie: null, hair: '#6e6258', shoes: '#3f3933', sole: '#cfc7b8' },
  { jacket: '#d86b4b', pants: '#24262c', beanie: null, hair: '#2c211b', shoes: '#e8e0d3', sole: '#f6f2ea' },
  { jacket: '#d9b13f', pants: '#202b41', beanie: null, hair: '#4b3425', shoes: '#3d3c3f', sole: '#e8e3da' },
  { jacket: '#7f5c91', pants: '#2f3440', beanie: null, hair: '#8c5d3a', shoes: '#5b4032', sole: '#d8d0c3' },
  { jacket: '#557a5a', pants: '#6a655a', beanie: null, hair: '#bfb7aa', shoes: '#5d4a3a', sole: '#d9d1c1' },
];

export function createHuman(opts = {}) {
  const o = {
    jacket: 0xe2a13a, pants: 0x27364c, skin: 0xd7a37d, hair: 0x3a2a20,
    beanie: 0x1e6a70, pom: 0xf3e4c6, shoes: 0x7b593c, sole: 0xece3d2,
    backpack: 0x35473c, hasBackpack: false, bag: null, scale: 1, cap: null, ...opts,
  };
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);

  const M = {
    jacket: standard(o.jacket, 0.86),
    jacketDark: standard(new THREE.Color(o.jacket).multiplyScalar(0.72), 0.9),
    pants: standard(o.pants, 0.92),
    skin: standard(o.skin, 0.66),
    skinShade: standard(new THREE.Color(o.skin).multiplyScalar(0.84), 0.7),
    hair: standard(o.hair, 0.86),
    shoes: standard(o.shoes, 0.7),
    sole: standard(o.sole, 0.8),
    dark: standard(0x24262a, 0.55),
    white: standard(0xf3f0e8, 0.4),
    iris: standard(0x3b2a1e, 0.35),
    lip: standard(0x8b4e45, 0.7),
    band: standard(0xebe6da, 0.55, 0.15, { emissive: 0x33312c, emissiveIntensity: 0.35 }),
  };

  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // ── nogi ──────────────────────────────────────────────────
  const makeLeg = (side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.095, 0.91, 0);
    visual.add(hip);
    add(hip, new THREE.CapsuleGeometry(0.077, 0.25, 3, 7), M.pants, 0, -0.21, 0);
    const knee = new THREE.Group();
    knee.position.set(0, -0.42, 0);
    hip.add(knee);
    add(knee, new THREE.CapsuleGeometry(0.062, 0.25, 3, 7), M.pants, 0, -0.19, 0);
    add(knee, new RoundedBoxGeometry(0.125, 0.11, 0.265, 2, 0.045), M.shoes, 0, -0.378, 0.055);
    add(knee, new RoundedBoxGeometry(0.132, 0.036, 0.275, 1, 0.018), M.sole, 0, -0.432, 0.055);
    // nosek buta
    add(knee, new RoundedBoxGeometry(0.11, 0.055, 0.07, 1, 0.025), M.sole, 0, -0.405, 0.178);
    return { hip, knee };
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  // ── miednica i tors ───────────────────────────────────────
  add(visual, new RoundedBoxGeometry(0.335, 0.23, 0.235, 2, 0.085), M.pants, 0, 0.945, 0);
  const torso = new THREE.Group();
  torso.position.set(0, 1.255, 0);
  visual.add(torso);
  add(torso, new RoundedBoxGeometry(0.425, 0.56, 0.255, 3, 0.115), M.jacket, 0, 0, 0);
  const ty = (y) => y - 1.255;
  // ściągacz przy dole kurtki
  add(torso, new RoundedBoxGeometry(0.418, 0.075, 0.25, 2, 0.035), M.jacketDark, 0, ty(0.995), 0);
  // zamek błyskawiczny
  add(torso, new THREE.BoxGeometry(0.018, 0.49, 0.015), M.dark, 0, 0, 0.128);
  add(torso, new THREE.BoxGeometry(0.034, 0.055, 0.024), M.band, 0, ty(1.47), 0.132);
  // odblaskowa taśma
  add(torso, new THREE.BoxGeometry(0.39, 0.034, 0.012), M.band, 0, ty(1.165), 0.13);
  add(torso, new THREE.BoxGeometry(0.39, 0.034, 0.012), M.band, 0, ty(1.14), 0.13);
  // naszywka
  const patch = add(torso, new THREE.BoxGeometry(0.085, 0.058, 0.012), M.jacketDark, -0.125, ty(1.365), 0.132);
  add(patch, new THREE.BoxGeometry(0.045, 0.012, 0.014), M.band, 0, 0.0, 0.004);
  // kieszenie
  add(torso, new RoundedBoxGeometry(0.11, 0.075, 0.02, 1, 0.02), M.jacketDark, -0.115, ty(1.075), 0.126);
  add(torso, new RoundedBoxGeometry(0.11, 0.075, 0.02, 1, 0.02), M.jacketDark, 0.115, ty(1.075), 0.126);
  // kołnierz
  const collar = add(torso, new THREE.TorusGeometry(0.1, 0.035, 6, 14), M.jacketDark, 0, ty(1.53), -0.005);
  collar.rotation.x = Math.PI / 2;
  collar.scale.set(1.08, 0.95, 1);

  // ── plecak ────────────────────────────────────────────────
  let backpack = null;
  if (o.hasBackpack) {
    backpack = new THREE.Group();
    visual.add(backpack);
    add(backpack, new RoundedBoxGeometry(0.34, 0.42, 0.19, 2, 0.085), standard(o.backpack, 0.88), 0, 1.27, -0.215);
    add(backpack, new RoundedBoxGeometry(0.26, 0.2, 0.075, 1, 0.04), standard(new THREE.Color(o.backpack).multiplyScalar(0.8), 0.9), 0, 1.18, -0.32);
    add(backpack, new RoundedBoxGeometry(0.3, 0.055, 0.2, 1, 0.03), standard(new THREE.Color(o.backpack).multiplyScalar(0.7), 0.9), 0, 1.48, -0.215);
    for (const sx of [-1, 1]) {
      add(backpack, new THREE.BoxGeometry(0.04, 0.46, 0.03), M.jacketDark, sx * 0.13, 1.34, -0.11);
      add(backpack, new THREE.BoxGeometry(0.038, 0.42, 0.028), standard(0x2d3a32, 0.9), sx * 0.135, 1.3, 0.118);
    }
    // rolka worków na smycze
    const roll = add(backpack, new THREE.CylinderGeometry(0.042, 0.042, 0.24, 8), standard(0x6f9c5a, 0.85), -0.195, 1.07, -0.265);
    roll.rotation.z = Math.PI / 2;
  }

  // ── ręce ──────────────────────────────────────────────────
  const makeArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.25, 1.435, 0);
    shoulder.rotation.z = side * 0.1;
    visual.add(shoulder);
    add(shoulder, new THREE.SphereGeometry(0.078, 8, 6), M.jacket, 0, 0.005, 0);
    add(shoulder, new THREE.CapsuleGeometry(0.062, 0.215, 2, 7), M.jacket, 0, -0.15, 0);
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.305, 0);
    shoulder.add(elbow);
    add(elbow, new THREE.CapsuleGeometry(0.054, 0.21, 2, 7), M.jacket, 0, -0.145, 0);
    add(elbow, new THREE.CylinderGeometry(0.058, 0.058, 0.045, 8), M.jacketDark, 0, -0.27, 0);
    const hand = add(elbow, new THREE.SphereGeometry(0.06, 8, 6), M.skin, 0, -0.33, 0.008);
    hand.scale.set(0.84, 1.12, 0.94);
    return { shoulder, elbow };
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // ── szyja i głowa ─────────────────────────────────────────
  add(visual, new THREE.CylinderGeometry(0.052, 0.06, 0.12, 8), M.skin, 0, 1.55, 0);
  const head = new THREE.Group();
  head.position.set(0, 1.56, 0);
  visual.add(head);
  const skull = add(head, new THREE.SphereGeometry(0.125, 16, 12), M.skin, 0, 0.095, 0.005);
  skull.scale.set(1.0, 1.13, 0.98);
  add(head, new THREE.SphereGeometry(0.075, 10, 8), M.skin, 0, 0.035, 0.05).scale.set(1.0, 0.82, 0.92);
  for (const sx of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.034, 8, 6), M.skinShade, sx * 0.123, 0.095, -0.002).scale.set(0.52, 1.0, 0.8);
    const eye = add(head, new THREE.SphereGeometry(0.022, 8, 6), M.white, sx * 0.044, 0.118, 0.108);
    eye.scale.set(1, 0.9, 0.5);
    eye.castShadow = false;
    const iris = add(head, new THREE.SphereGeometry(0.0115, 6, 5), M.iris, sx * 0.044, 0.118, 0.119);
    iris.scale.set(1, 1, 0.45);
    iris.castShadow = false;
    const brow = add(head, new THREE.BoxGeometry(0.05, 0.01, 0.013), M.hair, sx * 0.044, 0.153, 0.114);
    brow.rotation.z = -sx * 0.1;
    brow.castShadow = false;
  }
  const nose = add(head, new THREE.SphereGeometry(0.022, 8, 6), M.skinShade, 0, 0.087, 0.128);
  nose.scale.set(0.8, 1.0, 0.95);
  add(head, new THREE.BoxGeometry(0.045, 0.007, 0.012), M.lip, 0, 0.048, 0.121).castShadow = false;

  // włosy (widoczne pod czapką lub zamiast niej)
  const hairMat = M.hair;
  const hairBack = add(head, new THREE.SphereGeometry(0.131, 14, 10), hairMat, 0, 0.136, -0.038);
  hairBack.scale.set(1.03, 0.98, 1.0);
  for (const sx of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.042, 8, 6), hairMat, sx * 0.112, 0.065, -0.02).scale.set(0.65, 1.15, 1.0);
  }
  // grzywka
  const fringe = add(head, new THREE.SphereGeometry(0.105, 10, 6), hairMat, 0, 0.19, 0.035);
  fringe.scale.set(1.12, 0.45, 0.72);
  fringe.castShadow = false;

  let hat = null;
  if (o.beanie) {
    hat = new THREE.Group();
    head.add(hat);
    const crown = add(hat, new THREE.SphereGeometry(0.139, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), standard(o.beanie, 0.94, 0, { side: THREE.DoubleSide }), 0, 0.13, -0.008);
    crown.scale.set(1.02, 1.05, 1.03);
    const cuff = add(hat, new THREE.TorusGeometry(0.128, 0.03, 6, 16), standard(new THREE.Color(o.beanie).multiplyScalar(1.14), 0.95), 0, 0.138, -0.008);
    cuff.rotation.x = Math.PI / 2;
    cuff.scale.set(1.0, 0.97, 1.0);
    const pom = add(hat, new THREE.SphereGeometry(0.042, 8, 6), standard(o.pom, 0.95), 0, 0.315, -0.012);
    pom.scale.set(1, 0.95, 1);
    // ukryj grzywkę pod czapką
    fringe.visible = false;
  } else if (o.cap) {
    hat = new THREE.Group();
    head.add(hat);
    const crown = add(hat, new THREE.SphereGeometry(0.136, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), standard(o.cap, 0.88), 0, 0.14, -0.005);
    crown.scale.set(1.02, 0.92, 1.04);
    const brim = add(hat, new THREE.CylinderGeometry(0.13, 0.13, 0.018, 12, 1, false, 0, Math.PI), standard(new THREE.Color(o.cap).multiplyScalar(0.85), 0.9), 0, 0.155, 0.095);
    brim.rotation.y = -Math.PI / 2;
    brim.rotation.x = 0.12;
    brim.scale.set(1, 1, 0.95);
    fringe.visible = false;
  }

  if (o.bag) {
    const bagMat = standard(o.bag, 0.85);
    add(visual, new RoundedBoxGeometry(0.085, 0.29, 0.3, 2, 0.035), bagMat, -0.335, 0.92, 0.0);
    add(visual, new THREE.BoxGeometry(0.025, 0.46, 0.03), standard(new THREE.Color(o.bag).multiplyScalar(0.62), 0.86), -0.31, 1.2, -0.05).rotation.x = -0.05;
    add(visual, new THREE.BoxGeometry(0.025, 0.46, 0.03), standard(new THREE.Color(o.bag).multiplyScalar(0.62), 0.86), -0.31, 1.2, 0.05).rotation.x = 0.05;
  }

  root.scale.setScalar(o.scale);
  root.traverse((m) => {
    if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; }
  });
  // scal stałe części każdej kości w jeden pociągnięty pędzel (mniej draw calls)
  mergeColoredBones([
    visual, torso, head,
    legL.hip, legR.hip, legL.knee, legR.knee,
    armL.shoulder, armR.shoulder, armL.elbow, armR.elbow,
  ]);

  return {
    root, visual, torso, head, hat, backpack,
    legL: legL.hip, legR: legR.hip, kneeL: legL.knee, kneeR: legR.knee,
    armL: armL.shoulder, armR: armR.shoulder, elbowL: armL.elbow, elbowR: armR.elbow,
    phase: 0, amp: 0, time: 0, bend: 0, opts: o, height: 1.8 * o.scale,
  };
}

export function updateHumanRig(rig, dt, speed, opts = {}) {
  const time = opts.time ?? 0;
  const moving = speed > 0.15;
  const isRun = speed > 5.0 || opts.run;
  const stride = isRun ? 0.74 : 0.62;
  const targetAmp = moving ? Math.min(1.25, speed / (isRun ? 5.2 : 3.9)) * stride : 0;
  rig.amp = THREE.MathUtils.lerp(rig.amp, targetAmp, 1 - Math.exp(-10 * dt));
  const freq = moving ? (2.4 + Math.min(speed, 7.2) * 1.78) : 0;
  rig.phase += dt * freq;
  rig.time = time;
  const s = Math.sin(rig.phase);
  const c = Math.cos(rig.phase);
  const a = rig.amp;
  const blend = Math.min(1, a / 0.25);

  rig.legL.rotation.x = s * a;
  rig.legR.rotation.x = -s * a;
  rig.kneeL.rotation.x = 0.05 + Math.max(0, -c) * a * 1.35 * blend;
  rig.kneeR.rotation.x = 0.05 + Math.max(0, c) * a * 1.35 * blend;

  rig.armL.rotation.x = -s * a * 0.72;
  rig.armR.rotation.x = s * a * 0.72;
  rig.elbowL.rotation.x = -0.22 - Math.max(0, -s) * a * 0.55;
  rig.elbowR.rotation.x = -0.22 - Math.max(0, s) * a * 0.55;
  rig.armL.rotation.z = -0.1 - a * 0.02;
  rig.armR.rotation.z = 0.1 + a * 0.02;

  rig.torso.rotation.y = s * a * 0.085;
  rig.torso.rotation.x = 0.025 + a * 0.035;
  rig.head.rotation.y = -s * a * 0.045;
  rig.head.rotation.x = -0.02 * a + Math.sin(time * 0.8 + 1.3) * 0.02 * (1 - blend);

  const bob = Math.abs(Math.sin(rig.phase)) * 0.032 * a + Math.sin(time * 1.9) * 0.005 * (1 - blend);
  rig.visual.position.y = bob;
  rig.visual.rotation.z = s * a * 0.022;

  // skłon do sprzątania / głaskania
  rig.bend = THREE.MathUtils.lerp(rig.bend, opts.bend ?? 0, 1 - Math.exp(-12 * dt));
  rig.visual.rotation.x = rig.bend * 0.55;
  rig.visual.position.y -= rig.bend * 0.07;
  if (rig.bend > 0.02) {
    rig.armL.rotation.x -= rig.bend * 0.85;
    rig.armR.rotation.x -= rig.bend * 0.85;
  }
}

// ─────────────────────────────────────────────────────────────
//  Pies — proceduralny, rasowy model z animacją
// ─────────────────────────────────────────────────────────────
const sphereGeo = new THREE.SphereGeometry(1, 14, 10);
const sphereLow = new THREE.SphereGeometry(1, 10, 7);
const collarColors = [0xd34832, 0x1f7b84, 0xd5a02d, 0x6d4d9c, 0x3a6fb0, 0xb8507f];

export function createDogMesh(breed, opts = {}) {
  const seed = opts.seed ?? 1;
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);
  root.scale.setScalar(breed.size);
  const len = breed.length;
  const gir = breed.girth;
  const legScale = breed.leg;

  const fur = furMaterial(breed.coat, breed.coat2, 700, seed, 0.045);
  const fur2 = furMaterial(breed.coat2, breed.coat, 760, seed + 3, 0.045);
  const light = furMaterial(breed.accent, breed.coat, 620, seed + 7, 0.035);
  const muzzleMat = furMaterial(breed.muzzle, breed.coat2, 500, seed + 11, 0.03);
  const noseMat = standard(0x17120f, 0.32, 0.05);
  const eyeMat = standard(0x0c0908, 0.16, 0.1);
  const collarMat = standard(collarColors[(seed + (opts.collarShift ?? 0)) % collarColors.length], 0.62);
  const tagMat = standard(0xe6c05a, 0.3, 0.85);

  const add = (parent, geo, mat, sx = 1, sy = 1, sz = 1, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const addNoShadow = (parent, geo, mat, sx = 1, sy = 1, sz = 1, x = 0, y = 0, z = 0) => {
    const m = add(parent, geo, mat, sx, sy, sz, x, y, z);
    m.castShadow = false;
    return m;
  };

  // ── tułów (obniżany przy krótkich łapach) ─────────────────
  const drop = (1 - legScale) * 0.46;
  const body = new THREE.Group();
  body.position.y = 0.56 - drop;
  visual.add(body);
  const bodyBaseY = body.position.y;

  add(body, sphereGeo, fur, 0.205 * gir, 0.225 * gir, 0.40 * len, 0, 0, 0);
  add(body, sphereGeo, fur, 0.212 * gir, 0.25 * gir, 0.24 * len, 0, 0.035, 0.19 * len);
  add(body, sphereGeo, fur, 0.208 * gir, 0.238 * gir, 0.24 * len, 0, 0.015, -0.21 * len);
  // jasny brzuch
  addNoShadow(body, sphereGeo, light, 0.15 * gir, 0.145 * gir, 0.31 * len, 0, -0.095 * gir, 0.03);

  if (breed.saddle) {
    add(body, sphereGeo, fur2, 0.18 * gir, 0.168 * gir, 0.3 * len, 0, 0.093 * gir, -0.09 * len);
  }
  if (breed.socks) {
    // białe "skarpetki" i krawat na szyi obsługiwane przy łapach
  }

  // ── szyja, obroża, głowa ──────────────────────────────────
  const neck = add(body, new THREE.CapsuleGeometry(0.108 * gir, 0.19, 3, 7), fur, 1, 1, 1, 0, 0.2, 0.31 * len);
  neck.rotation.x = 0.74;
  add(body, sphereGeo, light, 0.125 * gir, 0.17 * gir, 0.12 * len, 0, 0.115, 0.35 * len); // kryza

  const collar = add(body, new THREE.CylinderGeometry(0.118 * gir + 0.008, 0.128 * gir + 0.008, 0.06, 10, 1, true), collarMat, 1, 1, 1, 0, 0.255, 0.39 * len);
  collar.rotation.x = 0.74;
  const tag = add(body, new THREE.SphereGeometry(0.03, 6, 5), tagMat, 1, 0.55, 1, 0.02, 0.165, 0.47 * len);
  tag.castShadow = false;

  const leashAnchor = new THREE.Object3D();
  leashAnchor.position.set(0, 0.245, 0.43 * len);
  body.add(leashAnchor);

  const head = new THREE.Group();
  head.position.set(0, 0.31, 0.44 * len);
  body.add(head);
  if (opts.headTilt) head.rotation.z = opts.headTilt;

  // czerech
  add(head, sphereGeo, fur, 0.157, 0.158, 0.165, 0, 0.04, 0.055);
  // policzki / puch
  if (breed.fluffy > 0.5) {
    const fl = breed.fluffy;
    add(head, sphereLow, light, 0.135, 0.125, 0.125, 0, 0.0, 0.1);
    add(head, sphereLow, fur, 0.08, 0.08, 0.075, -0.09, 0.08, 0.075);
    add(head, sphereLow, fur, 0.08, 0.08, 0.075, 0.09, 0.08, 0.075);
    add(head, sphereLow, light, 0.07 * fl, 0.065 * fl, 0.07 * fl, 0, 0.19, 0.04);
  }

  // biała maska / znaczenia
  if (breed.mask) {
    add(head, sphereGeo, light, 0.062, 0.085, 0.07, -0.058, 0.03, 0.14);
    add(head, sphereGeo, light, 0.062, 0.085, 0.07, 0.058, 0.03, 0.14);
    add(head, sphereGeo, light, 0.032, 0.13, 0.065, 0, 0.095, 0.128);
  }

  // kufa
  const muzzle = add(head, sphereGeo, muzzleMat, 0.09, 0.077, 0.135, 0, 0.0, 0.205);
  if (breed.flat) {
    muzzle.scale.set(0.115, 0.07, 0.09);
    muzzle.position.z = 0.195;
    add(head, sphereLow, muzzleMat, 0.092, 0.048, 0.06, 0, -0.03, 0.215);
  } else {
    add(head, sphereLow, muzzleMat, 0.073, 0.043, 0.1, 0, -0.043, 0.225);
  }
  const noseZ = breed.flat ? 0.278 : 0.328;
  const nose = addNoShadow(head, sphereLow, noseMat, 0.05, 0.038, 0.036, 0, 0.022, noseZ);
  nose.castShadow = true;

  // oczy i brwi
  const eyeWhiteMat = standard(0xffffff, 0.2);
  for (const sx of [-1, 1]) {
    addNoShadow(head, sphereLow, light, 0.036, 0.02, 0.03, sx * 0.078, 0.135, 0.152);
    const eye = addNoShadow(head, sphereLow, eyeMat, 0.027, 0.03, 0.025, sx * 0.076, 0.085, 0.172);
    eye.castShadow = false;
    addNoShadow(head, sphereLow, eyeWhiteMat, 0.0075, 0.0085, 0.006, sx * 0.068, 0.098, 0.193);
    // brew
    const brow = addNoShadow(head, sphereLow, light, 0.033, 0.014, 0.022, sx * 0.074, 0.137, 0.15);
    brow.rotation.z = -sx * 0.25;
  }

  // uszy
  const innerEarMat = standard(0x9c6a60, 0.9);
  const ears = [];
  for (const sx of [-1, 1]) {
    const ear = new THREE.Group();
    ear.position.set(sx * 0.118, 0.105, 0.045);
    head.add(ear);
    if (breed.ear === 'floppy') {
      const es = breed.earSize;
      const m = add(ear, new RoundedBoxGeometry(0.085 * es, 0.23 * es, 0.05, 2, 0.028), fur2, 1, 1, 1, sx * 0.018, -0.095 * es, 0.005);
      m.rotation.z = sx * 0.16;
      m.rotation.x = 0.1;
    } else if (breed.ear === 'bat') {
      const es = breed.earSize;
      const m = add(ear, sphereGeo, fur, 0.07 * es, 0.145 * es, 0.045, sx * 0.025, 0.085 * es, 0);
      m.rotation.z = -sx * 0.3;
    } else if (breed.ear === 'semi') {
      const m = add(ear, new THREE.ConeGeometry(0.066, 0.18, 8), fur, 1, 1, 0.75, sx * 0.018, 0.075, 0);
      m.rotation.z = -sx * 0.52;
    } else {
      const es = breed.earSize;
      const m = add(ear, new THREE.ConeGeometry(0.077 * es, 0.21 * es, 8), fur, 1, 1, 0.8, sx * 0.012, 0.105 * es, -0.005);
      m.rotation.z = -sx * 0.2;
      m.rotation.x = -0.08;
      // wnętrze ucha
      const inner = addNoShadow(ear, new THREE.ConeGeometry(0.045 * es, 0.145 * es, 7), innerEarMat, 1, 1, 0.45, sx * 0.012, 0.098 * es, 0.015);
      inner.rotation.z = -sx * 0.2;
      inner.rotation.x = -0.08;
    }
    ears.push(ear);
  }

  // ogon
  const tail = new THREE.Group();
  tail.position.set(0, 0.12, -0.42 * len);
  tail.rotation.order = 'YXZ';
  body.add(tail);
  const style = breed.tail;
  if (style === 'pom') {
    add(tail, new THREE.CapsuleGeometry(0.045, 0.08, 2, 6), fur, 1, 1, 1, 0, 0.07, 0);
    add(tail, sphereLow, breed.fluffy > 0.5 ? light : fur, 0.085, 0.09, 0.085, 0, 0.17, 0);
    tail.rotation.x = -0.35;
  } else if (style === 'curl') {
    const curl = add(tail, new THREE.TorusGeometry(0.145, 0.052, 6, 12, Math.PI * 1.3), fur);
    curl.rotation.set(0, Math.PI / 2, Math.PI * 0.52);
    curl.position.set(0, 0.09, -0.035);
    tail.rotation.x = 0;
  } else {
    const feather = style === 'feather';
    const saber = style === 'saber';
    const tilt = saber ? -1.02 : style === 'curl' ? -0.8 : -1.12;
    tail.rotation.x = tilt;
    const tlen = feather ? 0.36 : saber ? 0.37 : 0.31;
    add(tail, new THREE.CapsuleGeometry(feather || saber ? 0.058 : 0.047, tlen, 2, 7), fur, 1, 1, 1, 0, 0.05 + tlen * 0.5, 0);
    if (feather) {
      add(tail, sphereLow, light, 0.085, 0.16, 0.085, 0, 0.05 + tlen * 0.86, 0);
    } else if (saber) {
      add(tail, sphereLow, fur2, 0.062, 0.11, 0.062, 0, 0.06 + tlen * 0.9, 0);
    }
  }

  // ── łapy ──────────────────────────────────────────────────
  const legX = 0.125 * gir + 0.006;
  const frontZ = 0.265 * len;
  const backZ = -0.275 * len;
  const thick = 0.062 * (0.84 + 0.16 * gir);
  const legs = [];
  const legDefs = [
    [-legX, frontZ, 'FL', 0],
    [legX, frontZ, 'FR', Math.PI],
    [-legX, backZ, 'BL', Math.PI],
    [legX, backZ, 'BR', 0],
  ];
  for (const [lx, lz, name, off] of legDefs) {
    const pivot = new THREE.Group();
    pivot.position.set(lx, 0.46 * legScale, lz);
    visual.add(pivot);
    const upperLen = 0.2 * legScale;
    const lowerLen = 0.19 * legScale;
    const lthick = thick * (0.86 + 0.14 * legScale);
    add(pivot, new THREE.CapsuleGeometry(lthick, upperLen, 2, 7), fur, 1, 1, 1, 0, -upperLen * 0.5 - 0.02, 0);
    const knee = new THREE.Group();
    knee.position.set(0, -upperLen - 0.02, 0);
    pivot.add(knee);
    const lowerMat = (breed.socks && (name === 'FL' || name === 'FR' || name === 'BR')) ? light : fur;
    add(knee, new THREE.CapsuleGeometry(lthick * 0.82, lowerLen, 2, 7), lowerMat, 1, 1, 1, 0, -lowerLen * 0.5, 0);
    const paw = add(knee, new RoundedBoxGeometry(0.115 * (0.9 + 0.1 * gir), 0.068, 0.165, 2, 0.032), breed.socks ? light : fur, 1, 1, 1, 0, -lowerLen - 0.012, 0.03);
    paw.castShadow = true;
    legs.push({ pivot, knee, name, off, upper: upperLen, lower: lowerLen });
  }

  root.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  // scal siatki o tym samym materiale w obrębie każdej kości
  mergeByMaterial([body, head, tail, ...ears, ...legs.flatMap((l) => [l.pivot, l.knee])]);

  return {
    root, visual, body, head, tail, ears, legs, leashAnchor, breed, size: breed.size,
    bodyBaseY, phase: Math.random() * Math.PI * 2, seed, bodyDrop: drop, fur,
  };
}

export function updateDogRig(rig, dt, speed, opts = {}) {
  const time = opts.time ?? 0;
  const walk = THREE.MathUtils.clamp(speed / 2.0, 0, 1.18);
  const pose = opts.pose ?? 'walk';
  const excite = opts.excite ?? 0;
  rig.phase += dt * (5.2 + Math.min(speed, 6.5) * 2.15);
  const ph = rig.phase;
  const amp = 0.62 * walk;

  for (const leg of rig.legs) {
    const s = Math.sin(ph + leg.off);
    leg.pivot.rotation.x = s * amp;
    leg.knee.rotation.x = Math.max(0, Math.sin(ph + leg.off + Math.PI / 2)) * amp * 0.95;
  }

  const breathe = Math.sin(time * 1.7 + rig.seed * 1.3) * 0.0035;
  let bodyY = rig.bodyBaseY + Math.abs(Math.sin(ph)) * 0.017 * walk + breathe;
  let bodyRX = 0;
  let bodyRZ = Math.sin(ph) * 0.025 * walk;
  let bodyX = 0;
  if (pose === 'poop') {
    bodyY -= 0.065;
    bodyRX = -0.16;
  }
  if (excite > 0.01) {
    bodyY += Math.abs(Math.sin(time * 11)) * 0.015 * excite;
  }
  rig.body.position.y = bodyY;
  rig.body.position.x = bodyX;
  rig.body.rotation.x = THREE.MathUtils.lerp(rig.body.rotation.x, bodyRX, 1 - Math.exp(-12 * dt));
  rig.body.rotation.z = bodyRZ;

  rig.head.rotation.x = Math.sin(ph * 2) * 0.028 * walk + (pose === 'poop' ? 0.16 : 0);
  rig.head.rotation.y = Math.sin(time * 0.72 + rig.seed * 2.1) * 0.16 * (1 - Math.min(1, walk));
  rig.head.position.y = 0.31 + Math.sin(ph * 2 + 0.6) * 0.012 * walk;

  const wagSpeed = 7.5 + excite * 8;
  rig.tail.rotation.y = Math.sin(time * wagSpeed + rig.seed) * (0.38 + 0.25 * excite + 0.1 * walk) * (pose === 'poop' ? 0.35 : 1);
  for (let i = 0; i < rig.ears.length; i++) {
    const ear = rig.ears[i];
    const bounce = Math.sin(ph * 2 + i * 1.2) * 0.05 * walk + Math.sin(time * 2 + i) * 0.02;
    ear.rotation.x = THREE.MathUtils.lerp(ear.rotation.x, bounce, 1 - Math.exp(-10 * dt));
  }
}

// ─────────────────────────────────────────────────────────────
//  Ikona ostrzeżenia nad psem sąsiada (sprite 3D)
// ─────────────────────────────────────────────────────────────
let alertTex = null;
export function getAlertTexture() {
  if (alertTex) return alertTex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
  g.addColorStop(0, '#ffb23e');
  g.addColorStop(1, '#e2662c');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(64, 64, 56, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = '#fff7e8'; ctx.stroke();
  ctx.fillStyle = '#fff7e8';
  ctx.font = '900 86px Manrope, Arial, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('!', 64, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  alertTex = tex;
  return tex;
}
