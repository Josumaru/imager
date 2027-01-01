import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  const script = `#!/bin/sh
# Imager — Uninstaller
# Usage: curl -fsSL https://imager.josumaru.dev/uninstall | sh
set -eu

BIN_PATH="\${IMAGER_INSTALL_DIR:-$HOME/.local/bin}/imager"
DATA_HOME="\${XDG_DATA_HOME:-$HOME/.local/share}"

if [ -x "$BIN_PATH" ]; then
  "$BIN_PATH" disable-watch >/dev/null 2>&1 || true
fi

rm -f "$BIN_PATH"
rm -f "$DATA_HOME/applications/imager.desktop"
rm -f "$DATA_HOME/icons/hicolor/scalable/apps/imager.svg"

printf '%s\\n' "Imager removed. Apps already installed inside ~/Applications were preserved."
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
