// #G23 Ferrofluid Magnetic Spikes
// Category: materials
// Raymarched glossy magnetic sphere erupting into Rosensweig cones
// Uniforms: uTime, uResolution, uMouse, uSpeed, uScale, uMorph, uExposure

// Auto-bundled GLSL ES 1.00 Common Math & Physics Preamble

precision highp float;

uniform float uTime;

uniform vec2 uResolution;

uniform vec2 uMouse;

uniform float uSpeed;

uniform float uScale;

uniform float uMorph;

uniform float uExposure;

varying vec2 vUv;

// VFX Studio 10000 - Reusable Procedural Noise & Turbulence Library (GLSL ES 1.00)
#ifndef VFX_COMMON_NOISE
#define VFX_COMMON_NOISE

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash13(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);
  return mix(mix(nx00, nx10, u.y), mix(nx01, nx11, u.y), u.z);
}

float fbm2(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise2(p);
    p = m * p * 2.03 + vec2(13.1, 7.7);
    a *= 0.5;
  }
  return v;
}

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise3(p);
    p = p * 2.02 + vec3(11.3, 17.7, 5.9);
    a *= 0.5;
  }
  return v;
}

float fbmWarp(vec2 p, float t) {
  vec2 q = vec2(fbm2(p + vec2(0.0, 0.0) + t * 0.25), fbm2(p + vec2(5.2, 1.3) - t * 0.2));
  vec2 r = vec2(fbm2(p + 3.2 * q + vec2(1.7, 9.2) + 0.15 * t), fbm2(p + 3.2 * q + vec2(8.3, 2.8) - 0.12 * t));
  return fbm2(p + 2.6 * r);
}

// Returns vec3(minDist, edgeDist, cellId)
vec3 voronoi2(vec2 x, float jitter, float t) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 8.0;
  float cid = 0.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.5 * jitter * sin(t + 6.28318 * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) {
        md = d;
        mr = r;
        mg = g;
        cid = hash12(n + g);
      }
    }
  }

  float edge = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.5 * jitter * sin(t + 6.28318 * o);
      vec2 r = g + o - f;
      if (dot(mr - r, mr - r) > 0.00001) {
        edge = min(edge, dot(0.5 * (mr + r), normalize(r - mr)));
      }
    }
  }
  return vec3(sqrt(max(0.0001, md)), edge, cid);
}

vec2 curlFlow(vec2 p, float t) {
  float e = 0.04;
  float n1 = fbm2(p + vec2(0.0, e) + t * 0.15);
  float n2 = fbm2(p - vec2(0.0, e) + t * 0.15);
  float n3 = fbm2(p + vec2(e, 0.0) + t * 0.15);
  float n4 = fbm2(p - vec2(e, 0.0) + t * 0.15);
  return vec2(n1 - n2, n4 - n3) / (2.0 * e);
}

#endif

// VFX Studio 10000 - 3D Signed Distance Field Primitives & Operators (GLSL ES 1.00)
#ifndef VFX_COMMON_SDF
#define VFX_COMMON_SDF

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float sdSphere(vec3 p, float r) {
  return length(p) - r;
}

float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a;
  vec3 ba = b - a;
  float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

float sdOctahedron(vec3 p, float s) {
  p = abs(p);
  return (p.x + p.y + p.z - s) * 0.57735027;
}

float sdGyroid(vec3 p, float scale, float bias) {
  vec3 q = p * scale;
  return abs(dot(sin(q), cos(q.yzx)) - bias) / max(0.0001, scale);
}

float opSmoothUnion(float d1, float d2, float k) {
  float h = clamp(0.5 + 0.5 * (d2 - d1) / max(0.0001, k), 0.0, 1.0);
  return mix(d2, d1, h) - k * h * (1.0 - h);
}

float opSmoothSubtraction(float d1, float d2, float k) {
  float h = clamp(0.5 - 0.5 * (d2 + d1) / max(0.0001, k), 0.0, 1.0);
  return mix(d2, -d1, h) + k * h * (1.0 - h);
}

vec3 opTwist(vec3 p, float k) {
  float c = cos(k * p.y);
  float s = sin(k * p.y);
  mat2 m = mat2(c, -s, s, c);
  return vec3(m * p.xz, p.y).xzy;
}

#endif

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

float mapFerro(vec3 q, float t, float morph) {
  vec3 p = q;
  p.xz *= rot2(t * 0.35);
  p.xy *= rot2(t * 0.22);
  vec3 dir = normalize(p + vec3(0.0001));
  float peak = 0.0;
  for (int i = 0; i < 24; i++) {
    float fi = float(i);
    float y = 1.0 - (fi / 23.0) * 2.0;
    float rr = sqrt(max(0.0001, 1.0 - y * y));
    float a = fi * 2.39996 + sin(t * 0.6 + fi) * 0.12;
    vec3 site = vec3(cos(a) * rr, y, sin(a) * rr);
    float align = max(0.0, dot(dir, site));
    peak += pow(max(0.0001, align), 28.0) * (0.34 + morph * 0.14) * (0.85 + 0.15 * sin(t * 2.2 + fi));
  }
  return length(q) - (0.52 + peak);
}
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.4, mouse.y * 0.9, 2.55);
  vec3 rd = normalize(vec3(uv, -1.75));
  float hd = 0.0; float hit = 0.0;
  for (int i = 0; i < 64; i++) {
    vec3 q = ro + rd * hd;
    float d = mapFerro(q, t, morph) * 0.45;
    if (d < 0.0018) { hit = 1.0; break; }
    hd += d;
    if (hd > 5.2) break;
  }
  vec3 bg = mix(vec3(0.05, 0.06, 0.1), vec3(0.16, 0.18, 0.26), smoothstep(-0.5, 0.6, uv.y));
  if (hit < 0.5) return bg;
  vec3 q = ro + rd * hd;
  vec2 e = vec2(0.003, 0.0);
  float d0 = mapFerro(q, t, morph);
  vec3 N = normalize(vec3(mapFerro(q + e.xyy, t, morph) - d0, mapFerro(q + e.yxy, t, morph) - d0, mapFerro(q + e.yyx, t, morph) - d0));
  vec3 L = normalize(vec3(0.6, 0.9, 0.7));
  vec3 H = normalize(L - rd);
  float spec = pow(max(0.0001, dot(N, H)), 48.0);
  float fres = fresnelSchlick(dot(N, -rd), 0.12);
  vec3 col = vec3(0.03, 0.035, 0.045) + vec3(0.85, 0.9, 1.0) * spec * 1.6 + thinFilmIridescence(dot(N, -rd), 380.0) * fres * 0.85;
  return col;
}

void main() {
  vec2 res = max(vec2(1.0), uResolution);
  vec2 p = (gl_FragCoord.xy - 0.5 * res) / min(res.x, res.y);
  vec3 rgb = studyMain(p, uTime * max(0.05, uSpeed), uMouse, max(0.25, uScale), clamp(uMorph, 0.0, 2.0));
  rgb = tonemapACES(rgb * max(0.1, uExposure));
  gl_FragColor = vec4(pow(max(vec3(0.0001), rgb), vec3(1.0 / 2.2)), 1.0);
}
