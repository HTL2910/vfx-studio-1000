// VFX Studio 10000 - Blackbody Thermal Radiation & Filmic Tone Mapping (GLSL ES 1.00)
#ifndef VFX_COMMON_BLACKBODY
#define VFX_COMMON_BLACKBODY

// Analytical Planckian blackbody color approximation for temperatures ~1000K..14000K
vec3 blackbody(float kelvin) {
  float t = clamp(kelvin, 800.0, 15000.0) / 100.0;
  vec3 c;
  // Red stays luminous up to ~6600K and cools gently in hot blue plasma
  c.r = t <= 66.0 ? 1.0 : clamp(1.292936 * pow(max(0.0001, t - 60.0), -0.133204), 0.0, 1.0);
  // Green rises cleanly across 1000K..6600K (crimson -> orange -> gold -> white)
  if (t <= 66.0) {
    c.g = clamp(0.3900815 * log(max(0.0001, t)) - 0.6318414, 0.0, 1.0);
  } else {
    c.g = clamp(1.12989 * pow(max(0.0001, t - 60.0), -0.075514), 0.0, 1.0);
  }
  // Blue ignites smoothly above 1900K
  if (t >= 66.0) {
    c.b = 1.0;
  } else if (t <= 19.0) {
    c.b = 0.0;
  } else {
    c.b = clamp(0.543206 * log(max(0.0001, t - 10.0)) - 1.196254, 0.0, 1.0);
  }
  float ember = smoothstep(8.5, 22.0, t);
  return c * mix(0.08, 1.85, ember);
}

vec3 tonemapACES(vec3 x) {
  float a = 2.51;
  float b = 0.03;
  float c = 2.43;
  float d = 0.59;
  float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

#endif
