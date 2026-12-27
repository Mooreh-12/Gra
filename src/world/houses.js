import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { NEIGHBORS } from '../config.js';
import { pbrMaterial, standard, canvasTexture, makeRng } from '../assets.js';

const FLOWER_COLORS = [0xe45d6e, 0xf08a3c, 0xf3c84b, 0xf4efe3, 0xc967b5, 0xe2553f, 0xf5a8bd];
const picketGeo = new RoundedBoxGeometry(0.085, 0.62, 0.036, 1, 0.015);

function numberTexture(num) {
  return canvasTexture(160, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#1b4036';
    ctx.beginPath(); ctx.roundRect(6, 6, w - 12, h - 12, 18); ctx.fill();
    ctx.strokeStyle = '#e3b054'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#f6efe1';
    ctx.font = '700 82px "Fraunces Variable", Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(num), w / 2, h / 2 + 4);
  });
}

function addPicketFence(ctx, parent, mat, x1, z1, x2, z2, opts = {}) {
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 0.2) return;
  const g = new THREE.Group();
  g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
  g.rotation.y = Math.atan2(-dz, dx);
  parent.add(g);
  ctx.box(g, mat, len, 0.055, 0.045, 0, 0.24, 0, { cast: false });
  ctx.box(g, mat, len, 0.055, 0.045, 0, 0.52, 0, { cast: false });
  const count = Math.max(2, Math.floor(len / 0.205));
  // sztachety zbierane są do jednego InstancedMesh dla całego osiedla
  const angle = Math.atan2(-dz, dx);
  const cosA = Math.cos(angle), sinA = Math.sin(angle);
  const baseX = parent.position.x + (x1 + x2) / 2;
  const baseZ = parent.position.z + (z1 + z2) / 2;
  const list = ctx._picketList || (ctx._picketList = []);
  for (let i = 0; i < count; i++) {
    const px = -len / 2 + (i + 0.5) * (len / count);
    const m = new THREE.Matrix4().makeRotationY(angle);
    m.setPosition(baseX + cosA * px, 0.42, baseZ - sinA * px);
    list.push({ m, mat });
  }
  if (opts.posts !== false) {
    for (const px of [-len / 2, len / 2]) {
      ctx.rbox(g, mat, 0.13, 0.86, 0.13, 0.025, px, 0.43, 0, { cast: true });
      ctx.rbox(g, mat, 0.19, 0.07, 0.19, 0.025, px, 0.88, 0, { cast: true });
    }
  }
}

function createWindow(ctx, w, h, opts = {}) {
  const g = new THREE.Group();
  const { mats } = ctx;
  ctx.box(g, mats.frame, w + 0.2, h + 0.2, 0.1, 0, 0, -0.02, {});
  ctx.box(g, opts.warm ? mats.warmGlass : mats.glass, w, h, 0.055, 0, 0, -0.08, { recv: false });
  ctx.box(g, mats.frame, 0.055, h, 0.045, 0, 0, -0.112, {});
  ctx.box(g, mats.frame, w, 0.055, 0.045, 0, 0, -0.112, {});
  if (w > 1.25) {
    ctx.box(g, mats.frame, 0.04, h, 0.04, -w * 0.24, 0, -0.114, {});
    ctx.box(g, mats.frame, 0.04, h, 0.04, w * 0.24, 0, -0.114, {});
  }
  // parapet
  ctx.box(g, mats.concrete, w + 0.36, 0.09, 0.22, 0, -h / 2 - 0.15, -0.08, { cast: false });
  if (opts.shutter) {
    for (const sx of [-1, 1]) {
      ctx.rbox(g, opts.shutter, 0.34, h + 0.14, 0.075, 0.025, sx * (w / 2 + 0.33), 0, -0.045, { cast: false });
      for (let k = -2; k <= 2; k++) {
        ctx.box(g, opts.shutterDark, 0.245, 0.025, 0.022, sx * (w / 2 + 0.33), k * (h * 0.16), -0.09, { recv: false });
      }
    }
  }
  if (opts.flowerBox) {
    ctx.rbox(g, mats.wood, w * 0.82, 0.2, 0.26, 0.035, 0, -h / 2 - 0.31, -0.2, { cast: false });
    for (let i = 0; i < 5; i++) {
      const fx = (i - 2) * (w * 0.16);
      ctx.sphere(g, mats.hedge, 0.12, 0.1, 0.13, fx, -h / 2 - 0.16, -0.2, { cast: false });
      const fm = new THREE.MeshStandardMaterial({ color: FLOWER_COLORS[(i + (opts.seed ?? 0)) % FLOWER_COLORS.length], roughness: 0.75 });
      ctx.sphere(g, fm, 0.045, 0.045, 0.045, fx + 0.03, -h / 2 - 0.1, -0.24, { cast: false });
    }
  }
  return g;
}

