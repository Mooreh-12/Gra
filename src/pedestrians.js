import * as THREE from 'three';
import { BREEDS } from './config.js';
import {
  createHuman, updateHumanRig, createDogMesh, updateDogRig, Leash, getAlertTexture, HUMAN_PALETTES,
} from './characters.js';
import { canvasTexture } from './assets.js';
import { PLAZA } from './world/terrain.js';

export const AVOID_RADIUS = 2.9;
export const HIT_RADIUS = 1.55;
export const ALERT_RADIUS = AVOID_RADIUS + 0.35;
const GROUND_Y = 0.075;
const _ringColor = new THREE.Color();

// ─────────────────────────────────────────────────────────────
//  Trasa jako gęsta polilinia + próbkowanie po dystansie
// ─────────────────────────────────────────────────────────────
class Route {
  constructor(points, closed = true) {
    this.pts = points.map((p) => (Array.isArray(p) ? { x: p[0], z: p[1] } : { x: p.x, z: p.z }));
    this.closed = closed;
    this.cum = [0];
    for (let i = 1; i < this.pts.length; i++) {
      const a = this.pts[i - 1], b = this.pts[i];
      this.cum[i] = this.cum[i - 1] + Math.hypot(b.x - a.x, b.z - a.z);
    }
    const a = this.pts[this.pts.length - 1], b = this.pts[0];
    this.length = this.cum[this.cum.length - 1] + (closed ? Math.hypot(b.x - a.x, b.z - a.z) : 0);
  }

  at(d, out) {
    let dd = d % this.length;
    if (dd < 0) dd += this.length;
    const n = this.pts.length;
    let lo = 0, hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (this.cum[mid] <= dd) lo = mid; else hi = mid - 1;
    }
    const i = lo;
    const a = this.pts[i];
    let b, segStart = this.cum[i], segLen;
    if (i < n - 1) { b = this.pts[i + 1]; segLen = this.cum[i + 1] - segStart; }
    else if (this.closed) { b = this.pts[0]; segLen = this.length - segStart; }
    else { b = a; segLen = 1; }
    const t = segLen > 1e-6 ? Math.min(1, Math.max(0, (dd - segStart) / segLen)) : 0;
    out.x = a.x + (b.x - a.x) * t;
    out.z = a.z + (b.z - a.z) * t;
    out.heading = Math.atan2(b.x - a.x, b.z - a.z);
    return out;
  }
}

function sampleCurve(ctrl, n) {
  const curve = new THREE.CatmullRomCurve3(
    ctrl.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal',
  );
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const p = curve.getPointAt(i / n);
    pts.push({ x: p.x, z: p.z });
  }
  return pts;
}

function makeRoutes() {
  // pętla po chodnikach wokół głównej ulicy (przejścia na zebrach)
  const sidewalk = new Route([
    [-17.5, 5.62], [40.6, 5.62], [40.6, -5.62], [-17.5, -5.62],
  ], true);

  // pierścień wokół placu fontanny
  const ringPts = [];
  const ringR = 7.2;
  const ringN = 40;
  for (let i = 0; i < ringN; i++) {
    const a = (i / ringN) * Math.PI * 2;
    ringPts.push({ x: PLAZA.x + Math.cos(a) * ringR, z: PLAZA.z + Math.sin(a) * ringR });
  }
  const plazaRing = new Route(ringPts, true);

  // alejka od bramy parku → plac fontanny → pełne kółko → powrót
  const gatePathCtrl = [
    [-17.5, -9.4], [-17.65, -11.6], [-19.3, -14.9], [-22.3, -18.2],
    [-24.8, -21.9], [-26.1, -25.3], [-27.72, -29.11],
  ];
  const pathIn = sampleCurve(gatePathCtrl, 34);
  const joinAngle = Math.atan2(-29.11 - PLAZA.z, -27.72 - PLAZA.x);
  const loop = [];
  for (let k = 1; k < 36; k++) {
    const a = joinAngle + (k / 36) * Math.PI * 2;
    loop.push({ x: PLAZA.x + Math.cos(a) * ringR, z: PLAZA.z + Math.sin(a) * ringR });
  }
  const pathBack = pathIn.slice(0, -1).reverse();
  const gateLoop = new Route([...pathIn, ...loop, ...pathBack], true);

  return { sidewalk, plazaRing, gateLoop };
}

