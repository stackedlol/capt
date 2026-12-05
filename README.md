```
      ▄▄██████████████▄▄
    ▄██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██▄
   ██▓▓▒░░░░░░░░░░░░░░▒▓▓██
   ██▓▒░              ░▒▓██
   ██▓▒░              ░▒▓██      c a p
   ██▓▒░              ░▒▓██
   ██▓▒░              ░▒▓██      open source screen recording
   ██▓▓▒░░░░░░░░░░░░░░▒▓▓██
    ▀██▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓██▀
      ▀▀██████████████▀▀
```

Record your screen, camera and mic, then edit locally: backgrounds, zooms, trims and captions. A fork of [Cap](https://github.com/CapSoftware/Cap) focused on local recording and editing.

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

AI zoom planning and AI-designed looks use [DeepSeek](https://platform.deepseek.com/api_keys), and the background picker can search [Unsplash](https://unsplash.com/developers). No keys ship with the app. Paste your own in **Settings → General**; they are stored on your Mac only.

For development you can put them in a `.env` file at the repo root instead (copy `.env.example`). A key saved in Settings takes precedence over `.env`.

Licensed AGPLv3, with `cap-camera*` and `scap-*` crates under [MIT](licenses/LICENSE-MIT).
