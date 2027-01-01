import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const url = new URL(request.url);
  const rawArch = (url.searchParams.get("arch") || "x86_64").toLowerCase();
  const arch = rawArch === "arm64" || rawArch === "aarch64" ? "arm64" : "x86_64";
  const format = (url.searchParams.get("format") || "tar.gz").toLowerCase();

  const x86Url = process.env.IMAGER_LINUX_X86_64_URL;
  const armUrl = process.env.IMAGER_LINUX_ARM64_URL;
  const releaseBase = process.env.IMAGER_RELEASE_BASE_URL?.replace(/\/+$/, "");

  const baseTarget =
    arch === "arm64"
      ? armUrl || (releaseBase ? `${releaseBase}/imager-linux-arm64.tar.gz` : undefined)
      : x86Url || (releaseBase ? `${releaseBase}/imager-linux-x86_64.tar.gz` : undefined);

  const target =
    baseTarget && format === "sha256"
      ? `${baseTarget}.sha256`
      : baseTarget;

  if (target) {
    return NextResponse.redirect(target, 302);
  }

  return NextResponse.json(
    {
      error: "release_not_configured",
      arch,
      message:
        "No prebuilt release URL is configured yet. Run ./scripts/package-release.sh, upload dist/imager-linux-x86_64.tar.gz (+ .sha256) to GitHub Releases, and set IMAGER_RELEASE_BASE_URL (or IMAGER_LINUX_X86_64_URL) in your deployment environment.",
    },
    { status: 503 },
  );
}
