import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  pbrMaterial, standard, physical, cloneTexture, getLeafBumpTexture, getCloudTexture, makeRng,
} from '../assets.js';

// ─────────────────────────────────────────────────────────────
//  Kolizje 2D (okręgi i prostokąty na płaszczyźnie XZ)
// ─────────────────────────────────────────────────────────────
export function resolveCollisions(pos, radius, colliders) {
  let hit = false;
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (c.off) continue;
    if (c.type === 'circle') {
      const dx = pos.x - c.x;
      const dz = pos.z - c.z;
      const rr = c.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < rr * rr) {
        const d = Math.sqrt(d2);
        if (d > 1e-5) {
          const push = rr - d;
          pos.x += (dx / d) * push;
          pos.z += (dz / d) * push;
        } else {
          pos.x += rr;
        }
        hit = true;
      }
    } else {
      const cx = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const cz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - cx;
      const dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          const push = radius - d;
          pos.x += (dx / d) * push;
          pos.z += (dz / d) * push;
        } else {
          const dLeft = pos.x - c.minX;
          const dRight = c.maxX - pos.x;
          const dTop = pos.z - c.minZ;
          const dBottom = c.maxZ - pos.z;
          const m = Math.min(dLeft, dRight, dTop, dBottom);
          if (m === dLeft) pos.x = c.minX - radius;
          else if (m === dRight) pos.x = c.maxX + radius;
          else if (m === dTop) pos.z = c.minZ - radius;
          else pos.z = c.maxZ + radius;
        }
        hit = true;
      }
    }
  }
  return hit;
}

export const SUN_DIR = new THREE.Vector3(0.44, 0.72, 0.52).normalize();

