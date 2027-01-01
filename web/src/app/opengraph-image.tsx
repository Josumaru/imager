import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Imager — One folder for every Linux app";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function loadFont(filename: string) {
  return readFile(join(process.cwd(), "src/assets/fonts", filename));
}

export default async function OpenGraphImage() {
  const [jakartaData, monoData, caveatData] = await Promise.all([
    loadFont("PlusJakartaSans-ExtraBold.ttf"),
    loadFont("JetBrainsMono-Bold.ttf"),
    loadFont("Caveat-Bold.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 62px",
          backgroundColor: "#d4f458",
          backgroundImage:
            "linear-gradient(to right, rgba(17,18,16,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,18,16,0.065) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#111210",
          fontFamily: "PlusJakarta",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <rect x="2" y="2" width="60" height="60" rx="16" fill="#111210" />
              <rect
                x="19"
                y="10"
                width="24"
                height="24"
                rx="7"
                transform="rotate(10 31 22)"
                fill="#D4F458"
              />
              <path
                d="M13 24C13 20.6863 15.6863 18 19 18H26.8C28.4 18 29.9 18.75 30.85 20.03L32.6 22.37C33.17 23.14 34.07 23.6 35.03 23.6H45C48.3137 23.6 51 26.2863 51 29.6V43C51 47.4183 47.4183 51 43 51H21C16.5817 51 13 47.4183 13 43V24Z"
                fill="#FBFBF8"
              />
              <rect x="24" y="34" width="16" height="4.5" rx="2.25" fill="#111210" />
              <circle cx="43.5" cy="36.25" r="2.75" fill="#FF6B35" />
            </svg>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              Imager
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#111210",
              color: "#d4f458",
              padding: "10px 22px",
              borderRadius: "999px",
              fontFamily: "JetBrainsMono",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            imager.josumaru.dev
          </div>
        </div>

        {/* Center headline + handwritten note */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Caveat",
              fontSize: "40px",
              fontWeight: 700,
              color: "rgba(17,18,16,0.78)",
              transform: "rotate(-2deg)",
              transformOrigin: "left center",
              marginBottom: "6px",
            }}
          >
            no sudo, no FUSE — just drop it in!
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "90px",
              lineHeight: 0.94,
              fontWeight: 800,
              letterSpacing: "-0.05em",
            }}
          >
            <span>One folder for</span>
            <span>every Linux app.</span>
          </div>
        </div>

        {/* Bottom install bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            backgroundColor: "#111210",
            color: "#f4f4ee",
            borderRadius: "22px",
            padding: "20px 28px",
            boxShadow: "0 24px 50px -20px rgba(17,18,16,0.42)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrainsMono",
              fontSize: "21px",
              fontWeight: 700,
              color: "#d4f458",
            }}
          >
            $ curl -fsSL imager.josumaru.dev/install | sh
          </div>

          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              fontFamily: "JetBrainsMono",
              fontSize: "15px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                display: "flex",
                backgroundColor: "#ff6b35",
                color: "#111210",
                padding: "6px 14px",
                borderRadius: "999px",
              }}
            >
              .AppImage
            </div>
            <div
              style={{
                display: "flex",
                backgroundColor: "#2d6bff",
                color: "#ffffff",
                padding: "6px 14px",
                borderRadius: "999px",
              }}
            >
              .deb
            </div>
            <div
              style={{
                display: "flex",
                backgroundColor: "#8ec3a7",
                color: "#111210",
                padding: "6px 14px",
                borderRadius: "999px",
              }}
            >
              .tar.*
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "PlusJakarta",
          data: jakartaData,
          weight: 800,
          style: "normal",
        },
        {
          name: "JetBrainsMono",
          data: monoData,
          weight: 700,
          style: "normal",
        },
        {
          name: "Caveat",
          data: caveatData,
          weight: 700,
          style: "normal",
        },
      ],
    },
  );
}
