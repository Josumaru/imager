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
# Flags: pass --watch to enable zero-idle systemd --user auto-watch
set -eu

ORIGIN="\${IMAGER_ORIGIN:-${origin}}"
INSTALL_DIR="\${IMAGER_INSTALL_DIR:-$HOME/.local/bin}"
BIN_PATH="$INSTALL_DIR/imager"
ENABLE_WATCH=0

for arg in "$@"; do
  case "$arg" in
    --watch) ENABLE_WATCH=1 ;;
    -h|--help)
      printf '%s\\n' "Imager installer" "Usage: curl -fsSL $ORIGIN/install | sh" "Options: --watch (enable systemd --user Auto-Watch)"
      exit 0
      ;;
  esac
done

say() { printf '\\033[1;37mimager\\033[0m  %s\\n' "$1"; }
err() { printf '\\033[1;31mimager\\033[0m  %s\\n' "$1" >&2; exit 1; }

OS="$(uname -s)"
if [ "$OS" != "Linux" ]; then
  err "Imager supports Linux only (detected: $OS)."
fi

RAW_ARCH="$(uname -m)"
case "$RAW_ARCH" in
  x86_64|amd64) ARCH="x86_64" ;;
  aarch64|arm64) ARCH="arm64" ;;
  *) err "Unsupported architecture: $RAW_ARCH (supported: x86_64, arm64)" ;;
esac

mkdir -p "$INSTALL_DIR"
TMP="$(mktemp)"
trap 'rm -f "$TMP"' EXIT

DOWNLOAD_URL="$ORIGIN/download?arch=$ARCH"
say "Downloading Imager for linux/$ARCH..."

if command -v curl >/dev/null 2>&1; then
  HTTP_CODE="$(curl -sSL -w '%{http_code}' -o "$TMP" "$DOWNLOAD_URL" || true)"
  if [ "$HTTP_CODE" != "200" ]; then
    rm -f "$TMP"
    err "Download failed (HTTP $HTTP_CODE). Release binary may not be published yet at $DOWNLOAD_URL."
  fi
elif command -v wget >/dev/null 2>&1; then
  wget -qO "$TMP" "$DOWNLOAD_URL" || err "Download failed from $DOWNLOAD_URL."
else
  err "Either curl or wget is required."
fi

chmod +x "$TMP"
mv -f "$TMP" "$BIN_PATH"
say "Installed binary to $BIN_PATH"

# Register Imager in ~/.local/share/applications for launcher & Open With support
if "$BIN_PATH" register-self >/dev/null 2>&1; then
  say "Registered Imager in application launcher"
fi

if [ "$ENABLE_WATCH" = "1" ]; then
  if "$BIN_PATH" enable-watch >/dev/null 2>&1; then
    say "Enabled zero-idle systemd --user Auto-Watch for ~/Applications"
  else
    say "Skipped Auto-Watch (systemd --user not active)"
  fi
fi

case ":$PATH:" in
  *":$INSTALL_DIR:"*)
    say "Ready. Run 'imager' to open the app manager."
    ;;
  *)
    say "Note: add $INSTALL_DIR to your PATH, e.g.:"
    printf '  export PATH="%s:$PATH"\\n' "$INSTALL_DIR"
    ;;
esac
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
