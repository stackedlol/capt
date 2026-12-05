<img src="scripts/capt-brand/capt-icon-1024.png" width="96" alt="capt">

# capt

Record the screen. Treat it like footage.

<img src="scripts/capt-brand/capt-demo.gif" width="800" alt="A capt export: zooms that follow each click, the same take through the FX studio, then the lens with tracker boxes">

capt is a local-only screen recorder and editor for macOS. It began as a fork of [Cap](https://github.com/CapSoftware/Cap), the open-source app behind [cap.so](https://cap.so), and has gone its own way: no account and no cloud, a much smaller app, and a more visual interface that gets you recording fast.

## capt and Cap

capt keeps Cap's recording engine and editor: screen, camera and mic capture, zooms, trims, captions, backgrounds and export. The rest is different.

- **Local only.** No sign-in, uploads, share links, analytics or auto-updater. Nothing is sent to Cap's servers, and your recordings stay on your Mac.
- **Smaller.** Cap is a platform: a desktop app, a web app, a mobile app, a Chrome extension and the servers behind them. capt is the desktop app alone, about 840,000 lines smaller than the code it forked from.
- **Faster to record.** A new capture window, the control island, with a radial menu for desktop, area and screenshot capture.
- **More visual.** A GPU effects studio, a camera lens, cursor tracking and pattern backgrounds, all added in capt.

## What capt adds

- **FX studio.** A node chain of 35 operators: dither, halftone, ASCII, glitch, kaleidoscope, glow, halation, light leak, film grade, camera tilt, orbit and dolly, and more. Each node can pulse on an LFO, a strobe, a ramp or your clicks.
- **Lens.** One full-frame pass for a camera look. Thermal, phosphor, amber, neon and other palettes, with bloom, chromatic aberration, LED grid, grain, depth of field, vignette and scanlines.
- **Tracker.** Boxes that follow the cursor and lock onto clicks, labelled with live coordinates.
- **Pattern backgrounds.** Dither, halftone, ASCII, stacked dither, ASCII flow and flow lines, all generated on the GPU.
- **AI zoom.** Plans zoom segments from your clicks, pauses, typing and captions.
- **AI looks.** Describe a look in words and get an FX chain back.
- **Unsplash backgrounds.** Search photos from inside the editor, with attribution kept.

## What goes online

Only these, and only when you use them:

- **Caption models**, downloaded once from GitHub the first time you generate captions. Transcription runs on your Mac.
- **DeepSeek**, for AI zoom and AI looks, with your own key. AI zoom sends a timeline of clicks, pauses and typing (key counts, not keys) plus your caption text, never video. AI looks send the description you type and your current effect settings.
- **Unsplash**, when you search for a background, with your own key.
- **Webhooks** you set up yourself in Automations.

## Requirements

Developed and tested on macOS.

- [Bun](https://bun.sh) 1.4 and Node 20+
- [Rust](https://rustup.rs) through rustup. The pinned toolchain in `rust-toolchain.toml` installs itself on the first build.
- Xcode Command Line Tools (`xcode-select --install`). The full Xcode app is not needed.
- CMake (`brew install cmake`)

## Run

```bash
bun install
bun run dev
```

The first run downloads FFmpeg and ONNX Runtime into `target/` and compiles the Rust workspace, so expect it to take a while. Later runs reuse both. `bun run dev:desktop` does the same with the raw build output instead of the condensed view.

macOS asks for Screen Recording, Camera and Microphone access. In development the permission belongs to the terminal you started from, so grant it there and run the command again.

## Build

```bash
bun run tauri:build
```

## API keys (optional)

No keys ship with capt. Get a [DeepSeek key](https://platform.deepseek.com/api_keys) for the AI features and an [Unsplash key](https://unsplash.com/developers) for background search, then paste them in **Settings → General**. They are stored on your Mac only.

For development you can put the keys in a `.env` file at the repo root instead (copy `.env.example`). A key saved in Settings takes precedence over `.env`.

## License

capt keeps Cap's license: AGPLv3, with the `cap-camera*` and `scap-*` crates under [MIT](licenses/LICENSE-MIT).
