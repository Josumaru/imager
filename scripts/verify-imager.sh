#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.blood/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

BIN="$ROOT/target/imager"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/imager-verify-XXXXXX")"
cleanup() {
  rm -rf "$TMP"
}
trap cleanup EXIT

echo "[verify-imager] doctor"
command -v blood >/dev/null || { echo "missing blood compiler" >&2; exit 1; }
command -v ar >/dev/null || { echo "missing ar (binutils)" >&2; exit 1; }
command -v tar >/dev/null || { echo "missing tar" >&2; exit 1; }
command -v 7z >/dev/null || { echo "missing 7z" >&2; exit 1; }
blood --version

echo "[verify-imager] build"
if [ -z "${BLOOD_CC:-}" ] && [ -x "$HOME/.local/wgpu-native/bin/wgpu-clang" ]; then
  export BLOOD_CC="$HOME/.local/wgpu-native/bin/wgpu-clang"
fi
blood build -o "$BIN"
test -x "$BIN"
if [ -x "$HOME/.local/wgpu-native/bin/wgpu-clang" ]; then
  if strings "$BIN" | grep -q 'built without the wgpu-native v29 renderer'; then
    echo "[verify-imager] FAIL: binary was built without the wgpu-native v29 renderer!" >&2
    exit 1
  fi
fi

echo "[verify-imager] help"
"$BIN" --help | grep -q "Universal Linux App Manager"

SANDBOX_HOME="$TMP/home"
SANDBOX_DATA="$SANDBOX_HOME/.local/share"
SANDBOX_BIN="$SANDBOX_HOME/.local/bin"
SANDBOX_APPS="$SANDBOX_HOME/Applications"
SANDBOX_CONFIG="$SANDBOX_HOME/.config"
mkdir -p "$SANDBOX_HOME" "$SANDBOX_DATA" "$SANDBOX_BIN" "$SANDBOX_APPS" "$SANDBOX_CONFIG"

run_sbx() {
  HOME="$SANDBOX_HOME" XDG_DATA_HOME="$SANDBOX_DATA" XDG_CONFIG_HOME="$SANDBOX_CONFIG" "$BIN" "$@"
}

# --- 1. Build test fixtures: .tar.gz, .deb, .zip ---
echo "[verify-imager] build fixtures (.tar.gz, .deb, .zip)"

# Fixture A: tar.gz wrapping assets/demo-app + .desktop
TAR_SRC="$TMP/tar-src/DemoApp"
mkdir -p "$TAR_SRC"
cp "$ROOT/assets/demo-app/demo-app" "$ROOT/assets/demo-app/icon.svg" "$TAR_SRC/"
chmod +x "$TAR_SRC/demo-app"
cat > "$TAR_SRC/demo.desktop" <<'EOF'
[Desktop Entry]
Type=Application
Name=Demo App
Comment=Sample application bundled with Imager
Exec=demo-app
Icon=icon
Categories=Utility;
EOF
TAR_PKG="$TMP/DemoApp.tar.gz"
tar -czf "$TAR_PKG" -C "$TMP/tar-src" DemoApp

# Updated tar.gz fixture with the same app identity and a changed executable.
TAR_V2_SRC="$TMP/tar-v2-src/DemoApp"
mkdir -p "$TAR_V2_SRC"
cat > "$TAR_V2_SRC/demo-app-v2" <<'EOF'
#!/bin/sh
echo "Hello from Demo App v2"
EOF
chmod +x "$TAR_V2_SRC/demo-app-v2"
cp "$ROOT/assets/demo-app/icon.svg" "$TAR_V2_SRC/icon.svg"
cat > "$TAR_V2_SRC/demo.desktop" <<'EOF'
[Desktop Entry]
Type=Application
Name=Demo App
Comment=Updated sample application bundled with Imager
Exec=demo-app-v2
Icon=icon
Categories=Utility;
X-AppImage-Version=2.0.0
EOF
TAR_PKG_V2="$TMP/DemoApp-v2.tar.gz"
tar -czf "$TAR_PKG_V2" -C "$TMP/tar-v2-src" DemoApp

