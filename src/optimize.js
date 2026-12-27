import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ─────────────────────────────────────────────────────────────
//  Scalanie siatek sztywnych części postaci / pojazdów
//  (mniej wywołań rysowania i lżejszy pass cieni)
// ─────────────────────────────────────────────────────────────

const _invBone = new THREE.Matrix4();
const _rel = new THREE.Matrix4();

// Zbiera siatki należące sztywno do danej kości (pomija zagnieżdżone kości,
// które animują się niezależnie).
function collectDirectMeshes(bone, bones, out) {
  for (const child of bone.children) {
    if (bones.has(child)) continue;
    if (child.isMesh) out.push(child);
    if (child.children && child.children.length) collectDirectMeshes(child, bones, out);
  }
}

function clonePreparedGeometry(mesh) {
  const src = mesh.geometry;
  if (!src || !src.attributes || !src.attributes.position) return null;
  const geo = src.index ? src.toNonIndexed() : src.clone();
  for (const name of Object.keys(geo.attributes)) {
    if (name !== 'position' && name !== 'normal') geo.deleteAttribute(name);
  }
  if (!geo.attributes.normal) geo.computeVertexNormals();
  _rel.multiplyMatrices(_invBone, mesh.matrixWorld);
  geo.applyMatrix4(_rel);
  // odbicia (ujemny wyznacznik) łamią spójność ścian po scaleniu
  const det = _rel.determinant();
  if (det < 0) {
    const index = geo.index;
    if (index) {
      for (let i = 0; i < index.count; i += 3) {
        const b = index.getX(i + 1);
        index.setX(i + 1, index.getX(i + 2));
        index.setX(i + 2, b);
      }
    } else {
      const pos = geo.attributes.position.array;
      const nor = geo.attributes.normal.array;
      for (let i = 0; i < pos.length; i += 9) {
        for (let k = 0; k < 3; k++) {
          let a = i + 3 + k, b = i + 6 + k;
          let t = pos[a]; pos[a] = pos[b]; pos[b] = t;
          t = nor[a]; nor[a] = nor[b]; nor[b] = t;
        }
      }
    }
  }
  return geo;
}

let sharedHumanMaterial = null;
export function getHumanMergedMaterial() {
  if (!sharedHumanMaterial) {
    sharedHumanMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.8,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
  }
  return sharedHumanMaterial;
}

// Scala wszystkie kolorowe (bez tekstur) siatki każdej kości w jedną bryłę
// z kolorami wierzchołków. Postać: ~50 siatek → ~11.
export function mergeColoredBones(boneList, material = getHumanMergedMaterial()) {
  const bones = new Set(boneList);
  const created = [];
  for (const bone of boneList) {
    bone.updateWorldMatrix(true, true);
    _invBone.copy(bone.matrixWorld).invert();
    const meshes = [];
    collectDirectMeshes(bone, bones, meshes);
    const eligible = meshes.filter((mesh) => {
      const mat = mesh.material;
      return mat && !Array.isArray(mat) && !mat.map && !mat.transparent && mat.color && !mesh.isInstancedMesh;
    });
    if (!eligible.length) continue;

    const geos = [];
    for (const mesh of eligible) {
      const geo = clonePreparedGeometry(mesh);
      if (!geo) continue;
      const c = mesh.material.color;
      const n = geo.attributes.position.count;
      const colors = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geos.push(geo);
    }
    if (!geos.length) continue;
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    merged.computeBoundingBox();
    merged.computeBoundingSphere();
    const out = new THREE.Mesh(merged, material);
    out.castShadow = true;
    out.receiveShadow = true;
    bone.add(out);
    for (const mesh of eligible) {
      if (mesh.parent) mesh.parent.remove(mesh);
    }
    created.push(out);
  }
  return created;
}

// Scala siatki o tym samym materiale w obrębie każdej kości.
// Zachowuje tekstury i indywidualne materiały (psy, nadwozia aut).
export function mergeByMaterial(boneList) {
  const bones = new Set(boneList);
  const created = [];
  for (const bone of boneList) {
    bone.updateWorldMatrix(true, true);
    _invBone.copy(bone.matrixWorld).invert();
    const meshes = [];
    collectDirectMeshes(bone, bones, meshes);
    const groups = new Map();
    for (const mesh of meshes) {
      const mat = mesh.material;
      if (!mat || Array.isArray(mat) || mat.transparent) continue;
      if (!mesh.geometry || !mesh.geometry.attributes || !mesh.geometry.attributes.position) continue;
      const key = `${mat.uuid}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}`;
      let group = groups.get(key);
      if (!group) {
        group = { mat, cast: mesh.castShadow, recv: mesh.receiveShadow, meshes: [] };
        groups.set(key, group);
      }
      group.meshes.push(mesh);
    }
    for (const group of groups.values()) {
      if (group.meshes.length < 2) continue;
      const geos = [];
      for (const mesh of group.meshes) {
        const geo = clonePreparedGeometry(mesh);
        if (geo) geos.push(geo);
      }
      if (geos.length < 2) {
        geos.forEach((g) => g.dispose());
        continue;
      }
      const merged = mergeGeometries(geos, false);
      for (const g of geos) g.dispose();
      if (!merged) continue;
      merged.computeBoundingBox();
      merged.computeBoundingSphere();
      const out = new THREE.Mesh(merged, group.mat);
      out.castShadow = group.cast;
      out.receiveShadow = group.recv;
      bone.add(out);
      for (const mesh of group.meshes) {
        if (mesh.parent) mesh.parent.remove(mesh);
      }
      created.push(out);
    }
  }
  return created;
}

// Kolor wierzchołków (linear RGB) dla geometrii scalanej bez tekstury.
export function paintGeometry(geo, hex) {
  const c = new THREE.Color(hex);
  const n = geo.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}