// ─────────────────────────────────────────────────────────────
//  Kontekst świata: materiały, geometrie, niebo, światło, pomocniki
// ─────────────────────────────────────────────────────────────
export function createContext(scene, renderer, assets) {
  const colliders = [];
  const flowerData = [];
  const rng = makeRng(778899);
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitSphere = new THREE.SphereGeometry(1, 12, 10);

  const leafBump = cloneTexture(getLeafBumpTexture(), 3, 3);
  const leafMat = (color, rough = 0.93) => new THREE.MeshStandardMaterial({
    color, roughness: rough, metalness: 0, bumpMap: leafBump, bumpScale: 0.09, envMapIntensity: 0.35,
  });
  const hedgeBump = cloneTexture(getLeafBumpTexture(), 5, 2);

  const mats = {
    grass: pbrMaterial(assets, 'grass', { repeat: [40, 40], color: 0xcfe0a9, normalScale: 0.85 }),
    road: pbrMaterial(assets, 'asphalt', { repeat: [30, 2.2], color: 0x8f9298, normalScale: 1.0, roughness: 1 }),
    sidewalk: pbrMaterial(assets, 'pavers', { repeat: [42, 1.08], color: 0xf2ebdf, normalScale: 0.9 }),
    walkway: pbrMaterial(assets, 'pavers', { repeat: [1.15, 4.2], color: 0xf2ebdf, normalScale: 0.9 }),
    lot: pbrMaterial(assets, 'asphalt', { repeat: [6.5, 5.4], color: 0x898c92, normalScale: 1.0 }),
    path: pbrMaterial(assets, 'gravel', { repeat: [1, 1], color: 0xf3e8d7, normalScale: 0.9, side: THREE.DoubleSide, polygonOffset: true }),
    plaza: pbrMaterial(assets, 'concrete', { repeat: [7, 7], color: 0xd6cabb, rotation: 0.35 }),
    concrete: pbrMaterial(assets, 'concrete', { repeat: [2, 2], color: 0xcbc7be }),
    stone: pbrMaterial(assets, 'concrete', { repeat: [2.5, 2.5], color: 0xc4beb1, normalScale: 1.15 }),
    curb: pbrMaterial(assets, 'concrete', { repeat: [28, 0.25], color: 0xd4d0c6 }),
    brick: pbrMaterial(assets, 'brick', { repeat: [3, 1.5], color: 0xddbfb2 }),
    roofClay: pbrMaterial(assets, 'roofClay', { repeat: [4.5, 1.7], color: 0xf5e8df, normalScale: 1.1 }),
    roofGrey: pbrMaterial(assets, 'roofGrey', { repeat: [4.5, 1.7], color: 0xc9ccca, normalScale: 1.1 }),
    bark: pbrMaterial(assets, 'bark', { repeat: [1, 2], color: 0xcdb8a1, normalScale: 1.1 }),
    wood: pbrMaterial(assets, 'wood', { repeat: [2, 1], color: 0xd8b089 }),
    benchWood: pbrMaterial(assets, 'wood', { repeat: [1.6, 0.7], color: 0xe0b78a }),
    hedge: new THREE.MeshStandardMaterial({
      color: 0x3d6533, roughness: 0.95, bumpMap: hedgeBump, bumpScale: 0.13, envMapIntensity: 0.3,
    }),
    leafA: leafMat(0x466f31),
    leafB: leafMat(0x547f39),
    leafC: leafMat(0x638f43),
    leafD: leafMat(0x3d6230),
    leafWarm: leafMat(0x7b8d3e),
    trim: standard(0xece4d5, 0.62),
    frame: standard(0xf1ede3, 0.55),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x1f3743, roughness: 0.07, metalness: 0.28, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.55,
    }),
    warmGlass: new THREE.MeshPhysicalMaterial({
      color: 0xb88b52, roughness: 0.16, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08,
      emissive: 0x6e4315, emissiveIntensity: 0.38, envMapIntensity: 0.85,
    }),
    iron: standard(0x1f2a26, 0.55, 0.45),
    metal: standard(0x9aa1a3, 0.35, 0.75),
    chrome: standard(0xd7dbdc, 0.18, 0.9),
    brass: standard(0xc59a43, 0.3, 0.8),
    terracotta: standard(0xb56543, 0.86),
    soil: standard(0x4c3728, 0.96),
    lineWhite: standard(0xeee8da, 0.78),
    lineYellow: standard(0xe5b43c, 0.75),
    lampGlow: standard(0xffe4ad, 0.4, 0, { emissive: 0xffbe62, emissiveIntensity: 1.25 }),
    darkGreen: standard(0x173d32, 0.62),
    brandAmber: standard(0xf0a62b, 0.55),
    shopCream: standard(0xf0e6d2, 0.8),
    red: standard(0xc44a35, 0.6),
    yellow: standard(0xeab63f, 0.58),
    teal: standard(0x21807d, 0.5, 0.15),
    blue: standard(0x2c669c, 0.52, 0.15),
    sand: new THREE.MeshStandardMaterial({ color: 0xd7bd8c, roughness: 0.97, envMapIntensity: 0.3 }),
    mulch: new THREE.MeshStandardMaterial({ color: 0x7b5a3e, roughness: 0.98, envMapIntensity: 0.25 }),
    waterPipe: standard(0xc8c0a8, 0.9),
  };

  // ── pomocniki tworzenia siatek ────────────────────────────
  const mesh = (parent, geo, mat, x = 0, y = 0, z = 0, cast = false, recv = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    parent.add(m);
    return m;
  };
  const box = (parent, mat, w, h, d, x = 0, y = 0, z = 0, opts = {}) => {
    const m = new THREE.Mesh(unitBox, mat);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    m.castShadow = opts.cast ?? false;
    m.receiveShadow = opts.recv ?? true;
    parent.add(m);
    return m;
  };
  const cyl = (parent, mat, rTop, rBottom, h, seg, x = 0, y = 0, z = 0, opts = {}) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, seg, 1, opts.open ?? false), mat);
    m.position.set(x, y, z);
    if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    m.castShadow = opts.cast ?? false;
    m.receiveShadow = opts.recv ?? true;
    parent.add(m);
    return m;
  };
  const sphere = (parent, mat, sx, sy, sz, x = 0, y = 0, z = 0, opts = {}) => {
    const m = new THREE.Mesh(unitSphere, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    m.castShadow = opts.cast ?? true;
    m.receiveShadow = opts.recv ?? true;
    parent.add(m);
    return m;
  };
  const rbox = (parent, mat, w, h, d, radius, x = 0, y = 0, z = 0, opts = {}) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, opts.seg ?? 2, radius), mat);
    m.position.set(x, y, z);
    if (opts.rot) m.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    m.castShadow = opts.cast ?? true;
    m.receiveShadow = opts.recv ?? true;
    parent.add(m);
    return m;
  };
  const limb = (parent, mat, from, to, r1, r2, seg = 8, cast = true) => {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, seg), mat);
    m.position.copy(from).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const addBoxCol = (minX, maxX, minZ, maxZ, tag = '') => {
    const c = { type: 'box', minX, maxX, minZ, maxZ, tag };
    colliders.push(c);
    return c;
  };
  const addCircleCol = (x, z, r, tag = '') => {
    const c = { type: 'circle', x, z, r, tag };
    colliders.push(c);
    return c;
  };
  const addFlowerPatch = (cx, cz, rx, rz, count, colors, opts = {}) => {
    const y0 = opts.y ?? 0.0;
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2;
      const rr = Math.sqrt(rng());
      flowerData.push({
        x: cx + Math.cos(a) * rx * rr,
        z: cz + Math.sin(a) * rz * rr,
        y: y0 + 0.16 + rng() * 0.16,
        s: 0.045 + rng() * 0.04,
        color: colors[Math.floor(rng() * colors.length)],
      });
    }
    if (opts.bed !== false) {
      const bed = sphere(scene, mats.hedge, rx * 0.95, 0.12, rz * 0.95, cx, y0 + 0.06, cz, { cast: false });
      bed.receiveShadow = true;
      const soil = sphere(scene, mats.soil, rx, 0.08, rz, cx, y0 + 0.03, cz, { cast: false });
      soil.position.y = y0 + 0.025;
    }
  };

  // ── niebo ─────────────────────────────────────────────────
  const skyUniforms = {
    topColor: { value: new THREE.Color('#3f80cf') },
    horizonColor: { value: new THREE.Color('#d9e8f2') },
    lowColor: { value: new THREE.Color('#c2d4dc') },
    sunColor: { value: new THREE.Color('#fff1cf') },
    sunDir: { value: SUN_DIR.clone() },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 lowColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.25, 1.0);
        float t = pow(max(h, 0.0), 0.52);
        vec3 col = mix(horizonColor, topColor, t);
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * pow(sd, 900.0) * 1.8;
        col += sunColor * pow(sd, 14.0) * 0.16;
        col = mix(col, lowColor, smoothstep(0.02, -0.22, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(260, 32, 18), skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);

  // chmury
  const cloudTex = getCloudTexture();
  const cloudRng = makeRng(5511);
  for (let i = 0; i < 13; i++) {
    const angle = (i / 13) * Math.PI * 2 + cloudRng() * 0.35;
    const radius = 105 + cloudRng() * 75;
    const mat = new THREE.SpriteMaterial({
      map: cloudTex, transparent: true, opacity: 0.42 + cloudRng() * 0.3, depthWrite: false, fog: false, color: 0xffffff,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(Math.cos(angle) * radius, 42 + cloudRng() * 34, Math.sin(angle) * radius);
    const s = 38 + cloudRng() * 36;
    sp.scale.set(s, s * 0.4, 1);
    sp.renderOrder = -8;
    scene.add(sp);
  }

  // ── oświetlenie ───────────────────────────────────────────
  const hemi = new THREE.HemisphereLight(0xd9ebff, 0x77715c, 0.92);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.65);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -34;
  sun.shadow.camera.right = 34;
  sun.shadow.camera.top = 34;
  sun.shadow.camera.bottom = -34;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 160;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.035;
  sun.shadow.radius = 2.2;
  scene.add(sun);
  scene.add(sun.target);
  const fill = new THREE.DirectionalLight(0xbdd7ff, 0.35);
  fill.position.set(-25, 30, -35);
  scene.add(fill);
  scene.fog = new THREE.FogExp2(0xc5d9e6, 0.0049);

  // ── środowisko PBR (odbicia w szybach i lakierze) ─────────
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 12), skyMat);
    envScene.add(envSky);
    const envGround = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshBasicMaterial({ color: 0x747b62 }),
    );
    envGround.rotation.x = -Math.PI / 2;
    envGround.position.y = -2;
    envScene.add(envGround);
    const envRT = pmrem.fromScene(envScene, 0.02, 0.1, 150);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;
    pmrem.dispose();
    envSky.geometry.dispose();
    envGround.geometry.dispose();
    envGround.material.dispose();
  } catch (err) {
    console.warn('Nie udało się wygenerować środowiska PBR', err);
  }

  const updateSun = (focusX, focusZ) => {
    sun.target.position.set(focusX, 0, focusZ);
    sun.position.set(focusX + SUN_DIR.x * 70, SUN_DIR.y * 70, focusZ + SUN_DIR.z * 70);
    sun.target.updateMatrixWorld();
  };
  updateSun(0, 0);

  return {
    scene, renderer, assets, colliders, flowerData, rng, mats, unitBox, unitSphere,
    mesh, box, cyl, sphere, rbox, limb,
    addBoxCol, addCircleCol, addFlowerPatch, updateSun, sun, hemi, sky, skyMat, skyUniforms,
  };
}
