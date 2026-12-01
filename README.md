# ✨ VFX Studio 10000 — All-in-One 3D WebGL HDR VFX & Procedural GLSL Graphics Source

Kho nguồn đồ họa **3D WebGL HDR VFX & Procedural GLSL toàn năng** không phụ thuộc thư viện ngoài: hợp nhất **10,000 Atom nguyên tử** (`#A00001`–`#A10000`) → **3,000 Chiêu Thức Master đa nhịp** (`#0001`–`#3000`), **Bộ 10,000 Kỹ Năng Nhân Vật RPG** (`#S00001`–`#S10000`, 10 Hero Class × 10 Cảnh Giới × Q/W/E/R/F), **Nhân vật 3D Blender 18 xương kèm Runic Greatsword & 19 animation** (`vfx_hero.glb`), và **40 Nghiên cứu GLSL Raymarching & Vật liệu thủ tục** (`#G01`–`#G40`) kèm bộ thư viện toán học GLSL tái sử dụng (`shaders/common/`).

An omnipotent, zero-dependency 3D WebGL HDR VFX & procedural graphics source combining **10,000 modular atomic VFX**, **3,000 choreographed Master VFX**, **10,000 RPG Character Skills** (`10` Hero Classes × `10` Mastery Aspects × `[Q/W/E/R/F]`), an **18-bone Blender-rigged hero wielding a Runic Energy Greatsword** (`19` reaction & skill-cast clips), and **40 standalone procedural GLSL graphics studies** runnable live at 60 FPS inside the Studio UI.

