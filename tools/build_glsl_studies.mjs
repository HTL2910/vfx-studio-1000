import fs from "node:fs";
import path from "node:path";

const ROOT = "/Users/thanhlong/Documents/Muse Game/vfx-studio-1000";
const COMMON_DIR = path.join(ROOT, "shaders/common");
const STUDIES_DIR = path.join(ROOT, "shaders/studies");
const OUT_JS = path.join(ROOT, "js/glsl_studies_catalog.js");

const CATEGORIES = [
  { id: "vfx_realistic", label: "💥 Thực Chiến (6)" },
  { id: "vfx_stylized",  label: "⚔️ Anime VFX (6)" },
  { id: "thermal",       label: "🔥 Nhiệt & Sét (5)" },
  { id: "volumes",       label: "☁️ Khí Quyển (5)" },
  { id: "materials",     label: "💎 Vật Liệu (6)" },
  { id: "ice_minerals",  label: "❄️ Băng & Đá (4)" },
  { id: "optics_tech",   label: "🌈 Quang Học (4)" },
  { id: "sculpt_sdf",    label: "🌀 SDF 3D (4)" },
];

const CAT_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

const COMMON_FILES = ["noise.glsl", "sdf.glsl", "blackbody.glsl", "optics.glsl", "wind.glsl"];
const preambleParts = [
  "// Auto-bundled GLSL ES 1.00 Common Math & Physics Preamble",
  "precision highp float;",
  "uniform float uTime;",
  "uniform vec2 uResolution;",
  "uniform vec2 uMouse;",
  "uniform float uSpeed;",
  "uniform float uScale;",
  "uniform float uMorph;",
  "uniform float uExposure;",
  "varying vec2 vUv;",
];
for (const fname of COMMON_FILES) {
  preambleParts.push(fs.readFileSync(path.join(COMMON_DIR, fname), "utf8").trim());
}
const COMMON_PREAMBLE = preambleParts.join("\n\n");

