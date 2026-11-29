# ✨ VFX Studio 10000 — 10,000 Atoms → 3,000 Master 3D WebGL HDR VFX

Hệ thống VFX 3D thuần procedural GLSL + geometry ghép tầng trên nền **Three.js** và **Dual-Octave HDR Bloom**, gồm **10,000 Atom nguyên tử độc lập** (`#A00001`–`#A10000`) phối hợp thành **3,000 Chiêu Thức Master đa nhịp** (`#0001`–`#3000`: `#0001`–`#0100` flagship + `#0101`–`#3000` curated, `300` chiêu thức mỗi hệ trên `10` hệ).

A standalone zero-dependency 3D WebGL HDR VFX library and virtualized studio (repo `vfx-studio-1000`) featuring **10,000 modular atomic sub-effects** composed into **3,000 choreographed multi-beat Master VFX**.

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

## 🧍 Tương tác Nhân vật Blender 3D / Interactive Blender Hero Reactions

Nhân vật `assets/models/vfx_hero.glb` (17 xương, dựng & rig bằng **Blender 4.5.0**) đứng tại tâm hiệu ứng với **9 trạng thái phản xạ** điều phối qua `js/vfx_character.js`: `Idle`, `Electrocuted`, `BurnPanic`, `Frozen`, `Knockback`, `VoidLift`, `HitStagger`, `WindBlown`, `Blessed`.

| ⚡ Bị Giật Điện (`#0021 Thiên Lôi Giáng Thế`) | ❄️ Đóng Băng (`#0013 Trụ Băng Vĩnh Cửu`) |
| :---: | :---: |
| ![Character Electrocuted](./docs/previews/11_char_electrocuted.jpg) | ![Character Frozen](./docs/previews/12_char_frozen.jpg) |
| *Co giật rung khung xương tần số cao kèm tia sét quấn quanh giáp (`Electrocuted`)* | *Khoanh tay thu người đóng băng trong khối tinh thể lục giác (`Frozen`)* |

| 🌑 Hút Trọng Lực (`#0041 Hố Đen Nuốt Chửng`) | 🔥 Hất Văng & Cháy Hoảng Loạn (`#0005 Thiên Thạch`) |
| :---: | :---: |
| ![Character VoidLift](./docs/previews/13_char_void_lift.jpg) | ![Character Meteor Knockback & BurnPanic](./docs/previews/14_char_meteor_burn.jpg) |
| *Lơ lửng không trọng lực giữa tâm hố đen (`VoidLift`)* | *Giật lùi Knockback 55ms hit-stop rồi nhảy múa dập lửa (`BurnPanic`)* |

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

- **Properties:** `engine`, `composer`, `catalog` (3,000 Master VFX), `atoms` (10,000 Atoms), `atoms1000` (1,000 Core Atoms), `families` (10), `categories` (10), `palettes` (20), `modifiers` (5).
- **Methods:**
  - `triggerHero(idOrKey, clearFirst = true, collapse = true)` — play Master VFX by numeric ID, `"#3000"`, or key
  - `triggerAtom(idOrKey, clearFirst = true)` — play Atom by numeric ID, `"#A00001"`, or 3-/4-part key
  - `triggerCombo(clearFirst = true)` — play randomized 5-archetype palette-synced combo
  - `openAtomBank(famId = "all")` — switch drawer to `10,000 Atoms` mode filtered to `famId`
  - `setFilter(optsOrMode, catOrFam, pal, mod, search)` — programmatic mode/category/family/palette/modifier/search filter (`{ mode, total, rendered }`)
  - `getFilteredCount()`, `getRenderedRowCount()`, `setScrollTop(y)` — virtualizer inspection & scroll control

---

## Cấu trúc thư mục / Structure

```text
vfx-studio-1000/
├── index.html               # Virtualized 10,000-Atom / 3,000-Master VFX Studio UI
├── server.js                # Zero-dependency gzip static HTTP server
├── package.json
├── README.md
├── docs/previews/           # Rendered HDR showcase captures (00..14)
├── tools/
│   └── build_vfx_character_blender.py  # Blender 4.5.0 rig & 9 reaction clips exporter
├── js/
│   ├── bloom.js             # Dual-octave HDRBloomComposer
│   ├── vfx1000_atoms.js     # 10,000 Modular Atom Definitions (10×10×20×5)
│   ├── vfx100.js            # Pooled WebGL VFX Engine + 3,000 Master Recipes
│   ├── vfx_character.js     # Interactive Hero Reaction Controller & Status Shaders
│   └── lib/                 # Three.js, GLTFLoader, MeshoptDecoder
└── assets/models/           # vfx_hero.glb (17-bone interactive hero) & village props
```
