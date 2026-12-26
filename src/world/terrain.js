import * as THREE from 'three';
import { WORLD } from '../config.js';
import { canvasTexture, makeRng } from '../assets.js';

export const PLAZA = { x: -33, z: -34, r: 8.9, ringR: 7.45 };

function makeRibbon(ctx, pts, width, y, mat, opts = {}) {
  const closed = !!opts.closed;
  const N = opts.samples ?? 84;
  const curve = new THREE.CatmullRomCurve3(
    pts.map((p) => new THREE.Vector3(p[0], 0, p[1])), closed, 'centripetal',
  );
  curve.arcLengthDivisions = 240;
  const positions = [];
  const uvs = [];
  const indices = [];
  const half = width / 2;
  let dist = 0;
  let prev = null;
  const n = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    n.set(-tan.z, 0, tan.x).normalize();
    if (prev) dist += p.distanceTo(prev);
    prev = p;
    positions.push(p.x + n.x * half, y, p.z + n.z * half, p.x - n.x * half, y, p.z - n.z * half);
    uvs.push(0, dist / 1.45, width / 1.45, dist / 1.45);
    if (i > 0) {
      const a = (i - 1) * 2, b = a + 1, c = i * 2, d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const m = ctx.mesh(ctx.scene, geo, mat, 0, 0, 0, false, true);
  m.renderOrder = 1;
  return m;
}

function gateSignTexture() {
  return canvasTexture(1024, 160, (ctx, w, h) => {
    ctx.fillStyle = '#173d32';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e9b04a';
    ctx.lineWidth = 6;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    // łapa
    ctx.fillStyle = '#f3c462';
    const px = 96, py = 96;
    ctx.beginPath();
    ctx.ellipse(px, py + 12, 24, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    for (const [ox, oy, r] of [[-26, -14, 10], [-9, -27, 10], [9, -27, 10], [26, -14, 10]]) {
      ctx.beginPath();
      ctx.ellipse(px + ox, py + oy, r, r * 1.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f6efe1';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 70px "Fraunces Variable", Georgia, serif';
    ctx.fillText('Park Czterech Łap', 160, 76);
    ctx.fillStyle = '#e9b04a';
    ctx.font = '700 21px "Manrope Variable", Arial, sans-serif';
    ctx.fillText('OSIEDLE ZIELONE WZGÓRZE  •  EST. 1998', 164, 128);
  });
}

function crosswalkSignTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1d5da8';
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, 12);
    ctx.fill();
    ctx.strokeStyle = '#f7f7f2';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = '#f7f7f2';
    ctx.beginPath();
    ctx.moveTo(64, 18); ctx.lineTo(112, 104); ctx.lineTo(16, 104); ctx.closePath();
    ctx.fill();
    // pieszy
    ctx.fillStyle = '#1a1c20';
    ctx.beginPath(); ctx.arc(64, 50, 7, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#1a1c20'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(64, 59); ctx.lineTo(62, 78); ctx.lineTo(53, 95); ctx.moveTo(62, 78); ctx.lineTo(73, 95);
    ctx.moveTo(63, 63); ctx.lineTo(50, 72); ctx.moveTo(63, 63); ctx.lineTo(77, 70); ctx.stroke();
    // pasy
    ctx.fillStyle = '#1a1c20';
    for (let i = 0; i < 4; i++) ctx.fillRect(40 + i * 13, 97, 8, 4);
  });
}

function manholeTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#3b3a38';
    ctx.beginPath(); ctx.arc(64, 64, 61, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5b5954'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(64, 64, 54, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#2b2a28'; ctx.lineWidth = 3;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(64 + i * 12, 22); ctx.lineTo(64 + i * 12, 106); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(64, 64, 20, 0, Math.PI * 2); ctx.stroke();
  });
}

