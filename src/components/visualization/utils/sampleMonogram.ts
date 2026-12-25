import { MORPH_SETTINGS } from '../config/morphSettings';
import { createSeededRandom } from './seededRandom';
import { sortShapeSpatially, type SampledShape } from './spatialSort';

/**
 * Generates the crisp 3D "YR." typographic monogram particle geometry using
 * the portfolio's locally bundled Space Grotesk font rendered onto a high-res
 * offscreen canvas, with balanced front/back/edge volume and exact #FF572F
 * accent masking on the period (.).
 */
export async function sampleMonogram(totalCount: number): Promise<SampledShape> {
  // Ensure Space Grotesk Variable is ready before rasterizing glyphs
  if (typeof document !== 'undefined' && document.fonts) {
    try {
      await document.fonts.load("600 220px 'Space Grotesk Variable'");
      await document.fonts.ready;
    } catch {
      // Fall back gracefully if font loader throws
    }
  }

  const width = 960;
  const height = 420;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas for YR. monogram sampling.');
  }

  const fontSpec = "600 278px 'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif";
  ctx.font = fontSpec;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const yrText = 'YR';
  const dotText = '.';
  const yrWidth = ctx.measureText(yrText).width;
  const dotWidth = ctx.measureText(dotText).width;
  const letterGap = -8; // tight architectural tracking matching brand monogram
  const totalWidth = yrWidth + letterGap + dotWidth;
  const startX = (width - totalWidth) * 0.5;
  const centerY = height * 0.52;

  // Draw "YR" in pure white (alpha channel mask, green=255)
  ctx.fillStyle = 'rgb(255, 255, 255)';
  ctx.fillText(yrText, startX, centerY);

  // Draw "." period in pure red channel tag (r=255, g=0, b=0) so we mask it accurately
  ctx.fillStyle = 'rgb(255, 0, 0)';
  ctx.fillText(dotText, startX + yrWidth + letterGap, centerY);

  const img = ctx.getImageData(0, 0, width, height).data;

  // Collect filled glyph pixels + detect boundary edge pixels for crisp extruded sides
  const surfacePixels: { x: number; y: number; isDot: boolean; isEdge: boolean }[] = [];
  const edgePixels: { x: number; y: number; isDot: boolean }[] = [];

  for (let y = 1; y < height - 1; y += 2) {
    for (let x = 1; x < width - 1; x += 2) {
      const i = (y * width + x) * 4;
      const a = img[i + 3];
      if (a < 140) continue;

      const isDot = img[i] > 180 && img[i + 1] < 80;
      const up = img[((y - 2) * width + x) * 4 + 3] < 140;
      const down = img[((y + 2) * width + x) * 4 + 3] < 140;
      const left = img[(y * width + (x - 2)) * 4 + 3] < 140;
      const right = img[(y * width + (x + 2)) * 4 + 3] < 140;
      const isEdge = up || down || left || right;

      surfacePixels.push({ x, y, isDot, isEdge });
      if (isEdge) {
        edgePixels.push({ x, y, isDot });
      }
    }
  }

  if (surfacePixels.length === 0) {
    throw new Error('Monogram rasterization produced zero glyph pixels.');
  }

  // Normalize glyph bounding box to match targetRadius perceived scale
  let minX = width;
  let maxX = 0;
  let minY = height;
  let maxY = 0;
  for (let i = 0; i < surfacePixels.length; i++) {
    const p = surfacePixels[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const midX = (minX + maxX) * 0.5;
  const midY = (minY + maxY) * 0.5;
  const spanX = Math.max(1, maxX - minX);
  const scale = (MORPH_SETTINGS.targetRadius * 1.92) / spanX;
  const depth = 0.24; // Crisp subtle architectural 3D extrusion thickness

  const rng = createSeededRandom(MORPH_SETTINGS.seed + 99);
  const positions = new Float32Array(totalCount * 3);
  const normals = new Float32Array(totalCount * 3);
  const accentMask = new Float32Array(totalCount);
  const delays = new Float32Array(totalCount);

  for (let i = 0; i < totalCount; i++) {
    const i3 = i * 3;
    const sampleSide = edgePixels.length > 0 && rng() < 0.24;

    if (sampleSide) {
      // Extruded side wall between front and back face for crisp 3D volume
      const ep = edgePixels[Math.floor(rng() * edgePixels.length)];
      const lx = (ep.x - midX + (rng() - 0.5) * 1.5) * scale;
      const ly = -(ep.y - midY + (rng() - 0.5) * 1.5) * scale;
      const lz = (rng() - 0.5) * depth * 2;
      positions[i3] = lx;
      positions[i3 + 1] = ly;
      positions[i3 + 2] = lz;

      // Side normal points subtly outward
      normals[i3] = (rng() - 0.5) * 0.85;
      normals[i3 + 1] = (rng() - 0.5) * 0.85;
      normals[i3 + 2] = 0.35;

      accentMask[i] = ep.isDot ? 1.0 : 0.0;
      delays[i] = Math.max(0, Math.min(1, (lx + 2.0) / 4.0 * 0.5 + rng() * 0.5));
    } else {
      // Front (70%) or back (30%) crisp face
      const sp = surfacePixels[Math.floor(rng() * surfacePixels.length)];
      const isFront = rng() < 0.68;
      const lx = (sp.x - midX + (rng() - 0.5) * 1.6) * scale;
      const ly = -(sp.y - midY + (rng() - 0.5) * 1.6) * scale;
      const lz = isFront ? depth : -depth;

      positions[i3] = lx;
      positions[i3 + 1] = ly;
      positions[i3 + 2] = lz;

      normals[i3] = 0;
      normals[i3 + 1] = 0;
      normals[i3 + 2] = isFront ? 1.0 : -1.0;

      // Signature accent strictly on the "." period (and zero random red dots on Y/R!)
      accentMask[i] = sp.isDot ? 1.0 : 0.0;
      delays[i] = Math.max(0, Math.min(1, (lx + 2.0) / 4.0 * 0.5 + rng() * 0.5));
    }
  }

  return sortShapeSpatially({ positions, normals, accentMask, delays }, totalCount);
}