# Fixture B: minimal valid .deb (debian-binary + control.tar.gz + data.tar.gz)
DEB_WORK="$TMP/deb-work"
mkdir -p "$DEB_WORK/data/usr/bin" "$DEB_WORK/data/usr/share/applications" "$DEB_WORK/data/usr/share/icons/hicolor/scalable/apps" "$DEB_WORK/ctl"
cat > "$DEB_WORK/data/usr/bin/deb-demo" <<'EOF'
#!/bin/sh
echo "Hello from Deb Demo"
EOF
chmod +x "$DEB_WORK/data/usr/bin/deb-demo"
cp "$ROOT/assets/demo-app/icon.svg" "$DEB_WORK/data/usr/share/icons/hicolor/scalable/apps/deb-demo.svg"
cat > "$DEB_WORK/data/usr/share/applications/deb-demo.desktop" <<'EOF'
[Desktop Entry]
Type=Application
Name=Deb Demo
Comment=Sample deb package
Exec=/usr/bin/deb-demo %U
Icon=deb-demo
Categories=Utility;
EOF
printf '2.0\n' > "$DEB_WORK/debian-binary"
printf 'Package: deb-demo\nVersion: 1.2.3\nArchitecture: all\n' > "$DEB_WORK/ctl/control"
tar -czf "$DEB_WORK/control.tar.gz" -C "$DEB_WORK/ctl" control
tar -czf "$DEB_WORK/data.tar.gz" -C "$DEB_WORK/data" usr
DEB_PKG="$TMP/deb-demo_1.2.3_all.deb"
(cd "$DEB_WORK" && ar rcs "$DEB_PKG" debian-binary control.tar.gz data.tar.gz)

# Fixture C: .zip package
ZIP_SRC="$TMP/zip-src/ZipApp"
mkdir -p "$ZIP_SRC"
cat > "$ZIP_SRC/zip-app" <<'EOF'
#!/bin/sh
echo "Hello from Zip App"
EOF
chmod +x "$ZIP_SRC/zip-app"
dd if=/dev/urandom of="$ZIP_SRC/payload.bin" bs=65536 count=16 status=none
ZIP_PKG="$TMP/ZipApp.zip"
(cd "$TMP/zip-src" && 7z a -tzip -bso0 "$ZIP_PKG" ZipApp)

# Fixture D: fake AppImage stub honoring --appimage-extract
APPIMG_PKG="$TMP/StubApp.AppImage"
cat > "$APPIMG_PKG" <<'EOF'
#!/bin/sh
if [ "$1" = "--appimage-extract" ]; then
  mkdir -p squashfs-root
  cat > squashfs-root/AppRun <<'APP'
#!/bin/sh
echo "Hello from Stub AppImage"
APP
  chmod +x squashfs-root/AppRun
  cat > squashfs-root/stub.desktop <<'DESK'
[Desktop Entry]
Type=Application
Name=Stub App
Exec=AppRun
Icon=stub
Categories=Utility;
DESK
  cat > squashfs-root/stub.svg <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg"></svg>
SVG
  exit 0
fi
exit 1
EOF
chmod +x "$APPIMG_PKG"

# --- 2. Install .tar.gz + duplicate rejection + overwrite (both flag orders) ---
echo "[verify-imager] add .tar.gz"
run_sbx add "$TAR_PKG"
test -x "$SANDBOX_APPS/Demo App/demo-app"
test -L "$SANDBOX_BIN/demo-app"
test -f "$SANDBOX_DATA/applications/local.imager.demo-app.desktop"
test -f "$SANDBOX_DATA/icons/hicolor/scalable/apps/local.imager.demo-app.svg"
"$SANDBOX_BIN/demo-app" | grep -q "Hello from Demo App"

echo "[verify-imager] reject duplicate add without --overwrite"
if run_sbx add "$TAR_PKG" >/dev/null 2>&1; then
  echo "[verify-imager] FAIL: duplicate add succeeded without --overwrite!" >&2
  exit 1
fi

echo "[verify-imager] overwrite add (flag before path)"
run_sbx add --overwrite "$TAR_PKG"

# --- 3. Install .deb, .zip, and .AppImage ---
echo "[verify-imager] add .AppImage"
run_sbx add "$APPIMG_PKG"
test -L "$SANDBOX_BIN/stub-app"
"$SANDBOX_BIN/stub-app" | grep -q "Hello from Stub AppImage"
test -f "$SANDBOX_DATA/icons/hicolor/scalable/apps/local.imager.stub-app.svg"
echo "[verify-imager] add .deb"
run_sbx add "$DEB_PKG"
test -L "$SANDBOX_BIN/deb-demo"
test -f "$SANDBOX_DATA/applications/local.imager.deb-demo.desktop"
test -f "$SANDBOX_DATA/icons/hicolor/scalable/apps/local.imager.deb-demo.svg"
"$SANDBOX_BIN/deb-demo" | grep -q "Hello from Deb Demo"

echo "[verify-imager] add .zip"
run_sbx add "$ZIP_PKG"
test -L "$SANDBOX_BIN/zipapp"
"$SANDBOX_BIN/zipapp" | grep -q "Hello from Zip App"

# --- 4. List & JSON output ---
echo "[verify-imager] list & list --json"
run_sbx list | grep -q "Demo App"
run_sbx list | grep -q "Deb Demo"
run_sbx list --json | grep -q '"id":"local.imager.deb-demo"'

# --- 5. Rename, set-cmd, set-icon (with bad-icon guard), remove-icon ---
echo "[verify-imager] rename / set-cmd / icon lifecycle"
run_sbx rename local.imager.demo-app "Super Demo"
grep -q '^Name=Super Demo$' "$SANDBOX_DATA/applications/local.imager.demo-app.desktop"