// ─────────────────────────────────────────────────────────────
//  Dom sąsiada (szczegółowy) lub dom w tle (uproszczony)
// ─────────────────────────────────────────────────────────────
function buildHouse(ctx, cfg, indexSeed = 0) {
  const { scene, mats, assets, colliders } = ctx;
  const rng = makeRng(1000 + indexSeed * 97 + Math.round((cfg.x + 60) * 13));
  const detailed = cfg.detailed !== false;
  const w = cfg.width ?? 8.4;
  const d = cfg.depth ?? 7.1;
  const h = cfg.wallH ?? 5.3;
  const doorOff = cfg.doorOffset ?? 0;
  const cx = cfg.x, cz = cfg.z;
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  scene.add(g);

  const wallMat = pbrMaterial(assets, 'plaster', {
    repeat: [Math.max(2, w / 2.8), Math.max(2, h / 2.5)], color: cfg.wallColor, normalScale: 0.7,
  });
  const gableMat = pbrMaterial(assets, 'plaster', {
    repeat: [1.8, 1.1], color: cfg.wallColor, normalScale: 0.7, side: THREE.DoubleSide,
  });
  const roofMat = cfg.roof === 'grey' ? mats.roofGrey : mats.roofClay;
  const doorMat = standard(cfg.doorColor ?? 0x2e5d4e, 0.58);
  const doorDark = standard(new THREE.Color(cfg.doorColor ?? 0x2e5d4e).multiplyScalar(0.72), 0.65);
  const shutterMat = standard(cfg.shutterColor ?? 0x3c6b60, 0.72);
  const shutterDark = standard(new THREE.Color(cfg.shutterColor ?? 0x3c6b60).multiplyScalar(0.72), 0.78);
  const fenceMat = standard(cfg.fenceColor ?? 0xf0e9dc, 0.74);

  const baseY = 0.42;
  const wallTop = baseY + h;
  const rise = cfg.roofRise ?? 2.15;
  const ridgeY = wallTop + rise;

  // fundament i ściany
  ctx.box(g, mats.concrete, w + 0.16, baseY + 0.06, d + 0.16, 0, (baseY + 0.06) / 2, 0, { cast: true });
  ctx.box(g, wallMat, w, h, d, 0, baseY + h / 2, 0, { cast: true });

  // dach dwuspadowy (kalenica równolegle do drogi)
  const angle = Math.atan2(rise, d / 2);
  const zEdge = d / 2 + 0.42;
  const yEdge = wallTop - 0.42 * Math.tan(angle);
  const slopeLen = Math.hypot(zEdge, ridgeY - yEdge);
  const slopeMidY = (ridgeY + yEdge) / 2;
  ctx.box(g, roofMat, w + 0.72, 0.16, slopeLen, 0, slopeMidY, zEdge / 2, { rot: [angle, 0, 0], cast: true });
  ctx.box(g, roofMat, w + 0.72, 0.16, slopeLen, 0, slopeMidY, -zEdge / 2, { rot: [-angle, 0, 0], cast: true });
  ctx.box(g, cfg.roof === 'grey' ? standard(0x686d6e, 0.6, 0.2) : standard(0xb15a37, 0.65), w + 0.84, 0.15, 0.34, 0, ridgeY + 0.03, 0, { cast: true });

  // trójkąty szczytowe
  const shape = new THREE.Shape();
  shape.moveTo(-d / 2, 0); shape.lineTo(d / 2, 0); shape.lineTo(0, rise); shape.closePath();
  const gableGeo = new THREE.ShapeGeometry(shape);
  for (const sx of [-1, 1]) {
    const gab = ctx.mesh(g, gableGeo, gableMat, sx * (w / 2 + 0.012), wallTop, 0, false, true);
    gab.rotation.y = Math.PI / 2;
  }
  // komin
  const chX = rng() > 0.5 ? w * 0.27 : -w * 0.27;
  const chZ = -0.7;
  ctx.box(g, mats.brick, 0.62, 1.75, 0.62, chX, ridgeY - 0.35, chZ, { cast: true });
  ctx.box(g, mats.concrete, 0.78, 0.12, 0.78, chX, ridgeY + 0.55, chZ, { cast: true });
  ctx.cyl(g, mats.terracotta, 0.11, 0.13, 0.32, 10, chX - 0.16, ridgeY + 0.75, chZ, { cast: true });
  ctx.cyl(g, mats.terracotta, 0.11, 0.13, 0.32, 10, chX + 0.16, ridgeY + 0.75, chZ, { cast: true });

  const frontZ = -d / 2;
  // elementy elewacji frontowej
  ctx.box(g, mats.brick, w + 0.02, 0.55, 0.07, 0, baseY + 0.3, frontZ - 0.035, {});
  if (detailed) {
    for (const sx of [-1, 1]) {
      ctx.box(g, mats.trim, 0.2, h, 0.07, sx * (w / 2 - 0.1), baseY + h / 2, frontZ - 0.04, {});
    }
    ctx.box(g, mats.trim, w + 0.12, 0.16, 0.11, 0, wallTop - 0.12, frontZ - 0.055, {});
    // rynna i rura spustowa
    ctx.box(g, mats.metal, w + 0.74, 0.1, 0.14, 0, yEdge - 0.02, frontZ - 0.24, { cast: true });
    ctx.cyl(g, mats.metal, 0.05, 0.05, h - 0.12, 8, w / 2 + 0.14, baseY + (h - 0.12) / 2, frontZ - 0.12, { cast: true });
    const elbow = ctx.cyl(g, mats.metal, 0.05, 0.05, 0.32, 8, w / 2 + 0.14, baseY + 0.1, frontZ - 0.25, { cast: false });
    elbow.rotation.x = 0.95;
  }

  // okna
  const winFrontZ = frontZ - 0.015;
  const upperY = wallTop - 1.32;
  const groundY = baseY + 1.58;
  const groundWinX = -Math.sign(doorOff || 1) * 1.25;
  if (detailed) {
    const gw = createWindow(ctx, 1.55, 1.5, { shutter: shutterMat, shutterDark, flowerBox: true, seed: indexSeed });
    gw.position.set(groundWinX, groundY, winFrontZ);
    g.add(gw);
    // wąskie okno po stronie drzwi
    const nw = createWindow(ctx, 0.72, 1.42, {});
    nw.position.set(Math.sign(doorOff || 1) * 3.12, groundY, winFrontZ);
    g.add(nw);
    for (let i = 0; i < 3; i++) {
      const ux = (i - 1) * 2.48;
      const outer = i !== 1;
      const uw = createWindow(ctx, 1.1, 1.28, {
        shutter: outer ? shutterMat : null, shutterDark,
        flowerBox: outer && i === (indexSeed % 2 === 0 ? 0 : 2),
        warm: i === 1 && indexSeed % 2 === 0, seed: indexSeed + i,
      });
      uw.position.set(ux, upperY, winFrontZ);
      g.add(uw);
    }
  } else {
    for (const [wx, wy, ww, wh] of [[-2.4, upperY, 1.25, 1.3], [0, upperY, 1.25, 1.3], [2.4, upperY, 1.25, 1.3], [groundWinX, groundY, 1.6, 1.45]]) {
      ctx.box(g, mats.frame, ww + 0.2, wh + 0.2, 0.09, wx, wy, frontZ - 0.04, {});
      ctx.box(g, (rng() > 0.75) ? mats.warmGlass : mats.glass, ww, wh, 0.05, wx, wy, frontZ - 0.095, { recv: false });
      ctx.box(g, mats.frame, 0.05, wh, 0.04, wx, wy, frontZ - 0.125, {});
    }
  }

  // drzwi wejściowe
  const doorGroup = new THREE.Group();
  doorGroup.position.set(doorOff, 0, frontZ);
  g.add(doorGroup);
  ctx.box(doorGroup, mats.trim, 1.34, 2.44, 0.14, 0, 1.56, -0.03, { cast: false });
  ctx.rbox(doorGroup, doorMat, 1.08, 2.2, 0.12, 0.035, 0, 1.55, -0.115, { cast: false });
  if (detailed) {
    ctx.rbox(doorGroup, doorDark, 0.78, 0.72, 0.035, 0.02, 0, 2.02, -0.185, { cast: false });
    ctx.rbox(doorGroup, doorDark, 0.78, 0.82, 0.035, 0.02, 0, 1.08, -0.185, { cast: false });
    ctx.rbox(doorGroup, mats.brass, 0.055, 0.09, 0.05, 0.02, 0.38, 1.55, -0.215, { cast: false });
    ctx.rbox(doorGroup, mats.brass, 0.22, 0.045, 0.045, 0.02, 0.25, 1.55, -0.22, { cast: false });
    ctx.box(doorGroup, mats.brass, 0.86, 0.035, 0.035, 0, 0.52, -0.19, { recv: false });
    // daszek nad drzwiami
    ctx.box(doorGroup, mats.darkGreen, 2.05, 0.11, 1.0, 0, 3.28, -0.5, { rot: [0.14, 0, 0], cast: true });
    ctx.box(doorGroup, mats.trim, 2.1, 0.07, 0.12, 0, 3.18, -0.015, {});
    for (const sx of [-0.86, 0.86]) {
      const from = new THREE.Vector3(sx, 3.08, -0.04);
      const to = new THREE.Vector3(sx, 3.04, -0.86);
      ctx.limb(doorGroup, mats.trim, from, to, 0.045, 0.04, 6, true);
    }
    // lampki
    for (const sx of [-0.92, 0.92]) {
      ctx.box(doorGroup, mats.iron, 0.13, 0.2, 0.12, sx, 2.42, -0.1, { cast: false });
      ctx.sphere(doorGroup, mats.lampGlow, 0.055, 0.08, 0.055, sx, 2.42, -0.17, { cast: false, recv: false });
    }
    // tabliczka z numerem i skrzynka
    const plaque = ctx.mesh(doorGroup, new THREE.PlaneGeometry(0.3, 0.24), new THREE.MeshStandardMaterial({
      map: numberTexture(cfg.houseNo ?? ''), transparent: true, roughness: 0.5,
    }), 0.84, 1.95, -0.105, false, false);
    plaque.renderOrder = 1;
    ctx.rbox(doorGroup, mats.iron, 0.32, 0.38, 0.13, 0.035, -0.85, 1.58, -0.13, { cast: false });
    ctx.box(doorGroup, mats.brass, 0.22, 0.025, 0.025, -0.85, 1.66, -0.2, { recv: false });
  }
  // stopnie i wycieraczka
  ctx.box(g, mats.concrete, 1.9, 0.14, 1.0, doorOff, 0.33, frontZ - 0.46, { cast: false });
  ctx.box(g, mats.concrete, 2.08, 0.1, 0.48, doorOff, 0.2, frontZ - 1.02, { cast: false });
  ctx.box(g, mats.darkGreen, 1.0, 0.025, 0.55, doorOff, 0.415, frontZ - 0.46, { recv: true });

  if (detailed) {
    // krzewy przy elewacji
    for (const [bx, bz, bs] of [[doorOff - 1.95, frontZ - 0.65, 0.5], [doorOff + 1.95, frontZ - 0.65, 0.48], [groundWinX + 1.15, frontZ - 0.5, 0.34]]) {
      ctx.sphere(g, mats.hedge, bs * 1.25, bs, bs * 1.05, bx, bs * 0.85, bz, { cast: true });
    }
    // kwietniki przed domem
    const bedZ = cz + frontZ - 0.72;
    ctx.addFlowerPatch(cx + doorOff - 2.25, bedZ, 0.82, 0.34, 16, FLOWER_COLORS, { });
    ctx.addFlowerPatch(cx + doorOff + 2.25, bedZ, 0.82, 0.34, 16, FLOWER_COLORS, { });

    // ścieżka do furtki
    const pathStart = frontZ - 1.22;
    const pathEnd = -d / 2 - 5.3;
    const pathLen = Math.abs(pathEnd - pathStart);
    const pathMid = (pathStart + pathEnd) / 2;
    ctx.box(g, mats.walkway, 1.34, 0.055, pathLen, doorOff, 0.047, pathMid, { recv: true });
    ctx.box(g, mats.concrete, 0.07, 0.1, pathLen, doorOff - 0.7, 0.05, pathMid, {});
    ctx.box(g, mats.concrete, 0.07, 0.1, pathLen, doorOff + 0.7, 0.05, pathMid, {});

    // płot
    const fenceZ = -d / 2 - 5.3;
    const gateL = doorOff - 1.0, gateR = doorOff + 1.0;
    addPicketFence(ctx, g, fenceMat, -4.12, fenceZ, gateL, fenceZ, { posts: true });
    addPicketFence(ctx, g, fenceMat, gateR, fenceZ, 4.12, fenceZ, { posts: true });
    addPicketFence(ctx, g, fenceMat, -4.12, fenceZ, -4.12, -d / 2 - 0.55, { posts: true });
    addPicketFence(ctx, g, fenceMat, 4.12, fenceZ, 4.12, -d / 2 - 0.55, { posts: true });
    for (const px of [gateL, gateR]) {
      ctx.rbox(g, mats.brick, 0.2, 0.98, 0.2, 0.03, px, 0.49, fenceZ, { cast: true });
      ctx.rbox(g, mats.concrete, 0.27, 0.08, 0.27, 0.03, px, 1.02, fenceZ, { cast: true });
    }
    // kolizje płotu (współrzędne świata)
    const zFront = cz + fenceZ;
    ctx.addBoxCol(cx - 4.12, cx + gateL, zFront - 0.12, zFront + 0.12, 'fence');
    ctx.addBoxCol(cx + gateR, cx + 4.12, zFront - 0.12, zFront + 0.12, 'fence');
    for (const sx of [-4.12, 4.12]) {
      ctx.addBoxCol(cx + sx - 0.1, cx + sx + 0.1, zFront, cz - d / 2 - 0.55, 'fence');
    }
  }

  // kolizja bryły domu
  ctx.addBoxCol(cx - w / 2 - 0.08, cx + w / 2 + 0.08, cz - d / 2 - 0.08, cz + d / 2 + 0.08, 'house');

  const pickup = detailed ? { x: cx + doorOff, z: cz + frontZ - 1.87 } : { x: cx, z: cz + d / 2 + 2 };
  return { group: g, pickup, frontZ: cz + frontZ, doorX: cx + doorOff, width: w, depth: d, wallTop, rng };
}

