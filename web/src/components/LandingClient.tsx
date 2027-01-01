"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sun, Moon, Copy, Check, Menu, X, Terminal, ArrowUpRight, ArrowUp } from "lucide-react";
import { COPY, LOCALE_LABELS, type Locale } from "@/lib/i18n";
import { ImagerMark } from "./ImagerMark";
import { Preloader } from "./Preloader";
import { SmoothScroll } from "./SmoothScroll";
import { InteractiveStage } from "./InteractiveStage";
import { DesktopPreview } from "./DesktopPreview";
import { AutoWatchVisual } from "./AutoWatchVisual";
import { HeroMotionScene } from "./HeroMotionScene";
import { BundleTreeVisual } from "./BundleTreeVisual";
import { LauncherMotionVisual } from "./LauncherMotionVisual";
import { FormatPipelineVisual } from "./FormatPipelineVisual";
import { IconGridMotion } from "./IconGridMotion";
import { ClosingMotionBackdrop } from "./ClosingMotionBackdrop";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.22, 1, 0.36, 1] as const;
const LOCALES: Locale[] = ["en", "id", "ja"];
const INSTALL_CMD = "curl -fsSL https://imager.josumaru.dev/install | sh";
const WATCH_CMD = "curl -fsSL https://imager.josumaru.dev/install | sh -s -- --watch";
const DOWNLOAD_CMD = "curl -fsSL https://imager.josumaru.dev/download -o imager-linux-x86_64.tar.gz";
const UNINSTALL_CMD = "curl -fsSL https://imager.josumaru.dev/uninstall | sh";
const GITHUB_PROFILE_URL = "https://github.com/Josumaru";
const GITHUB_REPO_URL = "https://github.com/Josumaru/imager";
const SOURCE_CMD = "git clone https://github.com/Josumaru/imager && cd imager && ./scripts/verify-imager.sh";

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

type InstallTab = "curl" | "watch" | "manual";

interface ViewTransitionLike {
  ready: Promise<void>;
}
type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => ViewTransitionLike;
};

const FORMAT_COLORS = [
  { bg: "#FF6B35", ink: "#111210", tilt: -3.2, border: "rgba(17,18,16,0.12)" },
  { bg: "#2D6BFF", ink: "#FFFFFF", tilt: 2.2, border: "rgba(17,18,16,0.12)" },
  { bg: "#D4F458", ink: "#111210", tilt: -1.8, border: "rgba(17,18,16,0.12)" },
  { bg: "#8EC3A7", ink: "#111210", tilt: 3.0, border: "rgba(17,18,16,0.12)" },
  { bg: "#EFE8DC", ink: "#111210", tilt: -2.4, border: "rgba(17,18,16,0.14)" },
  { bg: "#171815", ink: "#F4F4EE", tilt: 1.9, border: "rgba(244,244,238,0.18)" },
];

const TECH_ACCENTS = [
  { bg: "#FF6B35", ink: "#111210" },
  { bg: "#2D6BFF", ink: "#FFFFFF" },
  { bg: "#D4F458", ink: "#111210" },
  { bg: "#8EC3A7", ink: "#111210" },
  { bg: "#EFE8DC", ink: "#111210" },
  { bg: "#171815", ink: "#F4F4EE" },
];

const RIBBON_ITEMS = [
  "~/Applications",
  "~/.local/bin",
  ".AppImage",
  ".deb",
  ".tar.xz",
  ".zip",
  "No sudo",
  "No FUSE",
  "0% idle CPU",
  "Blood 0.0.30",
  "wgpu-native",
  "systemd .path",
];

