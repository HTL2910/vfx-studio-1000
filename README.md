# ✨ VFX Studio 1000 — 1,000 Atoms → 100 Master 3D WebGL HDR VFX

Hệ thống VFX 3D thuần procedural GLSL + geometry ghép tầng trên nền **Three.js** và **Dual-Octave HDR Bloom**, gồm **1,000 Atom nguyên tử độc lập** (`#A0001`–`#A1000`) phối hợp thành **100 Chiêu Thức Master đa nhịp** (`#001`–`#100`).

A standalone zero-dependency 3D WebGL HDR VFX library and interactive studio featuring **1,000 modular atomic sub-effects** composed into **100 choreographed multi-beat Master VFX**.

---

## Kiến trúc 2 tầng / Two-Tier Architecture

1. **`js/vfx1000_atoms.js` — 1,000 Atomic VFX Registry (`VFX_ATOMS_1000`)**
   - **`10` 3D Archetypes:** Slashes (`#A0001–A0100`), Summoned 3D Weapons (`#A0101–A0200`), Procedural GLSL Sigils (`#A0201–A0300`), 3D Torus & Armillary Gyros (`#A0301–A0400`), 3D Constructs & Vortices (`#A0401–A0500`), Volcanic Basalt Crags & Crystal Geodes (`#A0501–A0600`), Crooked 3D Lightning (`#A0601–A0700`), Dynamic 3D Motion Ribbons (`#A0701–A0800`), Normal-Blended Dark-Contrast Ink/Smoke (`#A0801–A0900`), Instanced 3D Petals & Cinema Impact Cues (`#A0901–A1000`).
   - **`10` Variants × `10` Curated 3-Stop Palettes** (`core`, `mid`, `dark`) = **`1,000` Unique Addressable Atoms**.

2. **`js/vfx100.js` — Pooled WebGL Engine & 100 Master VFX (`VFX100Engine`, `VFX_CATALOG`)**
   - Pre-allocated GPU object pools under a single `this.root` container with O(1) idle fast-path, `customProgramCacheKey` shader sharing, `prewarm(renderer, camera)` compilation, and active-range culling (`setDrawRange` / `InstancedMesh.count`).
   - Dual-style eruption renderer (`Volcanic Basalt Crag` with molten fissure roots + `Specular Hexagonal Crystal Geode`).
   - Every Master VFX (`#001`–`#100`) executes 4–8 timed Atom stages across Anticipation → Impact → Chain → Aftermath beats.

3. **`js/bloom.js` — `HDRBloomComposer`**
   - Half-float HDR target, soft-knee compressed quarter-res bright extraction, 2-octave 9-tap separable Gaussian blur, ACES Filmic tone mapping + impact chromatic aberration (`pulseChroma`).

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

// Precompile all pool shaders before frame 1
engine.prewarm(renderer, camera);

// Play a Master VFX by ID (1..100) or key
engine.play("fire_meteor_impact", x, y, z, { scale: 1.0, yaw: 0 });

// Play any individual Atom from the 1,000-atom bank (#A0001..#A1000)
engine.playAtom(581, x, y, z, { scale: 1.1 });

// Combine custom atoms with staggered timing
engine.playCombo([801, 271, 581, 301, 981], x, y, z, { scale: 1.0 });

// In render loop:
engine.update(dt, elapsed, camera);
```

## Cấu trúc thư mục / Structure

```text
vfx-studio-1000/
├── index.html               # Interactive 1,000-Atom / 100-Master VFX Studio UI
├── server.js                # Zero-dependency gzip static HTTP server
├── package.json
├── js/
│   ├── bloom.js             # Dual-octave HDRBloomComposer
│   ├── vfx1000_atoms.js     # 1,000 Modular Atom Definitions
│   ├── vfx100.js            # Pooled WebGL VFX Engine + 100 Master Recipes
│   └── lib/                 # Three.js, GLTFLoader, MeshoptDecoder
└── assets/models/           # Scale reference 3D props (house, pine, hunter_knight)
```