export function buildHouses(ctx) {
  const { scene, mats, colliders } = ctx;
  const houses = [];
  // ── domy sąsiadów ─────────────────────────────────────────
  for (let i = 0; i < NEIGHBORS.length; i++) {
    const nb = NEIGHBORS[i];
    const built = buildHouse(ctx, {
      x: nb.x, z: 16.4, width: 8.4, depth: 7.1, wallH: 5.3, doorOffset: nb.doorOffset,
      wallColor: nb.wallColor, roof: nb.roof, doorColor: nb.doorColor, shutterColor: nb.shutterColor,
      fenceColor: nb.fenceColor, houseNo: nb.houseNo, detailed: true,
    }, i);
    houses.push({ ...built, neighbor: nb, index: i, pickup: built.pickup });
    // małe drzewko ozdobne w ogrodzie (dla co drugiego domu)
    if (i % 2 === 0) {
      const tx = nb.x + (nb.doorOffset > 0 ? -2.95 : 2.95);
      const tz = 16.4 - 7.1 / 2 - 3.35;
      ctx.addCircleCol(tx, tz, 0.25, 'yard-tree');
      ctx._yardTrees = ctx._yardTrees || [];
      ctx._yardTrees.push({ x: tx, z: tz, scale: 0.46 + (i % 3) * 0.04, seed: i });
    }
  }

  // ── domy w tle (południe) ─────────────────────────────────
  const bgColors = ['#ead8bf', '#d8dfcd', '#efd0be', '#d5dfe2', '#f0e4cb'];
  const bgRoofs = ['clay', 'grey', 'clay', 'grey', 'clay'];
  for (let i = 0; i < 5; i++) {
    buildHouse(ctx, {
      x: -43 + i * 21.5, z: 43.2, width: 10.2, depth: 7.4, wallH: 4.7, doorOffset: i % 2 ? 1.6 : -1.6,
      wallColor: bgColors[i], roof: bgRoofs[i], doorColor: i % 2 ? '#38515f' : '#5e3a30',
      houseNo: String(20 + i * 2), detailed: false, roofRise: 2.0,
    }, 20 + i);
  }
  // ── domy w tle (północ, za sklepem i parkingiem) ──────────
  for (let i = 0; i < 2; i++) {
    buildHouse(ctx, {
      x: 20 + i * 24, z: -41.5, width: 11.0, depth: 7.6, wallH: 4.8, doorOffset: i ? 1.7 : -1.7,
      wallColor: i ? '#e8d5bf' : '#d9e0cf', roof: i ? 'clay' : 'grey', doorColor: '#3b5d52',
      houseNo: String(1 + i * 2), detailed: false, roofRise: 2.05,
    }, 40 + i);
  }

  // jeden InstancedMesh na dom (zamiast osobnego na każdy odcinek płotu)
  if (ctx._picketList && ctx._picketList.length) {
    const byMat = new Map();
    for (const item of ctx._picketList) {
      let group = byMat.get(item.mat.uuid);
      if (!group) { group = { mat: item.mat, items: [] }; byMat.set(item.mat.uuid, group); }
      group.items.push(item.m);
    }
    for (const group of byMat.values()) {
      const inst = new THREE.InstancedMesh(picketGeo, group.mat, group.items.length);
      for (let i = 0; i < group.items.length; i++) inst.setMatrixAt(i, group.items[i]);
      inst.instanceMatrix.needsUpdate = true;
      inst.castShadow = true;
      inst.receiveShadow = true;
      inst.computeBoundingSphere();
      scene.add(inst);
    }
    delete ctx._picketList;
  }
  return houses;
}
