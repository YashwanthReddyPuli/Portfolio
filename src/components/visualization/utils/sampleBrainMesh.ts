import * as THREE from 'three';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import { MORPH_SETTINGS } from '../config/morphSettings';
import { createSeededRandom } from './seededRandom';
import { sortShapeSpatially, type SampledShape } from './spatialSort';

function computeTriangleArea(
  posAttr: THREE.BufferAttribute | THREE.InterleavedBufferAttribute,
  idxAttr: THREE.BufferAttribute | THREE.InterleavedBufferAttribute | null,
  vA: THREE.Vector3,
  vB: THREE.Vector3,
  vC: THREE.Vector3,
  ab: THREE.Vector3,
  ac: THREE.Vector3
): number {
  let area = 0;
  const triCount = idxAttr ? idxAttr.count / 3 : posAttr.count / 3;
  for (let i = 0; i < triCount; i++) {
    const a = idxAttr ? idxAttr.getX(i * 3) : i * 3;
    const b = idxAttr ? idxAttr.getX(i * 3 + 1) : i * 3 + 1;
    const c = idxAttr ? idxAttr.getX(i * 3 + 2) : i * 3 + 2;
    vA.fromBufferAttribute(posAttr, a);
    vB.fromBufferAttribute(posAttr, b);
    vC.fromBufferAttribute(posAttr, c);
    ab.subVectors(vB, vA);
    ac.subVectors(vC, vA);
    area += ab.cross(ac).length() * 0.5;
  }
  return area;
}

/**
 * Loads the CC BY 4.0 BodyParts3D human brain GLB mesh and performs uniform
 * surface-area-weighted sampling across its outer cortical lobes, cerebellum,
 * and brainstem using Three.js MeshSurfaceSampler.
 */
export async function sampleBrainMesh(totalCount: number): Promise<SampledShape> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);

  const gltf = await loader.loadAsync(MORPH_SETTINGS.brainModelUrl);
  gltf.scene.updateMatrixWorld(true);

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();

  interface WeightedMesh {
    mesh: THREE.Mesh;
    name: string;
    area: number;
    worldMatrix: THREE.Matrix4;
    normalMatrix: THREE.Matrix3;
  }

  const candidates: WeightedMesh[] = [];
  const overallBox = new THREE.Box3();

  gltf.scene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const name = obj.name || obj.parent?.name || '';
    if (!MORPH_SETTINGS.brainOuterStructures.has(name)) return;

    const geom = obj.geometry;
    const posAttr = geom.getAttribute('position');
    if (!posAttr) return;

    if (!geom.getAttribute('normal')) {
      geom.computeVertexNormals();
    }

    const area = computeTriangleArea(posAttr, geom.getIndex(), vA, vB, vC, ab, ac);
    if (area <= 0) return;

    const normalMatrix = new THREE.Matrix3().getNormalMatrix(obj.matrixWorld);
    candidates.push({
      mesh: obj,
      name,
      area,
      worldMatrix: obj.matrixWorld.clone(),
      normalMatrix,
    });

    const meshBox = new THREE.Box3().setFromObject(obj);
    overallBox.union(meshBox);
  });

  if (candidates.length === 0) {
    throw new Error('No outer brain anatomical meshes found in GLB asset.');
  }

  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  overallBox.getCenter(center);
  overallBox.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const uniformScale = (MORPH_SETTINGS.targetRadius * 1.98) / maxDim;

  const totalArea = candidates.reduce((s, c) => s + c.area, 0);
  const rng = createSeededRandom(MORPH_SETTINGS.seed + 11);

  const positions = new Float32Array(totalCount * 3);
  const normals = new Float32Array(totalCount * 3);
  const accentMask = new Float32Array(totalCount);
  const delays = new Float32Array(totalCount);

  const tempPos = new THREE.Vector3();
  const tempNorm = new THREE.Vector3();

  let written = 0;
  for (let i = 0; i < candidates.length; i++) {
    const entry = candidates[i];
    const targetForMesh =
      i === candidates.length - 1
        ? totalCount - written
        : Math.max(0, Math.round((entry.area / totalArea) * totalCount));

    if (targetForMesh <= 0) continue;

    // Ensure non-indexed copy with normals so MeshSurfaceSampler works reliably
    // with KHR_mesh_quantization / EXT_meshopt_compression geometries
    const rawGeom = entry.mesh.geometry.index
      ? entry.mesh.geometry.toNonIndexed()
      : entry.mesh.geometry.clone();

    if (!rawGeom.getAttribute('normal')) {
      rawGeom.computeVertexNormals();
    }

    // Cast quantized attributes to float32 for clean MeshSurfaceSampler math
    const srcPos = rawGeom.getAttribute('position');
    const floatPos = new Float32Array(srcPos.count * 3);
    for (let k = 0; k < srcPos.count; k++) {
      floatPos[k * 3] = srcPos.getX(k);
      floatPos[k * 3 + 1] = srcPos.getY(k);
      floatPos[k * 3 + 2] = srcPos.getZ(k);
    }
    rawGeom.setAttribute('position', new THREE.BufferAttribute(floatPos, 3));

    const srcNorm = rawGeom.getAttribute('normal');
    const floatNorm = new Float32Array(srcNorm.count * 3);
    for (let k = 0; k < srcNorm.count; k++) {
      floatNorm[k * 3] = srcNorm.getX(k);
      floatNorm[k * 3 + 1] = srcNorm.getY(k);
      floatNorm[k * 3 + 2] = srcNorm.getZ(k);
    }
    rawGeom.setAttribute('normal', new THREE.BufferAttribute(floatNorm, 3));

    const samplerMesh = new THREE.Mesh(rawGeom);
    const sampler = new MeshSurfaceSampler(samplerMesh).build();

    const isAccentStructure = entry.name === 'cerebellum' || entry.name === 'pons';

    for (let j = 0; j < targetForMesh && written < totalCount; j++) {
      sampler.sample(tempPos, tempNorm);
      tempPos.applyMatrix4(entry.worldMatrix);
      tempPos.sub(center).multiplyScalar(uniformScale);
      tempNorm.applyMatrix3(entry.normalMatrix).normalize();

      const i3 = written * 3;
      positions[i3] = tempPos.x;
      positions[i3 + 1] = tempPos.y;
      positions[i3 + 2] = tempPos.z;

      normals[i3] = tempNorm.x;
      normals[i3 + 1] = tempNorm.y;
      normals[i3 + 2] = tempNorm.z;

      // Restrained ~4% orange highlights along cortical ridge creases & subtle cerebellar contour
      const onRidgeline =
        Math.abs(Math.sin(tempPos.x * 4.5 + tempPos.y * 3.8 + tempPos.z * 3.1) - 0.92) < 0.055;
      const sparseAccent = isAccentStructure ? rng() < 0.045 : onRidgeline && rng() < 0.24;
      accentMask[written] = sparseAccent ? 1.0 : 0.0;

      // Smooth front-to-back organic stagger seed
      delays[written] = Math.max(0, Math.min(1, (tempPos.x + 2.0) / 4.0 * 0.55 + rng() * 0.45));
      written++;
    }

    rawGeom.dispose();
  }

  return sortShapeSpatially({ positions, normals, accentMask, delays }, totalCount);
}
