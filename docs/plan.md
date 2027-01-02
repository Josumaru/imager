# Plan, Progress & Todo — Imager

Single source of truth (no separate `TODO.md` or `PROGRESS.md` to prevent drift).
Gate command: `./scripts/check-rules.sh && ./scripts/verify-imager.sh`

## Done

- [x] Pivoted from custom `.imgpkg` format to real Linux formats (`.AppImage`, `.deb`, `.tar.gz`/`.tgz`, `.tar.xz`/`.txz`, `.tar.zst`/`.tzst`, `.tar.bz2`/`.tbz2`, `.zip`) with zero `sudo`, zero FUSE, and zero distro-specific package tools.
- [x] Pure domain model (`src/model.blood`): `PackageKind`, `AppRecord` (source name, package fingerprint, size, and custom name/command/icon preferences), `.desktop` parser/renderer, validation, escaping, `sanitize_dir_name`, `SUPPORTED_MIME_TYPES`.
- [x] Format extractor & discovery (`src/extract.blood`): `.AppImage` (`--appimage-extract` + `7z` fallback + `AppRun` chmod), `.deb` (`ar` + `tar`), `.tar.*`, `.zip` (`7z` / `unzip`), symlink-aware executable discovery, icon scoring, `dir_size_bytes`, real `pwd` resolution.
- [x] Lifecycle manager (`src/manager.blood`): atomic staging swap in `~/Applications/`, `~/.local/bin/<cmd>` symlink, hicolor icon install/remove (installs new icon before removing old), `.desktop` generation + cache refresh, detached `launch_detached`, idempotent `scan_applications_folder`, safe `is_symlink_to` / `is_direct_child_dir` guards, `register_self_desktop` with `MimeType=`.
- [x] Native GUI App Manager (`src/gui.blood`): `ui.app.Runner` loop with real GPU icon rendering (`svg.render` + `image.decode` + `upload_image`/`release_image`), search, `+ Add App…` (`zenity` + `kdialog` fallback), `Scan`, `Rename`, `Update Cmd`, `Change Icon…`, `Remove Icon`, non-blocking `Launch App` / `Open Folder`, `Uninstall`, `Add Imager to Launcher`, `PATH` status pill, and app size display.
- [x] CLI dispatcher (`src/main.blood`): default no-arg GUI launch + `add`, `scan [--wait] [--notify]`, `enable-watch`, `disable-watch`, `watch-status`, `list [--json]`, `rename`, `set-cmd`, `set-icon`, `remove-icon`, `uninstall`, `register-self`.
- [x] Realtime lightweight auto-watch and package updates (`src/model.blood`, `src/manager.blood`, `src/gui.blood`, `src/main.blood`): zero-idle `systemd --user` `.path` unit (`imager-watch.path` + oneshot `imager-watch.service`) watches `~/Applications/`; new packages install, matching package replacements update the existing app, file fingerprints keep repeated scans idempotent, and custom launcher names, commands, and icons survive updates. Includes copy-stabilization in `scan --wait`, optional `notify-send` notification (`--notify`), GUI toggle, and unit-rendering tests.
- [x] Slop-to-Gold guardrails updated (`AGENTS.md`, `docs/architecture.md`, `docs/plan.md`, `README.md`, `scripts/check-rules.sh`, `scripts/verify-imager.sh`, `.agents/skills/verify-imager/`).
- [x] Regression tests (`src/imager_tests.blood`): format detection, `format_bytes` overflow safety, UTF-8 `app_initial`, `.desktop` parse/render, validation, slugify, full `tar.gz` lifecycle, bad-icon preservation, idempotent `scan`, `uninstall` outside-dir guard, `sanitize_dir_name`.

## Todo (prioritized)

- [ ] Interactive GUI verification on a real Linux desktop display (launch `./target/imager`, verify real SVG/PNG icon rendering, test `+ Add App…`, `Scan`, `Rename`, `Update Cmd`, `Change Icon…`, `Remove Icon`, detached `Launch App`, and `Uninstall`).
- [ ] Test a real-world third-party `.AppImage` (both `--appimage-extract` and `7z` fallback paths) and a real third-party `.deb` package.
- [ ] Confirm `register-self` right-click **Open With → Imager** works in Nautilus/Dolphin/Thunar and **Vicinae** picks up installed apps immediately.
- [ ] Adopt live OS file-manager drag-and-drop once Blood exposes a `FileDrop` event in `ui.engine.HostEvent`.
- [ ] Optionally eliminate remaining `blood lint` `empty_catch_swallow` / `silent_try_discard` notices in `src/extract.blood` and `src/manager.blood` and add `blood lint` to `scripts/check-rules.sh`.