// ─────────────────────────────────────────────────────────────
//  Dymki rozmowy neutralnych przechodniów
// ─────────────────────────────────────────────────────────────
const PHRASES = ['Dzień dobry!', 'Miłego spaceru!', 'Śliczne pieski!', 'Piękny dziś dzień!'];
let bubbleTextures = null;
function getBubbleTextures() {
  if (bubbleTextures) return bubbleTextures;
  bubbleTextures = PHRASES.map((text) => canvasTexture(512, 192, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rx = 16, ry = 10, rw = w - 32, rh = 130, r = 38;
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, r);
    ctx.fillStyle = '#fffaf0';
    ctx.fill();
    ctx.strokeStyle = '#1b4338';
    ctx.lineWidth = 7;
    ctx.stroke();
    // ogonek dymku
    ctx.beginPath();
    ctx.moveTo(w / 2 - 34, ry + rh - 5);
    ctx.lineTo(w / 2, ry + rh + 40);
    ctx.lineTo(w / 2 + 34, ry + rh - 5);
    ctx.closePath();
    ctx.fillStyle = '#fffaf0';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w / 2 - 34, ry + rh + 1);
    ctx.lineTo(w / 2, ry + rh + 40);
    ctx.lineTo(w / 2 + 34, ry + rh + 1);
    ctx.stroke();
    ctx.fillStyle = '#1b3b32';
    ctx.font = '700 54px "Fraunces Variable", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, ry + rh / 2 + 3);
  }));
  return bubbleTextures;
}

function angleLerp(cur, target, rate, dt) {
  const d = Math.atan2(Math.sin(target - cur), Math.cos(target - cur));
  return cur + d * (1 - Math.exp(-rate * dt));
}

