export type MorphShapeId = 'brain' | 'monogram';

export const MORPH_SEQUENCE: MorphShapeId[] = ['brain', 'monogram'];

export const MORPH_SETTINGS = {
  seed: 20260425,
  brainModelUrl: '/models/brain.glb',

  /** Outer cortical + cerebellum + brainstem meshes (excludes internal cavities for crisp folds). */
  brainOuterStructures: new Set([
    'left-frontal',
    'right-frontal',
    'left-parietal',
    'right-parietal',
    'left-temporal',
    'right-temporal',
    'left-occipital',
    'right-occipital',
    'cerebellum',
    'midbrain',
    'pons',
    'medulla',
  ]),

  /** Equal-count particle budgets per tier (40k–68k desktop, scaled cleanly on tablet/mobile). */
  budgets: {
    highDesktop: 64000,
    standardDesktop: 44000,
    tablet: 24000,
    mobile: 14000,
  },

  /** Normalized sculpture radius so every structure shares consistent perceived scale. */
  targetRadius: 1.95,

  /** Sequence timing (ms/sec). */
  timing: {
    holdDurationSec: 5.5,       // 5–6 seconds recognizable hold
    morphDurationSec: 1.85,     // 1.5–2 seconds cinematic transition
    staggerSpread: 0.34,        // Per-particle delay window inside transition
  },

  /** Crisp particle diameter targets in CSS pixels (multiplied strictly by DPR). */
  particle: {
    minPx: 0.78,
    maxPx: 1.72,
    accentBoostPx: 0.32,
  },

  /** Art direction palette — explicit sRGB values (96% monochrome / 4% #FF572F). */
  palette: {
    background: '#090909',
    dark: '#484848',
    mid: '#898989',
    primary: '#D6D6D3',
    bright: '#F5F4F0',
    accent: '#FF572F',
  },

  /** Camera & restrained motion. */
  camera: {
    fov: 32,
    distance: 7.1,
    mobileDistance: 7.7,
    parallaxX: 0.42,
    parallaxY: 0.28,
    damping: 3.4,
  },
} as const;

export function detectMorphBudget(width: number): {
  particleCount: number;
  maxPixelRatio: number;
  isMobile: boolean;
} {
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency ?? 4 : 4;

  if (width < 768) {
    return {
      particleCount: MORPH_SETTINGS.budgets.mobile,
      maxPixelRatio: Math.min(dpr, 1.75),
      isMobile: true,
    };
  }
  if (width < 1024) {
    return {
      particleCount: MORPH_SETTINGS.budgets.tablet,
      maxPixelRatio: Math.min(dpr, 1.75),
      isMobile: false,
    };
  }
  if (cores >= 8) {
    return {
      particleCount: MORPH_SETTINGS.budgets.highDesktop,
      maxPixelRatio: Math.min(dpr, 2),
      isMobile: false,
    };
  }
  return {
    particleCount: MORPH_SETTINGS.budgets.standardDesktop,
    maxPixelRatio: Math.min(dpr, 2),
    isMobile: false,
  };
}

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { antialias: true, alpha: true }) ||
      canvas.getContext('webgl', { antialias: true, alpha: true });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
