import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const url = new URL(request.url);
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    `${url.protocol}//${url.host}` ||
    "https://imager.josumaru.dev";

  const script = `#!/bin/sh
# Imager — Universal Linux App Manager Installer
# Usage: curl -fsSL ${origin}/install | sh
# Flags: --no-watch (skip enabling zero-idle systemd --user Auto-Watch)
#        --no-completions (skip installing bash/zsh/fish autocomplete)
set -eu

ORIGIN="\${IMAGER_ORIGIN:-${origin}}"
INSTALL_BIN_DIR="\${IMAGER_INSTALL_DIR:-$HOME/.local/bin}"
INSTALL_LIB_DIR="\${IMAGER_LIB_DIR:-$HOME/.local/lib/imager}"
DATA_HOME="\${XDG_DATA_HOME:-$HOME/.local/share}"
CONFIG_HOME="\${XDG_CONFIG_HOME:-$HOME/.config}"
BIN_PATH="$INSTALL_BIN_DIR/imager"
ENABLE_WATCH=1
WATCH_ENABLED=0
INSTALL_COMPLETIONS=1

# 256-color electric lime palette (auto-disabled for NO_COLOR or non-TTY)
if [ -t 1 ] && [ -z "\${NO_COLOR:-}" ] && [ "\${TERM:-}" != "dumb" ]; then
  C_BADGE="\\033[1;38;5;233;48;5;190m"
  C_LIME="\\033[38;5;190m"
  C_LIME_B="\\033[1;38;5;190m"
  C_BLUE="\\033[38;5;69m"
  C_ORANGE="\\033[38;5;208m"
  C_RED="\\033[1;38;5;203m"
  C_BOLD="\\033[1m"
  C_DIM="\\033[2m"
  C_RST="\\033[0m"
else
  C_BADGE=""; C_LIME=""; C_LIME_B=""; C_BLUE=""; C_ORANGE=""
  C_RED=""; C_BOLD=""; C_DIM=""; C_RST=""
fi

banner() {
  printf '\\n'
  printf '  %b╭──────────────────────────────────────────────────╮%b\\n' "$C_DIM" "$C_RST"
  printf '  %b│%b  %b IMAGER %b  %bUniversal Linux App Manager%b           %b│%b\\n' "$C_DIM" "$C_RST" "$C_BADGE" "$C_RST" "$C_BOLD" "$C_RST" "$C_DIM" "$C_RST"
  printf '  %b│%b  %b~/Applications · ~/.local/bin · 0%% idle watch%b   %b│%b\\n' "$C_DIM" "$C_RST" "$C_DIM" "$C_RST" "$C_DIM" "$C_RST"
  printf '  %b╰──────────────────────────────────────────────────╯%b\\n' "$C_DIM" "$C_RST"
  printf '\\n'
}

step() { printf '  %b[%s]%b %b%s%b\\n' "$C_LIME_B" "$1" "$C_RST" "$C_BOLD" "$2" "$C_RST"; }
ok()   { printf '      %b✓%b %s\\n' "$C_LIME_B" "$C_RST" "$1"; }
warn() { printf '      %b!%b %b%s%b\\n' "$C_ORANGE" "$C_RST" "$C_ORANGE" "$1" "$C_RST"; }
err()  { printf '\\n  %b✗ error:%b %s\\n\\n' "$C_RED" "$C_RST" "$1" >&2; exit 1; }

for arg in "$@"; do
  case "$arg" in
    --watch) ENABLE_WATCH=1 ;;
    --no-watch) ENABLE_WATCH=0 ;;
    --no-completions) INSTALL_COMPLETIONS=0 ;;
    -h|--help)
      banner
      printf '  %bUSAGE%b\\n' "$C_LIME_B" "$C_RST"
      printf '    curl -fsSL %s/install | sh\\n' "$ORIGIN"
      printf '    curl -fsSL %s/install | sh -s -- --no-watch\\n\\n' "$ORIGIN"
      printf '  %bOPTIONS%b\\n' "$C_LIME_B" "$C_RST"
      printf '    %b--no-watch%b         Skip enabling zero-idle systemd --user Auto-Watch\\n' "$C_BLUE" "$C_RST"
      printf '    %b--watch%b            Enable Auto-Watch (default, kept for compatibility)\\n' "$C_BLUE" "$C_RST"
      printf '    %b--no-completions%b   Skip bash/zsh/fish Tab-autocomplete install\\n' "$C_BLUE" "$C_RST"
      printf '    %b-h, --help%b         Show this help\\n\\n' "$C_BLUE" "$C_RST"
      exit 0
      ;;
  esac
done

banner

# Step 1: Detect platform & tools
step "1/4" "Checking system"
OS="$(uname -s)"
if [ "$OS" != "Linux" ]; then
  err "Imager supports Linux only (detected: $OS)."
fi

RAW_ARCH="$(uname -m)"
case "$RAW_ARCH" in
  x86_64|amd64) ARCH="x86_64" ;;
  aarch64|arm64) ARCH="arm64" ;;
  *) err "Unsupported architecture: $RAW_ARCH (supported: x86_64, arm64)." ;;
esac
ok "Detected linux/$ARCH"

command -v tar >/dev/null 2>&1 || warn "'tar' not found — needed to extract archives"
command -v ar  >/dev/null 2>&1 || warn "'ar' (binutils) not found — needed for .deb packages"
if ! command -v 7z >/dev/null 2>&1 && ! command -v unzip >/dev/null 2>&1; then
  warn "Neither '7z' nor 'unzip' found — needed for .zip packages"
fi

# Step 2: Download bundle
WORKDIR="$(mktemp -d)"
trap 'rm -rf "$WORKDIR"' EXIT
PAYLOAD="$WORKDIR/payload"
DOWNLOAD_URL="$ORIGIN/download?arch=$ARCH"

step "2/4" "Downloading Imager (linux/$ARCH)"
if command -v curl >/dev/null 2>&1; then
  HTTP_CODE="$(curl -sSL -w '%{http_code}' -o "$PAYLOAD" "$DOWNLOAD_URL" || true)"
  if [ "$HTTP_CODE" != "200" ]; then
    err "Download failed (HTTP $HTTP_CODE) from $DOWNLOAD_URL. Prebuilt release may not be published yet."
  fi
elif command -v wget >/dev/null 2>&1; then
  wget -qO "$PAYLOAD" "$DOWNLOAD_URL" || err "Download failed from $DOWNLOAD_URL."
else
  err "Either curl or wget is required."
fi

if command -v du >/dev/null 2>&1; then
  DL_SIZE="$(du -h "$PAYLOAD" | awk '{print $1}')"
  ok "Downloaded $DL_SIZE"
fi

# Verify SHA-256 checksum (strict when IMAGER_SHA256 is set; auto-checked if .sha256 exists)
if command -v sha256sum >/dev/null 2>&1; then
  EXPECTED_SHA="\${IMAGER_SHA256:-}"
  if [ -z "$EXPECTED_SHA" ] && command -v curl >/dev/null 2>&1; then
    SHA_FILE="$WORKDIR/payload.sha256"
    SHA_CODE="$(curl -sSL -w '%{http_code}' -o "$SHA_FILE" "$DOWNLOAD_URL&format=sha256" 2>/dev/null || true)"
    if [ "$SHA_CODE" = "200" ]; then
      CAND="$(awk '{print $1}' "$SHA_FILE" | head -n 1)"
      case "$CAND" in
        [0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]*)
          if [ "\${#CAND}" -eq 64 ]; then
            EXPECTED_SHA="$CAND"
          fi
          ;;
      esac
    fi
  fi
  if [ -n "$EXPECTED_SHA" ]; then
    ACTUAL_SHA="$(sha256sum "$PAYLOAD" | awk '{print $1}')"
    if [ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]; then
      err "Checksum mismatch (expected $EXPECTED_SHA, got $ACTUAL_SHA)."
    fi
    ok "Verified SHA-256 checksum"
  fi
fi

# Detect payload kind by magic bytes (gzip .tar.gz vs raw ELF binary)
MAGIC="$(od -An -tx1 -N4 "$PAYLOAD" 2>/dev/null | tr -d ' \\n' || true)"
mkdir -p "$INSTALL_BIN_DIR"

install_bin_atomic() {
  SRC="$1"
  TMP_BIN="$INSTALL_BIN_DIR/.imager.tmp.$$"
  cp "$SRC" "$TMP_BIN"
  chmod +x "$TMP_BIN"
  mv -f "$TMP_BIN" "$BIN_PATH"
}

# Step 3: Install binary (+ bundled libwgpu_native.so when present)
step "3/4" "Installing files"
case "$MAGIC" in
  1f8b*)
    EXTRACT_DIR="$WORKDIR/extract"
    mkdir -p "$EXTRACT_DIR"
    tar -xzf "$PAYLOAD" -C "$EXTRACT_DIR" || err "Failed to extract release archive."
    BUNDLE_ROOT="$(find "$EXTRACT_DIR" -mindepth 1 -maxdepth 1 -type d | head -n 1)"
    [ -n "$BUNDLE_ROOT" ] && [ -f "$BUNDLE_ROOT/bin/imager" ] || err "Invalid release archive layout (missing bin/imager)."

    install_bin_atomic "$BUNDLE_ROOT/bin/imager"
    ok "Binary -> $BIN_PATH"

    if [ -d "$BUNDLE_ROOT/lib/imager" ]; then
      TMP_LIB="$INSTALL_LIB_DIR.tmp.$$"
      rm -rf "$TMP_LIB"
      mkdir -p "$TMP_LIB"
      cp -a "$BUNDLE_ROOT/lib/imager/." "$TMP_LIB/"
      rm -rf "$INSTALL_LIB_DIR"
      mv "$TMP_LIB" "$INSTALL_LIB_DIR"
      ok "Renderer lib -> $INSTALL_LIB_DIR"
    fi

    if [ -f "$BUNDLE_ROOT/share/icons/hicolor/scalable/apps/imager.svg" ]; then
      mkdir -p "$DATA_HOME/icons/hicolor/scalable/apps"
      cp "$BUNDLE_ROOT/share/icons/hicolor/scalable/apps/imager.svg" "$DATA_HOME/icons/hicolor/scalable/apps/imager.svg"
    fi

    if [ "$INSTALL_COMPLETIONS" = "1" ] && [ -d "$BUNDLE_ROOT/share/completions" ]; then
      mkdir -p "$DATA_HOME/bash-completion/completions" "$DATA_HOME/zsh/site-functions" "$CONFIG_HOME/fish/completions"
      [ -f "$BUNDLE_ROOT/share/completions/imager.bash" ] && cp "$BUNDLE_ROOT/share/completions/imager.bash" "$DATA_HOME/bash-completion/completions/imager"
      [ -f "$BUNDLE_ROOT/share/completions/_imager" ] && cp "$BUNDLE_ROOT/share/completions/_imager" "$DATA_HOME/zsh/site-functions/_imager"
      [ -f "$BUNDLE_ROOT/share/completions/imager.fish" ] && cp "$BUNDLE_ROOT/share/completions/imager.fish" "$CONFIG_HOME/fish/completions/imager.fish"
      ok "Tab autocomplete installed (bash / zsh / fish)"
    fi
    ;;
  7f454c46*)
    install_bin_atomic "$PAYLOAD"
    ok "Binary -> $BIN_PATH"
    if [ "$INSTALL_COMPLETIONS" = "1" ]; then
      mkdir -p "$DATA_HOME/bash-completion/completions" "$DATA_HOME/zsh/site-functions" "$CONFIG_HOME/fish/completions"
      "$BIN_PATH" completions bash > "$DATA_HOME/bash-completion/completions/imager" 2>/dev/null || true
      "$BIN_PATH" completions zsh  > "$DATA_HOME/zsh/site-functions/_imager" 2>/dev/null || true
      "$BIN_PATH" completions fish > "$CONFIG_HOME/fish/completions/imager.fish" 2>/dev/null || true
      ok "Tab autocomplete generated (bash / zsh / fish)"
    fi
    ;;
  *)
    err "Downloaded file is not a valid Linux binary or .tar.gz archive (magic: $MAGIC)."
    ;;
esac

# Step 4: Integrate with desktop launcher & Auto-Watch
step "4/4" "Integrating with desktop"
if "$BIN_PATH" register-self >/dev/null 2>&1; then
  ok "Launcher entry registered (Open With -> Imager)"
else
  warn "Could not register launcher entry automatically"
fi

if [ "$ENABLE_WATCH" = "1" ]; then
  if "$BIN_PATH" enable-watch >/dev/null 2>&1; then
    WATCH_ENABLED=1
    ok "Zero-idle Auto-Watch enabled (systemd --user imager-watch.path)"
  else
    warn "Skipped Auto-Watch (systemd --user not active)"
  fi
fi

# Summary
RAW_VER="$("$BIN_PATH" --version 2>/dev/null | head -n 1 | awk '{print $2}' || true)"
VER_LABEL="v\${RAW_VER:-installed} (linux/$ARCH)"
printf '\\n'
printf '  %b╭──────────────────────────────────────────────────╮%b\\n' "$C_LIME" "$C_RST"
printf '  %b│%b  %b✓ Imager is ready!%b  %b%-28s%b%b│%b\\n' "$C_LIME" "$C_RST" "$C_LIME_B" "$C_RST" "$C_DIM" "$VER_LABEL" "$C_RST" "$C_LIME" "$C_RST"
printf '  %b╰──────────────────────────────────────────────────╯%b\\n\\n' "$C_LIME" "$C_RST"
printf '  %bNEXT STEPS%b\\n' "$C_BOLD" "$C_RST"
printf '    %bimager%b                  Open the GUI app manager\\n' "$C_BLUE" "$C_RST"
printf '    %bimager add <file>%b       Install .AppImage, .deb, .tar.*, or .zip\\n' "$C_BLUE" "$C_RST"
if [ "$WATCH_ENABLED" = "1" ]; then
  printf '    %bimager watch-status%b     Check Auto-Watch status (active)\\n' "$C_BLUE" "$C_RST"
else
  printf '    %bimager enable-watch%b     Auto-install drops in ~/Applications\\n' "$C_BLUE" "$C_RST"
fi
printf '    %bimager --help%b           Show colored CLI help\\n' "$C_BLUE" "$C_RST"

case ":$PATH:" in
  *":$INSTALL_BIN_DIR:"*) ;;
  *)
    printf '\\n  %b!%b Add %b%s%b to your PATH:\\n' "$C_ORANGE" "$C_RST" "$C_BOLD" "$INSTALL_BIN_DIR" "$C_RST"
    printf '    %bexport PATH="%s:$PATH"%b\\n' "$C_DIM" "$INSTALL_BIN_DIR" "$C_RST"
    ;;
esac

if [ "$INSTALL_COMPLETIONS" = "1" ]; then
  printf '\\n  %bTab autocomplete:%b restart your shell (zsh fallback: %bsource <(imager completions zsh)%b)\\n' "$C_DIM" "$C_RST" "$C_LIME" "$C_RST"
fi
printf '\\n'
`;

  return new NextResponse(script, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
