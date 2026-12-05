<img src="scripts/capt-brand/capt-icon-1024.png" width="96" alt="capt">

# capt

Record the screen. Treat it like footage.

capt is a screen recorder and editor for macOS. It records your screen, camera and mic, then lets you cut it with zooms, trims, captions and backgrounds, and finish it in a GPU effects studio. There is no account, and your recordings stay on your Mac.

capt is a fork of [Cap](https://github.com/CapSoftware/Cap). Cap's recording engine and editor are the base; the look, the effects and the AI tools are capt's.

## What capt adds

- **FX studio.** A node chain of 35 operators: dither, halftone, ASCII, glitch, kaleidoscope, glow, halation, light leak, film grade, camera tilt, orbit and dolly, and more. Each node can pulse on an LFO, a strobe, a ramp or your clicks.
- **Lens.** One full-frame pass for a camera look. Thermal, phosphor, amber, neon and other palettes, with bloom, chromatic aberration, LED grid, grain, depth of field, vignette and scanlines.
- **Tracker.** Boxes that follow the cursor and lock onto clicks, labelled with live coordinates.
- **Pattern backgrounds.** Dither, halftone, ASCII, stacked dither, ASCII flow and flow lines, all generated on the GPU.
- **AI zoom.** Plans zoom segments from your clicks, pauses, typing and captions.
- **AI looks.** Describe a look in words and get an FX chain back.
- **Unsplash backgrounds.** Search photos from inside the editor, with attribution kept.
- **A new capture window.** A control island, a radial capture menu and a live CPU and memory strip.

## What capt leaves out

- Accounts, sign-in and paid plans.
- Cloud uploads, share links and Instant Mode.
- The auto-updater and analytics.
- The rest of Cap's monorepo: the web app, mobile app, Chrome extension, media server and render farm.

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

AI zoom and AI looks use [DeepSeek](https://platform.deepseek.com/api_keys). Background search uses [Unsplash](https://unsplash.com/developers). No keys ship with capt. Paste your own in **Settings → General**; they are stored on your Mac only.

AI zoom sends DeepSeek a timeline of clicks, pauses and typing (key counts, not keys) plus your caption text. It never sends video. AI looks send the description you type and your current effect settings. Captions are transcribed on your Mac.

For development you can put the keys in a `.env` file at the repo root instead (copy `.env.example`). A key saved in Settings takes precedence over `.env`.

## License

capt keeps Cap's license: AGPLv3, with the `cap-camera*` and `scap-*` crates under [MIT](licenses/LICENSE-MIT).
