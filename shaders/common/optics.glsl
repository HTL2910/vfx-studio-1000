// VFX Studio 10000 - Thin-Film Spectral Optics & Fresnel Dispersion (GLSL ES 1.00)
#ifndef VFX_COMMON_OPTICS
#define VFX_COMMON_OPTICS

// Smooth visible-spectrum RGB approximation over normalized wavelength phase [0..1]
vec3 spectralRGB(float t) {
  vec3 c = 0.5 + 0.5 * cos(6.2831853 * (clamp(t, 0.0, 1.0) * 0.85 + vec3(0.0, 0.33, 0.67)));
  return pow(max(vec3(0.0001), c), vec3(1.15));
}

// Air-film interference for soap bubbles, anodized titanium, opal, and dichroic glass
vec3 thinFilmIridescence(float cosTheta, float thicknessNm) {
  float nFilm = 1.38;
  float ct = clamp(abs(cosTheta), 0.02, 1.0);
  float sinT2 = max(0.0, 1.0 - ct * ct) / (nFilm * nFilm);
  float cosFilm = sqrt(max(0.0001, 1.0 - sinT2));
  float opd = 2.0 * nFilm * thicknessNm * cosFilm;
  // Lambda peaks for R(650nm), G(530nm), B(460nm) with half-wave phase shift
  vec3 phase = (opd / vec3(650.0, 530.0, 460.0)) * 6.2831853 + 3.1415926;
  return 0.5 - 0.5 * cos(phase);
}

float fresnelSchlick(float cosTheta, float f0) {
  return f0 + (1.0 - f0) * pow(max(0.0001, 1.0 - clamp(cosTheta, 0.0, 1.0)), 5.0);
}

#endif