// ─────────────────────────────────────────────────────────────
//  Przechodnie: z psami (strefa zagrożenia) i neutralni
// ─────────────────────────────────────────────────────────────
export function createPedestrians(ctx, opts = {}) {
  const { scene } = ctx;
  const getPlayer = opts.getPlayer ?? (() => ({ x: 0, z: 0 }));
  const getHasDogs = opts.getHasDogs ?? (() => false);
  const onIncident = opts.onIncident ?? (() => {});
  const onGreet = opts.onGreet ?? (() => {});

  const routes = makeRoutes();
  const alertTex = getAlertTexture();
  const bubbles = getBubbleTextures();

  const avoidRingGeo = new THREE.RingGeometry(AVOID_RADIUS - 0.07, AVOID_RADIUS + 0.04, 72);
  const hitRingGeo = new THREE.RingGeometry(HIT_RADIUS - 0.055, HIT_RADIUS + 0.025, 56);
  const neutralRingGeo = new THREE.RingGeometry(0.58, 0.69, 40);

  const DOG_WALKER_BREEDS = ['owczarek', 'husky', 'border', 'beagle'];
  const defs = [
    { kind: 'dog', route: 'sidewalk', dist: 6, dir: 1, speed: 1.16, pal: 2, scale: 1.0, bag: null, dogBreed: 'owczarek', dogSeed: 11 },
    { kind: 'neutral', route: 'sidewalk', dist: 40, dir: 1, speed: 1.28, pal: 3, scale: 0.97, bag: '#8a6b4a' },
    { kind: 'dog', route: 'sidewalk', dist: 76, dir: -1, speed: 1.06, pal: 6, scale: 0.98, bag: null, dogBreed: 'husky', dogSeed: 23 },
    { kind: 'neutral', route: 'sidewalk', dist: 112, dir: -1, speed: 1.2, pal: 4, scale: 1.03, bag: '#3f5f8a' },

    { kind: 'dog', route: 'plazaRing', dist: 11, dir: 1, speed: 0.96, pal: 5, scale: 0.96, bag: '#8a6b4a', dogBreed: 'border', dogSeed: 37 },
    { kind: 'neutral', route: 'plazaRing', dist: 30, dir: -1, speed: 1.04, pal: 1, scale: 1.02, bag: null },

    { kind: 'dog', route: 'gateLoop', dist: 18, dir: 1, speed: 1.02, pal: 1, scale: 1.01, bag: null, dogBreed: 'beagle', dogSeed: 41 },
    { kind: 'neutral', route: 'gateLoop', dist: 68, dir: -1, speed: 1.12, pal: 2, scale: 0.99, bag: '#6f5a3e' },
  ];

  const pedestrians = [];
  const dogWalkers = [];

  for (let i = 0; i < defs.length; i++) {
    const def = defs[i];
    const route = routes[def.route];
    const pos = route.at(def.dist, {});
    const palette = HUMAN_PALETTES[def.pal % HUMAN_PALETTES.length];
    const rig = createHuman({
      jacket: palette.jacket, pants: palette.pants, hair: palette.hair ?? '#3a2a20',
      beanie: null, shoes: palette.shoes, sole: palette.sole, scale: def.scale,
      hasBackpack: false, bag: def.bag ?? null,
      skin: ['#d7a37d', '#c58f68', '#e2b592', '#b67e59'][i % 4],
    });
    rig.root.position.set(pos.x, GROUND_Y, pos.z);
    rig.root.rotation.y = pos.heading + (def.dir < 0 ? Math.PI : 0);
    scene.add(rig.root);

    const ped = {
      id: i, kind: def.kind, route, dist: def.dist, dir: def.dir, speed: def.speed, baseSpeed: def.speed,
      x: pos.x, z: pos.z, heading: pos.heading + (def.dir < 0 ? Math.PI : 0),
      scale: def.scale, rig, pal: def.pal, bag: def.bag ?? null,
      alert: 0, alertActive: false, incidentCd: 0, lungeTimer: 0,
      greetCd: 2 + i * 1.7, greetTimer: 0, bubbleVariant: 0,
      wavePhase: i * 1.3, _sample: {},
    };

    if (def.kind === 'dog') {
      // ── strefa zagrożenia ──────────────────────────────────
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xe8a63a, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(avoidRingGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(pos.x, 0.105, pos.z);
      ring.renderOrder = 1;
      scene.add(ring);
      const hitMat = new THREE.MeshBasicMaterial({
        color: 0xd8432f, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
      });
      const hitRing = new THREE.Mesh(hitRingGeo, hitMat);
      hitRing.rotation.x = -Math.PI / 2;
      hitRing.position.set(pos.x, 0.108, pos.z);
      hitRing.renderOrder = 2;
      scene.add(hitRing);
      // ikona ostrzeżenia nad głową
      const iconMat = new THREE.SpriteMaterial({
        map: alertTex, transparent: true, opacity: 0.55, depthWrite: false, depthTest: false,
      });
      const icon = new THREE.Sprite(iconMat);
      icon.position.set(pos.x, 2.55 * def.scale, pos.z);
      icon.scale.set(0.58, 0.58, 1);
      icon.renderOrder = 30;
      scene.add(icon);
      ped.ring = ring;
      ped.ringMat = ringMat;
      ped.hitRing = hitRing;
      ped.hitMat = hitMat;
      ped.icon = icon;
      ped.iconMat = iconMat;

      // pies przechodnia
      const breed = BREEDS.find((b) => b.id === def.dogBreed) ?? BREEDS[0];
      const dogRig = createDogMesh(breed, { seed: def.dogSeed, collarShift: i });
      dogRig.root.scale.setScalar(breed.size * 0.96);
      scene.add(dogRig.root);
      const rightX = Math.cos(ped.heading), rightZ = -Math.sin(ped.heading);
      const fwdX = Math.sin(ped.heading), fwdZ = Math.cos(ped.heading);
      const dogX = pos.x + rightX * 0.62 + fwdX * 0.3;
      const dogZ = pos.z + rightZ * 0.62 + fwdZ * 0.3;
      dogRig.root.position.set(dogX, GROUND_Y, dogZ);
      dogRig.root.rotation.y = ped.heading;
      ped.dog = {
        rig: dogRig, x: dogX, z: dogZ, heading: ped.heading, speed: 0,
        leash: new Leash(scene, '#b34a35', 0.012), breed,
      };
      dogWalkers.push(ped);
    } else {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x86e0c0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(neutralRingGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(pos.x, 0.105, pos.z);
      ring.renderOrder = 1;
      scene.add(ring);
      ped.ring = ring;
      ped.ringMat = ringMat;
      const bubbleMat = new THREE.SpriteMaterial({
        map: bubbles[0], transparent: true, opacity: 0, depthWrite: false, depthTest: false,
      });
      const bubble = new THREE.Sprite(bubbleMat);
      bubble.position.set(pos.x, 2.5 * def.scale, pos.z);
      bubble.scale.set(1.9, 0.71, 1);
      bubble.renderOrder = 30;
      bubble.visible = false;
      scene.add(bubble);
      ped.bubble = bubble;
      ped.bubbleMat = bubbleMat;
    }
    pedestrians.push(ped);
  }

  const tmpHand = new THREE.Vector3();
  const tmpAnchor = new THREE.Vector3();
  const sample = {};

  const update = (dt, time) => {
    const player = getPlayer();
    const hasDogs = getHasDogs();

    for (const ped of pedestrians) {
      const isDog = ped.kind === 'dog';
      let distance = Math.hypot(player.x - ped.x, player.z - ped.z);
      let halt = false;
      let faceTarget = null;

      if (isDog) {
        if (ped.incidentCd > 0) ped.incidentCd = Math.max(0, ped.incidentCd - dt);
        if (ped.lungeTimer > 0) ped.lungeTimer = Math.max(0, ped.lungeTimer - dt);
        const threat = distance < ALERT_RADIUS;
        ped.alertActive = threat;
        const targetAlert = threat
          ? THREE.MathUtils.clamp((ALERT_RADIUS + 0.4 - distance) / (ALERT_RADIUS + 0.4 - HIT_RADIUS), 0.3, 1)
          : 0;
        ped.alert += (targetAlert - ped.alert) * (1 - Math.exp(-9 * dt));
        if (threat) {
          halt = true;
          faceTarget = Math.atan2(player.x - ped.x, player.z - ped.z);
        }
        if (distance < HIT_RADIUS && ped.incidentCd <= 0) {
          ped.incidentCd = 7;
          ped.lungeTimer = 0.85;
          ped.alert = 1;
          onIncident(ped, distance);
        }
      }

      // ── ruch po trasie ─────────────────────────────────────
      if (!halt) {
        ped.dist += ped.dir * ped.baseSpeed * dt;
        ped.route.at(ped.dist, sample);
        const targetX = sample.x, targetZ = sample.z;
        const targetHeading = sample.heading + (ped.dir < 0 ? Math.PI : 0);
        ped.x += (targetX - ped.x) * (1 - Math.exp(-14 * dt));
        ped.z += (targetZ - ped.z) * (1 - Math.exp(-14 * dt));
        ped.heading = angleLerp(ped.heading, targetHeading, 7, dt);
      } else if (faceTarget !== null) {
        ped.heading = angleLerp(ped.heading, faceTarget, 8, dt);
      }
      ped.rig.root.position.set(ped.x, GROUND_Y, ped.z);
      ped.rig.root.rotation.y = ped.heading;
      const moving = !halt ? ped.baseSpeed : 0;
      updateHumanRig(ped.rig, dt, moving, { time });

      // machanie ręką neutralnego przechodnia
      if (!isDog) {
        if (ped.greetCd > 0) ped.greetCd -= dt;
        if (ped.greetTimer > 0) ped.greetTimer -= dt;
        const near = distance < 4.4;
        if (near && ped.greetTimer <= 0 && ped.greetCd <= 0 && !ped.bubble.visible) {
          ped.greetTimer = 2.4;
          ped.greetCd = 15;
          let idx;
          if (hasDogs && Math.random() < 0.55) idx = 2; else idx = Math.floor(Math.random() * PHRASES.length);
          if (idx === 2 && !hasDogs) idx = 0;
          ped.bubbleVariant = idx;
          ped.bubbleMat.map = bubbles[idx];
          ped.bubbleMat.needsUpdate = true;
          ped.bubble.visible = true;
          onGreet(ped, PHRASES[idx]);
        }
        if (ped.bubble.visible) {
          const show = ped.greetTimer > 0;
          ped.bubbleMat.opacity += ((show ? 1 : 0) - ped.bubbleMat.opacity) * (1 - Math.exp(-10 * dt));
          if (!show && ped.bubbleMat.opacity < 0.02) {
            ped.bubble.visible = false;
            ped.bubbleMat.opacity = 0;
          }
          ped.bubble.position.set(ped.x, GROUND_Y + 2.52 * ped.scale + Math.sin(time * 2.2 + ped.id) * 0.04, ped.z);
        }
        // delikatne machanie prawą ręką
        if (ped.greetTimer > 0.15) {
          const w = Math.sin(time * 9 + ped.wavePhase) * 0.28;
          ped.rig.armR.rotation.x = -2.25 + w;
          ped.rig.armR.rotation.z = 0.34;
          ped.rig.elbowR.rotation.x = -0.55 + w * 0.7;
        }
        // zielona aureola neutralności
        const targetRingOpacity = THREE.MathUtils.clamp((12 - distance) / 12, 0, 1) * (near ? 0.42 : 0.22);
        ped.ringMat.opacity += (targetRingOpacity - ped.ringMat.opacity) * (1 - Math.exp(-6 * dt));
        ped.ring.position.set(ped.x, 0.105, ped.z);
      }

      // ── strefa, ikona i pies przechodnia ───────────────────
      if (isDog) {
        ped.ring.position.set(ped.x, 0.105, ped.z);
        ped.hitRing.position.set(ped.x, 0.108, ped.z);
        const farFade = THREE.MathUtils.clamp((22 - distance) / 8, 0, 1);
        const ringOpacity = farFade * (0.1 + ped.alert * 0.5 + (ped.alertActive ? Math.sin(time * 9) * 0.06 : 0));
        ped.ringMat.opacity = Math.max(0, ringOpacity);
        _ringColor.setHSL(THREE.MathUtils.lerp(0.105, 0.015, ped.alert), 0.82, 0.54);
        ped.ringMat.color.copy(_ringColor);
        ped.hitMat.opacity = farFade * ped.alert * (0.26 + Math.sin(time * 10) * 0.08);
        ped.ring.visible = ringOpacity > 0.004;
        ped.hitRing.visible = ped.hitMat.opacity > 0.004;

        const showIcon = ped.alertActive || distance < 9;
        const iconOpacity = ped.alertActive ? 0.95 + Math.sin(time * 11) * 0.05 : THREE.MathUtils.clamp((9 - distance) / 9, 0, 1) * 0.5;
        ped.iconMat.opacity += ((showIcon ? iconOpacity : 0) - ped.iconMat.opacity) * (1 - Math.exp(-10 * dt));
        ped.icon.visible = ped.iconMat.opacity > 0.02;
        const pulse = ped.alertActive ? 1 + Math.sin(time * 10) * 0.07 : 1;
        ped.icon.position.set(ped.x, GROUND_Y + 2.42 * ped.scale + Math.sin(time * 2.4 + ped.id) * 0.05, ped.z);
        ped.icon.scale.set(0.58 * pulse, 0.58 * pulse, 1);

        // pies na smyczy
        const dog = ped.dog;
        const fwdX = Math.sin(ped.heading), fwdZ = Math.cos(ped.heading);
        const rightX = Math.cos(ped.heading), rightZ = -Math.sin(ped.heading);
        let tx, tz;
        if (ped.alertActive) {
          // pies wychodzi groźnie przed właściciela, w stronę gracza
          const toPX = player.x - ped.x, toPZ = player.z - ped.z;
          const dl = Math.hypot(toPX, toPZ) || 1;
          tx = ped.x + (toPX / dl) * 1.05 + rightX * 0.22;
          tz = ped.z + (toPZ / dl) * 1.05 + rightZ * 0.22;
        } else {
          tx = ped.x + rightX * 0.62 + fwdX * 0.32;
          tz = ped.z + rightZ * 0.62 + fwdZ * 0.32;
        }
        const ddx = tx - dog.x, ddz = tz - dog.z;
        const dd = Math.hypot(ddx, ddz);
        const prevDogX = dog.x, prevDogZ = dog.z;
        if (dd > 3.2) {
          dog.x = tx; dog.z = tz;
          dog._speed = 0;
        } else if (dd > 0.04) {
          const maxSpeed = ped.alertActive ? 4.4 : Math.max(2.6, ped.baseSpeed * 1.9);
          const wantSpeed = Math.min(maxSpeed, dd * 3.4);
          dog._speed = (dog._speed ?? 0) + (wantSpeed - (dog._speed ?? 0)) * (1 - Math.exp(-10 * dt));
          const step = Math.min(dd, dog._speed * dt);
          dog.x += (ddx / dd) * step;
          dog.z += (ddz / dd) * step;
        } else {
          dog._speed = 0;
        }
        const dogMovingSpeed = dt > 0 ? Math.min(6, Math.hypot(dog.x - prevDogX, dog.z - prevDogZ) / dt) : 0;
        dog.speed = dogMovingSpeed;
        let targetDogHeading;
        if (ped.alertActive) {
          targetDogHeading = Math.atan2(player.x - dog.x, player.z - dog.z);
        } else if (dd > 0.25) {
          targetDogHeading = Math.atan2(ddx, ddz);
        } else {
          targetDogHeading = ped.heading;
        }
        dog.heading = angleLerp(dog.heading, targetDogHeading, 10, dt);
        dog.rig.root.position.set(dog.x, GROUND_Y, dog.z);
        dog.rig.root.rotation.y = dog.heading;
        updateDogRig(dog.rig, dt, dogMovingSpeed, {
          time: time + ped.id,
          excite: ped.alertActive ? 0.9 : 0.25,
          pose: 'walk',
        });
        // smycz
        const hs = ped.scale;
        tmpHand.set(
          ped.x + rightX * 0.31 * hs + fwdX * 0.08,
          GROUND_Y + 1.02 * hs,
          ped.z + rightZ * 0.31 * hs + fwdZ * 0.08,
        );
        dog.rig.leashAnchor.getWorldPosition(tmpAnchor);
        dog.leash.update(tmpHand, tmpAnchor, 0.9);
      }
    }
  };

  return { update, pedestrians, dogWalkers, routes };
}