export function buildTerrain(ctx) {
  const { scene, mats } = ctx;
  const rng = makeRng(31337);

  // ── trawa ─────────────────────────────────────────────────
  const ground = ctx.mesh(scene, new THREE.PlaneGeometry(170, 170), mats.grass, 0, 0, 0, false, true);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;

  // ── jezdnia ───────────────────────────────────────────────
  const road = ctx.mesh(scene, new THREE.PlaneGeometry(140, 8.6), mats.road, 0, 0.028, 0, false, true);
  road.rotation.x = -Math.PI / 2;

  // ── chodniki i krawężniki ─────────────────────────────────
  for (const side of [-1, 1]) {
    ctx.box(scene, mats.sidewalk, 128, 0.09, 3.08, 0, 0.012, side * 5.84, { recv: true });
    ctx.box(scene, mats.curb, 128, 0.2, 0.2, 0, 0.045, side * 4.29, { recv: true, cast: true });
    // linia krawędziowa jezdni
    ctx.box(scene, mats.lineWhite, 128, 0.012, 0.09, 0, 0.041, side * 3.68, { recv: true });
  }
  ctx.box(scene, mats.lineWhite, 128, 0.012, 0.09, 0, 0.041, -3.68, { recv: true });

  // linia przerywana środkowa
  const crosswalks = [-17.5, 40.6];
  for (let x = -62; x <= 62; x += 5.2) {
    if (crosswalks.some((c) => Math.abs(x - c) < 3.4)) continue;
    ctx.box(scene, mats.lineWhite, 2.25, 0.012, 0.13, x, 0.041, 0, { recv: true });
  }
  // zebry
  for (const c of crosswalks) {
    for (let z = -3.3; z <= 3.31; z += 1.1) {
      ctx.box(scene, mats.lineWhite, 3.35, 0.012, 0.56, c, 0.042, z, { recv: true });
    }
    // linie zatrzymania
    ctx.box(scene, mats.lineWhite, 0.32, 0.012, 3.5, c - 3.1, 0.041, 2.05, { recv: true });
    ctx.box(scene, mats.lineWhite, 0.32, 0.012, 3.5, c + 3.1, 0.041, -2.05, { recv: true });
  }

  // studzienki kanalizacyjne
  const manholeMat = new THREE.MeshStandardMaterial({
    map: manholeTexture(), transparent: true, roughness: 0.62, metalness: 0.5, depthWrite: false,
  });
  for (const [mx, mz] of [[-7, 1.15], [9, -1.2], [27, 1.2], [50, -1.1]]) {
    const m = ctx.mesh(scene, new THREE.CircleGeometry(0.37, 24), manholeMat, mx, 0.043, mz, false, false);
    m.rotation.x = -Math.PI / 2;
  }

  // znaki przejścia dla pieszych
  const signMat = new THREE.MeshStandardMaterial({ map: crosswalkSignTexture(), roughness: 0.55, metalness: 0.15 });
  const makeSign = (x, z, rotY) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    scene.add(g);
    ctx.cyl(g, mats.metal, 0.034, 0.04, 2.75, 8, 0, 1.4, 0, { cast: true });
    ctx.box(g, mats.frame, 0.62, 0.62, 0.035, 0, 2.72, 0.025, { cast: true });
    const face = ctx.mesh(g, new THREE.PlaneGeometry(0.56, 0.56), signMat, 0, 2.72, 0.047, false, false);
    face.castShadow = false;
    ctx.addCircleCol(x, z, 0.13, 'sign');
  };
  for (const c of crosswalks) {
    makeSign(c - 3.8, 4.92, 0);
    makeSign(c + 3.8, -4.92, Math.PI);
  }

  // ── ogrodzenie parku ──────────────────────────────────────
  const fenceBarGeo = new THREE.BoxGeometry(0.034, 1.05, 0.034);
  const makeFence = (x1, z1, x2, z2, opts = {}) => {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const g = new THREE.Group();
    g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
    g.rotation.y = Math.atan2(-dz, dx);
    scene.add(g);
    ctx.box(g, mats.stone, len, 0.34, 0.32, 0, 0.17, 0, { cast: true });
    ctx.box(g, mats.iron, len, 0.07, 0.055, 0, 1.5, 0, { cast: true });
    ctx.box(g, mats.iron, len, 0.05, 0.05, 0, 0.43, 0, {});
    const count = Math.max(2, Math.round(len / 0.34));
    const inst = new THREE.InstancedMesh(fenceBarGeo, mats.iron, count);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      const bx = -len / 2 + (i + 0.5) * (len / count);
      m4.makeTranslation(bx, 0.96, 0);
      inst.setMatrixAt(i, m4);
    }
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = true;
    inst.receiveShadow = true;
    g.add(inst);
    if (opts.pillars !== false) {
      const n = Math.max(1, Math.round(len / 10));
      for (let i = 0; i <= n; i++) {
        if (!opts.ends && (i === 0 || i === n)) continue;
        const px = -len / 2 + (i / n) * len;
        ctx.box(g, mats.stone, 0.5, 1.72, 0.5, px, 0.86, 0, { cast: true });
        ctx.box(g, mats.concrete, 0.62, 0.13, 0.62, px, 1.78, 0, { cast: true });
        ctx.sphere(g, mats.concrete, 0.18, 0.15, 0.18, px, 1.96, 0, { cast: true });
      }
    }
    if (opts.collider !== false) {
      if (Math.abs(dx) < 0.01) ctx.addBoxCol(x1 - 0.22, x1 + 0.22, Math.min(z1, z2), Math.max(z1, z2), 'park-fence');
      else ctx.addBoxCol(Math.min(x1, x2), Math.max(x1, x2), z1 - 0.22, z1 + 0.22, 'park-fence');
    }
  };
  makeFence(-56, -8.55, -20.55, -8.55, { ends: true, pillars: false });
  makeFence(-14.45, -8.55, -9.55, -8.55, { ends: true, pillars: false });
  makeFence(-9.55, -8.55, -9.55, -56, { ends: true });
  makeFence(-56, -8.55, -56, -56, { ends: true, pillars: false });
  makeFence(-56, -56, -9.55, -56, { ends: true });

  // ── brama parkowa ─────────────────────────────────────────
  const gateZ = -8.55;
  const pillarXs = [-20.55, -14.45];
  for (const px of pillarXs) {
    ctx.box(scene, mats.stone, 0.86, 0.45, 0.86, px, 0.225, gateZ, { cast: true });
    ctx.box(scene, mats.stone, 0.68, 2.35, 0.68, px, 1.6, gateZ, { cast: true });
    ctx.box(scene, mats.concrete, 0.84, 0.16, 0.84, px, 2.85, gateZ, { cast: true });
    ctx.box(scene, mats.concrete, 0.62, 0.12, 0.62, px, 2.98, gateZ, { cast: true });
    // latarnia
    ctx.box(scene, mats.iron, 0.3, 0.06, 0.3, px, 3.08, gateZ, { cast: true });
    ctx.sphere(scene, mats.lampGlow, 0.14, 0.17, 0.14, px, 3.25, gateZ, { cast: false, recv: false });
    ctx.cyl(scene, mats.iron, 0.03, 0.21, 0.13, 4, px, 3.48, gateZ, { rot: [0, Math.PI / 4, 0], cast: true });
    ctx.sphere(scene, mats.brass, 0.045, 0.05, 0.045, px, 3.58, gateZ, { cast: false });
    ctx.addCircleCol(px, gateZ, 0.48, 'gate');
  }
  // łuk i szyld
  const archCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(pillarXs[0], 2.98, gateZ),
    new THREE.Vector3(-17.5, 3.82, gateZ),
    new THREE.Vector3(pillarXs[1], 2.98, gateZ),
  );
  const arch = ctx.mesh(scene, new THREE.TubeGeometry(archCurve, 28, 0.055, 7, false), mats.iron, 0, 0, 0, true, false);
  arch.castShadow = true;
  for (const px of [-19.2, -15.8]) {
    ctx.box(scene, mats.iron, 0.035, 0.42, 0.035, px, 3.2, gateZ, {});
  }
  const gateTex = gateSignTexture();
  const gateSignMat = new THREE.MeshStandardMaterial({ map: gateTex, roughness: 0.62, metalness: 0.05 });
  ctx.box(scene, mats.darkGreen, 4.62, 0.72, 0.11, -17.5, 2.99, gateZ, { cast: true });
  const gs1 = ctx.mesh(scene, new THREE.PlaneGeometry(4.52, 0.67), gateSignMat, -17.5, 2.99, gateZ + 0.06, false, false);
  const gs2 = ctx.mesh(scene, new THREE.PlaneGeometry(4.52, 0.67), gateSignMat, -17.5, 2.99, gateZ - 0.06, false, false);
  gs2.rotation.y = Math.PI;
  gs1.castShadow = false;
  gs2.castShadow = false;

  // ── alejki parkowe ────────────────────────────────────────
  // plac wokół fontanny
  const plaza = ctx.mesh(scene, new THREE.CircleGeometry(PLAZA.r, 64), mats.plaza, PLAZA.x, 0.05, PLAZA.z, false, true);
  plaza.rotation.x = -Math.PI / 2;
  // pierścień wokół placu
  const ringPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    ringPts.push([PLAZA.x + Math.cos(a) * PLAZA.ringR, PLAZA.z + Math.sin(a) * PLAZA.ringR]);
  }
  makeRibbon(ctx, ringPts, 2.4, 0.074, mats.path, { closed: true, samples: 120 });

  // brama → plac
  makeRibbon(ctx, [
    [-17.5, -8.35], [-17.65, -11.6], [-19.3, -14.9], [-22.3, -18.2],
    [-24.8, -21.9], [-26.1, -25.3], [-27.55, -28.95],
  ], 2.7, 0.07, mats.path, { samples: 70 });

  // plac → staw
  makeRibbon(ctx, [
    [-38.15, -28.55], [-38.15, -25.1], [-38.75, -22.0], [-39.1, -18.7], [-39.9, -15.5], [-41.7, -12.6],
  ], 2.5, 0.07, mats.path, { samples: 60 });

  // plac → plac zabaw
  makeRibbon(ctx, [
    [-27.2, -38.68], [-25.2, -40.65], [-22.6, -42.2], [-20.4, -43.15], [-19.2, -43.95],
  ], 2.5, 0.07, mats.path, { samples: 44 });

  // plac → psi wybieg
  makeRibbon(ctx, [
    [-38.7, -38.8], [-41.5, -40.75], [-43.8, -42.55], [-45.1, -43.65], [-46.15, -44.2],
  ], 2.5, 0.07, mats.path, { samples: 44 });

  return { ground, road, crosswalks, PLAZA };
}