![VFX Studio 10000 Overview — #0100 Đại Lễ Hội Làng Cáo](./docs/previews/00_studio_overview.jpg)

---

## 🎨 Bộ Sưu Tập Hiệu Ứng / Visual Showcase

| Thiên Thạch & Địa Chấn (`#0005 Thiên Thạch Giáng Lâm`) | Đại Thánh Kiếm (`#0089 Thiên Kiếm Trảm Tử`) |
| :---: | :---: |
| ![#0005 Meteor Impact](./docs/previews/01_meteor_impact.jpg) | ![#0089 Excalibur Drop](./docs/previews/02_excalibur_drop.jpg) |
| *Trụ đá bazan góc cạnh, khe nứt dung nham đa nhánh, sóng nổ torus & cầu lửa fBm* | *Kiếm thánh rèn rãnh fuller phản quang, mưa kiếm 3D & địa chấn nứt vỡ* |

| Hố Đen Kỳ Dị (`#0041 Hố Đen Nuốt Chửng`) | Đài Sen 3D Nở Rộ (`#0065 Cơn Lốc Hoa Đom Đóm`) |
| :---: | :---: |
| ![#0041 Black Hole Singularity](./docs/previews/03_blackhole_singularity.jpg) | ![#0065 Blooming Lotus Whirl](./docs/previews/04_blooming_lotus.jpg) |
| *Đĩa bồi tụ Kepler rực sáng, lõi hố đen & đá trọng lực lơ lửng* | *Đài sen 12 cánh nở 3D từng lớp, cơn lốc cánh hoa & linh hồn đom đóm* |

| Bức Tường Băng Giá (`#0013 Trụ Băng Vĩnh Cửu`) | Thiên Lôi Phân Nhánh (`#0021 Thiên Lôi Giáng Thế`) |
| :---: | :---: |
| ![#0013 Glacial Crystal Rampart](./docs/previews/05_glacial_wall.jpg) | ![#0021 Thunder God Strike](./docs/previews/06_thunder_strike.jpg) |
| *Cụm tinh thể lục giác phản quang băng, loạt giáo băng & mạn đà la tuyết* | *Sét 3D phân nhánh đánh từ thiên không, mạng nhện sét & xung chấn quang sai* |

| Núi Lửa Phun Trào (`#0007 Núi Lửa Phun Trào`) | Cửu Vĩ Hồ Lửa Lam (`#0094 Hồ Ly Đêm Lửa Lam`) |
| :---: | :---: |
| ![#0007 Magma Eruption](./docs/previews/07_magma_eruption.jpg) | ![#0094 Kitsune 9-Tail Spirit Flame](./docs/previews/08_kitsune_9tails.jpg) |
| *Mạch phun plasma vuốt nhọn, trụ đá bazan rực dung nham & mảnh vỡ 3D có khối* | *9 dải lửa hồ ly lam tím xòe quạt, ấn đền Torii & vạn kiếm hào quang* |

| Curated Fire (`#0101 Liệt Hỏa Cơn Lốc Cuồng Nộ`) | Curated Prophunt (`#3000 Hoàng Hôn Lồng Giam Mùa Thu`) |
| :---: | :---: |
| ![#0101 Curated Fire Master](./docs/previews/09_curated_master_0101.jpg) | ![#3000 Curated Prophunt Master](./docs/previews/10_curated_master_3000.jpg) |
| *Trụ quang lõi kép fBm (Xoắn Thăng), cầu plasma Khổng Lồ & lôi trụ Song Ảnh* | *Ấn bánh răng thời không (Xoắn Thăng), hào quang vạn kiếm (Xung Đảo) & cánh hoa Khổng Lồ* |

---

## 🧍 Tương tác Nhân vật Blender 3D / Interactive Blender Hero Rig (`18 Bones • 25 Clips`)

Nhân vật `assets/models/vfx_hero.glb` (18 xương kèm xương vũ khí `Weapon_R` & kiếm **Runic Energy Greatsword**, dựng & rig bằng **Blender 4.5.0**) điều phối qua `js/vfx_character.js` hỗ trợ cả vai trò **Caster Hero** lẫn **Target Dummy** với **25 animation clips**:
- **9 Elemental Reactions:** `Idle`, `Electrocuted`, `BurnPanic`, `Frozen`, `Knockback`, `VoidLift`, `HitStagger`, `WindBlown`, `Blessed`
- **16 Skill Casts:** `CastSlash`, `CastSpin`, `CastThrust`, `CastSlam`, `CastBeam`, `CastSummon`, `CastNova`, `CastBarrier`, `CastDash`, `CastUltimate`, `CastZigZagDash`, `CastSkyPlunge`, `CastAirCombo`, `CastBlinkStrike`, `CastRisingDragon`, `CastMeteorBarrage`

---

## ⚔️ 10,000 Bộ Kỹ Năng Nhân Vật (`#S00001`–`#S10000`) / 10,000 RPG Character Skills

Mở tab **`⚔️ 10,000 Skills`** để điều khiển trực tiếp bộ chiêu thức RPG qua **Hotbar `[Q / W / E / R / F]`** (`Space` tung chiêu ngẫu nhiên, **Auto Combo**, thanh hồi chiêu trực tiếp, **Caster Hero** vs **Target Dummy**):
- **10 Hero Classes × 10 Cảnh Giới (`VFX_SKILL_ASPECTS`) × 5 Slots × 20 Biến thể (`10,000` Skills):** `pyromancer` (Hỏa Đế), `cryomancer` (Băng Kiếm), `stormblade` (Lôi Đao), `arcanist` (Ma Đạo), `voidwalker` (Hư Không), `paladin` (Thánh Quang), `druid` (Thiên Nhiên), `tidecaller` (Hải Thần), `blademaster` (Kiếm Tôn), `kitsune` (Làng Cáo) trải dài 10 cảnh giới (`origin`, `astral`, `abyss`, `tempest`, `titan`, `phantom`, `celestial`, `crimson`, `glacier`, `omega`).
- **Đồng bộ Đa Tầng:** Động tác kiếm + dịch chuyển hình học (`lunge`, `dash_through`, `leap_slam`, `ascend`, `backstep`) → VFX Tụ Ấn → Xung Kích / Master VFX → Kết Màn → Phản xạ Target Dummy (`VFXSkillRunner`).

| 🔥 Hỏa Đế Ultimate (`#S0081 • CastUltimate`) | ❄️ Băng Kiếm Slam (`#S0161 • CastSlam`) |
| :---: | :---: |
| ![#S0081 Pyromancer Ultimate](./docs/previews/skill_01_pyro_ult.jpg) | ![#S0161 Cryomancer Slam](./docs/previews/skill_02_cryo_slam.jpg) |
| *Bay lơ lửng tụ ấn `CastUltimate`, trảm xoắn & lửa địa ngục* | *Nhảy giáng kiếm `CastSlam` nổ tinh thể băng & `Knockback`* |

| ⚡ Lôi Đao Dash (`#S0222 • CastDash`) | 🌑 Hư Không Beam (`#S0461 • CastBeam`) |
| :---: | :---: |
| ![#S0222 Stormblade Dash](./docs/previews/skill_03_storm_dash.jpg) | ![#S0461 Voidwalker Beam](./docs/previews/skill_04_void_beam.jpg) |
| *Thuấn bộ `CastDash`, sét mạng nhện & bão sao chổi lướt chém* | *Gồng trụ năng lượng `CastBeam` xé vòng hố đen & sóng trảm* |

| ☀️ Thánh Quang Summon (`#S0542 • CastSummon`) | ⚔️ Kiếm Tôn Whirlwind (`#S0822 • CastSpin` + Studio UI) |
| :---: | :---: |
| ![#S0542 Paladin Summon](./docs/previews/skill_05_paladin_summon.jpg) | ![#S0822 Blademaster Spin](./docs/previews/skill_06_blademaster_spin.jpg) |
| *Triệu hồi kiếm thánh `CastSummon`, vòm khiên quang minh & vòng lụa* | *Toàn phong `CastSpin` 360° kèm giao diện 4 tab & Hotbar Q-W-E-R-F* |

| ⚡ Bị Giật Điện (`#0021 Thiên Lôi Giáng Thế`) | ❄️ Đóng Băng (`#0013 Trụ Băng Vĩnh Cửu`) |
| :---: | :---: |
| ![Character Electrocuted](./docs/previews/11_char_electrocuted.jpg) | ![Character Frozen](./docs/previews/12_char_frozen.jpg) |
| *Co giật rung khung xương tần số cao kèm tia sét quấn quanh giáp (`Electrocuted`)* | *Khoanh tay thu người đóng băng trong khối tinh thể lục giác (`Frozen`)* |

| 🌑 Hút Trọng Lực (`#0041 Hố Đen Nuốt Chửng`) | 🔥 Hất Văng & Cháy Hoảng Loạn (`#0005 Thiên Thạch`) |
| :---: | :---: |
| ![Character VoidLift](./docs/previews/13_char_void_lift.jpg) | ![Character Meteor Knockback & BurnPanic](./docs/previews/14_char_meteor_burn.jpg) |
| *Lơ lửng không trọng lực giữa tâm hố đen (`VoidLift`)* | *Giật lùi Knockback 55ms hit-stop rồi nhảy múa dập lửa (`BurnPanic`)* |

---

## 🎨 40 Nghiên Cứu GLSL Đồ Họa & Raymarching (`#G01`–`#G40`) / Procedural GLSL Studies

Mở tab **`🎨 40 GLSL`** ngay trong Studio để chỉnh trực tiếp `Speed`, `Scale`, `Morph`, `Glow`, tương tác chuột `uMouse` và xem/copy mã nguồn GLSL ES 1.00 thuần. Mỗi nghiên cứu cũng được xuất thành file `.glsl` độc lập trong [`shaders/studies/`](./shaders/studies/).

| [`#G01` Fuel-Air Fireball Raymarch](./shaders/studies/vfx_realistic/01_fuel_air_fireball.glsl) | [`#G07` Liquid Mercury Singularity](./shaders/studies/vfx_stylized/07_liquid_mercury_singularity.glsl) |
| :---: | :---: |
| ![#G01 Fuel-Air Fireball](./docs/previews/glsl_01_fireball.jpg) | ![#G07 Liquid Mercury Singularity](./docs/previews/glsl_02_mercury_singularity.jpg) |
| *Raymarch thể tích mây nổ & bức xạ vật đen Kelvin* | *Metaball thủy ngân SDF & phản xạ giao thoa màng mỏng* |

| [`#G13` Pahoehoe Folding Lava](./shaders/studies/thermal/13_pahoehoe_lava_crust.glsl) | [`#G18` Raymarched Aurora Curtain](./shaders/studies/volumes/18_auroral_curtain.glsl) |
| :---: | :---: |
| ![#G13 Pahoehoe Lava](./docs/previews/glsl_03_pahoehoe_lava.jpg) | ![#G18 Aurora Curtain](./docs/previews/glsl_04_aurora_curtain.jpg) |
| *Vỏ bazan gợn sóng nổi khối 3D & mạch dung nham nóng chảy* | *Cực quang đa tầng uốn lượn trên nền bầu trời sao* |

| [`#G23` Ferrofluid Magnetic Spikes](./shaders/studies/materials/23_ferrofluid_spikes.glsl) | [`#G31` Amethyst Crystal Geode](./shaders/studies/ice_minerals/31_amethyst_geode.glsl) |
| :---: | :---: |
| ![#G23 Ferrofluid Spikes](./docs/previews/glsl_05_ferrofluid.jpg) | ![#G31 Amethyst Geode](./docs/previews/glsl_06_amethyst_geode.jpg) |
| *Chất lỏng từ tính 24 gai Rosensweig SDF & ánh kim mỏng* | *Tinh thể thạch anh tím cắt cạnh raymarched 3D* |

| [`#G34` Photoelastic Stress Fringes](./shaders/studies/optics_tech/34_photoelastic_stress_fringes.glsl) | [`#G37` Gyroid Minimal Lattice SDF](./shaders/studies/sculpt_sdf/37_gyroid_infill_lattice.glsl) |
| :---: | :---: |
| ![#G34 Stress Fringes](./docs/previews/glsl_07_stress_fringes.jpg) | ![#G37 Gyroid Lattice](./docs/previews/glsl_08_gyroid_infill.jpg) |
| *Vân ứng suất quang đàn hồi giữa hai kính phân cực chéo* | *Cấu trúc tối tiểu Gyroid SDF cắt khối cầu 3D* |

### Danh mục 40 Studies theo 8 Nhóm + Thư viện GLSL dùng chung (`shaders/common/`)
- **Thư viện Toán & Vật lý dùng chung ([`shaders/common/`](./shaders/common/)):**
  - [`noise.glsl`](./shaders/common/noise.glsl) — `hash12`/`hash22`/`hash13`, `vnoise2`/`vnoise3`, `fbm2`/`fbm3`, `fbmWarp`, `voronoi2` (khoảng cách cạnh + cell ID), `curlFlow`
  - [`sdf.glsl`](./shaders/common/sdf.glsl) — `sdSphere`, `sdBox`, `sdTorus`, `sdCapsule`, `sdOctahedron`, `sdGyroid`, `opSmoothUnion`, `opSmoothSubtraction`, `opTwist`, `rot2`
  - [`blackbody.glsl`](./shaders/common/blackbody.glsl) — hàm bức xạ Planck `blackbody(kelvin)` (`1000K`–`14000K`) + `tonemapACES`
  - [`optics.glsl`](./shaders/common/optics.glsl) — giao thoa màng mỏng `thinFilmIridescence`, phổ quang `spectralRGB`, `fresnelSchlick`
  - [`wind.glsl`](./shaders/common/wind.glsl) — đáp ứng lò xo điều hòa tắt dần `windResponse`
- **8 Nhóm Studies (`40` file `.glsl`):**
  1. **`vfx_realistic` (`#G01–#G06`):** `01_fuel_air_fireball`, `02_jet_mach_diamonds`, `03_volumetric_smoke_plume`, `04_thermite_spark_shower`, `05_shockwave_condensation`, `06_underwater_depth_charge`
  2. **`vfx_stylized` (`#G07–#G12`):** `07_liquid_mercury_singularity`, `08_arcane_portal_rift`, `09_phoenix_wing_flare`, `10_emp_electromagnetic_grid`, `11_breathing_nebula_sphere`, `12_flame_wave_corridor`
  3. **`thermal` (`#G13–#G17`):** `13_pahoehoe_lava_crust`, `14_lichtenberg_breakdown`, `15_jacobs_ladder_plasma`, `16_blackbody_ember_cracks`, `17_thermal_schlieren_mirage`
  4. **`volumes` (`#G18–#G22`):** `18_auroral_curtain`, `19_backlit_cumulus`, `20_vortex_smoke_ring`, `21_underwater_caustics`, `22_laser_sheet_billows`
  5. **`materials` (`#G23–#G28`):** `23_ferrofluid_spikes`, `24_soap_thin_film`, `25_damascus_steel`, `26_anodized_titanium`, `27_kintsugi_gold_ceramic`, `28_fire_opal_dispersion`
  6. **`ice_minerals` (`#G29–#G32`):** `29_frost_dendrite`, `30_glacial_subsurface`, `31_amethyst_geode`, `32_birefringent_calcite`
  7. **`optics_tech` (`#G33–#G36`):** `33_diffraction_grating`, `34_photoelastic_stress_fringes`, `35_oled_pentile_matrix`, `36_silicon_wafer_diffraction`
  8. **`sculpt_sdf` (`#G37–#G40`):** `37_gyroid_infill_lattice`, `38_morphing_torus_knot`, `39_coral_branching_sdf`, `40_miura_ori_origami`

---

## Kiến trúc 4 tầng / Four-Tier Architecture

1. **`js/vfx1000_atoms.js` — 10,000 Atomic VFX Registry (`VFX_ATOMS_10000`)**
   - **`10` 3D Archetypes (`1,000` atoms each):** Slashes (`#A00001–#A01000`), Summoned 3D Weapons (`#A01001–#A02000`), Procedural GLSL Sigils (`#A02001–#A03000`), 3D Torus & Armillary Gyros (`#A03001–#A04000`), 3D Constructs & Vortices (`#A04001–#A05000`), Volcanic Basalt Crags & Crystal Geodes (`#A05001–#A06000`), Crooked 3D Lightning (`#A06001–#A07000`), Dynamic 3D Motion Ribbons (`#A07001–#A08000`), Normal-Blended Dark-Contrast Ink/Smoke (`#A08001–#A09000`), Instanced 3D Petals & Cinema Impact Cues (`#A09001–#A10000`).
   - **`10` Archetypes × `10` Variants × `20` Curated 3-Stop HDR Palettes × `5` Behavior Modifiers** = **`10,000` Unique Addressable Atoms** (`id = f*1000 + v*100 + p*5 + m + 1`).
   - **20 Curated 3-Stop HDR Palettes (`core`, `mid`, `dark`):** `inferno`, `glacial`, `storm`, `arcane`, `void`, `solar`, `verdant`, `sakura`, `kitsune`, `crimson`, `bluefire`, `glacier_indigo`, `plasma_volt`, `astral_rose`, `abyss_teal`, `rose_gold`, `venom_acid`, `coral_lagoon`, `obsidian_steel`, `twilight_fox`.
   - **5 Behavior Modifiers (`0..4`):** `Standard` (`Chuẩn`), `Giant/Wide` (`Khổng Lồ`), `Twin-Echo` (`Song Ảnh`), `Spiral/Ascend` (`Xoắn Thăng`), `Hyper-Pulse/Reverse` (`Xung Đảo`).
   - **Exports:** `VFX_ATOMS_10000`, `VFX_ATOMS_1000` (backwards-compatible 1,000-atom core slice where `paletteIdx < 10 && modifierIdx === 0`), `VFX_ATOM_BY_ID`, `VFX_ATOM_BY_KEY` (all 10,000 4-part keys + 3-part aliases), `VFX_ATOM_FAMILIES`, `VFX_PALETTES`, `VFX_ATOM_MODIFIERS`, `vfxAtomId(f, v, p, m=0)`.

2. **`js/vfx100.js` — Pooled WebGL Engine & 3,000 Master VFX (`VFX100Engine`, `VFX_CATALOG`)**
   - Pre-allocated GPU object pools under a single `this.root` container with O(1) idle fast-path, `21` distinct `customProgramCacheKey` shader keys (2 particle + 19 mesh shaders), `prewarm(renderer, camera)` compilation (both default framebuffer and HDR `sceneRT`), and active-range culling (`setDrawRange` / `InstancedMesh.count`).
   - Wires all 5 runtime behavior modifiers into `playAtom()` (`Giant/Wide` `1.38×` scale, `Twin-Echo` `0.12s` delayed echo with `_skipMod` timeline guard and `echoFallback`/`echoCountMul` pool-safe guards, `Spiral/Ascend` vertical Y-lift & spin, `Hyper-Pulse/Reverse` reversed spin & 180ms-throttled `onChroma`).
   - Dual-style eruption renderer (`Volcanic Basalt Crag` with molten fissure roots + `Specular Hexagonal Crystal Geode`), tapered plasma beams (`vfx_beam_core_v2`), directional-lit 3D basalt debris (`vfx_debris_v2`), fuller-grooved metallic blades (`vfx_weapon_v2`), and full-arc 9-tail Kitsune flames.
   - **`3,000` Master VFX (`#0001`–`#3000`):** Preserves `#0001`–`#0100` flagship Master VFX intact and deterministically composes `#0101`–`#3000` (`300` per category across all `10` categories) with unique stage/atom signatures, executing 4–8 timed Atom stages across Anticipation → Impact → Chain → Aftermath beats.

3. **`js/bloom.js` — `HDRBloomComposer`**
   - Half-float HDR `sceneRT`, soft-knee compressed quarter-res bright extraction, 2-octave 9-tap separable Gaussian blur, ACES Filmic tone mapping + impact chromatic aberration (`pulseChroma`), plus live `sceneCalls` reporting in both Bloom ON and Bloom OFF modes.

4. **`index.html` — Virtualized Studio UI (`10,000 Atoms → 3,000 Master`)**
   - Fixed-row virtualized catalog drawer (`ROW_HEIGHT = 40`, `ROW_GAP = 4`, `ROW_STRIDE = 44`, `OVERSCAN = 6`, hard cap `<= 100` DOM `.vfx-item` nodes / `< 120` at any scroll or viewport) sustaining 60 FPS across 3,000 Master VFX and 10,000 Atoms.
   - Category (`10`) & Family (`10`) tabs, 20-Palette bitmask/exact filter (`#selPalette`), 5-Modifier filter (`#selModifier`), instant `#code`/key/name search, `Escape`/`Tab` drawer toggle, and responsive `@media (max-width: 768px)` mobile layout.

---

## Chạy nhanh / Quick Start

```bash
npm start
# Open http://127.0.0.1:8100/
```

Studio tương thích tốt trên `localhost` và GitHub Pages tĩnh (dùng đường dẫn tương đối `./assets/...`, `./js/...`).

---

## Tích hợp vào game Three.js / Game Integration API

```html
<script src="./js/lib/three.min.js"></script>
<script src="./js/bloom.js"></script>
<script src="./js/vfx1000_atoms.js"></script>
<script src="./js/vfx100.js"></script>
```

```js
const engine = new window.VFX100Engine(scene, THREE, {
  lightMode: true, // Optional: ~50% smaller pool footprint for live multiplayer games
  onShake: (mag, dur) => triggerCameraShake(mag, dur),
  onChroma: (mag) => bloomComposer.pulseChroma(mag),
});

// Precompile all 21 customProgramCacheKey shaders (default framebuffer + HDR sceneRT)
engine.prewarm(renderer, camera);
if (bloomComposer.sceneRT) {
  renderer.setRenderTarget(bloomComposer.sceneRT);
  engine.prewarm(renderer, camera);
  renderer.setRenderTarget(null);
}

// Play a Master VFX by ID (1..3000), "#0005"/"#3000" code, or key
engine.play("fire_meteor_impact", x, y, z, { scale: 1.0, yaw: 0 });
engine.play("#3000", x, y, z, { scale: 1.0 });

// Play any individual Atom from the 10,000-atom bank (#A00001..#A10000)
engine.playAtom(5801, x, y, z, { scale: 1.1 }); // or vfxAtomId(5, 8, 0, 0) / "#A05801"

// Combine custom atoms with staggered timing
engine.playCombo([8001, 2701, 5801, 3001, 9801], x, y, z, { scale: 1.0 });

// In render loop:
engine.update(dt, elapsed, camera);
```

### Studio Automation API (`window.__VFX100_LAB`)

- **Properties:** `engine`, `composer`, `character`, `catalog` (3,000 Master VFX), `atoms` (10,000 Atoms), `atoms1000` (1,000 Core Atoms), `families` (10), `categories` (10), `palettes` (20), `modifiers` (5).
- **Methods:**
  - `triggerHero(idOrKey, clearFirst = true, collapse = true)` — play Master VFX by numeric ID, `"#3000"`, or key
  - `triggerAtom(idOrKey, clearFirst = true)` — play Atom by numeric ID, `"#A00001"`, or 3-/4-part key
  - `triggerCombo(clearFirst = true)` — play randomized 5-archetype palette-synced combo
  - `openAtomBank(famId = "all")` — switch drawer to `10,000 Atoms` mode filtered to `famId`
  - `setFilter(optsOrMode, catOrFam, pal, mod, search)` — programmatic mode/category/family/palette/modifier/search filter (`{ mode, total, rendered }`)
  - `getFilteredCount()`, `getRenderedRowCount()`, `setScrollTop(y)` — virtualizer inspection & scroll control
  - `studies.open(idOrKey, collapse)`, `studies.setParam(name, val)`, `studies.getSource(idOrKey)`, `studies.close()` — live GLSL Study Lab control (`#G01`–`#G40`)
  - `skills.open(classId)`, `skills.setClass(classId, loadoutIdx)`, `skills.cast(idOrKeyOrSlot, opts)`, `skills.castSlot(slot, opts)`, `skills.setAutoCombo(flag)`, `skills.setFilter(opts)`, `skills.getState()` — RPG 10,000-Skill System control (`#S00001`–`#S10000`, 10 Aspects, `Q/W/E/R/F` hotbar, Caster Hero & Target Dummy)

---

## Cấu trúc thư mục / Structure

```text
vfx-studio-1000/
├── index.html                           # Virtualized 3K Master / 10K Atoms / 10K Skills / 40 GLSL UI
├── server.js                            # Zero-dependency gzip static HTTP server
├── package.json
├── README.md
├── docs/previews/                       # Rendered HDR showcase captures (00..14, glsl_01..08, skill_01..06)
├── shaders/
│   ├── common/                          # Reusable GLSL ES 1.00 math (noise, sdf, blackbody, optics, wind)
│   └── studies/                         # 40 standalone procedural GLSL graphics studies across 8 categories
├── tools/
│   ├── build_vfx_character_blender.py   # Blender 4.5.0 18-bone rig + sword & 19 clips exporter
│   └── build_glsl_studies.mjs           # Generates standalone .glsl files & js/glsl_studies_catalog.js
├── js/
│   ├── bloom.js                         # Dual-octave HDRBloomComposer
│   ├── vfx1000_atoms.js                 # 10,000 Modular Atom Definitions (10×10×20×5)
│   ├── vfx100.js                        # Pooled WebGL VFX Engine + 3,000 Master Recipes
│   ├── vfx_character.js                 # Dual-Role Caster/Dummy Hero Controller & Status Shaders
│   ├── vfx_skills_1000.js               # 10,000 Unique RPG Character Skills (#S00001–#S10000) & Loadouts
│   ├── vfx_skill_runner.js              # Timed Cast + Charge/Impact/Finisher VFX + Cooldown Runner
│   ├── glsl_studies_catalog.js          # Bundled 40-study GLSL ES 1.00 registry
│   ├── glsl_studies_runner.js           # Fullscreen live ShaderMaterial runner inside shared WebGL
│   └── lib/                             # Three.js, GLTFLoader, MeshoptDecoder
└── assets/models/                       # vfx_hero.glb (18-bone sword hero) & village props
```

## Credits & Inspiration
- Procedural study taxonomy, damped harmonic wind formula concept (`windResponse`), and optical/thermal study inspirations adapted from [gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies) (MIT License), re-authored cleanly in WebGL1/WebGL2-universal GLSL ES 1.00 for Three.js.
