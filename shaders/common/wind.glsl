// VFX Studio 10000 - Damped Harmonic Wind Response (GLSL ES 1.00, MIT concept)
#ifndef VFX_COMMON_WIND
#define VFX_COMMON_WIND

float windSpringHarmonic(float phase, float n) {
  float ratio = n / 3.35;
  float realPart = 1.0 - ratio * ratio;
  float loss = 2.0 * 0.24 * ratio;
  return (realPart * cos(n * phase) + loss * sin(n * phase))
       / max(0.0001, realPart * realPart + loss * loss);
}

// Returns vec3(bend, axialTwistRad, edgeFlutter)
vec3 windResponse(float seconds, float period, float intensity, float flutterPhase) {
  float strength = clamp(intensity, 0.0, 1.0);
  if (strength <= 0.0001 || period <= 0.0) return vec3(0.0);
  float phase = 6.2831853 * (mod(seconds, period) / period);
  float gust = 0.5 - 0.5 * cos(phase);
  gust *= gust;
  gust *= gust;
  float bend = (35.0
    - 56.0 * windSpringHarmonic(phase, 1.0)
    + 28.0 * windSpringHarmonic(phase, 2.0)
    -  8.0 * windSpringHarmonic(phase, 3.0)
    +        windSpringHarmonic(phase, 4.0)) / 128.0;
  float load = strength * gust;
  float flutter = smoothstep(0.18, 0.76, load);
  return vec3(
    strength * bend,
    0.16 * load + 0.43 * flutter * sin(8.0 * phase + flutterPhase - 0.55),
    flutter * sin(8.0 * phase + flutterPhase - 1.18)
  );
}

#endif
