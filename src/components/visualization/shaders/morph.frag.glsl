// Persistent GPU Particle Morphing — Fragment Shader
// Explicit sRGB palette (96% monochromatic silver/graphite/warm-white, 4% #FF572F).
// Razor-crisp circular anti-aliased edges; zero heavy bloom or additive blowout.

uniform vec3 uColorDark;
uniform vec3 uColorMid;
uniform vec3 uColorPrimary;
uniform vec3 uColorBright;
uniform vec3 uColorAccent;

varying float vLight;
varying float vDepth;
varying float vAccent;
varying float vTransitionPeak;
varying float vRandom;

void main() {
  vec2 cxy = gl_PointCoord - vec2(0.5);
  float dist = length(cxy);
  if (dist > 0.5) discard;

  // Crisp anti-aliased circle (no soft Gaussian blur!)
  float alphaEdge = 1.0 - smoothstep(0.32, 0.5, dist);

  // Monochromatic sculptural shading from directional normal + depth
  float shade = clamp(vLight * 0.66 + (1.0 - vDepth) * 0.42, 0.0, 1.0);
  vec3 mono = mix(uColorDark, uColorMid, smoothstep(0.0, 0.34, shade));
  mono = mix(mono, uColorPrimary, smoothstep(0.32, 0.68, shade));
  mono = mix(mono, uColorBright, smoothstep(0.68, 1.0, shade));

  // Selective accent color (cortical contours, YR. period)
  vec3 color = mix(mono, uColorAccent, clamp(vAccent, 0.0, 1.0));

  // Restrained orange shimmer ONLY on a sparse subset of traveling particles mid-morph
  float travelMask = smoothstep(0.76, 0.98, fract(vRandom * 9.31));
  color = mix(color, uColorAccent, vTransitionPeak * travelMask * 0.62);

  // Depth-attenuated opacity keeps foreground sharp and receding folds understated
  float alphaBase = mix(0.28, 0.96, shade);
  float accentAlpha = mix(alphaBase, 0.98, vAccent * 0.65);
  float finalAlpha = alphaEdge * accentAlpha;
  if (finalAlpha < 0.02) discard;

  gl_FragColor = vec4(color, clamp(finalAlpha, 0.0, 1.0));
}
