import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ─────────────────────────────────────────────────────────────
//  Łączenie statycznych siatek świata w większe bryły
//  (mniej wywołań rysowania → płynniejsza gra na telefonach)
// ─────────────────────────────────────────────────────────────
export function batchStaticWorld(scene) {
  scene.updateMatrixWorld(true);
  const groups = new Map();

  const isDynamic = (obj) => {
    let p = obj;
    while (p) {
      if (p.userData && (p.userData.noBatch || p.userData.dynamic)) return true;
      p = p.parent;
    }
    return false;
  };

  scene.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh) return;
    if (isDynamic(obj)) return;
    const mat = obj.material;
    if (!mat || Array.isArray(mat)) return;
    if (mat.transparent || mat.depthWrite === false) return;
    if (obj.renderOrder !== 0) return;

    // odbicia lustrzane (ujemny wyznacznik) zostawiamy osobno — mają odwróconą stronę
    const det = obj.matrixWorld.determinant();
    if (det <= 1e-6) return;

    const geo = obj.geometry;
    if (!geo || !geo.attributes || !geo.attributes.position) return;
    if (geo.morphAttributes && Object.keys(geo.morphAttributes).length > 0) return;

    const attrSig = Object.keys(geo.attributes).sort()
      .map((k) => `${k}:${geo.attributes[k].itemSize}:${geo.attributes[k].normalized ? 1 : 0}`)
      .join(',');
    const key = `${mat.uuid}|${obj.castShadow ? 1 : 0}|${obj.receiveShadow ? 1 : 0}|${attrSig}|${obj.renderOrder}`;
    let group = groups.get(key);
    if (!group) {
      group = {
        mat,
        cast: obj.castShadow,
        recv: obj.receiveShadow,
        order: obj.renderOrder,
        meshes: [],
      };
      groups.set(key, group);
    }
    group.meshes.push(obj);
  });

  let removed = 0;
  let created = 0;

  for (const group of groups.values()) {
    if (group.meshes.length < 2) continue;
    const tempGeos = [];
    let failed = false;
    for (const mesh of group.meshes) {
      const src = mesh.geometry;
      // do scalenia potrzebujemy spójnego zestawu atrybutów i braku indeksów
      let geo = src.index ? src.toNonIndexed() : src.clone();
      if (!src.index) {
        // klon nieindeksowanej geometrii wystarczy; toNonIndexed zwróciłby kopię
      }
      geo.applyMatrix4(mesh.matrixWorld);
      tempGeos.push(geo);
    }
    const merged = mergeGeometries(tempGeos, false);
    if (!merged) {
      failed = true;
      tempGeos.forEach((g) => g.dispose());
      continue;
    }
    tempGeos.forEach((g) => g.dispose());
    if (failed) continue;

    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    const out = new THREE.Mesh(merged, group.mat);
    out.castShadow = group.cast;
    out.receiveShadow = group.recv;
    out.renderOrder = group.order;
    out.matrixAutoUpdate = false;
    out.userData.batched = true;
    scene.add(out);

    for (const mesh of group.meshes) {
      if (mesh.parent) mesh.parent.remove(mesh);
      removed += 1;
    }
    created += 1;
  }

  return { removed, created, groups: groups.size };
}
