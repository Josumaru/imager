import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jakarta = localFont({
  src: "../assets/fonts/PlusJakartaSans-Variable.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = localFont({
  src: "../assets/fonts/Caveat-Variable.woff2",
  weight: "500 700",
  style: "normal",
  variable: "--font-caveat",
  display: "swap",
});

const jetbrains = localFont({
  src: "../assets/fonts/JetBrainsMono-Variable.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Imager — One folder for every Linux app",
  description:
    "Install .AppImage, .deb, .tar.*, and .zip packages into ~/Applications with automatic PATH symlinks, real launcher icons, and zero-idle systemd auto-watch.",
  metadataBase: new URL("https://imager.josumaru.dev"),
  applicationName: "Imager",
  keywords: [
    "Linux app manager",
    "AppImage installer",
    "deb extractor",
    "~/Applications",
    "PATH symlink",
    "Vicinae",
    "systemd path",
    "Blood",
    "wgpu-native",
  ],
  authors: [{ name: "josumaru", url: "https://imager.josumaru.dev" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Imager — One folder for every Linux app",
    description:
      "Drop any Linux package into ~/Applications. Imager unpacks it without sudo or FUSE, wires ~/.local/bin, and registers its real icon in your launcher.",
    url: "https://imager.josumaru.dev",
    siteName: "Imager",
    locale: "en_US",
    alternateLocale: ["id_ID", "ja_JP"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Imager — One folder for every Linux app",
    description:
      "Drop an AppImage, .deb, or archive once. Imager handles ~/Applications, ~/.local/bin, and real launcher icons with 0% idle auto-watch.",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f100e" },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('imager-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${caveat.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
