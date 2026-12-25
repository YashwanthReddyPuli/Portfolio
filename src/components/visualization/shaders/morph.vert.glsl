// Persistent GPU Particle Morphing — Vertex Shader
// Smoothly reorganizes particles between two surface-sampled 3D structures
// using staggered trajectories, controlled harmonic curl displacement,
// directional normal lighting, subtle pointer response, and crisp DPR sizing.

attribute vec3 aPositionFrom;
attribute vec3 aPositionTo;
attribute vec3 aNormalFrom;
attribute vec3 aNormalTo;
attribute float aAccentFrom;
attribute float aAccentTo;
attribute float aDelay;
attribute float aRandom;

uniform float uTime;
uniform vec3 uFrom;
uniform vec3 uTo;
uniform float uHover;
uniform float uProgress;      // 0..1 morph progress
uniform float uPixelRatio;
uniform float uRefDistance;
uniform float uMinPx;
uniform float uMaxPx;
uniform float uAccentBoostPx;
uniform float uStagger;
uniform vec2 uPointer;        // normalized -1..1
uniform float uMotionScale;   // 0 for prefers-reduced-motion

varying float vLight;
varying float vDepth;
varying float vAccent;
varying float vTransitionPeak;
varying float vRandom;

float easeInOutCubic(float t) {
  return t < 0.5
    ? 4.0 * t * t * t
    : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

void main() {
  // Staggered per-particle morph timing (eliminates robotic linear interpolation)
  float startOffset = aDelay * uStagger;
  float span = max(0.05, 1.0 - uStagger);
  float localT = clamp((uProgress - startOffset) / span, 0.0, 1.0);
  float easedT = easeInOutCubic(localT);

  // Bell curve peaking mid-transition for controlled flow arc & subtle orange flash
  float midArc = sin(localT * 3.14159265);

  vec3 pos = mix(aPositionFrom, aPositionTo, easedT);
  vec3 norm = normalize(mix(aNormalFrom, aNormalTo, easedT) + vec3(0.0, 0.0, 0.0001));

  // Controlled swirl displacement during transformation (zero explosions!)
  float phase = aRandom * 6.2831853;
  vec3 flowAxis = vec3(
    sin(pos.y * 1.4 + phase + uTime * 0.4),
    cos(pos.x * 1.3 - phase * 0.8 + uTime * 0.35),
    sin((pos.x + pos.y) * 1.2 + phase * 1.2)
  );
  // Gently arc perpendicular to travel path so particles reorganize gracefully
  vec3 travelDir = normalize(aPositionTo - aPositionFrom + vec3(0.0001, 0.0002, 0.0001));
  vec3 swirl = cross(travelDir, flowAxis);
  pos += (swirl * 0.24 + flowAxis * 0.09) * midArc * uMotionScale;

  vec3 weights = mix(uFrom, uTo, easedT);
  float brain = weights.x;
  float eye = weights.y;
  float wave = weights.z;
  float t = uTime * mix(0.42, 1.0, uMotionScale);
  float energy = mix(0.36, 1.0, uMotionScale);
  float radius = length(pos.xy);
  float iris = eye * (1.0 - smoothstep(0.74, 0.79, radius));
  // The pupil contracts, while the outer iris stays anchored.
  pos.xy *= 1.0 + iris * 0.14 * energy * sin(t * 3.1) * (1.0 - smoothstep(0.3, 0.73, radius));
  pos.xy += iris * vec2(0.055 * sin(t * 1.9), 0.02 * cos(t * 2.0));

  // Synthetic waveform. Keep particles in the same column moving together.
  float x = floor(pos.x / 0.044 + 0.5) * 0.044;
  float envelope = exp(-1.15 * x * x);
  float carrier = 0.52 + 0.23 * sin(6.0*x - 3.3*t) + 0.16 * cos(15.0*x + 4.0*t)
                       + 0.09 * sin(37.0*x - 6.0*t);
  pos.y *= mix(1.0, 0.07 + 1.53 * envelope * carrier, wave);
  pos.z += wave * 0.22 * sin(x * 3.0 + t * 2.1);
  pos += norm * (sin(t * 2.0 + phase) * 0.012) * (1.0 - midArc) * energy;

  // Project first so hover tracks the cursor even on a rotated brain.
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPosition;
  vec2 offset = (clip.xy - uPointer * clip.w) /
    vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  float distanceToCursor = length(offset);
  float influence = uHover * exp(-6.0 * distanceToCursor * distanceToCursor);
  mvPosition.xy += offset * influence * (0.9 + 0.35 * sin(14.0 * distanceToCursor - t * 5.0)) * uMotionScale;
  mvPosition.z += 0.22 * influence * uMotionScale;
  float camDist = max(2.0, -mvPosition.z);

  // Transform surface normal into view space for crisp 3D anatomical shading
  vec3 viewNormal = normalize(normalMatrix * norm);
  vec3 keyLight = normalize(vec3(0.45, 0.65, 0.62));
  vec3 rimLight = normalize(vec3(-0.7, 0.2, 0.5));
  float diff = max(0.0, dot(viewNormal, keyLight));
  float backDiff = max(0.0, dot(-viewNormal, keyLight)) * 0.32;
  float rim = pow(1.0 - abs(viewNormal.z), 1.8) * 0.34;
  vLight = clamp(diff * 0.78 + backDiff + rim + 0.16, 0.0, 1.0);

  // Lift the cortex and soften the dense stem without changing the monogram.

  float cortex = smoothstep(-0.85, 0.35, pos.y);
  vLight = mix(vLight, clamp(vLight * mix(0.64, 1.22, cortex), 0.0, 1.0), brain);

  // Subtle depth cue for overlapping folds and back hemisphere
  vDepth = clamp((camDist - (uRefDistance - 2.2)) / 4.4, 0.0, 1.0);
  vAccent = mix(aAccentFrom, aAccentTo, easedT);
  // A moving light catches cortical folds, iris fibres and letter faces.
  float scan = mix(pos.x + 0.36 * pos.y, radius * 2.5, iris);
  float pulse = pow(max(0.0, cos(scan * 2.1 - t * 3.0)), 10.0);
  vLight = min(1.0, vLight + 0.32 * pulse + 0.46 * influence);
  vAccent = max(vAccent, max(pulse * smoothstep(0.77, 0.96, aRandom), smoothstep(0.12, 0.85, influence)));

  vTransitionPeak = midArc;
  vRandom = aRandom;

  // Crisp CSS-pixel particle size (gentle perspective ratio, zero bloated sprites)
  float persp = clamp(uRefDistance / camDist, 0.8, 1.2);
  float sizeVar = mix(uMinPx, uMaxPx, pow(aRandom, 1.8) * 0.65 + vLight * 0.35);
  float accentPx = vAccent * uAccentBoostPx + midArc * 0.22 + influence * 0.78 + pulse * 0.22;
  float cssPx = clamp((sizeVar + accentPx) * persp, 0.68, 2.35);

  gl_PointSize = max(1.0, cssPx * uPixelRatio);
  gl_Position = projectionMatrix * mvPosition;
}
