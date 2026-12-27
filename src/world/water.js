import * as THREE from 'three';
import { makeRng } from '../assets.js';
import { mergeByMaterial } from '../optimize.js';

export const FOUNTAIN = { x: -33, z: -34 };
export const POND = { x: -47, z: -19, r: 6.0 };

function makeWaterMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      time: { value: 0 },
      deepColor: { value: new THREE.Color('#1e545d') },
      shallowColor: { value: new THREE.Color('#71b0a4') },
      skyColor: { value: new THREE.Color('#c2ddf0') },
      sunColor: { value: new THREE.Color('#fff1cf') },
    },
    vertexShader: /* glsl */`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      uniform float time;
      uniform vec3 deepColor;
      uniform vec3 shallowColor;
      uniform vec3 skyColor;
      uniform vec3 sunColor;
      varying vec3 vWorld;
      void main() {
        vec2 p = vWorld.xz;
        float w1 = sin(p.x * 1.35 + time * 1.05) * 0.5 + sin(p.y * 1.9 - time * 0.8) * 0.5;
        float w2 = sin((p.x + p.y) * 2.7 + time * 1.65) * 0.5 + cos((p.x - p.y) * 3.3 - time * 1.2) * 0.5;
        vec3 n = normalize(vec3(w1 * 0.16, 1.0, w2 * 0.16));
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float ndv = clamp(dot(viewDir, n), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.1);
        vec3 base = mix(deepColor, shallowColor, smoothstep(-1.0, 1.0, w1 * 0.6 + w2 * 0.4));
        vec3 col = mix(base, skyColor, fres * 0.62);
        float sparkle = pow(max(0.0, w1 * 0.5 + w2 * 0.5), 5.0);
        col += sunColor * sparkle * 0.26;
        gl_FragColor = vec4(col, 0.95);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

function makeDuck(ctx, tint) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: tint, roughness: 0.85 });
  const beakMat = new THREE.MeshStandardMaterial({ color: 0xe8932e, roughness: 0.6 });
  ctx.sphere(g, bodyMat, 0.26, 0.19, 0.42, 0, 0.16, 0, { cast: true });
  ctx.sphere(g, bodyMat, 0.15, 0.12, 0.22, 0, 0.2, -0.3, { cast: true, rot: [-0.5, 0, 0] });
  const neck = ctx.cyl(g, bodyMat, 0.075, 0.1, 0.28, 10, 0, 0.34, 0.27, { cast: true });
  neck.rotation.x = 0.25;
  ctx.sphere(g, bodyMat, 0.13, 0.13, 0.14, 0, 0.5, 0.33, { cast: true });
  const beak = ctx.mesh(g, new THREE.ConeGeometry(0.065, 0.18, 10), beakMat, 0, 0.48, 0.49, true, false);
  beak.rotation.x = Math.PI / 2;
  // oczy
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x161210, roughness: 0.3 });
  ctx.sphere(g, eyeMat, 0.018, 0.018, 0.018, -0.085, 0.54, 0.4, { cast: false });
  ctx.sphere(g, eyeMat, 0.018, 0.018, 0.018, 0.085, 0.54, 0.4, { cast: false });
  mergeByMaterial([g]);
  return g;
}

export function buildWater(ctx) {
  const { scene, mats } = ctx;
  const rng = makeRng(98765);
  const waterMat = makeWaterMaterial();
  const waterGeo = new THREE.CircleGeometry(1, 48);
  const addWater = (x, y, z, r) => {
    const m = ctx.mesh(scene, waterGeo, waterMat, x, y, z, false, false);
    m.scale.set(r, r, 1);
    m.rotation.x = -Math.PI / 2;
    m.renderOrder = 2;
    return m;
  };

  // ── FONTANNA ──────────────────────────────────────────────
  const fx = FOUNTAIN.x, fz = FOUNTAIN.z;
  // niecka
  ctx.cyl(scene, mats.stone, 3.18, 3.36, 0.62, 48, fx, 0.36, fz, { cast: true });
  const rim = ctx.mesh(scene, new THREE.TorusGeometry(3.14, 0.16, 10, 56), mats.concrete, fx, 0.7, fz, true, true);
  rim.rotation.x = Math.PI / 2;
  rim.scale.z = 1.0;
  ctx.cyl(scene, mats.stone, 2.9, 2.9, 0.08, 48, fx, 0.1, fz, { cast: false });
  addWater(fx, 0.665, fz, 2.88);
  // piana przy brzegu
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xf2fbff, transparent: true, opacity: 0.22, depthWrite: false });
  const foam = ctx.mesh(scene, new THREE.RingGeometry(2.68, 2.86, 56), foamMat, fx, 0.674, fz, false, false);
  foam.rotation.x = -Math.PI / 2;
  // postument
  ctx.cyl(scene, mats.stone, 0.92, 1.08, 0.22, 28, fx, 0.23, fz, { cast: true });
  ctx.cyl(scene, mats.concrete, 0.42, 0.6, 0.86, 24, fx, 0.76, fz, { cast: true });
  // misa środkowa
  ctx.cyl(scene, mats.stone, 1.32, 0.94, 0.28, 36, fx, 1.25, fz, { cast: true });
  const rim2 = ctx.mesh(scene, new THREE.TorusGeometry(1.28, 0.065, 8, 40), mats.concrete, fx, 1.385, fz, true, true);
  rim2.rotation.x = Math.PI / 2;
  addWater(fx, 1.39, fz, 1.21);
  // trzon
  ctx.cyl(scene, mats.stone, 0.25, 0.36, 0.96, 20, fx, 1.86, fz, { cast: true });
  // górna czasza
  ctx.cyl(scene, mats.stone, 1.0, 0.72, 0.24, 32, fx, 2.44, fz, { cast: true });
  const rim3 = ctx.mesh(scene, new THREE.TorusGeometry(0.97, 0.055, 8, 36), mats.concrete, fx, 2.56, fz, true, true);
  rim3.rotation.x = Math.PI / 2;
  addWater(fx, 2.565, fz, 0.89);
  // zwieńczenie
  ctx.cyl(scene, mats.stone, 0.09, 0.16, 0.34, 14, fx, 2.76, fz, { cast: true });
  ctx.sphere(scene, mats.concrete, 0.17, 0.19, 0.17, fx, 2.99, fz, { cast: true });
  ctx.cyl(scene, mats.brass, 0.025, 0.06, 0.2, 10, fx, 3.2, fz, { cast: true });
  ctx.addCircleCol(fx, fz, 3.38, 'fountain');

  // strumienie wody
  const jetMat = new THREE.MeshBasicMaterial({ color: 0xe9f6ff, transparent: true, opacity: 0.5, depthWrite: false });
  const jets = new THREE.Group();
  scene.add(jets);
  const addArc = (sx, sy, sz, cx, cy, cz, ex, ey, ez, r = 0.032) => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(sx, sy, sz), new THREE.Vector3(cx, cy, cz), new THREE.Vector3(ex, ey, ez),
    );
    const m = ctx.mesh(jets, new THREE.TubeGeometry(curve, 14, r, 6, false), jetMat, 0, 0, 0, false, false);
    m.renderOrder = 3;
    return m;
  };
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    const ca = Math.cos(a), sa = Math.sin(a);
    addArc(fx + ca * 0.12, 3.18, fz + sa * 0.12, fx + ca * 1.28, 4.12, fz + sa * 1.28, fx + ca * 2.08, 0.74, fz + sa * 2.08, 0.034);
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.5;
    const ca = Math.cos(a), sa = Math.sin(a);
    addArc(fx + ca * 0.22, 2.1, fz + sa * 0.22, fx + ca * 0.72, 2.32, fz + sa * 0.72, fx + ca * 1.1, 1.46, fz + sa * 1.1, 0.022);
  }
  // główny pionowy strumień
  const centralJet = ctx.mesh(jets, new THREE.CylinderGeometry(0.035, 0.06, 0.8, 10), jetMat, fx, 3.55, fz, false, false);
  centralJet.renderOrder = 3;
  ctx.sphere(jets, jetMat, 0.1, 0.14, 0.1, fx, 3.96, fz, { cast: false, recv: false });

  // ── STAW ──────────────────────────────────────────────────
  const px = POND.x, pz = POND.z, pr = POND.r;
  addWater(px, 0.086, pz, pr);
  // brzeg
  const bank = ctx.mesh(scene, new THREE.RingGeometry(pr - 0.02, pr + 0.62, 64), mats.stone, px, 0.064, pz, false, true);
  bank.rotation.x = -Math.PI / 2;
  const bankFoam = ctx.mesh(scene, new THREE.RingGeometry(pr - 0.55, pr - 0.02, 64), new THREE.MeshBasicMaterial({
    color: 0xe9f6ff, transparent: true, opacity: 0.12, depthWrite: false,
  }), px, 0.092, pz, false, false);
  bankFoam.rotation.x = -Math.PI / 2;
  // kamienie
  const rockGeo = new THREE.IcosahedronGeometry(1, 1);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + rng() * 0.16;
    const rr = pr + 0.58 + rng() * 0.15;
    const s = 0.24 + rng() * 0.24;
    const rock = ctx.sphere(scene, i % 3 === 0 ? mats.concrete : mats.stone, s * (1 + rng() * 0.4), s * 0.62, s, px + Math.cos(a) * rr, 0.1 + s * 0.18, pz + Math.sin(a) * rr, { cast: i % 2 === 0 });
    rock.geometry = rockGeo;
    rock.rotation.set(rng() * 0.5, rng() * Math.PI, rng() * 0.4);
  }
  ctx.addCircleCol(px, pz, pr + 0.18, 'pond');

  // lilie wodne
  const lilyMat = new THREE.MeshStandardMaterial({ color: 0x4f8748, roughness: 0.72, side: THREE.DoubleSide });
  const lilyPositions = [[-45.4, -20.9, 0.42], [-48.9, -17.5, 0.36], [-46.2, -22.9, 0.34], [-50.6, -21.2, 0.44], [-45.2, -16.9, 0.3], [-49.8, -15.4, 0.35], [-44.4, -19.1, 0.27], [-48.4, -22.6, 0.3]];
  for (let i = 0; i < lilyPositions.length; i++) {
    const [lx, lz, lr] = lilyPositions[i];
    const pad = ctx.mesh(scene, new THREE.CircleGeometry(lr, 16, 0.35, Math.PI * 2 - 0.5), lilyMat, lx, 0.1 + i * 0.001, lz, false, true);
    pad.rotation.x = -Math.PI / 2;
    pad.rotation.z = rng() * Math.PI * 2;
    if (i === 1 || i === 4) {
      // kwiat lotosu
      const flower = new THREE.Group();
      flower.position.set(lx, 0.13, lz);
      const petalMat = new THREE.MeshStandardMaterial({ color: i === 1 ? 0xf4b4c2 : 0xf6e3b2, roughness: 0.7 });
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        const petal = ctx.sphere(flower, petalMat, 0.075, 0.035, 0.16, Math.cos(a) * 0.08, 0.06, Math.sin(a) * 0.08, { cast: false });
        petal.rotation.y = -a + Math.PI / 2;
        petal.rotation.x = -0.45;
      }
      ctx.sphere(flower, mats.yellow, 0.06, 0.045, 0.06, 0, 0.08, 0, { cast: false });
      scene.add(flower);
    }
  }

  // trzciny
  const reedStem = new THREE.CylinderGeometry(0.018, 0.026, 1.5, 5);
  const reedMat = new THREE.MeshStandardMaterial({ color: 0x5d7c3e, roughness: 0.9 });
  const cattailMat = new THREE.MeshStandardMaterial({ color: 0x5a3d27, roughness: 0.9 });
  for (const [cx, cz, count] of [[-52.6, -15.6, 9], [-51.8, -23.4, 8], [-48.8, -13.0, 7], [-42.6, -25.0, 6]]) {
    for (let k = 0; k < count; k++) {
      const rx = cx + (rng() - 0.5) * 1.3;
      const rz = cz + (rng() - 0.5) * 1.3;
      const h = 1.0 + rng() * 0.8;
      const stem = ctx.mesh(scene, reedStem, reedMat, rx, 0.06 + h * 0.45, rz, false, false);
      stem.scale.set(1, h / 1.5, 1);
      stem.rotation.z = (rng() - 0.5) * 0.18;
      stem.rotation.x = (rng() - 0.5) * 0.18;
      if (k % 2 === 0) {
        ctx.cyl(scene, cattailMat, 0.055, 0.055, 0.3, 7, rx + 0.02, 0.1 + h * 0.86, rz, { cast: false });
      }
    }
  }

  // kaczki
  const ducks = [];
  const d1 = makeDuck(ctx, 0xf4f0e4);
  const d2 = makeDuck(ctx, 0xe9dcc2);
  const d3 = makeDuck(ctx, 0x9c7d5a);
  for (const d of [d1, d2, d3]) d.userData.dynamic = true;
  scene.add(d1, d2, d3);
  ducks.push(
    { g: d1, r: 2.2, speed: 0.085, phase: 0.4, dir: 1, scale: 1.0 },
    { g: d2, r: 2.7, speed: -0.07, phase: 3.1, dir: -1, scale: 0.95 },
    { g: d3, r: 1.5, speed: 0.06, phase: 5.0, dir: 1, scale: 0.72 },
  );

  const update = (dt, time) => {
    waterMat.uniforms.time.value = time;
    const pulse = 0.42 + Math.sin(time * 3.1) * 0.08;
    jetMat.opacity = pulse;
    centralJet.scale.y = 1 + Math.sin(time * 5.5) * 0.06;
    for (const d of ducks) {
      const a = d.phase + time * d.speed;
      const x = px + Math.cos(a) * d.r;
      const z = pz + Math.sin(a) * d.r * 0.8;
      d.g.position.set(x, 0.06 + Math.sin(time * 1.8 + d.phase) * 0.018, z);
      const vx = -Math.sin(a) * d.r * d.speed;
      const vz = Math.cos(a) * d.r * 0.8 * d.speed;
      d.g.rotation.y = Math.atan2(vx, vz);
      d.g.rotation.z = Math.sin(time * 1.3 + d.phase) * 0.05;
      d.g.rotation.x = Math.sin(time * 1.1 + d.phase * 2) * 0.04;
      d.g.scale.setScalar(d.scale);
    }
  };

  return { waterMat, update, FOUNTAIN, POND };
}