// 40 Original Procedural GLSL ES 1.00 Studies
const STUDIES = [
  // ================= 1. VFX REALISTIC (6) =================
  {
    id: 1, key: "01_fuel_air_fireball", cat: "vfx_realistic", accent: "#ff6b1a",
    name: "Fuel-Air Fireball Raymarch", subtitle: "Volumetric raymarched blackbody explosion cloud & dark soot crust",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.1, mouse.y * 0.6, 3.55);
  vec3 rd = normalize(vec3(uv, -1.75));
  vec3 sun = normalize(vec3(0.55, 0.8, 0.4));
  float phase = 0.5 + 0.5 * sin(t * 1.25);
  float R = 0.62 + phase * 0.24;
  vec3 col = mix(vec3(0.015, 0.018, 0.03), vec3(0.04, 0.03, 0.045), 1.0 - length(uv));
  vec3 acc = vec3(0.0);
  float tr = 1.0;
  for (int i = 0; i < 32; i++) {
    float s = 2.0 + (float(i) / 31.0) * 2.6;
    vec3 q = ro + rd * s;
    q.xz *= rot2(t * 0.32);
    float billow = fbm3(q * (2.4 + morph * 1.2) - vec3(0.0, t * 1.35, 0.0));
    float d = length(q) - (R + (billow - 0.5) * 0.68);
    float dens = smoothstep(0.14, -0.22, d);
    if (dens > 0.01) {
      float billowLight = fbm3((q + sun * 0.22) * (2.4 + morph * 1.2) - vec3(0.0, t * 1.35, 0.0));
      float lit = clamp(0.45 + (billowLight - billow) * 2.4, 0.05, 1.0);
      float heat = smoothstep(-0.01, -0.40, d) * smoothstep(0.24, 0.78, billow);
      vec3 soot = vec3(0.05, 0.045, 0.052) * (0.4 + 0.85 * lit);
      vec3 glow = blackbody(mix(1650.0, 5200.0, heat)) * (1.35 + heat * 1.65);
      vec3 emitCol = mix(soot, glow, smoothstep(0.08, 0.48, heat));
      float stepA = clamp(dens * 0.18, 0.0, 0.75);
      acc += tr * emitCol * stepA;
      tr *= (1.0 - stepA);
      if (tr < 0.02) break;
    }
  }
  return col * tr + acc;
}`,
  },
  {
    id: 2, key: "02_jet_mach_diamonds", cat: "vfx_realistic", accent: "#38bdf8",
    name: "Afterburner Mach Diamonds", subtitle: "Supersonic standing compression shock cones inside ionized exhaust",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = (p + vec2(0.42, -mouse.y * 0.25)) / max(0.25, scale);
  vec3 bg = vec3(0.015, 0.022, 0.045);
  float x = uv.x + 0.3;
  float plume = step(0.0, x);
  float radius = mix(0.22, 0.06, smoothstep(0.0, 1.5, x)) * (1.0 + 0.12 * sin(x * 16.0 - t * 24.0));
  float radial = exp(-pow(max(0.0001, abs(uv.y) / max(0.02, radius)), 2.0) * 2.4);
  float freq = 10.5 + morph * 5.0;
  float diamond = abs(sin(x * freq - abs(uv.y) * 14.0)) * abs(sin(x * freq + abs(uv.y) * 14.0));
  float shockMask = smoothstep(0.55, 0.98, 1.0 - diamond) * exp(-x * 1.15) * plume;
  float turb = fbm2(vec2(x * 5.0 - t * 18.0, uv.y * 12.0));
  float stream = smoothstep(0.15, 0.85, radial * (0.75 + 0.45 * turb)) * exp(-x * 0.85) * plume;
  vec3 outerFlame = blackbody(mix(1900.0, 4200.0, radial)) * stream * 0.95;
  vec3 machCore = blackbody(9800.0) * shockMask * radial * 2.4;
  float nozzle = smoothstep(0.02, -0.02, x) * smoothstep(0.26, 0.22, abs(uv.y));
  return bg + outerFlame + machCore + vec3(0.12, 0.14, 0.18) * nozzle;
}`,
  },
  {
    id: 3, key: "03_volumetric_smoke_plume", cat: "vfx_realistic", accent: "#94a3b8",
    name: "Backlit Volumetric Plume", subtitle: "Self-shadowed rising smoke column with Beer-Lambert rim scatter",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 0.8, 0.2 + mouse.y * 0.4, 3.2);
  vec3 rd = normalize(vec3(uv, -1.7));
  vec3 sunDir = normalize(vec3(-0.7, 0.65, -0.4));
  vec3 col = mix(vec3(0.06, 0.09, 0.16), vec3(0.18, 0.24, 0.36), smoothstep(-0.6, 0.7, uv.y));
  vec3 acc = vec3(0.0);
  float tr = 1.0;
  for (int i = 0; i < 28; i++) {
    float s = 1.6 + float(i) * 0.11;
    vec3 q = ro + rd * s;
    float sway = sin(q.y * 1.6 - t * 1.4) * 0.18;
    float rad = mix(0.22, 0.88, smoothstep(-1.1, 1.2, q.y));
    float n = fbm3(q * (2.3 + morph) - vec3(0.0, t * 1.2, 0.0));
    float d = length(q.xz - vec2(sway, 0.0)) - (rad + (n - 0.5) * 0.55);
    float dens = smoothstep(0.12, -0.28, d) * smoothstep(-1.3, -0.6, q.y) * smoothstep(1.35, 0.6, q.y);
    if (dens > 0.01) {
      float nLight = fbm3((q + sunDir * 0.28) * 2.3 - vec3(0.0, t * 1.2, 0.0));
      float rim = clamp(0.45 + (n - nLight) * 2.2, 0.08, 1.0);
      vec3 smokeCol = mix(vec3(0.08, 0.09, 0.12), vec3(0.95, 0.78, 0.62), rim);
      float a = clamp(dens * 0.28, 0.0, 0.85);
      acc += tr * smokeCol * a;
      tr *= (1.0 - a);
      if (tr < 0.02) break;
    }
  }
  return col * tr + acc;
}`,
  },
  {
    id: 4, key: "04_thermite_spark_shower", cat: "vfx_realistic", accent: "#fb923c",
    name: "Thermite Spark Shower", subtitle: "Ballistic glowing molten iron arcs, bouncing sparks & slag pool",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 col = vec3(0.015, 0.012, 0.018);
  vec2 emitter = vec2(mouse.x * 0.4, 0.35 + mouse.y * 0.25);
  float glowCore = exp(-length(uv - emitter) * 5.0);
  col += blackbody(4600.0) * glowCore * 1.3;
  for (int i = 0; i < 24; i++) {
    float fi = float(i);
    float seed = hash12(vec2(fi, 3.17));
    float life = fract(t * (0.55 + seed * 0.45) + seed * 3.1);
    float ang = -1.5707 + (hash12(vec2(fi, 9.4)) - 0.5) * (2.0 + morph * 1.1);
    float spd = 0.65 + hash12(vec2(fi, 5.2)) * 1.15;
    vec2 v0 = vec2(cos(ang), sin(ang)) * spd;
    vec2 pos = emitter + v0 * life + vec2(0.0, -0.95 * life * life);
    if (pos.y < -0.45) {
      float over = -0.45 - pos.y;
      pos.y = -0.45 + over * 0.48;
    }
    vec2 vel = v0 + vec2(0.0, -1.9 * life);
    vec2 seg = normalize(vel + vec2(0.0001)) * 0.06;
    vec2 pa = uv - pos;
    float h = clamp(dot(pa, seg) / max(0.0001, dot(seg, seg)), -1.0, 1.0);
    float d = length(pa - seg * h);
    float spark = exp(-d * 135.0) * (1.0 - life);
    col += blackbody(mix(4800.0, 1700.0, life)) * spark * 2.1;
  }
  float slag = exp(-abs(uv.y + 0.46) * 26.0) * smoothstep(0.65, 0.0, abs(uv.x)) * (0.5 + 0.5 * fbm2(vec2(uv.x * 8.0, t)));
  col += blackbody(2400.0) * slag * 0.9;
  return col;
}`,
  },
  {
    id: 5, key: "05_shockwave_condensation", cat: "vfx_realistic", accent: "#e2e8f0",
    name: "Blast Condensation Dome", subtitle: "Supersonic pressure front refracting horizon behind Wilson cloud ring",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  float phase = fract(t * 0.42);
  float rWave = 0.08 + phase * 0.95;
  float r = length(uv - vec2(mouse.x * 0.2, -0.08));
  float dome = smoothstep(0.09, 0.0, abs(r - rWave)) * (1.0 - phase * 0.7);
  vec2 refr = uv + normalize(uv + vec2(0.0001)) * dome * (0.06 + morph * 0.05);
  float horizon = smoothstep(-0.18, 0.35, refr.y);
  vec3 sky = mix(vec3(0.18, 0.24, 0.36), vec3(0.04, 0.07, 0.15), horizon);
  float grid = smoothstep(0.03, 0.0, abs(fract(refr.x * 8.0) - 0.5)) * smoothstep(-0.12, -0.4, refr.y);
  sky += vec3(0.08, 0.14, 0.24) * grid;
  float cloudTurb = fbm2(vec2(atan(uv.y, uv.x + 0.0001) * 6.0, r * 10.0 - t * 3.0));
  float wilsonRing = exp(-pow(max(0.0001, (r - rWave) / 0.045), 2.0)) * smoothstep(0.25, 0.8, cloudTurb) * (1.0 - phase * 0.65);
  float flash = exp(-r * 6.5) * exp(-phase * 5.0);
  return sky + vec3(0.88, 0.93, 1.0) * wilsonRing * 1.4 + blackbody(5200.0) * flash * 2.2;
}`,
  },
  {
    id: 6, key: "06_underwater_depth_charge", cat: "vfx_realistic", accent: "#22d3ee",
    name: "Depth Charge Cavitation", subtitle: "Submerged shock-bubble oscillation with volumetric ocean god-rays",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 sea = mix(vec3(0.01, 0.06, 0.14), vec3(0.04, 0.26, 0.42), smoothstep(-0.6, 0.6, uv.y));
  float rays = fbm2(vec2(uv.x * 5.0 + uv.y * 1.4 + t * 0.3, uv.y * 1.2));
  sea += vec3(0.08, 0.35, 0.48) * pow(max(0.0001, rays), 2.2) * smoothstep(-0.4, 0.6, uv.y);
  vec2 c = vec2(mouse.x * 0.25, -0.15 + mouse.y * 0.2);
  float d = length(uv - c);
  float pulse = 0.16 + 0.18 * abs(sin(t * 2.2)) * (1.0 + morph * 0.4);
  float n = fbm2(uv * 7.0 - vec2(0.0, t * 2.4));
  float cavity = smoothstep(pulse + 0.08, pulse - 0.02, d - (n - 0.5) * 0.08);
  float rim = exp(-pow(max(0.0001, (d - pulse) / 0.03), 2.0));
  float bubbleCol = smoothstep(0.24, 0.0, abs(uv.x - c.x + (n - 0.5) * 0.12)) * smoothstep(c.y - 0.05, 0.7, uv.y);
  vec3 col = mix(sea, vec3(0.65, 0.94, 1.0), cavity * 0.65);
  col += vec3(0.75, 0.98, 1.0) * (rim * 1.3 + bubbleCol * pow(max(0.0001, n), 1.8) * 0.9);
  return col;
}`,
  },

  // ================= 2. VFX STYLIZED (6) =================
  {
    id: 7, key: "07_liquid_mercury_singularity", cat: "vfx_stylized", accent: "#c084fc",
    name: "Liquid Mercury Singularity", subtitle: "Raymarched metallic metaballs orbiting chromatic singularity core",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.4, mouse.y * 0.8, 3.2);
  vec3 rd = normalize(vec3(uv, -1.75));
  float minD = 9.0;
  float hDist = 0.0;
  float hit = 0.0;
  for (int i = 0; i < 40; i++) {
    vec3 q = ro + rd * hDist;
    float d = sdSphere(q, 0.44);
    for (int j = 0; j < 5; j++) {
      float fj = float(j);
      float a = t * (1.2 + fj * 0.25) + fj * 1.256;
      vec3 o = vec3(cos(a) * 0.72, sin(a * 1.4) * 0.42, sin(a) * 0.72);
      d = opSmoothUnion(d, sdSphere(q - o, 0.19 + morph * 0.07), 0.28);
    }
    minD = min(minD, d);
    if (d < 0.002) { hit = 1.0; break; }
    hDist += d;
    if (hDist > 7.0) break;
  }
  vec3 bg = vec3(0.03, 0.02, 0.07) + vec3(0.55, 0.2, 0.95) * exp(-minD * 7.0) * 0.85;
  if (hit < 0.5) return bg;
  vec3 q = ro + rd * hDist;
  vec2 e = vec2(0.003, 0.0);
  // Finite difference normal on central blob
  float d0 = length(q) - 0.44;
  vec3 N = normalize(vec3(
    (length(q + e.xyy) - 0.44) - d0,
    (length(q + e.yxy) - 0.44) - d0,
    (length(q + e.yyx) - 0.44) - d0
  ) + 0.35 * sin(q * 6.0 + t * 2.0));
  vec3 R = reflect(rd, N);
  float fres = fresnelSchlick(dot(N, -rd), 0.15);
  vec3 env = mix(vec3(0.08, 0.1, 0.18), vec3(0.95, 0.96, 1.0), smoothstep(-0.2, 0.5, R.y));
  env += thinFilmIridescence(dot(N, -rd), 420.0 + morph * 160.0) * 0.65;
  return env * (0.75 + 0.5 * fres);
}`,
  },
  {
    id: 8, key: "08_arcane_portal_rift", cat: "vfx_stylized", accent: "#a855f7",
    name: "Arcane Portal Rift Vortex", subtitle: "Dimensional spiral vortex framed by counter-rotating rune rings",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = (p - mouse * 0.25) / max(0.25, scale);
  float r = length(uv);
  float a = atan(uv.y, uv.x + 0.0001);
  float swirl = a + 3.2 / max(0.12, r + 0.15) - t * 2.6;
  float neb = fbm2(vec2(cos(swirl) * 2.2 + r * 3.0, sin(swirl) * 2.2 - t * 1.4));
  float outerRing = exp(-pow(max(0.0001, (r - 0.46) / 0.03), 2.0));
  float glyphs = step(0.15, sin(a * (14.0 + morph * 6.0) + t * 1.8)) * exp(-pow(max(0.0001, (r - 0.53) / 0.012), 2.0));
  float starRing = exp(-pow(max(0.0001, (r - 0.36) / 0.015), 2.0)) * (0.5 + 0.5 * cos(a * 6.0 - t * 2.2));
  float core = smoothstep(0.14, 0.04, r);
  vec3 col = mix(vec3(0.02, 0.01, 0.05), vec3(0.45, 0.12, 0.95), neb * smoothstep(0.65, 0.12, r));
  col += vec3(0.25, 0.92, 1.0) * (outerRing * 1.1 + glyphs * 0.95 + starRing * 0.85);
  col = mix(col, vec3(0.01, 0.0, 0.03), core * 0.85);
  return col;
}`,
  },
  {
    id: 9, key: "09_phoenix_wing_flare", cat: "vfx_stylized", accent: "#f59e0b",
    name: "Rising Phoenix Wing Flare", subtitle: "Symmetrical sculpted solar-flame wings with feather turbulence",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec2 q = vec2(abs(uv.x), uv.y - mouse.y * 0.25);
  float ang = atan(q.y + 0.18, q.x + 0.0001);
  float dist = length(q - vec2(0.0, -0.18));
  float feathers = 0.5 + 0.5 * sin(ang * (14.0 + morph * 6.0) - dist * 8.0 - t * 6.5);
  float flap = 0.42 + 0.12 * sin(t * 3.8 + dist * 2.5);
  float wingShape = smoothstep(0.08, 0.65, q.x) * smoothstep(flap + 0.25, flap - 0.18, abs(q.y - (q.x * 0.58 - 0.12)));
  float turb = fbm2(vec2(q.x * 6.0 - t * 3.5, q.y * 6.0 - t * 2.2));
  float mask = wingShape * smoothstep(0.2, 0.82, feathers * 0.55 + turb * 0.65);
  float heart = exp(-length(uv - vec2(0.0, -0.1)) * 7.5);
  vec3 col = vec3(0.02, 0.01, 0.02);
  col += blackbody(mix(1800.0, 5800.0, mask)) * mask * 1.35;
  col += blackbody(6800.0) * heart * 1.6;
  return col;
}`,
  },
  {
    id: 10, key: "10_emp_electromagnetic_grid", cat: "vfx_stylized", accent: "#22d3ee",
    name: "EMP Electromagnetic Pulse", subtitle: "Expanding chromatic hex lattice shock-ring with digital glitch",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = (p - mouse * 0.2) / max(0.25, scale);
  float r = length(uv);
  float waveR = fract(t * 0.48) * 0.9;
  float ring = exp(-pow(max(0.0001, (r - waveR) / (0.04 + morph * 0.02)), 2.0));
  vec2 guv = uv * (12.0 + morph * 4.0);
  vec3 vor = voronoi2(guv, 0.0, 0.0);
  float hexEdge = smoothstep(0.08, 0.01, vor.y);
  float pulse = exp(-pow(max(0.0001, (r - waveR) / 0.16), 2.0));
  float scan = 0.82 + 0.18 * sin(uv.y * 140.0 + t * 20.0);
  vec3 col = vec3(0.01, 0.025, 0.055);
  col += vec3(0.05, 0.65, 1.0) * hexEdge * (0.18 + 1.35 * pulse);
  col += vec3(0.65, 0.95, 1.0) * ring * 1.5;
  return col * scan;
}`,
  },
  {
    id: 11, key: "11_breathing_nebula_sphere", cat: "vfx_stylized", accent: "#ec4899",
    name: "Breathing Nebula Core", subtitle: "Volumetric cosmic gas orb pulsing with iridescent starlight",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x, mouse.y * 0.6, 2.7);
  vec3 rd = normalize(vec3(uv, -1.65));
  vec3 col = vec3(0.01, 0.012, 0.03);
  vec3 acc = vec3(0.0);
  float breath = 0.52 + 0.08 * sin(t * 2.1);
  for (int i = 0; i < 24; i++) {
    float s = 1.4 + float(i) * 0.085;
    vec3 q = ro + rd * s;
    q.xy *= rot2(t * 0.25);
    q.xz *= rot2(t * 0.35);
    float d = length(q) - breath;
    float n = fbm3(q * (3.2 + morph * 1.5) + vec3(t * 0.4));
    float dens = smoothstep(0.25, -0.35, d) * smoothstep(0.28, 0.78, n);
    vec3 tint = mix(vec3(0.25, 0.12, 0.85), vec3(1.0, 0.28, 0.68), n);
    tint += spectralRGB(n + length(q) * 0.7) * 0.35;
    acc += tint * dens * 0.18;
  }
  float starGlow = exp(-length(uv) * 7.0);
  return col + acc + vec3(0.9, 0.95, 1.0) * starGlow * 0.85;
}`,
  },
  {
    id: 12, key: "12_flame_wave_corridor", cat: "vfx_stylized", accent: "#ef4444",
    name: "Flame Wave Corridor", subtitle: "High-speed stylized fire tunnel rushing along receding horizon",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = (p - mouse * 0.25) / max(0.25, scale);
  float r = max(0.04, length(uv));
  float a = atan(uv.y, uv.x + 0.0001);
  float z = 0.65 / r - t * (3.2 + morph * 1.6);
  float n = fbm2(vec2(a * 3.0 + sin(z * 0.5), z * 1.8));
  float tongues = smoothstep(0.26, 0.82, n + smoothstep(0.45, 0.12, r) * 0.35);
  vec3 flame = blackbody(mix(1600.0, 6200.0, tongues)) * tongues;
  float vanish = smoothstep(0.03, 0.22, r);
  return flame * vanish * 1.25 + vec3(1.0, 0.6, 0.2) * exp(-r * 11.0);
}`,
  },

  // ================= 3. THERMAL & ELECTRICAL (5) =================
  {
    id: 13, key: "13_pahoehoe_lava_crust", cat: "thermal", accent: "#f97316",
    name: "Pahoehoe Folding Lava", subtitle: "Flowing basalt skin folds parting to reveal molten blackbody veins",
    body: `
float lavaHeight(vec2 uv, float t, float morph) {
  float push = fbm2(uv * 1.4 - vec2(t * 0.16, t * 0.09));
  float rope = 0.5 + 0.5 * sin((length(uv - vec2(0.0, -0.35)) - push * 0.85) * (19.0 + morph * 8.0) - t * 1.2);
  return rope * (0.7 + 0.3 * fbm2(uv * 5.2));
}
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = (p * 2.5 + mouse * 0.45) / max(0.25, scale);
  float e = 0.012;
  float h = lavaHeight(uv, t, morph);
  float hx = lavaHeight(uv + vec2(e, 0.0), t, morph);
  float hy = lavaHeight(uv + vec2(0.0, e), t, morph);
  vec3 N = normalize(vec3((h - hx) * 6.5, (h - hy) * 6.5, 1.0));
  vec3 L = normalize(vec3(0.5 + mouse.x * 0.4, 0.6, 0.8));
  float diff = max(0.12, dot(N, L));
  float spec = pow(max(0.0001, dot(N, normalize(L + vec3(0.0, 0.0, 1.0)))), 22.0);
  float crack = pow(max(0.0001, smoothstep(0.42, 0.04, h)), 1.65);
  float veinMask = smoothstep(0.3, 0.9, fbm2(uv * 3.8 - t * 0.25));
  float hot = clamp(crack * (0.55 + 0.65 * veinMask), 0.0, 1.0);
  vec3 basalt = vec3(0.045, 0.04, 0.048) * diff + vec3(0.18, 0.16, 0.19) * spec * (1.0 - hot);
  vec3 magma = blackbody(mix(1250.0, 4600.0, hot)) * hot * 1.95;
  return basalt + magma;
}`,
  },
  {
    id: 14, key: "14_lichtenberg_breakdown", cat: "thermal", accent: "#60a5fa",
    name: "Lichtenberg Breakdown", subtitle: "Branching high-voltage dielectric discharge arcs across insulator",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 col = vec3(0.01, 0.018, 0.04);
  vec2 orig = mouse * 0.25;
  vec2 q = uv - orig;
  float r = length(q);
  float ang = atan(q.y, q.x + 0.0001);
  float acc = 0.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float n = fbm2(vec2(ang * (2.5 + fi * 1.4) + floor(t * 9.0) * 1.3, r * 4.5));
    float branch = abs(sin(ang * (3.0 + fi * 2.0) + (n - 0.5) * (4.0 + morph * 2.0)));
    float width = 0.045 / (1.0 + fi * 0.45);
    float mask = smoothstep(width, 0.0, branch) * exp(-r * (1.5 + fi * 0.35));
    acc += mask;
  }
  col += mix(vec3(0.18, 0.55, 1.0), vec3(0.92, 0.97, 1.0), clamp(acc, 0.0, 1.0)) * acc * 1.35;
  col += vec3(0.65, 0.9, 1.0) * exp(-r * 10.0) * 1.2;
  return col;
}`,
  },
  {
    id: 15, key: "15_jacobs_ladder_plasma", cat: "thermal", accent: "#a78bfa",
    name: "Jacob's Ladder Plasma", subtitle: "Buoyant ionized electric arc climbing widening V-electrodes",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 col = vec3(0.012, 0.015, 0.032);
  float rodDist = 0.09 + smoothstep(-0.45, 0.48, uv.y) * 0.34;
  float rods = smoothstep(0.025, 0.012, abs(abs(uv.x) - rodDist)) * smoothstep(0.5, 0.46, abs(uv.y));
  col += vec3(0.18, 0.2, 0.25) * rods;
  float climbY = mix(-0.38, 0.42, fract(t * 0.42));
  float arcW = 0.09 + smoothstep(-0.45, 0.48, climbY) * 0.34;
  float wave = fbm2(vec2(uv.x * 5.0 + t * 8.0, t * 4.0)) - 0.5;
  float archY = climbY + 0.08 * cos((uv.x / max(0.05, arcW)) * 1.57) + wave * (0.12 + morph * 0.08) + mouse.y * 0.1;
  float inSpan = smoothstep(arcW + 0.02, arcW - 0.02, abs(uv.x));
  float arcD = abs(uv.y - archY) / max(0.01, inSpan);
  float plasma = exp(-arcD * 65.0) * inSpan;
  float halo = exp(-arcD * 14.0) * inSpan;
  col += vec3(0.42, 0.28, 1.0) * halo * 1.2 + vec3(0.9, 0.97, 1.0) * plasma * 2.2;
  return col;
}`,
  },
  {
    id: 16, key: "16_blackbody_ember_cracks", cat: "thermal", accent: "#dc2626",
    name: "Blackbody Charcoal Embers", subtitle: "Cooling cellular charcoal plates pulsing in radiant convection drafts",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p * (3.2 + morph) / max(0.25, scale);
  vec3 v = voronoi2(uv + mouse * 0.5, 0.9, 0.0);
  float gust = 0.55 + 0.45 * fbm2(uv * 0.55 - vec2(t * 0.65, t * 0.35));
  float crack = smoothstep(0.16, 0.0, v.y);
  float hotCell = smoothstep(0.4, 0.95, gust) * 0.45;
  float kelvin = mix(950.0, 3800.0, clamp(crack * (0.65 + 0.5 * gust) + hotCell * 0.4, 0.0, 1.0));
  vec3 charBase = vec3(0.03, 0.028, 0.032) * (0.6 + 0.4 * v.z);
  return charBase + blackbody(kelvin) * (crack * 1.55 + hotCell * 0.35);
}`,
  },
  {
    id: 17, key: "17_thermal_schlieren_mirage", cat: "thermal", accent: "#fbbf24",
    name: "Schlieren Mirage Plume", subtitle: "Optical knife-edge density refraction over heated rising jet",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec2 src = vec2(mouse.x * 0.3, -0.35);
  float plume = exp(-pow(max(0.0001, (uv.x - src.x) / (0.14 + (uv.y - src.y) * 0.28)), 2.0)) * smoothstep(src.y - 0.05, 0.6, uv.y);
  float e = 0.015;
  vec2 q = uv * (6.0 + morph * 3.0) - vec2(0.0, t * 3.2);
  float gx = fbm2(q + vec2(e, 0.0)) - fbm2(q - vec2(e, 0.0));
  float gy = fbm2(q + vec2(0.0, e)) - fbm2(q - vec2(0.0, e));
  float schlieren = clamp(0.5 + (gx * 0.75 + gy * 0.45) * 18.0 * plume, 0.0, 1.0);
  vec3 col = mix(vec3(0.06, 0.08, 0.14), vec3(0.95, 0.78, 0.45), schlieren);
  col += blackbody(2800.0) * exp(-length(uv - src) * 10.0) * 0.9;
  return col;
}`,
  },

  // ================= 4. VOLUMES & ATMOSPHERE (5) =================
  {
    id: 18, key: "18_auroral_curtain", cat: "volumes", accent: "#34d399",
    name: "Raymarched Aurora Curtain", subtitle: "Rippling multi-layered Borealis magnetic ribbons in night sky",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 sky = mix(vec3(0.015, 0.035, 0.08), vec3(0.004, 0.008, 0.025), smoothstep(-0.3, 0.55, uv.y));
  float stars = step(0.994, hash12(floor(uv * 160.0)));
  sky += vec3(0.8, 0.88, 1.0) * stars * 0.75;
  vec3 aur = vec3(0.0);
  for (int i = 0; i < 18; i++) {
    float fi = float(i) / 17.0;
    float wave = sin(uv.x * (3.2 + fi) + t * 0.65 + mouse.x * 2.0 + fbm2(vec2(uv.x * 2.2, fi * 2.0 + t * 0.2)) * (2.4 + morph));
    float cur = exp(-abs(uv.y - 0.12 - wave * 0.14 - fi * 0.18) * 14.0);
    float rays = 0.55 + 0.45 * vnoise2(vec2(uv.x * 22.0 + fi * 4.0, t * 0.8));
    vec3 cBand = mix(vec3(0.1, 0.95, 0.58), vec3(0.55, 0.22, 0.92), smoothstep(0.1, 0.85, fi));
    aur += cBand * cur * rays * 0.14;
  }
  return sky + aur * smoothstep(-0.28, 0.05, uv.y);
}`,
  },
  {
    id: 19, key: "19_backlit_cumulus", cat: "volumes", accent: "#fde68a",
    name: "Backlit Cumulus Cloud", subtitle: "Raymarched towering cumulus with golden Henyey-Greenstein silver lining",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 sun = normalize(vec3(mouse.x * 0.8, 0.35 + mouse.y * 0.4, -1.0));
  vec3 ro = vec3(0.0, 0.0, 2.9);
  vec3 rd = normalize(vec3(uv, -1.65));
  float mu = max(0.0, dot(rd, sun));
  vec3 sky = mix(vec3(0.32, 0.54, 0.82), vec3(0.09, 0.22, 0.48), smoothstep(-0.3, 0.6, uv.y));
  sky += vec3(1.0, 0.82, 0.55) * pow(max(0.0001, mu), 12.0) * 0.85;
  vec3 acc = vec3(0.0);
  float tr = 1.0;
  for (int i = 0; i < 24; i++) {
    float s = 1.4 + float(i) * 0.12;
    vec3 q = ro + rd * s;
    float base = length(q * vec3(0.85, 1.15, 0.95)) - 0.68;
    float f = fbm3(q * (2.2 + morph) + vec3(t * 0.18, 0.0, 0.0));
    float dens = smoothstep(0.16, -0.24, base + (f - 0.5) * 0.72);
    if (dens > 0.01) {
      float fSun = fbm3((q + sun * 0.3) * 2.2 + vec3(t * 0.18, 0.0, 0.0));
      float lit = clamp(0.42 + (fSun - f) * 1.8 + pow(max(0.0001, mu), 4.0) * 0.65, 0.12, 1.25);
      vec3 cCol = mix(vec3(0.24, 0.31, 0.44), vec3(1.0, 0.95, 0.88), clamp(lit, 0.0, 1.0));
      float a = clamp(dens * 0.24, 0.0, 0.82);
      acc += tr * cCol * a;
      tr *= (1.0 - a);
      if (tr < 0.02) break;
    }
  }
  return sky * tr + acc;
}`,
  },
  {
    id: 20, key: "20_vortex_smoke_ring", cat: "volumes", accent: "#cbd5e1",
    name: "Toroidal Vortex Smoke Ring", subtitle: "Rotating helical 3D toroidal ring drifting through volumetric light",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.1, mouse.y * 0.7, 2.7);
  vec3 rd = normalize(vec3(uv, -1.6));
  vec3 bg = mix(vec3(0.03, 0.04, 0.07), vec3(0.09, 0.13, 0.22), smoothstep(-0.5, 0.5, uv.y));
  vec3 acc = vec3(0.0);
  float tr = 1.0;
  for (int i = 0; i < 24; i++) {
    vec3 q = ro + rd * (1.35 + float(i) * 0.11);
    q.yz *= rot2(0.45);
    q.xz *= rot2(t * 0.45);
    float dTor = sdTorus(q, vec2(0.55, 0.16 + morph * 0.06));
    float theta = atan(q.z, q.x + 0.0001);
    float w = fbm3(q * 3.5 + vec3(cos(theta), t * 1.5, sin(theta)));
    float dens = smoothstep(0.12, -0.18, dTor + (w - 0.5) * 0.18);
    if (dens > 0.01) {
      float lit = clamp(0.4 + 0.6 * q.y + 0.35 * w, 0.1, 1.0);
      vec3 sc = mix(vec3(0.16, 0.19, 0.26), vec3(0.86, 0.90, 0.96), lit);
      float a = clamp(dens * 0.26, 0.0, 0.8);
      acc += tr * sc * a;
      tr *= (1.0 - a);
      if (tr < 0.02) break;
    }
  }
  return bg * tr + acc;
}`,
  },
  {
    id: 21, key: "21_underwater_caustics", cat: "volumes", accent: "#06b6d4",
    name: "Refractive Ocean Caustics", subtitle: "Focused intersecting Snell-wave water caustics across seabed",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = (p + mouse * 0.3) * (2.6 + morph) / max(0.25, scale);
  vec2 u1 = uv + vec2(t * 0.16, -t * 0.12);
  vec2 u2 = uv * 1.28 - vec2(t * 0.14, t * 0.18);
  vec3 v1 = voronoi2(u1, 0.85, t * 1.3);
  vec3 v2 = voronoi2(u2, 0.85, -t * 1.1);
  float c1 = pow(max(0.0001, 1.0 - smoothstep(0.0, 0.42, v1.y)), 3.2);
  float c2 = pow(max(0.0001, 1.0 - smoothstep(0.0, 0.42, v2.y)), 3.2);
  float caustics = c1 * 0.7 + c2 * 0.7 + c1 * c2 * 1.4;
  vec3 seabed = mix(vec3(0.01, 0.10, 0.18), vec3(0.04, 0.28, 0.42), fbm2(uv * 1.5));
  return seabed + vec3(0.32, 0.92, 1.0) * caustics * 0.95;
}`,
  },
  {
    id: 22, key: "22_laser_sheet_billows", cat: "volumes", accent: "#22c55e",
    name: "Laser Sheet Fog Billows", subtitle: "Coherent green laser sheet illuminating curling smoke vortices",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  float ang = mouse.y * 0.45 - 0.15;
  vec2 q = rot2(ang) * uv;
  float beam = exp(-pow(max(0.0001, q.y / (0.045 + abs(q.x + 0.5) * 0.08)), 2.0));
  vec2 flow = q * (3.5 + morph * 1.5) - vec2(t * 0.55, 0.0);
  vec2 warp = curlFlow(flow * 0.6, t) * 0.35;
  float smoke = fbm2(flow + warp);
  float sheet = beam * smoothstep(0.22, 0.86, smoke);
  vec3 bg = vec3(0.01, 0.015, 0.02);
  vec3 laser = vec3(0.12, 1.0, 0.48) * sheet * 2.1 + vec3(0.8, 1.0, 0.9) * pow(max(0.0001, beam), 4.0) * 0.45;
  return bg + laser;
}`,
  },

  // ================= 5. PROCEDURAL MATERIALS (6) =================
  {
    id: 23, key: "23_ferrofluid_spikes", cat: "materials", accent: "#a855f7",
    name: "Ferrofluid Magnetic Spikes", subtitle: "Raymarched glossy magnetic sphere erupting into Rosensweig cones",
    body: `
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
}`,
  },
  {
    id: 24, key: "24_soap_thin_film", cat: "materials", accent: "#f472b6",
    name: "Soap Thin-Film Interference", subtitle: "Swirling Marangoni convection bands rendered with optical interference",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  float r = length(uv);
  float bubble = smoothstep(0.66, 0.63, r);
  float z = sqrt(max(0.0001, 0.65 * 0.65 - min(r * r, 0.64 * 0.64)));
  vec3 N = normalize(vec3(uv, z));
  float flow = fbmWarp(uv * (2.8 + morph) + mouse * 0.5, t * 0.8);
  float thickNm = 180.0 + flow * 560.0 + N.y * 120.0;
  vec3 irid = thinFilmIridescence(N.z, thickNm);
  float fres = fresnelSchlick(N.z, 0.06);
  float spec = pow(max(0.0001, dot(N, normalize(vec3(0.5, 0.7, 0.9)))), 36.0);
  vec3 bg = vec3(0.02, 0.025, 0.045);
  return mix(bg, irid * (0.45 + 0.95 * fres) + vec3(1.0) * spec * 1.4, bubble);
}`,
  },
  {
    id: 25, key: "25_damascus_steel", cat: "materials", accent: "#94a3b8",
    name: "Folded Damascus Steel", subtitle: "Acid-etched alternating high/low carbon steel bilayers & sheen",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p * (2.8 + morph) / max(0.25, scale);
  float w = fbmWarp(uv * 1.25, t * 0.2);
  float bands = 0.5 + 0.5 * sin(uv.y * 10.0 + w * 22.0);
  float ridge = smoothstep(0.28, 0.72, bands);
  float grain = hash12(floor(uv * 180.0)) * 0.05;
  vec3 darkSteel = vec3(0.11, 0.13, 0.16);
  vec3 brightNickel = vec3(0.68, 0.74, 0.84);
  vec3 base = mix(darkSteel, brightNickel, ridge) + grain;
  vec2 lDir = normalize(vec2(0.5, 0.6) - mouse * 0.4);
  float highlight = pow(max(0.0001, 1.0 - abs(dot(uv * 0.35, lDir))), 5.0);
  return base * (0.65 + 0.85 * highlight);
}`,
  },
  {
    id: 26, key: "26_anodized_titanium", cat: "materials", accent: "#6366f1",
    name: "Anodized Titanium Sheen", subtitle: "Electrolytic oxide-thickness thin-film rainbow gradient on brushed metal",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  float brush = vnoise2(vec2(uv.x * 4.0, uv.y * 180.0)) * 0.12;
  float thick = 140.0 + (uv.x * 0.5 + 0.5) * 480.0 + sin(uv.y * 6.0 + t * 0.7) * 55.0 + morph * 110.0;
  float viewCos = clamp(0.45 + 0.45 * (1.0 - length(uv - mouse * 0.35)), 0.12, 1.0);
  vec3 oxide = thinFilmIridescence(viewCos, thick);
  float aniso = pow(max(0.0001, 1.0 - abs(uv.y - mouse.y * 0.4)), 4.0);
  return oxide * (0.55 + 0.75 * aniso + brush) + vec3(0.9) * aniso * 0.25;
}`,
  },
  {
    id: 27, key: "27_kintsugi_gold_ceramic", cat: "materials", accent: "#eab308",
    name: "Kintsugi Gold Crackle Glaze", subtitle: "Celadon ceramic crackle repaired with raised metallic gold lacquer seams",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p * (2.8 + morph) / max(0.25, scale);
  vec3 v = voronoi2(uv, 0.95, 0.0);
  float craze = smoothstep(0.06, 0.015, voronoi2(uv * 2.6, 0.9, 0.0).y);
  float goldSeam = smoothstep(0.055, 0.008, v.y);
  vec3 celadon = mix(vec3(0.28, 0.48, 0.44), vec3(0.18, 0.34, 0.31), craze * 0.55 + 0.15 * v.z);
  float sheen = pow(max(0.0001, 1.0 - length(p - mouse * 0.35)), 3.0);
  vec3 gold = vec3(1.0, 0.78, 0.22) * (1.0 + sheen * 0.95 + 0.2 * sin(t * 2.0 + v.z * 6.0));
  return mix(celadon * (0.85 + 0.3 * sheen), gold, goldSeam);
}`,
  },
  {
    id: 28, key: "28_fire_opal_dispersion", cat: "materials", accent: "#38e8ff",
    name: "Precious Fire Opal", subtitle: "Diffraction flashes across packed silica spheres in translucent matrix",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 v = voronoi2(uv * (6.0 + morph * 3.0) + mouse * 0.4, 0.92, 0.2);
  float tilt = dot(normalize(uv + vec2(0.0001)), normalize(mouse + vec2(0.3, 0.5)));
  float flash = pow(max(0.0001, 0.5 + 0.5 * sin(v.z * 28.0 + t * 1.4 + tilt * 3.5)), 5.0);
  vec3 playCol = spectralRGB(fract(v.z * 4.7 + tilt * 0.4 + t * 0.12));
  vec3 silica = mix(vec3(0.08, 0.11, 0.18), vec3(0.24, 0.30, 0.42), fbm2(uv * 3.0));
  return silica + playCol * flash * 1.95 * smoothstep(0.5, 0.05, v.x);
}`,
  },

  // ================= 6. ICE & MINERALS (4) =================
  {
    id: 29, key: "29_frost_dendrite", cat: "ice_minerals", accent: "#bae6fd",
    name: "Frost Crystal Dendrites", subtitle: "6-fold crystalline window frost branching with frozen specular edges",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec2 orig = mouse * 0.25;
  float grow = clamp(fract(t * 0.22) * 1.35, 0.1, 1.0);
  vec3 acc = vec3(0.02, 0.04, 0.09);
  vec2 q = uv - orig;
  float r = length(q);
  float a = atan(q.y, q.x + 0.0001);
  float hex = cos(mod(a + 0.5236, 1.0472) - 0.5236) * r;
  float fern = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i + 1);
    float branch = abs(sin((q.x * cos(fi) + q.y * sin(fi)) * (18.0 + morph * 8.0)));
    fern += smoothstep(0.14, 0.0, branch) * (1.0 / fi);
  }
  float mask = smoothstep(grow * 0.72, grow * 0.45, hex + fbm2(uv * 8.0) * 0.16);
  float edge = smoothstep(0.08, 0.01, abs(hex - grow * 0.58));
  vec3 frost = mix(vec3(0.25, 0.68, 0.98), vec3(0.92, 0.98, 1.0), clamp(fern * 0.45 + edge, 0.0, 1.0));
  return mix(acc, frost, mask * clamp(0.45 + fern * 0.38, 0.0, 1.0));
}`,
  },
  {
    id: 30, key: "30_glacial_subsurface", cat: "ice_minerals", accent: "#0ea5e9",
    name: "Glacial Subsurface Crevasse", subtitle: "Deep blue scatter inside fractured ice wall with trapped air bubbles",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p * (2.4 + morph) / max(0.25, scale);
  vec3 v = voronoi2(uv + mouse * 0.3, 0.9, 0.0);
  float crevasse = smoothstep(0.22, 0.0, v.y);
  float scatter = fbm2(uv * 2.5 - vec2(t * 0.1));
  vec3 deepBlue = mix(vec3(0.02, 0.18, 0.42), vec3(0.06, 0.58, 0.88), scatter);
  float bubbles = pow(max(0.0001, vnoise2(uv * 24.0)), 14.0);
  return deepBlue * (1.0 - crevasse * 0.55) + vec3(0.75, 0.96, 1.0) * (crevasse * 0.9 + bubbles * 1.4);
}`,
  },
  {
    id: 31, key: "31_amethyst_geode", cat: "ice_minerals", accent: "#c084fc",
    name: "Amethyst Crystal Geode", subtitle: "Raymarched faceted quartz crystal prisms sparkling inside dark stone",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.2, mouse.y * 0.8, 2.5);
  vec3 rd = normalize(vec3(uv, -1.7));
  float hd = 0.0; float hit = 0.0;
  for (int i = 0; i < 38; i++) {
    vec3 q = ro + rd * hd;
    q.xz *= rot2(t * 0.3);
    float d = 9.0;
    for (int j = 0; j < 7; j++) {
      float fj = float(j);
      float a = fj * 0.897;
      vec3 o = q - vec3(cos(a) * 0.25, -0.1, sin(a) * 0.25);
      o.xy *= rot2(sin(fj * 2.3) * 0.45);
      d = min(d, sdOctahedron(o * vec3(1.5, 0.55, 1.5), 0.38 + morph * 0.1));
    }
    if (d < 0.003) { hit = 1.0; break; }
    hd += d * 0.7;
    if (hd > 5.0) break;
  }
  vec3 bg = vec3(0.03, 0.02, 0.06);
  if (hit < 0.5) return bg;
  vec3 q = ro + rd * hd;
  float facet = 0.5 + 0.5 * sin(q.x * 14.0 + q.z * 11.0 + q.y * 7.0);
  float fres = fresnelSchlick(clamp(1.0 - length(uv), 0.0, 1.0), 0.15);
  return mix(vec3(0.28, 0.06, 0.58), vec3(0.92, 0.65, 1.0), facet * 0.65 + fres * 0.55);
}`,
  },
  {
    id: 32, key: "32_birefringent_calcite", cat: "ice_minerals", accent: "#f43f5e",
    name: "Birefringent Calcite Rhomb", subtitle: "Ordinary & extraordinary anisotropic ray splitting through crystal",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec2 center = mouse * 0.2;
  vec2 q = rot2(0.32 + t * 0.2) * (uv - center);
  float box = smoothstep(0.015, -0.01, max(abs(q.x + q.y * 0.25) - 0.34, abs(q.y) - 0.28));
  vec2 shift = vec2(0.045 + morph * 0.03, -0.02) * box;
  vec2 uvO = uv + shift;
  vec2 uvE = uv - shift;
  float linesO = smoothstep(0.025, 0.0, abs(fract(uvO.y * 7.0) - 0.5));
  float linesE = smoothstep(0.025, 0.0, abs(fract(uvE.y * 7.0) - 0.5));
  vec3 pattern = vec3(linesO, 0.5 * (linesO + linesE), linesE);
  float border = smoothstep(0.018, 0.0, abs(max(abs(q.x + q.y * 0.25) - 0.34, abs(q.y) - 0.28)));
  return mix(vec3(linesO), pattern + vec3(0.1, 0.2, 0.35), box * 0.75) + vec3(0.8, 0.95, 1.0) * border;
}`,
  },

  // ================= 7. OPTICS & TECH (4) =================
  {
    id: 33, key: "33_diffraction_grating", cat: "optics_tech", accent: "#a3e635",
    name: "Ruled Diffraction Grating", subtitle: "Micro-grooved mirror splitting white light into rainbow spectra",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  float groove = 0.5 + 0.5 * sin(uv.x * 260.0 + sin(uv.y * 6.0) * 2.0);
  float angle = atan(uv.y - mouse.y * 0.4, uv.x - mouse.x * 0.4 + 0.0001);
  float phase = fract(uv.x * (1.2 + morph * 0.8) + cos(angle) * 0.45 + t * 0.15);
  vec3 specCol = spectralRGB(phase);
  float sheen = exp(-pow(max(0.0001, (uv.y - mouse.y * 0.35) / 0.28), 2.0));
  return vec3(0.06, 0.07, 0.09) + specCol * sheen * (0.75 + 0.35 * groove);
}`,
  },
  {
    id: 34, key: "34_photoelastic_stress_fringes", cat: "optics_tech", accent: "#ec4899",
    name: "Photoelastic Stress Fringes", subtitle: "Crossed-polarizer isochromatic stress contours around point loads",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec2 l1 = vec2(-0.28, 0.05 * sin(t));
  vec2 l2 = vec2(0.28, -0.05 * sin(t));
  vec2 l3 = mouse * 0.4;
  float s1 = 1.0 / max(0.05, length(uv - l1));
  float s2 = 1.0 / max(0.05, length(uv - l2));
  float s3 = 0.85 / max(0.05, length(uv - l3));
  float diff = (s1 + s2 + s3) * (0.18 + morph * 0.12);
  vec3 fringe = spectralRGB(fract(diff + t * 0.08));
  float isoclinic = 0.25 + 0.75 * abs(sin(2.0 * atan(uv.y - l3.y, uv.x - l3.x + 0.0001)));
  return fringe * isoclinic * smoothstep(0.95, 0.3, length(uv));
}`,
  },
  {
    id: 35, key: "35_oled_pentile_matrix", cat: "optics_tech", accent: "#10b981",
    name: "OLED PenTile Subpixel Matrix", subtitle: "Macro display view revealing diamond RGB emitter geometry & glow",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec2 content = vec2(0.5 + 0.5 * sin(uv.x * 4.0 + t), 0.5 + 0.5 * cos(uv.y * 4.0 - t));
  vec3 img = mix(spectralRGB(fract(length(uv - mouse * 0.25) - t * 0.2)), vec3(content.x, content.y, 1.0 - content.x), 0.45);
  vec2 cell = uv * (28.0 + morph * 16.0);
  vec2 f = fract(cell) - 0.5;
  float rSub = exp(-length(f - vec2(-0.24,  0.18)) * 9.5);
  float gSub = exp(-length(f - vec2( 0.02, -0.20)) * 10.5) + exp(-length(f - vec2(0.02, 0.22)) * 10.5);
  float bSub = exp(-length(f - vec2( 0.24, -0.16)) * 9.0);
  return vec3(img.r * rSub, img.g * gSub * 0.85, img.b * bSub) * 1.85;
}`,
  },
  {
    id: 36, key: "36_silicon_wafer_diffraction", cat: "optics_tech", accent: "#60a5fa",
    name: "Silicon Wafer Die Diffraction", subtitle: "Wafer reticle array reflecting iridescent microlithography spectra",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  float wafer = smoothstep(0.62, 0.60, length(uv));
  vec2 die = fract(uv * (9.0 + morph * 4.0));
  float scribe = smoothstep(0.05, 0.0, min(die.x, die.y)) * smoothstep(0.95, 1.0, max(die.x, die.y));
  float trace = step(0.5, fract(die.x * 8.0)) * step(0.5, fract(die.y * 8.0));
  vec3 irid = thinFilmIridescence(clamp(dot(normalize(uv + vec2(0.0001)), normalize(mouse + vec2(0.5, 0.6))), 0.1, 1.0), 420.0 + trace * 220.0 + sin(t) * 60.0);
  vec3 col = mix(vec3(0.08, 0.10, 0.14), irid * (0.65 + 0.55 * trace), 0.85);
  col = mix(col, vec3(0.32, 0.36, 0.42), scribe * 0.5);
  return col * wafer;
}`,
  },

  // ================= 8. SCULPT & 3D SDF (4) =================
  {
    id: 37, key: "37_gyroid_infill_lattice", cat: "sculpt_sdf", accent: "#f43f5e",
    name: "Gyroid Minimal Lattice SDF", subtitle: "Raymarched triply-periodic minimal surface inside glowing shell",
    body: `
float mapGyr(vec3 q, float t, float morph) {
  q.xz *= rot2(t * 0.35);
  q.xy *= rot2(t * 0.2);
  float sphere = sdSphere(q, 0.72);
  float gyr = sdGyroid(q, 7.5 + morph * 3.5, 0.0) - 0.045;
  return max(sphere, gyr);
}
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.4, mouse.y * 0.9, 2.3);
  vec3 rd = normalize(vec3(uv, -1.75));
  float hd = 0.0; float hit = 0.0;
  for (int i = 0; i < 46; i++) {
    vec3 q = ro + rd * hd;
    float d = mapGyr(q, t, morph) * 0.65;
    if (d < 0.002) { hit = 1.0; break; }
    hd += d;
    if (hd > 4.8) break;
  }
  vec3 bg = vec3(0.018, 0.02, 0.04);
  if (hit < 0.5) return bg;
  vec3 q = ro + rd * hd;
  vec2 e = vec2(0.003, 0.0);
  float d0 = mapGyr(q, t, morph);
  vec3 N = normalize(vec3(mapGyr(q + e.xyy, t, morph) - d0, mapGyr(q + e.yxy, t, morph) - d0, mapGyr(q + e.yyx, t, morph) - d0));
  float diff = max(0.15, dot(N, normalize(vec3(0.6, 0.8, 0.5))));
  float fres = fresnelSchlick(dot(N, -rd), 0.1);
  vec3 base = mix(vec3(0.92, 0.18, 0.42), vec3(0.22, 0.85, 0.98), clamp(q.y + 0.5, 0.0, 1.0));
  return base * diff + vec3(1.0) * fres * 0.65;
}`,
  },
  {
    id: 38, key: "38_morphing_torus_knot", cat: "sculpt_sdf", accent: "#06b6d4",
    name: "Twisted Iridescent Torus SDF", subtitle: "Raymarched twisted 3D Mobius torus knot with thin-film reflections",
    body: `
float mapKnot(vec3 q, float t, float morph) {
  q.xz *= rot2(t * 0.5);
  q.xy *= rot2(t * 0.35);
  vec3 tw = opTwist(q, 2.8 + morph * 2.5);
  return sdTorus(tw, vec2(0.52, 0.15)) * 0.65;
}
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.4, mouse.y * 0.9, 2.3);
  vec3 rd = normalize(vec3(uv, -1.75));
  float hd = 0.0; float hit = 0.0;
  for (int i = 0; i < 42; i++) {
    vec3 q = ro + rd * hd;
    float d = mapKnot(q, t, morph);
    if (d < 0.002) { hit = 1.0; break; }
    hd += d;
    if (hd > 5.0) break;
  }
  vec3 bg = vec3(0.015, 0.022, 0.042);
  if (hit < 0.5) return bg;
  vec3 q = ro + rd * hd;
  vec2 e = vec2(0.003, 0.0);
  float d0 = mapKnot(q, t, morph);
  vec3 N = normalize(vec3(mapKnot(q + e.xyy, t, morph) - d0, mapKnot(q + e.yxy, t, morph) - d0, mapKnot(q + e.yyx, t, morph) - d0));
  float ndv = max(0.02, dot(N, -rd));
  vec3 film = thinFilmIridescence(ndv, 360.0 + q.y * 220.0);
  float spec = pow(max(0.0001, dot(N, normalize(vec3(0.5, 0.8, 0.7) - rd))), 28.0);
  return film * (0.45 + 0.85 * fresnelSchlick(ndv, 0.12)) + vec3(1.0) * spec;
}`,
  },
  {
    id: 39, key: "39_coral_branching_sdf", cat: "sculpt_sdf", accent: "#fb7185",
    name: "Staghorn Coral SDF Sculpt", subtitle: "Organic smooth-blended raymarched branching marine coral cluster",
    body: `
float mapCoral(vec3 q, float t, float morph) {
  q.xz *= rot2(t * 0.3);
  float d = sdCapsule(q, vec3(0.0, -0.55, 0.0), vec3(0.0, 0.05, 0.0), 0.14);
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float a = fi * 1.256 + 0.3;
    vec3 mid = vec3(cos(a) * 0.25, 0.18 + 0.06 * sin(fi), sin(a) * 0.25);
    vec3 tip = vec3(cos(a) * (0.46 + morph * 0.12), 0.48 + 0.1 * cos(fi * 2.0), sin(a) * (0.46 + morph * 0.12));
    d = opSmoothUnion(d, sdCapsule(q, vec3(0.0, -0.05, 0.0), mid, 0.095), 0.14);
    d = opSmoothUnion(d, sdCapsule(q, mid, tip, 0.06), 0.10);
  }
  float bumps = sin(q.x * 28.0) * sin(q.y * 28.0) * sin(q.z * 28.0) * 0.008;
  return d + bumps;
}
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  vec3 ro = vec3(mouse.x * 1.2, mouse.y * 0.7, 2.3);
  vec3 rd = normalize(vec3(uv, -1.75));
  float hd = 0.0; float hit = 0.0;
  for (int i = 0; i < 40; i++) {
    float d = mapCoral(ro + rd * hd, t, morph) * 0.7;
    if (d < 0.002) { hit = 1.0; break; }
    hd += d;
    if (hd > 5.0) break;
  }
  vec3 bg = mix(vec3(0.02, 0.08, 0.14), vec3(0.04, 0.2, 0.3), smoothstep(-0.5, 0.5, uv.y));
  if (hit < 0.5) return bg;
  vec3 q = ro + rd * hd;
  vec2 e = vec2(0.003, 0.0);
  float d0 = mapCoral(q, t, morph);
  vec3 N = normalize(vec3(mapCoral(q + e.xyy, t, morph) - d0, mapCoral(q + e.yxy, t, morph) - d0, mapCoral(q + e.yyx, t, morph) - d0));
  float diff = max(0.12, dot(N, normalize(vec3(0.5, 0.85, 0.6))));
  float tip = smoothstep(0.0, 0.5, q.y);
  return mix(vec3(0.88, 0.24, 0.34), vec3(1.0, 0.78, 0.52), tip) * diff;
}`,
  },
  {
    id: 40, key: "40_miura_ori_origami", cat: "sculpt_sdf", accent: "#fbbf24",
    name: "Miura-Ori Folded Origami", subtitle: "Analytical folded paper tessellation flexing dynamically with light",
    body: `
vec3 studyMain(vec2 p, float t, vec2 mouse, float scale, float morph) {
  vec2 uv = p / max(0.25, scale);
  float foldAmp = 0.35 + 0.25 * sin(t * 1.4) + morph * 0.2;
  vec2 cell = uv * 6.0;
  float row = floor(cell.y);
  float zig = (mod(row, 2.0) * 2.0 - 1.0) * foldAmp;
  vec2 q = vec2(cell.x + abs(fract(cell.y) - 0.5) * zig, fract(cell.y));
  float fx = abs(fract(q.x) - 0.5) * 2.0;
  float fy = abs(q.y - 0.5) * 2.0;
  vec3 N = normalize(vec3((fract(q.x) - 0.5) * 2.2, (q.y - 0.5) * zig * 2.4, 0.85));
  vec3 L = normalize(vec3(0.5 + mouse.x * 0.8, 0.65 + mouse.y * 0.6, 0.75));
  float diff = max(0.18, dot(N, L));
  float crease = smoothstep(0.06, 0.0, min(1.0 - fx, 1.0 - fy));
  vec3 paper = mix(vec3(0.92, 0.84, 0.68), vec3(0.98, 0.62, 0.32), smoothstep(-0.5, 0.5, uv.x));
  return paper * diff * (1.0 - crease * 0.22);
}`,
  },
];

