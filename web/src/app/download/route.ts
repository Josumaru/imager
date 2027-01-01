import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const url = new URL(request.url);
  const rawArch = (url.searchParams.get("arch") || "x86_64").toLowerCase();
  const arch = rawArch === "arm64" || rawArch === "aarch64" ? "arm64" : "x86_64";

  const x86Url = process.env.IMAGER_LINUX_X86_64_URL;
  const armUrl = process.env.IMAGER_LINUX_ARM64_URL;
  const releaseBase = process.env.IMAGER_RELEASE_BASE_URL?.replace(/\/+$/, "");

  const target =
    arch === "arm64"
      ? armUrl || (releaseBase ? `${releaseBase}/imager-linux-arm64` : undefined)
      : x86Url || (releaseBase ? `${releaseBase}/imager-linux-x86_64` : undefined);

  if (target) {
    return NextResponse.redirect(target, 302);
  }

  return NextResponse.json(
    {
      error: "release_not_configured",
      arch,
      message:
        "No prebuilt binary URL is configured yet. Set IMAGER_LINUX_X86_64_URL / IMAGER_LINUX_ARM64_URL (or IMAGER_RELEASE_BASE_URL) in your deployment environment, or build from source with Blood 0.0.30.",
    },
    { status: 503 },
  );
}
