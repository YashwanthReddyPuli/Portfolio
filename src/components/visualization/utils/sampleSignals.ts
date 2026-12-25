import { createSeededRandom } from './seededRandom';
import { sortShapeSpatially } from './spatialSort';
import { MORPH_SETTINGS } from '../config/morphSettings';

// Both sculptures use the same particle layout and spatial ordering as the GLB.
export function sampleSignal(kind: 'eye' | 'wave', count: number) {
  const rand = createSeededRandom(MORPH_SETTINGS.seed + (kind === 'eye' ? 401 : 402));
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const accentMask = new Float32Array(count);
  const delays = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1;
    const part = rand();
    let x: number, y: number, z: number;
    if (kind === 'wave') {
      // Discrete sample columns. Their moving envelope lives in the vertex shader.
      const column = Math.round(u * 40);
      x = column * 0.044 + (rand() - 0.5) * 0.017;
      y = rand() * 2 - 1;
      z = (rand() - 0.5) * 0.18;
      accentMask[i] = Math.abs(y) > 0.9 ? 1 : 0;
    } else if (part < 0.54) {
      // Radial iris fibres, a dark pupil and a narrow copper inner ring.
      const angle = Math.round(u * 170) * Math.PI / 170;
      const r = part < 0.06 ? 0.284 + 0.02 * rand() : 0.31 + 0.43 * rand();
      const a = angle + 0.019 * Math.sin(angle * 23 + r * 8) + rand() * 0.005;
      x = r * Math.cos(a);
      y = r * Math.sin(a);
      z = 0.46 - r * r * 0.26;
      accentMask[i] = r < 0.31 || Math.sin(angle * 47) > 0.966 ? 1 : 0;
    } else {
      // Curved eyelids, a second upper crease and sparse sclera.
      const arch = Math.pow(1 - u * u, 1.18);
      x = 1.72 * u;
      y = arch * (part < 0.71 ? 0.99 : part < 0.84 ? -0.8 : 1.18);
      y += (rand() - 0.5) * (part > 0.84 ? 0.019 : 0.06);
      if (part > 0.9) {
        const fill = arch * (rand() * 1.79 - 0.8);
        if (Math.hypot(x, fill) > 0.78) y = fill;
      }
      z = 0.23 - 0.19 * x * x - 0.08 * y * y;
    }
    const j = i * 3;
    positions[j] = x;
    positions[j + 1] = y;
    positions[j + 2] = z;
    normals[j] = x * 0.38;
    normals[j + 1] = y * 0.48;
    normals[j + 2] = 0.85;
    delays[i] = (x + 2) * 0.17 + rand() * 0.32;
  }
  return sortShapeSpatially({ positions, normals, accentMask, delays }, count);
}