fs.mkdirSync(STUDIES_DIR, { recursive: true });
for (const c of CATEGORIES) {
  fs.mkdirSync(path.join(STUDIES_DIR, c.id), { recursive: true });
}

for (const st of STUDIES) {
  const code = "G" + String(st.id).padStart(2, "0");
  st.code = code;
  st.catLabel = CAT_LABEL[st.cat];
  const fileRel = `shaders/studies/${st.cat}/${st.key}.glsl`;
  st.path = fileRel;
  const standalone = [
    `// #${code} ${st.name}`,
    `// Category: ${st.cat}`,
    `// ${st.subtitle}`,
    `// Uniforms: uTime, uResolution, uMouse, uSpeed, uScale, uMorph, uExposure`,
    ``,
    COMMON_PREAMBLE,
    ``,
    st.body.trim(),
    ``,
    `void main() {`,
    `  vec2 res = max(vec2(1.0), uResolution);`,
    `  vec2 p = (gl_FragCoord.xy - 0.5 * res) / min(res.x, res.y);`,
    `  vec3 rgb = studyMain(p, uTime * max(0.05, uSpeed), uMouse, max(0.25, uScale), clamp(uMorph, 0.0, 2.0));`,
    `  rgb = tonemapACES(rgb * max(0.1, uExposure));`,
    `  gl_FragColor = vec4(pow(max(vec3(0.0001), rgb), vec3(1.0 / 2.2)), 1.0);`,
    `}`,
    ``,
  ].join("\n");
  fs.writeFileSync(path.join(ROOT, fileRel), standalone, "utf8");
}

