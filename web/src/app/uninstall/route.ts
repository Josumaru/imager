import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  const script = `#!/bin/sh
# Imager — Uninstaller
# Usage: curl -fsSL https://imager.josumaru.dev/uninstall | sh
set -eu

BIN_PATH="\${IMAGER_INSTALL_DIR:-$HOME/.local/bin}/imager"
LIB_DIR="\${IMAGER_LIB_DIR:-$HOME/.local/lib/imager}"
DATA_HOME="\${XDG_DATA_HOME:-$HOME/.local/share}"
CONFIG_HOME="\${XDG_CONFIG_HOME:-$HOME/.config}"

if [ -t 1 ] && [ -z "\${NO_COLOR:-}" ] && [ "\${TERM:-}" != "dumb" ]; then
  C_BADGE="\\033[1;38;5;233;48;5;208m"
  C_ORANGE="\\033[38;5;208m"
  C_ORANGE_B="\\033[1;38;5;208m"
  C_BOLD="\\033[1m"
  C_DIM="\\033[2m"
  C_RST="\\033[0m"
else
  C_BADGE=""; C_ORANGE=""; C_ORANGE_B=""; C_BOLD=""; C_DIM=""; C_RST=""
fi

printf '\\n  %b IMAGER %b  %bUninstaller%b\\n\\n' "$C_BADGE" "$C_RST" "$C_BOLD" "$C_RST"

if [ -x "$BIN_PATH" ]; then
  if "$BIN_PATH" disable-watch >/dev/null 2>&1; then
    printf '  %b✓%b Disabled systemd Auto-Watch\\n' "$C_ORANGE_B" "$C_RST"
  fi
fi

rm -f "$BIN_PATH"
rm -rf "$LIB_DIR"
rm -f "$DATA_HOME/applications/imager.desktop"
rm -f "$DATA_HOME/icons/hicolor/scalable/apps/imager.svg"
rm -f "$DATA_HOME/bash-completion/completions/imager"
rm -f "$DATA_HOME/zsh/site-functions/_imager"
rm -f "$CONFIG_HOME/fish/completions/imager.fish"

printf '  %b✓%b Removed binary, renderer library, launcher entry, and shell completions\\n' "$C_ORANGE_B" "$C_RST"
printf '  %b·%b %bApps inside ~/Applications were preserved.%b\\n\\n' "$C_ORANGE" "$C_RST" "$C_DIM" "$C_RST"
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
