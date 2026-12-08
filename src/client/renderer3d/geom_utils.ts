import * as THREE from "three";

/**
 * Lightweight, allocation-lean geometry merger for static Three.js draw-call batching.
 * Handles indexed & non-indexed BufferGeometries and normalizes position/normal/uv/color attributes.
 */
export function mergeBufferGeometries(
  geos: THREE.BufferGeometry[],
  withColor = false,
  withUv = true
): THREE.BufferGeometry | null {
  if (geos.length === 0) return null;

  let totalVerts = 0;
  let totalIndices = 0;
  for (let i = 0; i < geos.length; i++) {
    const g = geos[i]!;
    const pos = g.attributes.position;
    if (!pos) continue;
    totalVerts += pos.count;
    totalIndices += g.index ? g.index.count : pos.count;
  }
  if (totalVerts === 0) return null;

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = withUv ? new Float32Array(totalVerts * 2) : null;
  const colors = withColor ? new Float32Array(totalVerts * 3) : null;
  const indices = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;
  for (let i = 0; i < geos.length; i++) {
    const g = geos[i]!;
    const pos = g.attributes.position as THREE.BufferAttribute | undefined;
    if (!pos) continue;
    const count = pos.count;

    for (let k = 0; k < count; k++) {
      const dst3 = (vOffset + k) * 3;
      positions[dst3] = pos.getX(k);
      positions[dst3 + 1] = pos.getY(k);
      positions[dst3 + 2] = pos.getZ(k);
    }

    const norm = g.attributes.normal as THREE.BufferAttribute | undefined;
    if (norm) {
      for (let k = 0; k < count; k++) {
        const dst3 = (vOffset + k) * 3;
        normals[dst3] = norm.getX(k);
        normals[dst3 + 1] = norm.getY(k);
        normals[dst3 + 2] = norm.getZ(k);
      }
    } else {
      for (let k = 0; k < count; k++) {
        normals[(vOffset + k) * 3 + 1] = 1;
      }
    }

    if (uvs) {
      const uv = g.attributes.uv as THREE.BufferAttribute | undefined;
      if (uv) {
        for (let k = 0; k < count; k++) {
          const dst2 = (vOffset + k) * 2;
          uvs[dst2] = uv.getX(k);
          uvs[dst2 + 1] = uv.getY(k);
        }
      }
    }

    if (colors) {
      const col = g.attributes.color as THREE.BufferAttribute | undefined;
      if (col) {
        for (let k = 0; k < count; k++) {
          const dst3 = (vOffset + k) * 3;
          colors[dst3] = col.getX(k);
          colors[dst3 + 1] = col.getY(k);
          colors[dst3 + 2] = col.getZ(k);
        }
      } else {
        for (let k = 0; k < count; k++) {
          const dst3 = (vOffset + k) * 3;
          colors[dst3] = 1;
          colors[dst3 + 1] = 1;
          colors[dst3 + 2] = 1;
        }
      }
    }

    if (g.index) {
      const idx = g.index;
      for (let k = 0; k < idx.count; k++) {
        indices[iOffset++] = idx.getX(k) + vOffset;
      }
    } else {
      for (let k = 0; k < count; k++) {
        indices[iOffset++] = vOffset + k;
      }
    }

    vOffset += count;
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  if (uvs) merged.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  if (colors) merged.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

/** Paint a uniform sRGB hex color into a BufferGeometry's `color` attribute (for vertex-colored batching). */
export function fillGeometryColor(geo: THREE.BufferGeometry, hex: number): THREE.BufferGeometry {
  const count = geo.attributes.position.count;
  const col = new THREE.Color(hex);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = col.r;
    arr[i * 3 + 1] = col.g;
    arr[i * 3 + 2] = col.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(arr, 3));
  return geo;
}

/** Scale UVs of a BufferGeometry in-place (for repeating textures on merged building meshes). */
export function scaleGeometryUV(geo: THREE.BufferGeometry, repX: number, repY: number): THREE.BufferGeometry {
  const uv = geo.attributes.uv as THREE.BufferAttribute | undefined;
  if (!uv) return geo;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * repX, uv.getY(i) * repY);
  }
  uv.needsUpdate = true;
  return geo;
}

/** Freeze an Object3D subtree's transform matrices so Three.js skips redundant per-frame matrix math. */
export function freezeStaticTransforms(obj: THREE.Object3D): void {
  obj.updateMatrixWorld(true);
  obj.traverse((child) => {
    child.matrixAutoUpdate = false;
  });
}