const bundle = `/* Auto-generated by tools/build_glsl_studies.mjs - 40 Procedural GLSL ES 1.00 Studies */
(function (global) {
  "use strict";

  const GLSL_STUDY_CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};

  const GLSL_COMMON_PREAMBLE = ${JSON.stringify(COMMON_PREAMBLE)};

  const GLSL_STUDIES = ${JSON.stringify(
    STUDIES.map((s) => ({
      id: s.id,
      code: s.code,
      key: s.key,
      cat: s.cat,
      catLabel: s.catLabel,
      name: s.name,
      subtitle: s.subtitle,
      accent: s.accent,
      path: s.path,
      body: s.body.trim(),
    })),
    null,
    2
  )};

  const GLSL_STUDY_BY_ID = Object.create(null);
  const GLSL_STUDY_BY_KEY = Object.create(null);
  for (let i = 0; i < GLSL_STUDIES.length; i++) {
    const s = GLSL_STUDIES[i];
    GLSL_STUDY_BY_ID[s.id] = s;
    GLSL_STUDY_BY_KEY[s.key] = s;
    GLSL_STUDY_BY_KEY[s.code.toLowerCase()] = s;
  }

  global.GLSL_STUDY_CATEGORIES = GLSL_STUDY_CATEGORIES;
  global.GLSL_COMMON_PREAMBLE = GLSL_COMMON_PREAMBLE;
  global.GLSL_STUDIES = GLSL_STUDIES;
  global.GLSL_STUDY_BY_ID = GLSL_STUDY_BY_ID;
  global.GLSL_STUDY_BY_KEY = GLSL_STUDY_BY_KEY;
})(typeof window !== "undefined" ? window : globalThis);
`;

fs.writeFileSync(OUT_JS, bundle, "utf8");
console.log(JSON.stringify({ generatedStudies: STUDIES.length, outJsBytes: fs.statSync(OUT_JS).size }));
