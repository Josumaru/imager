#!/usr/bin/env bash
set -euo pipefail

export PATH="$HOME/.blood/bin:$PATH"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

FAIL=0
err() {
  echo "[check-rules] FAIL: $1" >&2
  echo "              FIX:  $2" >&2
  FAIL=1
}

# 1. No Rust leftovers
for legacy in Cargo.toml Cargo.lock crates; do
  if [ -e "$legacy" ]; then
    err "Legacy Rust artifact exists: $legacy" "Delete it; Imager is built with Blood 0.0.30 (see package.blood)."
  fi
done

# 2. No removed .imgpkg leftovers in src/ or assets/
for legacy in src/format.blood src/pack.blood src/install.blood assets/mime/application-x-imager-package.xml assets/mime/imager-gui.desktop.in; do
  if [ -e "$legacy" ]; then
    err "Removed .imgpkg artifact exists: $legacy" "Imager supports real Linux formats (.AppImage, .deb, .tar.*, .zip) via src/{model,extract,manager,gui,main}.blood."
  fi
done

# 3. No `import ` statements in Blood source files
if grep -rnE '^\s*import\s+' src/*.blood >/dev/null 2>&1; then
  grep -rnE '^\s*import\s+' src/*.blood >&2
  err "Blood does not support 'import' statements." "Use full qualified paths (e.g. std.path.join) and declare deps in package.blood."
fi

# 4. src/model.blood must stay pure (no I/O or UI effects)
if grep -nE 'std\.sys\.|std\.os\.|\bui\.' src/model.blood >/dev/null 2>&1; then
  grep -nE 'std\.sys\.|std\.os\.|\bui\.' src/model.blood >&2
  err "src/model.blood must stay pure." "Move I/O into src/extract.blood or src/manager.blood and UI into src/gui.blood."
fi

# 5. Only src/main.blood may provide ui.WindowHost
if grep -rnE 'provide\s*\{[^}]*ui\.WindowHost' src/*.blood | grep -v '^src/main\.blood:' >/dev/null 2>&1; then
  grep -rnE 'provide\s*\{[^}]*ui\.WindowHost' src/*.blood | grep -v '^src/main\.blood:' >&2
  err "Only src/main.blood may provide ui.WindowHost." "Declare 'needs { ui.WindowHost }' on helpers and provide it once in main()."
fi

# 6. Banned stale UI APIs that previously broke builds
if grep -rnE '\bui\.Border\b|\.text_styled\(' src/*.blood >/dev/null 2>&1; then
  grep -rnE '\bui\.Border\b|\.text_styled\(' src/*.blood >&2
  err "Removed/non-existent Blood UI API used." "Use Style { border: .Some(color), border_w: w } and v.label_styled(text, style)."
fi

# 7. No doc/asset drift back to Rust/GTK4 or removed .imgpkg format
if grep -rniE '\bcargo\b|gtk4|libadwaita|imgpkg|imgrpkg' README.md docs/architecture.md assets/ >/dev/null 2>&1; then
  grep -rniE '\bcargo\b|gtk4|libadwaita|imgpkg|imgrpkg' README.md docs/architecture.md assets/ >&2
  err "Docs or assets mention removed Rust/GTK4/.imgpkg stack." "Update to Blood 0.0.30 and real Linux formats (.AppImage, .deb, .tar.*, .zip)."
fi

# 8. No hardcoded /home/ paths in src/ or assets/
if grep -rn '/home/' src/ assets/ >/dev/null 2>&1; then
  grep -rn '/home/' src/ assets/ >&2
  err "Hardcoded /home/ path found." "Resolve HOME / XDG_DATA_HOME via std.sys.Env.var."
fi

if [ "$FAIL" -ne 0 ]; then
  exit 1
fi

# 9. Compiler check & tests (layer 2 static + behavioral)
if ! command -v blood >/dev/null 2>&1; then
  err "blood compiler not found on PATH." "Install from https://blood-lang.org/ and add ~/.blood/bin to PATH."
  exit 1
fi

blood check
blood test

echo "[check-rules] PASS"
