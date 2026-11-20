# Capt changes to tauri-runtime-wry

Vendored from crates.io `tauri-runtime-wry` 2.8.1 (the exact copy from
`~/.cargo/registry`), wired in through `[patch.crates-io]` in the workspace
`Cargo.toml`.

## Why

Stopping a studio recording panicked the main thread with
`already borrowed: BorrowMutError` at `on_window_close` (2026-10-22 saw the
mirror image, `already mutably borrowed`, in `handle_user_message`). In both
backtraces no frame on the stack held the conflicting borrow of the
`WindowsStore` RefCell, so the plain RefCell cannot tell us who did.

## What changed

- `WindowsStore` wraps a `TrackedCell` instead of a bare `RefCell`. Every
  `borrow` / `borrow_mut` records the caller location, thread and a backtrace
  until the guard drops. When a borrow fails the tracker prints every live
  record (or says that there is none, which means the RefCell flag was changed
  by something the tracker never saw) before panicking as before.
- `on_window_close` uses `try_borrow_mut`. On failure it logs the tracker report
  and retries the destroy through the event-loop proxy (bounded) instead of
  taking the main thread down.
- Window and webview wrappers are dropped after the store borrow is released
  (`on_window_close`, the `Destroyed` arm, `WebviewMessage::Close`), so AppKit /
  WebKit teardown can no longer re-enter the store while it is mutably borrowed.
- `EventLoopIterationContext` borrows the event-loop proxy for the retry. It must
  stay a reference: cloning a tao proxy on macOS adds a run-loop source and calls
  `CFRunLoopWakeUp`, so a per-event clone kept the loop awake at 100% CPU forever.

## Root cause (2026-11-20)

The "no tracked holder" case was real: `TrackedCell`'s `Debug` delegated to
`RefCell::fmt`, which does an untracked `try_borrow`. `tauri::Window`,
`AppHandle` and every dispatcher `Debug` chain down to `WindowsStore`, so an
unskipped `#[instrument]` argument (`set_fake_window_bounds(window)`, called
continuously by the recording controls) formatted the store on a tokio thread.
Racing the main thread on the non-atomic borrow flag left it permanently
non-zero; the next `CreateWindow` (opening the editor after stop) then spun
forever on the main thread.

- `TrackedCell`'s `Debug` no longer touches the cell.
- The `CreateWindow` arm reports the tracker state on the first failed borrow
  and panics after 2s instead of spinning silently.
- Never put `AppHandle` / `Window` / `WebviewWindow` in `#[instrument]` fields
  or `?` log fields; skip them.
