#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.blood/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

ARCH="${1:-x86_64}"
WGPU_LIB="${WGPU_NATIVE_LIB:-$HOME/.local/wgpu-native/lib/libwgpu_native.so}"
DIST="$ROOT/dist"
STAGE="$ROOT/target/release-stage/imager-linux-${ARCH}"
ARCHIVE="$DIST/imager-linux-${ARCH}.tar.gz"

echo "[package-release] Building imager (linux/${ARCH})..."
if [ -z "${BLOOD_CC:-}" ] && [ -x "$HOME/.local/wgpu-native/bin/wgpu-clang" ]; then
  export BLOOD_CC="$HOME/.local/wgpu-native/bin/wgpu-clang"
fi
blood build -o "$ROOT/target/imager"

command -v patchelf >/dev/null || { echo "missing patchelf" >&2; exit 1; }
test -f "$WGPU_LIB" || { echo "missing $WGPU_LIB" >&2; exit 1; }

rm -rf "$STAGE"
mkdir -p "$STAGE/bin" "$STAGE/lib/imager" "$STAGE/share/icons/hicolor/scalable/apps" "$STAGE/share/completions" "$DIST"

cp "$ROOT/target/imager" "$STAGE/bin/imager"
chmod +x "$STAGE/bin/imager"
cp "$WGPU_LIB" "$STAGE/lib/imager/libwgpu_native.so"
chmod +x "$STAGE/lib/imager/libwgpu_native.so"
cp "$ROOT/assets/icon.svg" "$STAGE/share/icons/hicolor/scalable/apps/imager.svg"

# Point binary to bundled libwgpu_native.so relative to bin/imager
patchelf --set-rpath '$ORIGIN/../lib/imager' "$STAGE/bin/imager"

# Generate shell completions directly from the built binary
"$STAGE/bin/imager" completions bash > "$STAGE/share/completions/imager.bash"
"$STAGE/bin/imager" completions zsh  > "$STAGE/share/completions/_imager"
"$STAGE/bin/imager" completions fish > "$STAGE/share/completions/imager.fish"

# Verify portable execution (finds bundled libwgpu_native.so cleanly)
echo "[package-release] Verifying RUNPATH and relocated execution..."
readelf -d "$STAGE/bin/imager" | grep -E "RPATH|RUNPATH" | grep -q '\$ORIGIN/../lib/imager'
LD_LIBRARY_PATH="" "$STAGE/bin/imager" --version

echo "[package-release] Packing $ARCHIVE..."
tar -czf "$ARCHIVE" -C "$ROOT/target/release-stage" "imager-linux-${ARCH}"
(cd "$DIST" && sha256sum "imager-linux-${ARCH}.tar.gz" > "imager-linux-${ARCH}.tar.gz.sha256")

ls -lh "$ARCHIVE" "$ARCHIVE.sha256"
cat "$ARCHIVE.sha256"
echo "[package-release] Done. Upload both files to GitHub Releases and set:"
echo "  IMAGER_RELEASE_BASE_URL=https://github.com/Josumaru/imager/releases/latest/download"