export function LandingClient() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroCopied, setHeroCopied] = useState(false);
  const [tabCopied, setTabCopied] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [installTab, setInstallTab] = useState<InstallTab>("curl");
  const [ready, setReady] = useState(false);
  const [lifted, setLifted] = useState(false);

  const copy = COPY[locale];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handlePreloaderLift = useCallback(() => {
    setLifted(true);
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("imager-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.classList.toggle("dark", savedTheme === "dark");
      }
      const savedLocale = localStorage.getItem("imager-locale");
      if (savedLocale === "en" || savedLocale === "id" || savedLocale === "ja") {
        setLocale(savedLocale);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.meta.title;
    try {
      localStorage.setItem("imager-locale", locale);
    } catch {
      // ignore
    }
  }, [locale, copy.meta.title]);

  // GSAP ScrollTrigger choreography (run once on mount so preloader completion doesn't restart orbits)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Gentle continuous orbit float on hero geometric tiles
      gsap.to(".hero-orbit-a", {
        y: -10,
        rotation: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-orbit-b", {
        y: 12,
        rotation: 8,
        duration: 3.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-orbit-c", {
        y: -8,
        rotation: 5,
        duration: 3.0,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scroll-scrubbed parallax spread on hero floating pills
      gsap.to(".hero-orbit-a", {
        yPercent: -60,
        xPercent: -24,
        rotation: -16,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      gsap.to(".hero-orbit-b", {
        yPercent: -45,
        xPercent: 22,
        rotation: 20,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
      gsap.to(".hero-orbit-c", {
        yPercent: -75,
        xPercent: 18,
        rotation: -14,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      // Scroll-linked horizontal kinetic ribbon
      gsap.to(".kinetic-ribbon-track", {
        xPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ".kinetic-ribbon",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Scroll-scrubbed subtle scale/tilt on framed hero showcase
      gsap.fromTo(
        ".hero-frame-wrap",
        { scale: 0.955, y: 24 },
        {
          scale: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".hero-frame-wrap",
            start: "top 95%",
            end: "top 35%",
            scrub: 0.7,
          },
        },
      );

      // Loopsii-style section frame zoom-in transitions
      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 42, scale: 0.975, opacity: 0.15 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      // Card-stack entrance across editorial story cards
      gsap.utils.toArray<HTMLElement>(".stack-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 46, scale: 0.97, rotation: i % 2 === 0 ? -1.2 : 1.2 },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      // Tech cards stagger reveal
      gsap.fromTo(
        ".tech-card",
        { y: 34, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".tech-grid",
            start: "top 88%",
            once: true,
          },
        },
      );

      // Arc format cards settle into their playful tilt angles on scroll
      gsap.utils.toArray<HTMLElement>(".arc-card").forEach((card, idx) => {
        const tilt = FORMAT_COLORS[idx % FORMAT_COLORS.length].tilt;
        gsap.fromTo(
          card,
          { y: 36, rotation: tilt * 2.2 },
          {
            y: 0,
            rotation: tilt,
            duration: 0.8,
            delay: idx * 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".arc-grid",
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      // Closing word-rise animation
      gsap.fromTo(
        ".closing-rise",
        { y: 36, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".closing-band",
            start: "top 92%",
            once: true,
          },
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Crisp hero stagger entrance right as the preloader curtain begins lifting
  useEffect(() => {
    if (!lifted) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-stagger",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.075,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, [lifted]);

  const toggleTheme = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const next = theme === "light" ? "dark" : "light";
      const apply = () => {
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
        try {
          localStorage.setItem("imager-theme", next);
        } catch {
          // ignore
        }
      };

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const doc = document as DocumentWithVT;

      if (!doc.startViewTransition || prefersReduced) {
        apply();
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = doc.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 540,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // view transition aborted
        });
    },
    [theme],
  );

  const copyText = async (text: string, which: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    if (which === "hero") {
      setHeroCopied(true);
      window.setTimeout(() => setHeroCopied(false), 1800);
    } else if (which === "tab") {
      setTabCopied(true);
      window.setTimeout(() => setTabCopied(false), 1800);
    } else {
      setCopiedCmd(which);
      window.setTimeout(() => setCopiedCmd((prev) => (prev === which ? null : prev)), 1800);
    }
  };

  const activeCmd =
    installTab === "curl"
      ? INSTALL_CMD
      : installTab === "watch"
        ? WATCH_CMD
        : SOURCE_CMD;
  const activeHint =
    installTab === "curl"
      ? copy.installSection.curlHint
      : installTab === "watch"
        ? copy.installSection.watchHint
        : copy.installSection.manualHint;

  const navLinks = [
    { href: "#overview", label: copy.nav.overview },
    { href: "#workflow", label: copy.nav.workflow },
    { href: "#autowatch", label: copy.nav.autowatch },
    { href: "#tech", label: copy.nav.tech },
    { href: "#formats", label: copy.nav.formats },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <Preloader onLift={handlePreloaderLift} onDone={handlePreloaderDone} />

      {/* Crisp scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%", backgroundColor: "var(--lime)" }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[3px]"
      />

      <div ref={pageRef} className="relative min-h-screen overflow-x-hidden">
        {/* Floating Pill Navigation Bar (Loopsii signature!) */}
        <header className="pointer-events-none fixed top-4 right-0 left-0 z-50 flex justify-center px-4">
          <div
            className="pill-nav-shadow pointer-events-auto flex h-13 w-full max-w-[920px] items-center justify-between rounded-full border px-3 pl-4 rule"
            style={{
              backgroundColor: "color-mix(in srgb, var(--surface) 88%, transparent)",
              backdropFilter: "blur(14px)",
            }}
          >
            <a
              href="#"
              className="flex shrink-0 items-center gap-2 text-[15px] font-extrabold tracking-[-0.03em]"
              style={{ color: "var(--ink)" }}
            >
              <ImagerMark size={24} />
              <span>Imager</span>
            </a>

            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13px] font-medium transition-opacity duration-150 hover:opacity-55"
                  style={{ color: "var(--ink-2)" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5">
              {/* Language pill toggle */}
              <div
                className="flex items-center rounded-full border p-0.5 rule"
                style={{ backgroundColor: "var(--surface-2)" }}
                role="group"
                aria-label="Language"
              >
                {LOCALES.map((loc) => {
                  const active = locale === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setLocale(loc)}
                      className="relative cursor-pointer rounded-full px-2.5 py-1 font-mono-tech text-[11px] font-medium transition-colors"
                      style={{ color: active ? "var(--ink)" : "var(--ink-3)" }}
                    >
                      {active && (
                        <motion.span
                          layoutId="loopsii-locale"
                          transition={{ duration: 0.24, ease: EASE }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: "var(--surface)" }}
                        />
                      )}
                      <span className="relative z-10">{LOCALE_LABELS[loc]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Theme Switch (View Transitions circular wipe!) */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "light" ? copy.nav.darkLabel : copy.nav.lightLabel}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--surface-2)]"
                style={{ color: "var(--ink)" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === "light" ? (
                    <motion.span
                      key="moon"
                      initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.2, ease: EASE }}
                    >
                      <Moon className="h-4 w-4" strokeWidth={1.75} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="sun"
                      initial={{ rotate: 45, opacity: 0, scale: 0.7 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={{ rotate: -45, opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.2, ease: EASE }}
                    >
                      <Sun className="h-4 w-4" strokeWidth={1.75} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <a
                href="#install"
                className="hidden h-9 items-center justify-center rounded-full px-4 text-[13px] font-bold transition-transform hover:scale-[1.03] active:scale-[0.97] sm:inline-flex"
                style={{ backgroundColor: "var(--lime)", color: "var(--lime-ink)" }}
              >
                {copy.nav.install}
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Menu"
                aria-expanded={menuOpen}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full md:hidden"
                style={{ color: "var(--ink)" }}
              >
                {menuOpen ? <X className="h-4 w-4" strokeWidth={1.75} /> : <Menu className="h-4 w-4" strokeWidth={1.75} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="pill-nav-shadow pointer-events-auto absolute top-16 right-4 left-4 rounded-[22px] border p-4 md:hidden rule"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="rounded-[12px] px-3 py-2.5 text-[15px] font-semibold hover:bg-[var(--surface-2)]"
                      style={{ color: "var(--ink)" }}
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#install"
                    onClick={() => setMenuOpen(false)}
                    className="mt-2 inline-flex h-11 items-center justify-center rounded-full text-[14px] font-bold"
                    style={{ backgroundColor: "var(--lime)", color: "var(--lime-ink)" }}
                  >
                    {copy.nav.install}
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* HERO — Playful Orbiting Shapes + Bold Grotesk + Live Motion Pipeline */}
          <section className="hero-section relative mx-auto max-w-[1280px] px-5 pt-28 pb-14 sm:px-8 sm:pt-34 sm:pb-20">
            {/* Orbiting geometric shapes on desktop */}
            <div
              className="hero-orbit-a pointer-events-none absolute top-28 left-8 hidden -rotate-6 items-center justify-center rounded-[18px] px-4 py-2.5 font-mono-tech text-[12px] font-bold text-[#111210] shadow-sm lg:flex"
              style={{ backgroundColor: "var(--orange)" }}
            >
              .AppImage
            </div>
            <div
              className="hero-orbit-b pointer-events-none absolute top-32 right-10 hidden h-20 w-20 rotate-12 flex-col items-center justify-center rounded-full font-mono-tech text-[12px] font-bold text-white shadow-sm lg:flex"
              style={{ backgroundColor: "var(--blue)" }}
            >
              .deb
            </div>
            <div
              className="hero-orbit-c pointer-events-none absolute top-64 right-20 hidden -rotate-3 items-center justify-center rounded-[14px] px-3.5 py-2 font-mono-tech text-[11px] font-bold text-[#111210] shadow-sm lg:flex"
              style={{ backgroundColor: "var(--sage)" }}
            >
              .tar.xz
            </div>
            <div
              className="hero-orbit-b pointer-events-none absolute top-60 left-16 hidden h-12 w-12 rotate-12 items-center justify-center rounded-[14px] border-2 border-[#111210] font-mono-tech text-[11px] font-bold text-[#111210] lg:flex"
              style={{ backgroundColor: "var(--lime)" }}
            >
              0%
            </div>

            <div className="relative mx-auto max-w-4xl text-center">
              <div className="hero-stagger mb-5 inline-flex items-center gap-2.5">
                <ImagerMark size={40} animated />
                <span
                  className="font-hand -rotate-3 text-[24px] font-semibold sm:text-[28px]"
                  style={{ color: "var(--orange)" }}
                >
                  {copy.hand.heroNote}
                </span>
              </div>

              <h1
                className="hero-stagger text-[44px] leading-[0.98] font-extrabold tracking-[-0.045em] sm:text-[72px] lg:text-[84px]"
                style={{ color: "var(--ink)" }}
              >
                {copy.hero.headline}
              </h1>

              <p
                className="hero-stagger mx-auto mt-6 max-w-2xl text-[16px] leading-[1.65] font-medium sm:text-[18px]"
                style={{ color: "var(--ink-2)" }}
              >
                {copy.hero.subline}
              </p>

              <div className="hero-stagger mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => copyText(INSTALL_CMD, "hero")}
                  className="inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 text-[15px] font-bold transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] sm:w-auto"
                  style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}
                >
                  {heroCopied ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.2} />
                      {copy.hero.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.9} />
                      {copy.hero.primaryCta}
                    </>
                  )}
                </button>

                <a
                  href="#workflow"
                  className="inline-flex h-13 w-full items-center justify-center rounded-full border-2 px-7 text-[15px] font-bold transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] sm:w-auto"
                  style={{
                    backgroundColor: "var(--lime)",
                    color: "var(--lime-ink)",
                    borderColor: "#111210",
                  }}
                >
                  {copy.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Color-block framed Interactive Hero Motion Scene */}
            <div className="hero-frame-wrap mx-auto mt-12 max-w-[1160px] sm:mt-14">
              <div
                className="relative overflow-hidden rounded-[28px] p-3 sm:rounded-[36px] sm:p-5"
                style={{ backgroundColor: "var(--lime)" }}
              >
                <HeroMotionScene />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-[#111210]">
                  <span className="truncate font-mono-tech text-[11px] font-medium sm:text-[12px]">
                    curl -fsSL https://imager.josumaru.dev/install | sh
                  </span>
                  <span className="font-hand text-[22px] font-semibold">
                    {copy.hand.dropHint} ↗
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Compact spec strip with color dots */}
          <section className="mx-auto max-w-[1280px] px-5 pb-12 sm:px-8 sm:pb-16">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {copy.specs.map((spec, idx) => {
                const dotColor = ["var(--orange)", "var(--blue)", "var(--sage)", "var(--lime)"][idx % 4];
                return (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-2 rounded-[20px] border p-5 rule"
                    style={{ backgroundColor: "var(--surface)" }}
                  >
                    <div className="flex items-center gap-2 text-[12px] font-semibold" style={{ color: "var(--ink-3)" }}>
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dotColor }} />
                      {spec.label}
                    </div>
                    <div className="text-[14px] font-bold" style={{ color: "var(--ink)" }}>
                      {spec.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Scroll-linked kinetic ribbon divider */}
          <div className="kinetic-ribbon my-6 overflow-hidden py-4">
            <div
              className="-mx-6 -rotate-1 border-y py-3.5 rule"
              style={{ backgroundColor: "var(--ribbon-bg)", color: "var(--ribbon-ink)" }}
            >
              <div className="kinetic-ribbon-track flex w-max items-center gap-8 whitespace-nowrap font-mono-tech text-[13px] font-bold tracking-[0.02em]">
                {[...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
                  <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                    <span>{item}</span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: ["#d4f458", "#ff6b35", "#2d6bff", "#8ec3a7"][idx % 4],
                      }}
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* OVERVIEW — Card-Stack Editorial Showcase framed in bold Loopsii color blocks */}
          <section id="overview" className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-20">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-hand text-[26px] font-semibold" style={{ color: "var(--blue)" }}>
                  {copy.hand.bundleNote}
                </span>
                <h2
                  className="mt-1 text-[34px] leading-[1.04] font-extrabold tracking-[-0.04em] sm:text-[52px]"
                  style={{ color: "var(--ink)" }}
                >
                  {copy.bundle.heading}
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-[1.65]" style={{ color: "var(--ink-2)" }}>
                {copy.bundle.lead}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Story Card 1: Sand block + Interactive Bundle Tree Visual */}
              <div
                className="stack-card flex flex-col justify-between overflow-hidden rounded-[28px] p-4 sm:p-6 lg:col-span-6"
                style={{ backgroundColor: "var(--sand)" }}
              >
                <div className="flex-1">
                  <BundleTreeVisual />
                </div>
                <div className="mt-5 px-1">
                  <h3 className="text-[20px] font-extrabold tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
                    {copy.bundle.points[0].title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6]" style={{ color: "var(--ink-2)" }}>
                    {copy.bundle.points[0].body}
                  </p>
                </div>
              </div>

              {/* Story Card 2: Sage block + Live Launcher Motion Visual */}
              <div
                className="stack-card flex flex-col justify-between overflow-hidden rounded-[28px] p-4 sm:p-6 lg:col-span-6"
                style={{ backgroundColor: "var(--sage)" }}
              >
                <div className="flex-1">
                  <LauncherMotionVisual />
                </div>
                <div className="mt-5 px-1 text-[#111210]">
                  <h3 className="text-[20px] font-extrabold tracking-[-0.02em]">
                    {copy.bundle.points[1].title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#111210]/80">
                    {copy.bundle.points[1].body}
                  </p>
                </div>
              </div>

              {/* Story Card 3: Wide distro-agnostic summary strip */}
              <div
                className="stack-card flex flex-col justify-between gap-4 rounded-[28px] border p-6 sm:flex-row sm:items-center sm:p-8 lg:col-span-12 rule"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <div className="max-w-2xl">
                  <h3 className="text-[20px] font-extrabold tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
                    {copy.bundle.points[2].title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6]" style={{ color: "var(--ink-2)" }}>
                    {copy.bundle.points[2].body}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 font-mono-tech text-[12px] font-semibold">
                  {["Arch", "Fedora", "Debian", "Ubuntu", "NixOS"].map((distro) => (
                    <span
                      key={distro}
                      className="rounded-full border px-3 py-1 rule"
                      style={{ backgroundColor: "var(--surface-2)", color: "var(--ink)" }}
                    >
                      {distro}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* WORKFLOW — Interactive Drop-to-Install framed inside a bright cobalt border container */}
          <section id="workflow" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
            <div
              className="section-reveal rounded-[32px] p-3 sm:p-5"
              style={{ backgroundColor: "var(--blue)" }}
            >
              <div
                className="rounded-[24px] p-6 sm:p-10"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div className="max-w-xl">
                    <span className="font-hand text-[26px] font-semibold" style={{ color: "var(--orange)" }}>
                      {copy.hand.dropHint}
                    </span>
                    <h2
                      className="mt-1 text-[30px] leading-[1.05] font-extrabold tracking-[-0.035em] sm:text-[44px]"
                      style={{ color: "var(--ink)" }}
                    >
                      {copy.stage.heading}
                    </h2>
                  </div>
                  <p className="max-w-sm text-[14px] leading-[1.6]" style={{ color: "var(--ink-2)" }}>
                    {copy.stage.lead}
                  </p>
                </div>
                <InteractiveStage copy={copy.stage} />
              </div>
            </div>
          </section>

          {/* DESKTOP PREVIEW — Framed native GUI replica */}
          <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 sm:py-20">
            <div className="mb-10 max-w-2xl">
              <h2
                className="text-[32px] leading-[1.05] font-extrabold tracking-[-0.04em] sm:text-[48px]"
                style={{ color: "var(--ink)" }}
              >
                {copy.appPreview.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65]" style={{ color: "var(--ink-2)" }}>
                {copy.appPreview.lead}
              </p>
            </div>
            <div
              className="section-reveal rounded-[30px] p-3 sm:p-5"
              style={{ backgroundColor: "var(--surface-2)", border: "1px solid var(--border)" }}
            >
              <DesktopPreview copy={copy.appPreview} />
            </div>
          </section>

          {/* AUTO-WATCH — Dark Slate Studio Card with Brass Lamp Photo */}
          <section id="autowatch" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="stack-card grid grid-cols-1 overflow-hidden rounded-[32px] bg-[#111210] text-[#f4f4ee] lg:grid-cols-12">
              <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[480px]">
                <AutoWatchVisual />
              </div>
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
                <div>
                  <span className="font-hand text-[26px] font-semibold" style={{ color: "var(--lime)" }}>
                    {copy.hand.watchNote}
                  </span>
                  <h2 className="mt-1 text-[34px] leading-[1.04] font-extrabold tracking-[-0.04em] sm:text-[48px]">
                    {copy.autowatch.heading}
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.65] text-[#b4b6aa]">
                    {copy.autowatch.lead}
                  </p>
                </div>

                <div className="mt-10">
                  <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                    {copy.autowatch.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono-tech text-[26px] font-bold text-[#d4f458] sm:text-[34px]">
                          {m.value}
                        </div>
                        <div className="mt-1 text-[12px] text-[#a5a79c]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-mono-tech text-[12px] text-[#f4f4ee]">
                    $ imager enable-watch
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TECH STACK — Under the hood (Blood, wgpu-native, systemd .path, POSIX, XDG) */}
          <section id="tech" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-hand text-[26px] font-semibold" style={{ color: "var(--blue)" }}>
                  {copy.hand.techNote}
                </span>
                <h2
                  className="mt-1 text-[34px] leading-[1.04] font-extrabold tracking-[-0.04em] sm:text-[50px]"
                  style={{ color: "var(--ink)" }}
                >
                  {copy.tech.heading}
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-[1.6]" style={{ color: "var(--ink-2)" }}>
                {copy.tech.lead}
              </p>
            </div>

            <div className="tech-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.tech.items.map((item, idx) => {
                const chip = TECH_ACCENTS[idx % TECH_ACCENTS.length];
                return (
                  <div
                    key={item.name}
                    className="tech-card card-lift flex flex-col justify-between rounded-[24px] border p-6 rule"
                    style={{ backgroundColor: "var(--surface)" }}
                  >
                    <div>
                      <span
                        className="inline-flex rounded-full px-3 py-1 font-mono-tech text-[11px] font-bold tracking-[0.04em]"
                        style={{
                          backgroundColor: chip.bg,
                          color: chip.ink,
                          border: chip.bg === "#171815" ? "1px solid rgba(244,244,238,0.18)" : "none",
                        }}
                      >
                        {item.tag}
                      </span>
                      <h3
                        className="mt-5 text-[21px] font-extrabold tracking-[-0.025em]"
                        style={{ color: "var(--ink)" }}
                      >
                        {item.name}
                      </h3>
                      <div
                        className="mt-1 font-mono-tech text-[12px]"
                        style={{ color: "var(--ink-3)" }}
                      >
                        {item.role}
                      </div>
                      <p
                        className="mt-3 text-[14px] leading-[1.6]"
                        style={{ color: "var(--ink-2)" }}
                      >
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Defensive craft strip */}
            <div
              className="mt-6 grid grid-cols-1 gap-4 rounded-[24px] border p-6 md:grid-cols-3 md:gap-8 md:p-8 rule"
              style={{ backgroundColor: "var(--surface-2)" }}
            >
              {copy.craft.items.map((item) => (
                <div key={item.title}>
                  <h3 className="text-[15px] font-extrabold" style={{ color: "var(--ink)" }}>
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.6]" style={{ color: "var(--ink-2)" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 font-mono-tech text-[12px]" style={{ color: "var(--ink-3)" }}>
              {copy.tech.webNote}
            </p>
          </section>

          {/* FORMATS — Loopsii Arc-Card Fan + Sculptural & Flatlay Photos */}
          <section id="formats" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-hand text-[26px] font-semibold" style={{ color: "var(--orange)" }}>
                  {copy.hand.formatsNote}
                </span>
                <h2
                  className="mt-1 text-[34px] leading-[1.04] font-extrabold tracking-[-0.04em] sm:text-[50px]"
                  style={{ color: "var(--ink)" }}
                >
                  {copy.formats.heading}
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-[1.6]" style={{ color: "var(--ink-2)" }}>
                {copy.formats.lead}
              </p>
            </div>

            {/* Playful tilted arc-cards grid */}
            <div className="arc-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {copy.formats.rows.map((row, idx) => {
                const style = FORMAT_COLORS[idx % FORMAT_COLORS.length];
                return (
                  <motion.div
                    key={row.ext}
                    whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="arc-card flex flex-col justify-between rounded-[24px] border p-6"
                    style={{
                      backgroundColor: style.bg,
                      color: style.ink,
                      borderColor: style.border,
                    }}
                  >
                    <div className="font-mono-tech text-[22px] font-bold tracking-[-0.02em]">
                      {row.ext}
                    </div>
                    <div className="mt-8">
                      <div className="font-mono-tech text-[12px] opacity-75">
                        {row.method}
                      </div>
                      <div className="mt-1 text-[14px] font-semibold">
                        {row.note}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Paired live motion visuals replacing static photos */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <FormatPipelineVisual />
              </div>
              <div className="md:col-span-5">
                <IconGridMotion />
              </div>
            </div>
          </section>

          {/* INSTALL — Bold Electric Lime Command Block */}
          <section id="install" className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
            <div
              className="section-reveal rounded-[32px] p-7 text-[#111210] sm:p-12 lg:p-16"
              style={{ backgroundColor: "var(--lime)" }}
            >
              <div className="max-w-3xl">
                <span className="font-hand text-[28px] font-semibold text-[#111210]/80">
                  {copy.hand.installNote}
                </span>
                <h2 className="mt-1 text-[34px] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-[56px]">
                  {copy.installSection.heading}
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-[1.65] font-medium text-[#111210]/80">
                  {copy.installSection.lead}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2" role="tablist">
                {(["curl", "watch", "manual"] as const).map((tab) => {
                  const active = installTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setInstallTab(tab);
                        setTabCopied(false);
                      }}
                      className="relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-bold transition-colors"
                      style={{
                        backgroundColor: active ? "transparent" : "rgba(17,18,16,0.09)",
                        color: active ? "#d4f458" : "#111210",
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="install-tab-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#111210]"
                        />
                      )}
                      <span className="relative z-10">{copy.installSection.tabs[tab]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col items-stretch justify-between gap-3 rounded-[18px] bg-[#111210] p-4 text-[#f4f4ee] sm:flex-row sm:items-center sm:pl-5">
                <div className="flex min-w-0 items-center gap-3 overflow-x-auto">
                  <Terminal className="h-4 w-4 shrink-0 text-[#d4f458]" strokeWidth={1.8} />
                  <code className="whitespace-nowrap font-mono-tech text-[13px] sm:text-[14px]">
                    {activeCmd}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(activeCmd, "tab")}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#d4f458] px-5 text-[13px] font-bold text-[#111210] transition-transform hover:scale-[1.03] active:scale-[0.97]"
                >
                  {tabCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                      {copy.installSection.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                      {copy.installSection.copy}
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 text-[13px] font-medium text-[#111210]/75">
                {activeHint}
              </p>
              <p className="mt-2 font-mono-tech text-[12px] text-[#111210]/65">
                <strong className="font-semibold text-[#111210]/85">{copy.installSection.requirementsTitle}:</strong>{" "}
                {copy.installSection.requirementsBody}
              </p>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#111210]/15 pt-5 font-mono-tech text-[12px] font-semibold">
                {[
                  { key: "install", label: "/install", cmd: INSTALL_CMD, muted: false },
                  { key: "download", label: copy.installSection.downloadLink, cmd: DOWNLOAD_CMD, muted: false },
                  { key: "uninstall", label: copy.installSection.uninstallLink, cmd: UNINSTALL_CMD, muted: true },
                ].map((item) => {
                  const isCopied = copiedCmd === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => copyText(item.cmd, item.key)}
                      title={item.cmd}
                      aria-label={`${copy.installSection.copy}: ${item.cmd}`}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#111210]/20 bg-[#111210]/[0.06] px-3.5 py-1.5 transition-colors hover:bg-[#111210] hover:text-[#d4f458] ${
                        item.muted && !isCopied ? "opacity-80 hover:opacity-100" : ""
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                          <span>{copy.installSection.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>{item.label}</span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* CLOSING — Word-rise over animated dark geometric backdrop */}
          <section className="closing-band mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 sm:pb-24">
            <div className="relative overflow-hidden rounded-[32px] bg-[#131412]">
              <ClosingMotionBackdrop />
              <div className="relative flex min-h-[360px] flex-col items-start justify-end p-8 sm:min-h-[420px] sm:flex-row sm:items-end sm:justify-between sm:p-14">
                <h2 className="closing-rise max-w-xl text-[34px] leading-[1.02] font-extrabold tracking-[-0.04em] text-[#f4f4ee] sm:text-[54px]">
                  {copy.closing.heading}
                </h2>
                <a
                  href="#install"
                  className="closing-rise mt-6 inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#d4f458] px-7 text-[14px] font-bold text-[#111210] transition-transform hover:scale-[1.04] sm:mt-0"
                >
                  {copy.closing.cta}
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-14">
          <div
            className="relative overflow-hidden rounded-[32px] border"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--ink)" }}
          >
            {/* Top color-block accent bar */}
            <div className="grid h-1.5 w-full grid-cols-5">
              <span className="bg-[#d4f458]" />
              <span className="bg-[#ff6b35]" />
              <span className="bg-[#2d6bff]" />
              <span className="bg-[#8ec3a7]" />
              <span className="bg-[#efe8dc] dark:bg-[#3a362e]" />
            </div>

            <div className="px-7 pt-12 pb-6 sm:px-12 sm:pt-14">
              {/* 4-column editorial grid */}
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                {/* Brand & GitHub CTA */}
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2.5 text-[22px] font-extrabold tracking-[-0.03em]">
                      <ImagerMark size={32} />
                      Imager
                    </span>
                    <span className="rounded-full bg-[#d4f458] px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-[#111210]">
                      v0.2.0
                    </span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono-tech text-[11px] font-medium"
                      style={{ borderColor: "var(--border-strong)", color: "var(--ink-2)" }}
                    >
                      linux · x86_64
                    </span>
                  </div>

                  <p className="mt-4 max-w-sm text-[14px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                    {copy.footer.tagline}
                  </p>
                  <p className="font-hand mt-2 text-[24px] leading-none text-[#2d6bff] dark:text-[#d4f458]" style={{ color: "var(--accent)" }}>
                    {copy.footer.note}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={GITHUB_REPO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-bold transition-transform hover:scale-[1.03] active:scale-[0.97]"
                      style={{ backgroundColor: "var(--primary-bg)", color: "var(--primary-ink)" }}
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{copy.footer.githubCta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-80" strokeWidth={2.2} />
                    </a>
                    <a
                      href={GITHUB_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border px-4 font-mono-tech text-[12px] font-semibold transition-colors hover:opacity-75"
                      style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
                    >
                      <span>{copy.footer.openSourceLinks.profile}</span>
                    </a>
                  </div>
                </div>

                {/* Explore links */}
                <div className="lg:col-span-2">
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: "var(--ink-3)" }}>
                    {copy.footer.columns.navigate}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[14px] font-medium" style={{ color: "var(--ink-2)" }}>
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="inline-flex items-center gap-1.5 transition-colors hover:opacity-100"
                          style={{ color: "var(--ink-2)" }}
                        >
                          <span className="hover:underline">{link.label}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href="#install" className="font-semibold hover:underline" style={{ color: "var(--ink)" }}>
                        {copy.nav.install}
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Copy command buttons */}
                <div className="lg:col-span-3">
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: "var(--ink-3)" }}>
                    {copy.footer.columns.commands}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {[
                      { key: "footer-install", label: copy.footer.links.install, cmd: INSTALL_CMD, dot: "#d4f458" },
                      { key: "footer-download", label: copy.footer.links.download, cmd: DOWNLOAD_CMD, dot: "#2d6bff" },
                      { key: "footer-uninstall", label: copy.footer.links.uninstall, cmd: UNINSTALL_CMD, dot: "#ff6b35" },
                    ].map((item) => {
                      const isCopied = copiedCmd === item.key;
                      return (
                        <li key={item.key}>
                          <button
                            type="button"
                            onClick={() => copyText(item.cmd, item.key)}
                            title={item.cmd}
                            aria-label={`${copy.installSection.copy}: ${item.cmd}`}
                            className="group flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 font-mono-tech text-[12px] font-semibold transition-all hover:-translate-y-0.5"
                            style={{
                              borderColor: isCopied ? "var(--accent)" : "var(--border)",
                              backgroundColor: "var(--surface-2)",
                              color: "var(--ink)",
                            }}
                          >
                            <span className="inline-flex items-center gap-2.5">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: item.dot }}
                              />
                              <span>{item.label}</span>
                            </span>
                            {isCopied ? (
                              <span className="inline-flex items-center gap-1 text-[11px]" style={{ color: "var(--accent)" }}>
                                <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                                {copy.installSection.copied}
                              </span>
                            ) : (
                              <Copy className="h-3.5 w-3.5 opacity-55 transition-opacity group-hover:opacity-100" strokeWidth={1.8} />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* GitHub / Open Source links */}
                <div className="lg:col-span-2">
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: "var(--ink-3)" }}>
                    {copy.footer.columns.openSource}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[14px] font-medium" style={{ color: "var(--ink-2)" }}>
                    {[
                      { label: copy.footer.openSourceLinks.repo, href: GITHUB_REPO_URL },
                      { label: copy.footer.openSourceLinks.releases, href: `${GITHUB_REPO_URL}/releases` },
                      { label: copy.footer.openSourceLinks.issues, href: `${GITHUB_REPO_URL}/issues` },
                      { label: copy.footer.openSourceLinks.profile, href: GITHUB_PROFILE_URL },
                    ].map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 transition-opacity hover:opacity-70"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Meta & credits bar */}
              <div
                className="mt-10 flex flex-col justify-between gap-4 border-t pt-6 text-[12px] sm:flex-row sm:items-center"
                style={{ borderColor: "var(--border)", color: "var(--ink-3)" }}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech">
                  <span>{copy.footer.builtWith}</span>
                  <span>·</span>
                  <span>{copy.footer.domain}</span>
                  <span>·</span>
                  <span>
                    {copy.footer.craftedBy}{" "}
                    <a
                      href={GITHUB_PROFILE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4 hover:opacity-75"
                      style={{ color: "var(--ink)" }}
                    >
                      @Josumaru
                    </a>
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d4f458]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b35]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2d6bff]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8ec3a7]" />
                  </div>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 font-mono-tech text-[11px] font-semibold transition-all hover:-translate-y-0.5"
                    style={{ borderColor: "var(--border-strong)", color: "var(--ink)" }}
                  >
                    <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>{copy.footer.backToTop}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Oversized editorial wordmark */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none overflow-hidden px-4 pt-2 sm:px-8"
            >
              <div
                className="flex items-baseline justify-between font-extrabold leading-[0.76] tracking-[-0.06em]"
                style={{ fontSize: "clamp(4.8rem, 20vw, 17rem)" }}
              >
                <span style={{ color: "var(--ink)", opacity: 0.08 }}>imager</span>
                <span className="inline-block h-[0.16em] w-[0.16em] shrink-0 rounded-full bg-[#d4f458]" />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
