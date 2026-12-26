import * as THREE from 'three';
import { canvasTexture, pbrMaterial, standard, makeRng } from '../assets.js';

export const SHOP = { x: 20.9, z: -18.95, w: 17.4, d: 13.5, h: 4.85, frontZ: -12.2, doorX: 20.9 };
export const PARKING = {
  xMin: 32.9, xMax: 55.1, zMin: -26.9, zMax: -8.65,
  bayZ: -24.15, vanX: 40.85, centers: [34.57, 40.85, 44.0, 47.13, 53.41], vanZ: -24.15,
  parked: [34.57, 44.0, 47.13, 53.41],
};

function shopSignTexture() {
  return canvasTexture(1536, 180, (ctx, w, h) => {
    ctx.fillStyle = '#15392f';
    ctx.fillRect(0, 0, w, h);
    // łapa w medalionie
    ctx.fillStyle = '#e9ad45';
    ctx.beginPath(); ctx.arc(92, 90, 60, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#15392f';
    ctx.beginPath(); ctx.ellipse(92, 103, 25, 21, 0, 0, Math.PI * 2); ctx.fill();
    for (const [ox, oy] of [[-27, -13], [-10, -27], [10, -27], [27, -13]]) {
      ctx.beginPath(); ctx.ellipse(92 + ox, 96 + oy, 10, 12.5, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f5eddc';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '700 108px "Fraunces Variable", Georgia, serif';
    ctx.fillText('Psi Raj', 178, 92);
    ctx.fillStyle = '#e9ad45';
    ctx.font = '700 25px "Manrope Variable", Arial, sans-serif';
    ctx.fillText('SKLEP ZOOLOGICZNY', 650, 68);
    ctx.fillStyle = '#f5eddc';
    ctx.font = '600 23px "Manrope Variable", Arial, sans-serif';
    ctx.fillText('KARMA  •  PRZYSMAKI  •  AKCESORIA  •  PROSTO OD SĄSIADÓW', 650, 110);
  });
}

function decalTexture(kind) {
  return canvasTexture(768, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(246,239,225,0.9)';
    ctx.fillStyle = 'rgba(246,239,225,0.92)';
    if (kind === 'paw') {
      ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(w / 2, 180, 96, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(w / 2, 200, 40, 34, 0, 0, Math.PI * 2); ctx.fill();
      for (const [ox, oy] of [[-46, -24], [-18, -48], [18, -48], [46, -24]]) {
        ctx.beginPath(); ctx.ellipse(w / 2 + ox, 188 + oy, 15, 20, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.textAlign = 'center'; ctx.font = '700 38px "Fraunces Variable", Georgia, serif';
      ctx.fillText('Witamy w Psie Raju', w / 2, 356);
      ctx.font = '600 21px "Manrope Variable", Arial, sans-serif';
      ctx.fillText('wszystko, czego potrzebuje Twój pies', w / 2, 396);
    } else {
      ctx.textAlign = 'center';
      ctx.font = '700 46px "Fraunces Variable", Georgia, serif';
      ctx.fillText('Nowości', w / 2, 96);
      ctx.font = '800 96px "Manrope Variable", Arial, sans-serif';
      ctx.fillStyle = '#f4bb52';
      ctx.fillText('−10%', w / 2, 222);
      ctx.fillStyle = 'rgba(246,239,225,0.92)';
      ctx.font = '600 27px "Manrope Variable", Arial, sans-serif';
      ctx.fillText('na przysmaki i zabawki', w / 2, 282);
      ctx.fillText('dla stałych bywalców parku', w / 2, 320);
    }
  });
}

function awningTexture() {
  return canvasTexture(512, 128, (ctx, w, h) => {
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#e7a63d' : '#f4ead7';
      ctx.fillRect((i / 8) * w, 0, w / 8 + 1, h);
    }
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(0,0,0,0.06)'); g.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
}

function parkingSignTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1d5da8';
    ctx.beginPath(); ctx.roundRect(4, 4, w - 8, h - 8, 16); ctx.fill();
    ctx.strokeStyle = '#f5f5f0'; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#f5f5f0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '800 94px "Manrope Variable", Arial, sans-serif';
    ctx.fillText('P', w / 2, h / 2 + 4);
  });
}

export function buildShop(ctx) {
  const { scene, mats, assets } = ctx;
  const rng = makeRng(24680);
  const cx = SHOP.x, cz = SHOP.z, w = SHOP.w, d = SHOP.d, h = SHOP.h;
  const frontZ = SHOP.frontZ;
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  scene.add(g);
  const fz = frontZ - cz; // lokalna współrzędna frontu

  const wallMat = pbrMaterial(assets, 'plaster', { repeat: [6, 2], color: 0xeadfc9, normalScale: 0.6 });
  const baseY = 0.3;
  const wallTop = baseY + h;
  ctx.box(g, mats.concrete, w + 0.12, baseY + 0.06, d + 0.12, 0, (baseY + 0.06) / 2, 0, { cast: true });
  ctx.box(g, wallMat, w, h, d, 0, baseY + h / 2, 0, { cast: true });
  ctx.box(g, mats.brick, w + 0.02, 0.62, 0.07, 0, baseY + 0.34, fz - 0.035, {});
  // gzyms i attyka
  ctx.box(g, mats.darkGreen, w + 0.34, 0.24, d + 0.34, 0, wallTop + 0.04, 0, { cast: true });
  ctx.box(g, mats.trim, w + 0.5, 0.12, d + 0.5, 0, wallTop + 0.2, 0, { cast: true });
  // pas z desek nad witryną
  const fasciaMat = pbrMaterial(assets, 'wood', { repeat: [3.2, 0.45], color: 0x6d4d35 });
  ctx.box(g, fasciaMat, w - 0.1, 0.95, 0.14, 0, 3.9, fz - 0.09, { cast: false });

  // ── witryny ───────────────────────────────────────────────
  const glassY = 2.18, glassH = 2.12;
  const addStorefrontGlass = (x, width, decalKind) => {
    ctx.box(g, mats.darkGreen, width + 0.26, glassH + 0.26, 0.18, x, glassY, fz - 0.1, { cast: false });
    ctx.box(g, mats.warmGlass, width, glassH, 0.06, x, glassY, fz - 0.21, { recv: false });
    // pionowe słupki
    const mullions = Math.max(1, Math.round(width / 1.35));
    for (let i = 1; i < mullions; i++) {
      ctx.box(g, mats.darkGreen, 0.085, glassH, 0.08, x - width / 2 + (i / mullions) * width, glassY, fz - 0.25, { cast: false });
    }
    ctx.box(g, mats.darkGreen, width, 0.09, 0.08, x, glassY + 0.35, fz - 0.25, { cast: false });
    // drewniana podmurówka witryny
    ctx.box(g, mats.darkGreen, width + 0.26, 0.62, 0.2, x, 0.72, fz - 0.12, { cast: false });
    ctx.box(g, mats.wood, width + 0.06, 0.44, 0.05, x, 0.72, fz - 0.23, { cast: false });
    // naklejka na szybie
    const decalMat = new THREE.MeshStandardMaterial({
      map: decalTexture(decalKind), transparent: true, roughness: 0.6, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    const decal = ctx.mesh(g, new THREE.PlaneGeometry(2.05, 1.37), decalMat, x, glassY + 0.06, fz - 0.248, false, false);
    decal.renderOrder = 2;
    // daszek
    const awnMat = new THREE.MeshStandardMaterial({ map: awningTexture(), roughness: 0.82, side: THREE.DoubleSide });
    ctx.box(g, awnMat, width + 0.55, 0.07, 1.25, x, 3.46, fz - 0.6, { rot: [0.34, 0, 0], cast: true });
    // wsporniki daszku
    for (const sx of [-1, 1]) {
      ctx.limb(g, mats.iron, new THREE.Vector3(x + sx * (width / 2 + 0.1), 3.08, fz - 0.04), new THREE.Vector3(x + sx * (width / 2 + 0.1), 3.29, fz - 1.08), 0.03, 0.03, 6, false);
    }
  };
  addStorefrontGlass(-4.55, 5.6, 'paw');
  addStorefrontGlass(4.55, 5.6, 'promo');

  // ── wejście ───────────────────────────────────────────────
  ctx.box(g, mats.darkGreen, 3.0, 3.06, 0.22, 0, 1.86, fz - 0.11, { cast: false });
  for (const sx of [-0.68, 0.68]) {
    ctx.box(g, mats.warmGlass, 1.08, 2.25, 0.06, sx, 1.78, fz - 0.24, { recv: false });
    ctx.box(g, mats.darkGreen, 0.065, 2.25, 0.07, sx, 1.78, fz - 0.28, { cast: false });
    ctx.box(g, mats.brass, 0.045, 0.65, 0.055, sx * 0.16, 1.55, fz - 0.31, { cast: false });
    ctx.box(g, mats.darkGreen, 1.1, 0.16, 0.08, sx, 2.95, fz - 0.27, { cast: false });
  }
  ctx.box(g, mats.darkGreen, 1.42, 0.62, 0.09, 0, 0.85, fz - 0.27, { cast: false });
  ctx.box(g, mats.darkGreen, 1.56, 0.085, 0.12, 0, 2.93, fz - 0.28, { cast: false });
  // wycieraczka i donice
  ctx.box(g, mats.iron, 2.5, 0.035, 1.15, 0, 0.085, fz - 0.95, { recv: true });
  for (const sx of [-2.25, 2.25]) {
    ctx.cyl(g, mats.terracotta, 0.36, 0.27, 0.62, 14, sx, 0.39, fz - 0.62, { cast: true });
    ctx.sphere(g, mats.hedge, 0.44, 0.52, 0.44, sx, 0.98, fz - 0.62, { cast: true });
    ctx.sphere(g, mats.hedge, 0.28, 0.3, 0.28, sx + 0.13, 1.3, fz - 0.58, { cast: false });
  }
  // mała stacja z wodą dla psów
  ctx.cyl(g, mats.metal, 0.28, 0.3, 0.09, 16, -3.25, 0.3, fz - 1.1, { cast: true });
  ctx.cyl(g, mats.metal, 0.05, 0.05, 0.32, 8, -3.25, 0.15, fz - 1.1, { cast: true });
  ctx.cyl(g, new THREE.MeshStandardMaterial({ color: 0x4a9bb8, roughness: 0.15, metalness: 0.2 }), 0.24, 0.24, 0.02, 16, -3.25, 0.35, fz - 1.1, { cast: false });

  // ── szyld ─────────────────────────────────────────────────
  ctx.rbox(g, mats.darkGreen, 10.4, 1.28, 0.2, 0.06, 0.4, 4.68, fz - 0.22, { cast: true });
  const signMat = new THREE.MeshStandardMaterial({ map: shopSignTexture(), roughness: 0.5, metalness: 0.05 });
  ctx.mesh(g, new THREE.PlaneGeometry(10.2, 1.17), signMat, 0.4, 4.68, fz - 0.33, false, false);
  // małe lampki nad szyldem
  for (const sx of [-4.2, -1.5, 1.2, 3.9]) {
    ctx.cyl(g, mats.iron, 0.02, 0.02, 0.42, 6, sx, 5.36, fz - 0.35, { rot: [1.15, 0, 0], cast: false });
    ctx.sphere(g, mats.lampGlow, 0.09, 0.07, 0.09, sx, 5.29, fz - 0.55, { cast: false, recv: false });
  }
  // dach: klimatyzatory i wentylacja
  ctx.rbox(g, mats.metal, 1.9, 0.85, 1.25, 0.06, -4.8, wallTop + 0.62, -2.0, { cast: true });
  ctx.rbox(g, mats.concrete, 1.2, 0.65, 1.1, 0.06, 4.6, wallTop + 0.52, 2.2, { cast: true });
  ctx.cyl(g, mats.metal, 0.1, 0.1, 0.65, 10, 5.6, wallTop + 0.52, -2.4, { cast: true });

  // tablica A przed sklepem
  const boardTex = canvasTexture(256, 384, (c, bw, bh) => {
    c.fillStyle = '#183d33'; c.fillRect(0, 0, bw, bh);
    c.strokeStyle = '#e8ad45'; c.lineWidth = 10; c.strokeRect(10, 10, bw - 20, bh - 20);
    c.textAlign = 'center'; c.fillStyle = '#f5eddc';
    c.font = '700 42px "Fraunces Variable", Georgia, serif'; c.fillText('Psi Raj', bw / 2, 78);
    c.font = '600 23px "Manrope Variable", Arial, sans-serif'; c.fillStyle = '#e8ad45'; c.fillText('DZISIAJ', bw / 2, 128);
    c.font = '800 82px "Manrope Variable", Arial, sans-serif'; c.fillStyle = '#f5eddc'; c.fillText('−10%', bw / 2, 216);
    c.font = '600 22px "Manrope Variable", Arial, sans-serif'; c.fillText('na przysmaki', bw / 2, 264);
    c.fillText('i zabawki', bw / 2, 294);
    c.fillStyle = '#e8ad45'; c.font = '800 64px "Fraunces Variable", Georgia, serif'; c.fillText('🐾', bw / 2, 350);
  });
  const boardMat = new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.7 });
  const aframe = new THREE.Group();
  aframe.position.set(cx - 3.3, 0, frontZ - 1.15);
  aframe.rotation.y = 0.14;
  scene.add(aframe);
  for (const s of [-1, 1]) {
    const panel = ctx.box(aframe, mats.wood, 0.7, 1.02, 0.055, 0, 0.55, s * 0.17, { rot: [s * -0.25, 0, 0], cast: true });
    const face = ctx.mesh(aframe, new THREE.PlaneGeometry(0.62, 0.92), boardMat, 0, 0.56, s * 0.205 + s * 0.02, false, false);
    if (s < 0) face.rotation.y = Math.PI;
    face.rotation.x = s < 0 ? 0.25 : -0.25;
    face.castShadow = false;
  }
  ctx.addCircleCol(cx - 3.3, frontZ - 1.15, 0.45, 'sign');

  // chodnik do sklepu
  ctx.box(scene, mats.walkway, 2.7, 0.06, 4.95, cx, 0.052, -9.85, { recv: true });

  // kolizja bryły sklepu
  ctx.addBoxCol(cx - w / 2 - 0.1, cx + w / 2 + 0.1, frontZ - 0.1, frontZ + d + 0.1, 'shop');

  // ── parking ───────────────────────────────────────────────
  const lotXmin = PARKING.xMin, lotXmax = PARKING.xMax, lotZmin = PARKING.zMin, lotZmax = PARKING.zMax;
  const lotW = lotXmax - lotXmin, lotD = lotZmax - lotZmin;
  const lotCx = (lotXmin + lotXmax) / 2, lotCz = (lotZmin + lotZmax) / 2;
  const lot = ctx.mesh(scene, new THREE.PlaneGeometry(lotW, lotD), mats.lot, lotCx, 0.056, lotCz, false, true);
  lot.rotation.x = -Math.PI / 2;
  // podjazd przez pas zieleni
  ctx.box(scene, mats.lot, 7.0, 0.055, 1.55, 41.1, 0.045, -7.95, { recv: true });
  // krawężniki parkingu
  ctx.box(scene, mats.curb, 0.22, 0.19, lotD + 0.3, lotXmin - 0.1, 0.075, lotCz, { cast: true });
  ctx.box(scene, mats.curb, 0.22, 0.19, lotD + 0.3, lotXmax + 0.1, 0.075, lotCz, { cast: true });
  ctx.box(scene, mats.curb, lotW + 0.4, 0.19, 0.22, lotCx, 0.075, lotZmin - 0.12, { cast: true });
  // linie miejsc parkingowych
  const bayStart = 33.0, bayStep = 3.14, bayLen = 5.25;
  for (let i = 0; i <= 7; i++) {
    ctx.box(scene, mats.lineWhite, 0.1, 0.012, bayLen, bayStart + i * bayStep, 0.067, -24.15, { recv: true });
  }
  ctx.box(scene, mats.lineWhite, 7 * bayStep, 0.012, 0.1, bayStart + 3.5 * bayStep, 0.067, -21.5, { recv: true });
  // ograniczniki
  for (const c of [34.57, 37.71, 44.0, 47.13, 50.27, 53.41]) {
    ctx.rbox(scene, mats.concrete, 1.7, 0.13, 0.22, 0.04, c, 0.12, -22.05, { cast: true });
  }
  // żywopłot za parkingiem i między sklepem a parkingiem
  const hedgeBack = ctx.rbox(scene, mats.hedge, 22.4, 1.0, 0.85, 0.22, lotCx, 0.52, lotZmin - 0.72, { cast: true });
  ctx.addBoxCol(lotXmin - 0.2, lotXmax + 0.2, lotZmin - 1.2, lotZmin - 0.25, 'hedge');
  ctx.rbox(scene, mats.hedge, 0.85, 1.0, 14.1, 0.22, 30.8, 0.52, -19.9, { cast: true });
  ctx.addBoxCol(30.3, 31.3, -27.0, -12.8, 'hedge');

  // latarnie parkingu
  for (const lx of [33.25, 54.75]) {
    const lg = new THREE.Group();
    lg.position.set(lx, 0, -18.6);
    scene.add(lg);
    ctx.cyl(lg, mats.iron, 0.07, 0.11, 4.7, 10, 0, 2.35, 0, { cast: true });
    ctx.box(lg, mats.iron, 1.2, 0.07, 0.08, 0, 4.68, 0, { cast: true });
    for (const sx of [-0.55, 0.55]) ctx.sphere(lg, mats.lampGlow, 0.14, 0.07, 0.2, sx, 4.6, 0, { cast: false, recv: false });
    ctx.addCircleCol(lx, -18.6, 0.2, 'lamp');
  }

  // znak "P" przy wjeździe
  const pTex = parkingSignTexture();
  const pMat = new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.5 });
  const pg = new THREE.Group();
  pg.position.set(45.2, 0, -8.95);
  scene.add(pg);
  ctx.cyl(pg, mats.metal, 0.035, 0.04, 2.55, 8, 0, 1.28, 0, { cast: true });
  ctx.box(pg, mats.frame, 0.58, 0.58, 0.035, 0, 2.55, 0.02, { cast: true });
  ctx.mesh(pg, new THREE.PlaneGeometry(0.52, 0.52), pMat, 0, 2.55, 0.042, false, false);
  ctx.mesh(pg, new THREE.PlaneGeometry(0.52, 0.52), pMat, 0, 2.55, -0.002, false, false).rotation.y = Math.PI;
  ctx.addCircleCol(45.2, -8.95, 0.14, 'sign');

  return { sign: signMat };
}
