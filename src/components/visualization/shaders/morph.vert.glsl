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

  // Extremely restrained organic breathing in idle hold state
  float t = uTime * uMotionScale;
  pos += norm * (sin(t * 0.85 + phase) * 0.009) * (1.0 - midArc);

  // Gentle local pointer response in view-aligned X/Y plane
  vec3 pointerWorld = vec3(uPointer.x * 2.2, uPointer.y * 1.7, 0.3);
  float pDist = length(pos.xy - pointerWorld.xy);
  float pInfluence = exp(-(pDist * pDist) / 0.85) * uMotionScale * (1.0 - midArc * 0.5);
  pos.z += pInfluence * 0.09;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  float camDist = max(2.0, -mvPosition.z);

  // Transform surface normal into view space for crisp 3D anatomical shading
  vec3 viewNormal = normalize(normalMatrix * norm);
  vec3 keyLight = normalize(vec3(0.45, 0.65, 0.62));
  vec3 rimLight = normalize(vec3(-0.7, 0.2, 0.5));
  float diff = max(0.0, dot(viewNormal, keyLight));
  float backDiff = max(0.0, dot(-viewNormal, keyLight)) * 0.32;
  float rim = pow(1.0 - abs(viewNormal.z), 1.8) * 0.34;
  vLight = clamp(diff * 0.78 + backDiff + rim + 0.16, 0.0, 1.0);

  // Subtle depth cue for overlapping folds and back hemisphere
  vDepth = clamp((camDist - (uRefDistance - 2.2)) / 4.4, 0.0, 1.0);
  vAccent = mix(aAccentFrom, aAccentTo, easedT);
  vTransitionPeak = midArc;
  vRandom = aRandom;

  // Crisp CSS-pixel particle size (gentle perspective ratio, zero bloated sprites)
  float persp = clamp(uRefDistance / camDist, 0.8, 1.2);
  float sizeVar = mix(uMinPx, uMaxPx, pow(aRandom, 1.8) * 0.65 + vLight * 0.35);
  float accentPx = vAccent * uAccentBoostPx + midArc * 0.22;
  float cssPx = clamp((sizeVar + accentPx) * persp, 0.68, 2.35);

  gl_PointSize = max(1.0, cssPx * uPixelRatio);
  gl_Position = projectionMatrix * mvPosition;
}
