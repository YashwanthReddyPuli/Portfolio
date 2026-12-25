export interface SampledShape {
  positions: Float32Array;
  normals: Float32Array;
  accentMask: Float32Array;
  delays: Float32Array;
}

/**
 * Spatial correspondence sort (coarse banded Y → X → Z sweep) so morphing
 * particles travel along short, coherent trajectories instead of crossing
 * chaotically across the center.
 */
export function sortShapeSpatially(shape: SampledShape, count: number): SampledShape {
  const keys = new Float32Array(count);
  const indices = new Uint32Array(count);
  const pos = shape.positions;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const x = pos[i3];
    const y = pos[i3 + 1];
    const z = pos[i3 + 2];
    // Banded horizontal-slice key preserves left/right & top/bottom correspondence
    const bandY = Math.round((y + 2.5) * 3.0);
    const bandZ = Math.round((z + 2.5) * 0.6);
    keys[i] = bandY * 1000 + (x + 2.5) * 18 + bandZ;
    indices[i] = i;
  }

  indices.sort((a, b) => keys[a] - keys[b]);

  const sPos = new Float32Array(count * 3);
  const sNorm = new Float32Array(count * 3);
  const sAccent = new Float32Array(count);
  const sDelay = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const src = indices[i];
    const d3 = i * 3;
    const s3 = src * 3;
    sPos[d3] = pos[s3];
    sPos[d3 + 1] = pos[s3 + 1];
    sPos[d3 + 2] = pos[s3 + 2];
    sNorm[d3] = shape.normals[s3];
    sNorm[d3 + 1] = shape.normals[s3 + 1];
    sNorm[d3 + 2] = shape.normals[s3 + 2];
    sAccent[i] = shape.accentMask[src];
    sDelay[i] = shape.delays[src];
  }

  return { positions: sPos, normals: sNorm, accentMask: sAccent, delays: sDelay };
}
