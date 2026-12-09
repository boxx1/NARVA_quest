# Optional Raster PNG Artifact Overrides

By default, the quest renders all 11 clockwork artifacts as crisp, zero-latency modular SVGs (`src/visuals/artifactsSvg.js`).

If you later generate transparent PNG assets matching `docs/ASSETS_AND_3D.md`:
1. Place any PNG file here using the standard names:
   - `artifact_01_lantern.png`
   - `artifact_02_lens.png`
   - `artifact_03_spring.png`
   - `artifact_04_frame.png`
   - `artifact_05_hands.png`
   - `artifact_06_pendulum.png`
   - `artifact_07_gong.png`
   - `artifact_08_weight.png`
   - `artifact_09_star.png`
   - `artifact_10_fishes.png`
   - `artifact_11_seal.png`
2. Enable that layer in `PNG_OVERRIDES` inside `src/visuals/artifactsSvg.js` (e.g. `lantern: true`).

If a PNG fails to load on slow mobile internet, the engine automatically falls back to the corresponding SVG illustration.
