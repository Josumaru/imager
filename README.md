<img src="assets/icon.svg" width="64" height="64" alt="">

# Imager

Universal Linux application manager with a native **[Blood](https://blood-lang.org/)** (`0.0.30`) GUI (`target/imager`).
Install **`.AppImage`**, **`.deb`**, **`.tar.gz`/`.tgz`**, **`.tar.xz`/`.txz`**, **`.tar.zst`/`.tzst`**, **`.tar.bz2`/`.tbz2`**, and **`.zip`** apps with **no `sudo`**, **no FUSE**, and **no distro-specific tools** (`dpkg-deb` / `unsquashfs` not required).

## Features

- **Real Linux formats** — extracts `.AppImage` (`--appimage-extract` with `7z` fallback), `.deb` (`ar` + `tar`), `.tar.*`, and `.zip` (`7z` / `unzip`).
- **Automatic `PATH` + launcher integration** — installs into `~/Applications/<Name>/`, symlinks `~/.local/bin/<cmd>`, copies the real extracted icon into `~/.local/share/icons/hicolor/`, and writes `~/.local/share/applications/<id>.desktop` so **Vicinae**, rofi, GNOME, and KDE pick it up immediately.
- **Native GUI App Manager** — running `imager` with no arguments opens the GUI directly with live SVG/PNG/JPEG icon rendering, search, **+ Add App…** (via `zenity` or `kdialog`), **Scan** `~/Applications/`, **Rename**, **Update Cmd**, **Change Icon…**, **Remove Icon**, detached **Launch App**, **Open Folder**, and **Uninstall**.
- **Safe defaults** — validates app/command/category names, rejects traversal, installs new icons before deleting old ones, checks symlink targets before removal, and keeps `scan` idempotent while preserving custom names, commands, and icons during updates.
- **Optional CLI** — script every action (`add`, `scan`, `list`, `rename`, `set-cmd`, `set-icon`, `remove-icon`, `uninstall`, `register-self`).

> **Note on OS drag-and-drop:** Blood `0.0.30`'s Linux event enum stops at `EV_KEY_UP` (`CAP_FILE_DROP` is not yet emitted as a host event), so use **`+ Add App…`**, enable **`Auto-Watch`** (`imager enable-watch` — a zero-idle `systemd --user` `.path` unit that installs new apps and updates an installed app when its package is dropped into `~/Applications/`), or run **`register-self`** to enable right-click **Open With → Imager**.

## Quick Start

Make sure Blood `0.0.30` is installed (`~/.blood/bin/blood`). On Linux, opening the native GPU window also requires `wgpu-native` v29 (installed locally at `~/.local/wgpu-native` with `BLOOD_CC="$HOME/.local/wgpu-native/bin/wgpu-clang"` if not in system search paths; `verify-imager.sh` picks it up automatically):

```bash
export PATH="$HOME/.blood/bin:$PATH"
export BLOOD_CC="$HOME/.local/wgpu-native/bin/wgpu-clang" # when using ~/.local/wgpu-native

# Static rules, typecheck, and unit/integration tests
./scripts/check-rules.sh

# Full sandboxed E2E verification (builds target/imager with wgpu-native and tests .AppImage, .tar.gz, .deb, .zip)
./scripts/verify-imager.sh

# Open the GUI App Manager
./target/imager

# Optional: add Imager to your launcher, ~/.local/bin/imager, and Open With menu
./target/imager register-self
```

## CLI Commands

| Command | Description |
|---|---|
| `imager` / `imager gui` | Open the native GUI App Manager |
| `imager <FILE>` | Install a supported file and open the GUI |
| `add <FILE> [--overwrite]` | Install into `~/Applications`, `~/.local/bin`, and launcher |
| `scan [--wait] [--notify]` | Install new apps or update matching installed apps from supported packages in `~/Applications` (idempotent; `--wait` waits for growing copies, `--notify` sends desktop notification) |
| `enable-watch` | Enable zero-idle `systemd --user` `.path` auto-install/update for `~/Applications` |
| `disable-watch` | Disable and remove `imager-watch.path` and `imager-watch.service` |
| `watch-status` | Show whether realtime auto-watch is active |
| `list [--json]` | List installed apps with command name, format, and size |
| `rename <ID\|NAME> <NEW_NAME>` | Rename the app in the launcher `.desktop` entry |
| `set-cmd <ID\|NAME> <CMD>` | Update the `~/.local/bin/<cmd>` symlink |
| `set-icon <ID\|NAME> <ICON>` | Set a custom `.svg`, `.png`, `.ico`, or `.jpg` icon |
| `remove-icon <ID\|NAME>` | Remove the custom icon and reset to the default system icon |
| `uninstall <ID\|NAME>` | Remove app folder, `PATH` symlink, `.desktop` entry, and icon |
| `register-self` | Register Imager in launcher, `~/.local/bin/imager`, and `MimeType=` handlers |

## Project Docs

- [AGENTS.md](AGENTS.md) — delegation table & Slop-to-Gold rule table (every rule paired with its enforcer)
- [docs/architecture.md](docs/architecture.md) — module boundaries & on-disk layout
- [docs/plan.md](docs/plan.md) — single source of truth for plan, progress, and todo
- [.agents/skills/verify-imager/SKILL.md](.agents/skills/verify-imager/SKILL.md) — runtime verification skill & feature map

Created in [T3 Code](https://t3.codes).