run_sbx set-cmd local.imager.demo-app sdemo
test -L "$SANDBOX_BIN/sdemo"
test ! -e "$SANDBOX_BIN/demo-app"
"$SANDBOX_BIN/sdemo" | grep -q "Hello from Demo App"

if run_sbx set-icon local.imager.demo-app "$TMP/does-not-exist.png" >/dev/null 2>&1; then
  echo "[verify-imager] FAIL: set-icon succeeded for missing file!" >&2
  exit 1
fi
test -f "$SANDBOX_DATA/icons/hicolor/scalable/apps/local.imager.demo-app.svg"

run_sbx remove-icon local.imager.demo-app
grep -q '^Icon=application-x-executable$' "$SANDBOX_DATA/applications/local.imager.demo-app.desktop"
test ! -e "$SANDBOX_DATA/icons/hicolor/scalable/apps/local.imager.demo-app.svg"

run_sbx set-icon local.imager.demo-app "$ROOT/assets/icon.svg"
test -f "$SANDBOX_DATA/icons/hicolor/scalable/apps/local.imager.demo-app.svg"

# --- 6. Scan update (keeps user settings and detects same-name replacement) ---
echo "[verify-imager] scan update and idempotence"
cp "$TAR_PKG" "$SANDBOX_APPS/DroppedDemo.tar.gz"
run_sbx scan | grep -q "Installed or updated 1"
grep -q '^Name=Super Demo$' "$SANDBOX_DATA/applications/local.imager.demo-app.desktop"
test -L "$SANDBOX_BIN/sdemo"
"$SANDBOX_BIN/sdemo" | grep -q "Hello from Demo App"
cp "$TAR_PKG_V2" "$SANDBOX_APPS/DroppedDemo.tar.gz"
run_sbx scan | grep -q "Installed or updated 1"
grep -q '^Name=Super Demo$' "$SANDBOX_DATA/applications/local.imager.demo-app.desktop"
"$SANDBOX_BIN/sdemo" | grep -q "Hello from Demo App v2"
run_sbx scan | grep -q "Installed or updated 0"
printf 'not a package archive\n' > "$SANDBOX_APPS/DroppedDemo.tar.gz"
run_sbx scan | grep -q "Installed or updated 0"
"$SANDBOX_BIN/sdemo" | grep -q "Hello from Demo App v2"
ZIP_DROP="$SANDBOX_APPS/DroppedZip2.zip"
ZIP_BYTES="$(wc -c < "$ZIP_PKG")"
ZIP_CHUNKS=$(( (ZIP_BYTES + 65535) / 65536 ))
(
  : > "$ZIP_DROP"
  for ((chunk = 0; chunk < ZIP_CHUNKS; chunk++)); do
    dd if="$ZIP_PKG" bs=65536 skip="$chunk" count=1 status=none >> "$ZIP_DROP"
    sleep 0.05
  done
) &
COPY_PID=$!
while [ ! -e "$ZIP_DROP" ]; do sleep 0.01; done
run_sbx uninstall local.imager.zipapp
run_sbx scan --wait | grep -q "Installed or updated 1"
wait "$COPY_PID"
run_sbx scan --wait | grep -q "Installed or updated 0"

echo "[verify-imager] watch-status (inactive in sandbox)"
if WATCH_OUT="$(run_sbx watch-status 2>&1)"; then
  echo "[verify-imager] FAIL: watch-status reported active in clean sandbox!" >&2
  exit 1
fi
printf '%s\n' "$WATCH_OUT" | grep -q "Auto-watch: inactive"

# --- 7. Uninstall ---
echo "[verify-imager] uninstall"
run_sbx uninstall local.imager.demo-app
test ! -e "$SANDBOX_APPS/Demo App"
test ! -e "$SANDBOX_BIN/sdemo"
test ! -e "$SANDBOX_DATA/applications/local.imager.demo-app.desktop"
test ! -e "$SANDBOX_DATA/icons/hicolor/scalable/apps/local.imager.demo-app.svg"
run_sbx uninstall local.imager.deb-demo
run_sbx uninstall local.imager.droppedzip2
run_sbx uninstall local.imager.stub-app

# --- 8. register-self & empty XDG_DATA_HOME guard ---
echo "[verify-imager] register-self & empty XDG_DATA_HOME"
HOME="$SANDBOX_HOME" XDG_DATA_HOME="" "$BIN" register-self
test -f "$SANDBOX_DATA/applications/imager.desktop"
grep -q '^MimeType=.*appimage' "$SANDBOX_DATA/applications/imager.desktop"
test -L "$SANDBOX_BIN/imager"

echo "[verify-imager] PASS (AppImage, tar.gz, deb, zip, flag order, PATH symlink, rename, cmd, icon guard, scan --wait, watch-status, uninstall, register-self, empty XDG_DATA_HOME)"
