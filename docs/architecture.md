# Architecture — Imager

Universal Linux application manager with a native **Blood 0.0.30** GUI (`target/imager`).
Install `.AppImage`, `.deb`, `.tar.gz`/`.tgz`, `.tar.xz`/`.txz`, `.tar.zst`, `.tar.bz2`, and `.zip` apps with **no `sudo`**, **no FUSE**, and **no distro-specific tools** (`dpkg-deb` / `unsquashfs` not required).

Every installed app gets:
- Self-contained bundle under `~/Applications/<Name>/`
- Symlink in `~/.local/bin/<cmd>` (on `PATH`)
- Launcher entry in `~/.local/share/applications/<id>.desktop` (picked up by Vicinae, rofi, GNOME, KDE, etc.)
- Real extracted icon in `~/.local/share/icons/hicolor/` (editable or removable from the GUI)

## Module boundaries (single paved path)

```
src/model.blood     [PURE — no I/O or UI effects]
   ▲   ▲
   │   ├── src/extract.blood   [needs: Fs, Process, Clock]
   │   └── src/manager.blood   [needs: Fs, Env, Process, Clock]
   │            ▲
   │            └── src/gui.blood   [needs: Fs, Env, Process, Clock, ui.WindowHost]
   └──────────────── src/main.blood [provides: std.sys.Host, ui.WindowHost]

src/imager_tests.blood  [unit + integration tests against model/extract/manager]
```

| File | Responsibility | Forbidden |
|---|---|---|
| `src/model.blood` | `PackageKind`, `AppRecord`, `.desktop` parser/renderer, validation, escaping, formatting, error types | Any `std.sys.*`, `std.os.*`, or `ui.*` |
| `src/extract.blood` | Format-specific extraction (`.AppImage`, `.deb`, `.tar.*`, `.zip`), executable / `.desktop` / best icon discovery | Direct launcher registration or `ui.*` |
| `src/manager.blood` | Install, list, auto-scan `~/Applications`, rename, update `~/.local/bin` command, set/remove icon, uninstall, `register-self` | `ui.*` calls |
| `src/gui.blood` | Native Blood GUI manager (search, add via picker, scan, rename, edit CLI cmd, change/remove icon, launch, folder, uninstall) | `provide { ui.WindowHost }` |
| `src/main.blood` | Default no-arg GUI launch + optional CLI verbs + sole `provide { std.sys.Host, ui.WindowHost }` root | Manager business logic |

Boundaries are enforced by Blood's `needs {}` capability system, `blood lint`, and `./scripts/check-rules.sh`.

## On-disk layout per installed app

```
~/Applications/<App Name>/
├── .imager.json                    # AppRecord metadata (source of truth for manager)
└── ...extracted app files...
~/.local/bin/<cmd>                  # symlink -> exec_path
~/.local/share/applications/<id>.desktop
~/.local/share/icons/hicolor/{scalable,256x256}/apps/<id>.{svg,png}
```

## Where to put new work

- **New archive format or icon/exec heuristic** → `src/extract.blood` (+ test in `src/imager_tests.blood`).
- **New metadata field or `.desktop` rule** → `src/model.blood` (+ test in `src/imager_tests.blood`).
- **New app lifecycle action** → `src/manager.blood` (+ check in `scripts/verify-imager.sh`).
- **New GUI screen/action** → `src/gui.blood`.
- **New mistake class caught in review** → deterministic check in `scripts/check-rules.sh` + one row in `AGENTS.md`.
