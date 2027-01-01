export type Locale = "en" | "id" | "ja";

export interface CopyBundle {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    overview: string;
    workflow: string;
    formats: string;
    tech: string;
    autowatch: string;
    install: string;
    lightLabel: string;
    darkLabel: string;
  };
  hand: {
    heroNote: string;
    dropHint: string;
    bundleNote: string;
    watchNote: string;
    formatsNote: string;
    techNote: string;
    installNote: string;
  };
  hero: {
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    copied: string;
  };
  specs: {
    label: string;
    value: string;
  }[];
  bundle: {
    heading: string;
    lead: string;
    points: {
      title: string;
      body: string;
    }[];
  };
  stage: {
    heading: string;
    lead: string;
    hint: string;
    reset: string;
    dropTitle: string;
    dropIdle: string;
    dropActive: string;
    steps: {
      extract: string;
      bundle: string;
      link: string;
      launcher: string;
    };
    samples: {
      id: string;
      file: string;
      kind: string;
      app: string;
      cmd: string;
      size: string;
      version: string;
    }[];
    installedLabel: string;
    emptyState: string;
  };
  appPreview: {
    heading: string;
    lead: string;
    sidebarTitle: string;
    searchPlaceholder: string;
    pathReady: string;
    watchOn: string;
    renameLabel: string;
    commandLabel: string;
    iconLabel: string;
    launch: string;
    folder: string;
    uninstall: string;
    sampleApps: {
      id: string;
      name: string;
      cmd: string;
      kind: string;
      version: string;
      size: string;
      initial: string;
      iconPath: string;
    }[];
  };
  autowatch: {
    heading: string;
    lead: string;
    metrics: {
      value: string;
      label: string;
    }[];
    commandNote: string;
  };
  formats: {
    heading: string;
    lead: string;
    rows: {
      ext: string;
      method: string;
      note: string;
    }[];
  };
  tech: {
    heading: string;
    lead: string;
    webNote: string;
    items: {
      tag: string;
      name: string;
      role: string;
      body: string;
    }[];
  };
  craft: {
    heading: string;
    items: {
      title: string;
      body: string;
    }[];
  };
  installSection: {
    heading: string;
    lead: string;
    tabs: {
      curl: string;
      watch: string;
      manual: string;
    };
    curlHint: string;
    watchHint: string;
    manualHint: string;
    copy: string;
    copied: string;
    downloadLink: string;
    uninstallLink: string;
    requirementsTitle: string;
    requirementsBody: string;
  };
  closing: {
    heading: string;
    cta: string;
  };
  footer: {
    tagline: string;
    note: string;
    columns: {
      navigate: string;
      commands: string;
      openSource: string;
    };
    githubCta: string;
    openSourceLinks: {
      repo: string;
      releases: string;
      issues: string;
      profile: string;
    };
    links: {
      install: string;
      download: string;
      uninstall: string;
    };
    builtWith: string;
    craftedBy: string;
    backToTop: string;
    domain: string;
  };
}

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  id: "ID",
  ja: "JA",
};

export const COPY: Record<Locale, CopyBundle> = {
  en: {
    meta: {
      title: "Imager — Universal Linux application manager",
      description:
        "Install .AppImage, .deb, .tar.*, and .zip packages into ~/Applications with automatic PATH symlinks, launcher icons, and zero-idle systemd auto-watch.",
    },
    nav: {
      overview: "Overview",
      workflow: "Workflow",
      formats: "Formats",
      tech: "Tech",
      autowatch: "Auto-Watch",
      install: "Install",
      lightLabel: "Light theme",
      darkLabel: "Dark theme",
    },
    hand: {
      heroNote: "no sudo, no FUSE!",
      dropHint: "just drop it in",
      bundleNote: "one clean folder",
      watchNote: "0% while sleeping",
      formatsNote: "every distro works",
      techNote: "zero Electron!",
      installNote: "takes 5 seconds",
    },
    hero: {
      headline: "One folder for every Linux app.",
      subline:
        "Drop an AppImage, .deb, or archive into ~/Applications. Imager unpacks it without sudo or FUSE, links it into ~/.local/bin, and registers its real icon in your launcher.",
      primaryCta: "Copy install command",
      secondaryCta: "See how it works",
      copied: "Copied",
    },
    specs: [
      { label: "Formats", value: ".AppImage · .deb · .tar.* · .zip" },
      { label: "Privileges", value: "User space only, no sudo" },
      { label: "Watcher", value: "0% idle CPU via systemd .path" },
      { label: "Runtime", value: "Native Blood & wgpu-native" },
    ],
    bundle: {
      heading: "Self-contained bundles, never scattered files.",
      lead: "Linux distributes desktop software in incompatible archive formats. Imager unpacks each one into a single directory under ~/Applications with a manifest, so renaming, backing up, and uninstalling work the exact same way every time.",
      points: [
        {
          title: "Predictable directory layout",
          body: "Each app lives in ~/Applications/<Name> with its own .imager.json metadata record.",
        },
        {
          title: "PATH and launcher wired together",
          body: "Creates a verified ~/.local/bin symlink and writes a valid .desktop entry for Vicinae, rofi, GNOME, and KDE.",
        },
        {
          title: "Works across distributions",
          body: "Uses standard ar, tar, and 7z/unzip rather than dpkg-deb or FUSE. Identical behavior on Arch, Fedora, Debian, and NixOS.",
        },
      ],
    },
    stage: {
      heading: "Try the install flow.",
      lead: "Click or drag any sample package into ~/Applications to trace the exact filesystem changes Imager performs.",
      hint: "Drag or click a package",
      reset: "Reset",
      dropTitle: "~/Applications",
      dropIdle: "Drop a package here",
      dropActive: "Release to unpack and link",
      steps: {
        extract: "Extract archive",
        bundle: "Commit bundle",
        link: "Symlink PATH",
        launcher: "Write .desktop",
      },
      samples: [
        {
          id: "vesper",
          file: "Vesper-2.4.AppImage",
          kind: "AppImage",
          app: "Vesper Studio",
          cmd: "vesper",
          size: "94 MB",
          version: "2.4.0",
        },
        {
          id: "atelier",
          file: "atelier_1.8_amd64.deb",
          kind: "deb",
          app: "Atelier Notes",
          cmd: "atelier",
          size: "42 MB",
          version: "1.8.2",
        },
        {
          id: "monolith",
          file: "monolith-0.9.tar.xz",
          kind: "tar.xz",
          app: "Monolith Reader",
          cmd: "monolith",
          size: "28 MB",
          version: "0.9.4",
        },
      ],
      installedLabel: "Committed entries",
      emptyState: "No packages installed in this preview",
    },
    appPreview: {
      heading: "A native desktop manager built for the same discipline.",
      lead: "No Electron, no browser runtime. Imager renders SVG and PNG icons directly on the GPU with Blood and wgpu-native, and includes both Obsidian and Limestone themes.",
      sidebarTitle: "Installed",
      searchPlaceholder: "Search apps",
      pathReady: "~/.local/bin in PATH",
      watchOn: "Auto-Watch active",
      renameLabel: "Launcher name",
      commandLabel: "Terminal command",
      iconLabel: "Icon asset",
      launch: "Launch",
      folder: "Open folder",
      uninstall: "Uninstall",
      sampleApps: [
        {
          id: "vesper",
          name: "Vesper Studio",
          cmd: "vesper",
          kind: "AppImage",
          version: "2.4.0",
          size: "94 MB",
          initial: "V",
          iconPath: "~/.local/share/icons/hicolor/scalable/apps/vesper.svg",
        },
        {
          id: "atelier",
          name: "Atelier Notes",
          cmd: "atelier",
          kind: "deb",
          version: "1.8.2",
          size: "42 MB",
          initial: "A",
          iconPath: "~/.local/share/icons/hicolor/256x256/apps/atelier.png",
        },
        {
          id: "monolith",
          name: "Monolith Reader",
          cmd: "monolith",
          kind: "tar.xz",
          version: "0.9.4",
          size: "28 MB",
          initial: "M",
          iconPath: "~/.local/share/icons/hicolor/scalable/apps/monolith.svg",
        },
      ],
    },
    autowatch: {
      heading: "Zero-idle Auto-Watch.",
      lead: "No daemon sits in memory. Imager registers a systemd --user .path unit backed by kernel inotify. When a file lands in ~/Applications, Imager runs once to verify, unpack, link, notify, and exit.",
      metrics: [
        { value: "0%", label: "Idle CPU" },
        { value: "0 MB", label: "Idle RAM" },
        { value: "500 ms", label: "Copy settle check" },
      ],
      commandNote: "Toggle from the desktop app or run the command above.",
    },
    formats: {
      heading: "Supported formats.",
      lead: "Extracted inside a private staging directory before touching ~/Applications.",
      rows: [
        { ext: ".AppImage", method: "--appimage-extract / 7z", note: "No FUSE required" },
        { ext: ".deb", method: "ar x + tar", note: "Any Linux distro" },
        { ext: ".tar.gz / .tgz", method: "tar -xzf", note: "Auto exec and icon detection" },
        { ext: ".tar.xz / .txz", method: "tar -xJf", note: "Safe symlink containment" },
        { ext: ".tar.zst / .bz2", method: "tar --zstd / -xjf", note: "Fast modern compression" },
        { ext: ".zip", method: "7z / unzip", note: "Highest-res icon selected" },
      ],
    },
    tech: {
      heading: "Under the hood.",
      lead: "A tiny native desktop binary built with modern systems tooling — no browser engine, no runtime bloat, and no root privileges.",
      webNote: "This landing page runs on Next.js 15, React 19, Tailwind CSS v4, GSAP ScrollTrigger, Lenis, and Framer Motion.",
      items: [
        {
          tag: "CORE",
          name: "Blood 0.0.30",
          role: "Native systems language",
          body: "Compiled binary with algebraic effects and compile-time needs {} capability isolation keeping the data model strictly pure.",
        },
        {
          tag: "RENDER",
          name: "wgpu-native v29",
          role: "GPU-accelerated UI",
          body: "Direct WebGPU rendering for crisp SVG, PNG, and JPEG app icons with Obsidian and Limestone themes — zero Electron or webview.",
        },
        {
          tag: "WATCH",
          name: "systemd .path + inotify",
          role: "Zero-idle automation",
          body: "Kernel-level directory trigger wakes imager scan --wait --notify only when a file lands, then exits immediately.",
        },
        {
          tag: "UNPACK",
          name: "POSIX ar, tar & 7z/unzip",
          role: "Universal extraction",
          body: "Standard Unix tools unpack .AppImage, .deb, .tar.*, and .zip without sudo, FUSE, or dpkg-deb on any distro.",
        },
        {
          tag: "DESKTOP",
          name: "XDG & Hicolor Spec",
          role: "Launcher & PATH integration",
          body: "Generates valid .desktop entries, hicolor icons, and verified ~/.local/bin symlinks for Vicinae, rofi, GNOME, and KDE.",
        },
        {
          tag: "SAFETY",
          name: "Staging & Symlink Guards",
          role: "Non-destructive lifecycle",
          body: "Atomic swaps, symlink containment checks, traversal rejection, and icon rollback protect existing apps and commands.",
        },
      ],
    },
    craft: {
      heading: "Built defensively for daily use.",
      items: [
        {
          title: "Safe icon updates",
          body: "Supports SVG, PNG, JPG, and ICO. New icons are validated and copied before the old file is removed.",
        },
        {
          title: "Verified PATH symlinks",
          body: "Checks symlink targets before modifying ~/.local/bin so existing tools are never overwritten.",
        },
        {
          title: "Atomic staging swaps",
          body: "Failed installs leave the previous bundle intact until metadata writes succeed.",
        },
      ],
    },
    installSection: {
      heading: "Install from imager.josumaru.dev",
      lead: "Plain POSIX shell script installed to ~/.local/bin/imager. Inspect it at /install before running.",
      tabs: {
        curl: "Quick install",
        watch: "With Auto-Watch",
        manual: "From source",
      },
      curlHint: "Downloads the Linux binary, installs to ~/.local/bin/imager, and adds launcher integration.",
      watchHint: "Same installer plus enables the zero-idle systemd --user .path unit.",
      manualHint: "Requires Blood 0.0.30 and wgpu-native v29.",
      copy: "Copy",
      copied: "Copied",
      downloadLink: "Direct binary",
      uninstallLink: "Uninstall script",
      requirementsTitle: "System requirements",
      requirementsBody: "Linux x86_64 or arm64. Optional zenity or kdialog for file dialogs; notify-send for install alerts.",
    },
    closing: {
      heading: "Put Linux downloads in one place.",
      cta: "Install Imager",
    },
    footer: {
      tagline: "Universal Linux application manager. Drop any package into ~/Applications and launch it immediately.",
      note: "no sudo, no clutter.",
      columns: {
        navigate: "Explore",
        commands: "Quick commands",
        openSource: "GitHub",
      },
      githubCta: "Josumaru/imager",
      openSourceLinks: {
        repo: "Source code",
        releases: "Releases",
        issues: "Issues",
        profile: "@Josumaru",
      },
      links: {
        install: "/install",
        download: "/download",
        uninstall: "/uninstall",
      },
      builtWith: "Blood 0.0.30 & wgpu-native",
      craftedBy: "Made by",
      backToTop: "Back to top",
      domain: "imager.josumaru.dev",
    },
  },
  id: {
    meta: {
      title: "Imager — Pengelola aplikasi Linux universal",
      description:
        "Pasang paket .AppImage, .deb, .tar.*, dan .zip ke ~/Applications lengkap dengan symlink PATH, ikon launcher asli, dan auto-watch systemd tanpa beban idle.",
    },
    nav: {
      overview: "Ringkasan",
      workflow: "Alur",
      formats: "Format",
      tech: "Teknologi",
      autowatch: "Auto-Watch",
      install: "Pasang",
      lightLabel: "Tema terang",
      darkLabel: "Tema gelap",
    },
    hand: {
      heroNote: "tanpa sudo & FUSE!",
      dropHint: "tinggal drop aja",
      bundleNote: "satu folder rapi",
      watchNote: "0% saat idle",
      formatsNote: "semua distro aman",
      techNote: "tanpa Electron!",
      installNote: "cuma 5 detik",
    },
    hero: {
      headline: "Satu folder untuk semua aplikasi Linux.",
      subline:
        "Taruh AppImage, .deb, atau arsip ke ~/Applications. Imager mengekstrak tanpa sudo atau FUSE, menautkan ke ~/.local/bin, dan mendaftarkan ikon aslinya ke launcher.",
      primaryCta: "Salin perintah pasang",
      secondaryCta: "Lihat cara kerjanya",
      copied: "Tersalin",
    },
    specs: [
      { label: "Format", value: ".AppImage · .deb · .tar.* · .zip" },
      { label: "Hak akses", value: "User space saja, tanpa sudo" },
      { label: "Watcher", value: "0% CPU idle lewat systemd .path" },
      { label: "Runtime", value: "Blood native & wgpu-native" },
    ],
    bundle: {
      heading: "Bundel mandiri, bukan file tercecer.",
      lead: "Linux mendistribusikan aplikasi dalam banyak format arsip. Imager mengekstrak semuanya ke satu direktori rapi di ~/Applications beserta manifesnya, jadi ganti nama, backup, dan hapus selalu konsisten.",
      points: [
        {
          title: "Struktur direktori rapi",
          body: "Setiap aplikasi berada di ~/Applications/<Nama> lengkap dengan metadata .imager.json.",
        },
        {
          title: "PATH dan launcher langsung aktif",
          body: "Membuat symlink terverifikasi di ~/.local/bin dan berkas .desktop untuk Vicinae, rofi, GNOME, serta KDE.",
        },
        {
          title: "Jalan di semua distro",
          body: "Memakai ar, tar, dan 7z/unzip standar—bukan dpkg-deb atau FUSE. Sama di Arch, Fedora, Debian, maupun NixOS.",
        },
      ],
    },
    stage: {
      heading: "Coba alur instalasinya.",
      lead: "Klik atau seret salah satu paket contoh ke ~/Applications untuk melihat perubahan file yang dilakukan Imager.",
      hint: "Seret atau klik paket",
      reset: "Ulangi",
      dropTitle: "~/Applications",
      dropIdle: "Lepas paket di sini",
      dropActive: "Lepas untuk ekstrak dan tautkan",
      steps: {
        extract: "Ekstrak arsip",
        bundle: "Simpan bundel",
        link: "Tautkan PATH",
        launcher: "Tulis .desktop",
      },
      samples: [
        {
          id: "vesper",
          file: "Vesper-2.4.AppImage",
          kind: "AppImage",
          app: "Vesper Studio",
          cmd: "vesper",
          size: "94 MB",
          version: "2.4.0",
        },
        {
          id: "atelier",
          file: "atelier_1.8_amd64.deb",
          kind: "deb",
          app: "Atelier Notes",
          cmd: "atelier",
          size: "42 MB",
          version: "1.8.2",
        },
        {
          id: "monolith",
          file: "monolith-0.9.tar.xz",
          kind: "tar.xz",
          app: "Monolith Reader",
          cmd: "monolith",
          size: "28 MB",
          version: "0.9.4",
        },
      ],
      installedLabel: "Aplikasi terpasang",
      emptyState: "Belum ada paket di pratinjau ini",
    },
    appPreview: {
      heading: "Aplikasi desktop native dengan disiplin yang sama.",
      lead: "Tanpa Electron, tanpa webview. Imager merender ikon SVG dan PNG langsung di GPU lewat Blood dan wgpu-native, lengkap dengan tema Obsidian dan Limestone.",
      sidebarTitle: "Terpasang",
      searchPlaceholder: "Cari aplikasi",
      pathReady: "~/.local/bin di PATH",
      watchOn: "Auto-Watch aktif",
      renameLabel: "Nama launcher",
      commandLabel: "Perintah terminal",
      iconLabel: "File ikon",
      launch: "Buka",
      folder: "Buka folder",
      uninstall: "Hapus",
      sampleApps: [
        {
          id: "vesper",
          name: "Vesper Studio",
          cmd: "vesper",
          kind: "AppImage",
          version: "2.4.0",
          size: "94 MB",
          initial: "V",
          iconPath: "~/.local/share/icons/hicolor/scalable/apps/vesper.svg",
        },
        {
          id: "atelier",
          name: "Atelier Notes",
          cmd: "atelier",
          kind: "deb",
          version: "1.8.2",
          size: "42 MB",
          initial: "A",
          iconPath: "~/.local/share/icons/hicolor/256x256/apps/atelier.png",
        },
        {
          id: "monolith",
          name: "Monolith Reader",
          cmd: "monolith",
          kind: "tar.xz",
          version: "0.9.4",
          size: "28 MB",
          initial: "M",
          iconPath: "~/.local/share/icons/hicolor/scalable/apps/monolith.svg",
        },
      ],
    },
    autowatch: {
      heading: "Auto-Watch tanpa beban idle.",
      lead: "Tidak ada daemon yang diam di RAM. Imager memakai unit systemd --user .path berbasis inotify kernel Linux. Saat file masuk ke ~/Applications, Imager bangun sebentar untuk memasang lalu langsung keluar.",
      metrics: [
        { value: "0%", label: "CPU idle" },
        { value: "0 MB", label: "RAM idle" },
        { value: "500 ms", label: "Cek stabilitas file" },
      ],
      commandNote: "Aktifkan dari tombol GUI atau jalankan perintah di atas.",
    },
    formats: {
      heading: "Format yang didukung.",
      lead: "Diekstrak di direktori staging terpisah sebelum menyentuh ~/Applications.",
      rows: [
        { ext: ".AppImage", method: "--appimage-extract / 7z", note: "Tanpa FUSE" },
        { ext: ".deb", method: "ar x + tar", note: "Semua distro Linux" },
        { ext: ".tar.gz / .tgz", method: "tar -xzf", note: "Deteksi exec & ikon otomatis" },
        { ext: ".tar.xz / .txz", method: "tar -xJf", note: "Symlink tetap aman" },
        { ext: ".tar.zst / .bz2", method: "tar --zstd / -xjf", note: "Kompresi modern cepat" },
        { ext: ".zip", method: "7z / unzip", note: "Memilih ikon resolusi tertinggi" },
      ],
    },
    tech: {
      heading: "Teknologi di balik layar.",
      lead: "Binary desktop native yang ringkas dengan tooling sistem modern — tanpa browser engine, tanpa bloat runtime, dan tanpa hak root.",
      webNote: "Landing page ini dibangun dengan Next.js 15, React 19, Tailwind CSS v4, GSAP ScrollTrigger, Lenis, dan Framer Motion.",
      items: [
        {
          tag: "CORE",
          name: "Blood 0.0.30",
          role: "Bahasa sistem native",
          body: "Dikompilasi langsung ke binary dengan algebraic effects dan isolasi kapabilitas needs {} agar model data tetap murni.",
        },
        {
          tag: "RENDER",
          name: "wgpu-native v29",
          role: "UI berbasis GPU",
          body: "Rendering WebGPU langsung untuk ikon SVG, PNG, dan JPEG dengan tema Obsidian dan Limestone — tanpa Electron atau webview.",
        },
        {
          tag: "WATCH",
          name: "systemd .path + inotify",
          role: "Otomasi nol-idle",
          body: "Trigger direktori di kernel membangunkan imager scan --wait --notify hanya saat file masuk, lalu langsung keluar.",
        },
        {
          tag: "UNPACK",
          name: "POSIX ar, tar & 7z/unzip",
          role: "Ekstraksi universal",
          body: "Utilitas Unix standar untuk mengekstrak .AppImage, .deb, .tar.*, dan .zip tanpa sudo, FUSE, atau dpkg-deb.",
        },
        {
          tag: "DESKTOP",
          name: "XDG & Hicolor Spec",
          role: "Integrasi launcher & PATH",
          body: "Menulis berkas .desktop valid, ikon hicolor, dan symlink ~/.local/bin terverifikasi untuk Vicinae, rofi, GNOME, dan KDE.",
        },
        {
          tag: "SAFETY",
          name: "Staging & Symlink Guards",
          role: "Siklus aman non-destruktif",
          body: "Swap atomik, validasi target symlink, penolakan path traversal, dan proteksi ikon lama menjaga aplikasi tetap aman.",
        },
      ],
    },
    craft: {
      heading: "Aman untuk pemakaian harian.",
      items: [
        {
          title: "Ganti ikon aman",
          body: "Mendukung SVG, PNG, JPG, dan ICO. Ikon baru diverifikasi sebelum ikon lama dihapus.",
        },
        {
          title: "Symlink PATH terverifikasi",
          body: "Memeriksa target symlink sebelum mengubah ~/.local/bin agar perintah lain tidak tertimpa.",
        },
        {
          title: "Staging atomik",
          body: "Instalasi gagal tidak merusak bundel lama sampai metadata selesai ditulis.",
        },
      ],
    },
    installSection: {
      heading: "Pasang dari imager.josumaru.dev",
      lead: "Skrip POSIX polos ke ~/.local/bin/imager. Bisa diperiksa di /install sebelum dijalankan.",
      tabs: {
        curl: "Pasang cepat",
        watch: "Dengan Auto-Watch",
        manual: "Dari source",
      },
      curlHint: "Mengunduh binary Linux ke ~/.local/bin/imager dan mendaftarkan integrasi launcher.",
      watchHint: "Sama seperti pasang cepat ditambah mengaktifkan unit systemd --user .path.",
      manualHint: "Membutuhkan Blood 0.0.30 dan wgpu-native v29.",
      copy: "Salin",
      copied: "Tersalin",
      downloadLink: "Binary langsung",
      uninstallLink: "Skrip hapus",
      requirementsTitle: "Kebutuhan sistem",
      requirementsBody: "Linux x86_64 atau arm64. zenity/kdialog opsional untuk dialog file; notify-send untuk notifikasi.",
    },
    closing: {
      heading: "Rapikan semua unduhan Linux di satu tempat.",
      cta: "Pasang Imager",
    },
    footer: {
      tagline: "Pengelola aplikasi Linux universal. Taruh paket apa pun ke ~/Applications dan langsung siap dijalankan.",
      note: "tanpa sudo, tanpa ribet.",
      columns: {
        navigate: "Jelajahi",
        commands: "Perintah cepat",
        openSource: "GitHub",
      },
      githubCta: "Josumaru/imager",
      openSourceLinks: {
        repo: "Kode sumber",
        releases: "Rilis",
        issues: "Issue",
        profile: "@Josumaru",
      },
      links: {
        install: "/install",
        download: "/download",
        uninstall: "/uninstall",
      },
      builtWith: "Blood 0.0.30 & wgpu-native",
      craftedBy: "Dibuat oleh",
      backToTop: "Ke atas",
      domain: "imager.josumaru.dev",
    },
  },
  ja: {
    meta: {
      title: "Imager — ユニバーサルLinuxアプリマネージャー",
      description:
        ".AppImage、.deb、.tar.*、.zipを~/Applicationsに整理し、PATHリンク、ランチャーアイコン、待機負荷0%のsystemd監視を自動設定。",
    },
    nav: {
      overview: "概要",
      workflow: "仕組み",
      formats: "形式",
      tech: "技術",
      autowatch: "Auto-Watch",
      install: "導入",
      lightLabel: "ライトテーマ",
      darkLabel: "ダークテーマ",
    },
    hand: {
      heroNote: "sudo不要、FUSE不要",
      dropHint: "ポンと置くだけ",
      bundleNote: "すっきり一括管理",
      watchNote: "待機時は負荷0%",
      formatsNote: "どのディストリでも",
      techNote: "Electron不使用！",
      installNote: "たった5秒で導入",
    },
    hero: {
      headline: "すべてのLinuxアプリを、ひとつのフォルダに。",
      subline:
        "AppImage、.deb、アーカイブを~/Applicationsに置くだけ。sudoもFUSEも使わず展開し、~/.local/binへのリンクとランチャーアイコンを自動登録します。",
      primaryCta: "導入コマンドをコピー",
      secondaryCta: "仕組みを見る",
      copied: "コピー済",
    },
    specs: [
      { label: "対応形式", value: ".AppImage · .deb · .tar.* · .zip" },
      { label: "権限", value: "ユーザー領域のみ、sudo不要" },
      { label: "自動監視", value: "systemd .path により待機CPU 0%" },
      { label: "実装", value: "Bloodネイティブ & wgpu-native" },
    ],
    bundle: {
      heading: "散らからない、自己完結バンドル。",
      lead: "Linuxの配布形式は統一されていません。Imagerは各アプリを~/Applications内の単一ディレクトリとマニフェストへ収めるため、名前変更・バックアップ・削除の手順が常に同じになります。",
      points: [
        {
          title: "予測可能な配置",
          body: "すべてのアプリは ~/Applications/<名前> に .imager.json と共に格納されます。",
        },
        {
          title: "PATHとランチャーを同時登録",
          body: "検証済みシンボリックリンクを ~/.local/bin に作成し、Vicinae・rofi・GNOME・KDEへ反映します。",
        },
        {
          title: "ディストリ不問",
          body: "dpkg-debやFUSEではなく標準のar・tar・7z/unzipを使用。Arch・Fedora・Debian・NixOSで同じ動作です。",
        },
      ],
    },
    stage: {
      heading: "インストール手順を試す。",
      lead: "サンプルパッケージをクリックまたは~/Applicationsへドラッグすると、実際のファイル操作の流れを確認できます。",
      hint: "ドラッグまたはクリック",
      reset: "リセット",
      dropTitle: "~/Applications",
      dropIdle: "ここにドロップ",
      dropActive: "離して展開・リンク",
      steps: {
        extract: "展開",
        bundle: "保存",
        link: "PATHリンク",
        launcher: ".desktop作成",
      },
      samples: [
        {
          id: "vesper",
          file: "Vesper-2.4.AppImage",
          kind: "AppImage",
          app: "Vesper Studio",
          cmd: "vesper",
          size: "94 MB",
          version: "2.4.0",
        },
        {
          id: "atelier",
          file: "atelier_1.8_amd64.deb",
          kind: "deb",
          app: "Atelier Notes",
          cmd: "atelier",
          size: "42 MB",
          version: "1.8.2",
        },
        {
          id: "monolith",
          file: "monolith-0.9.tar.xz",
          kind: "tar.xz",
          app: "Monolith Reader",
          cmd: "monolith",
          size: "28 MB",
          version: "0.9.4",
        },
      ],
      installedLabel: "登録済み",
      emptyState: "まだパッケージはありません",
    },
    appPreview: {
      heading: "同じ設計思想のネイティブGUI。",
      lead: "Electron不使用。Bloodとwgpu-nativeでSVG・PNGアイコンをGPU描画し、ObsidianとLimestoneの両テーマに対応します。",
      sidebarTitle: "導入済み",
      searchPlaceholder: "アプリを検索",
      pathReady: "~/.local/bin 有効",
      watchOn: "Auto-Watch 有効",
      renameLabel: "ランチャー名",
      commandLabel: "ターミナルコマンド",
      iconLabel: "アイコン",
      launch: "起動",
      folder: "フォルダを開く",
      uninstall: "削除",
      sampleApps: [
        {
          id: "vesper",
          name: "Vesper Studio",
          cmd: "vesper",
          kind: "AppImage",
          version: "2.4.0",
          size: "94 MB",
          initial: "V",
          iconPath: "~/.local/share/icons/hicolor/scalable/apps/vesper.svg",
        },
        {
          id: "atelier",
          name: "Atelier Notes",
          cmd: "atelier",
          kind: "deb",
          version: "1.8.2",
          size: "42 MB",
          initial: "A",
          iconPath: "~/.local/share/icons/hicolor/256x256/apps/atelier.png",
        },
        {
          id: "monolith",
          name: "Monolith Reader",
          cmd: "monolith",
          kind: "tar.xz",
          version: "0.9.4",
          size: "28 MB",
          initial: "M",
          iconPath: "~/.local/share/icons/hicolor/scalable/apps/monolith.svg",
        },
      ],
    },
    autowatch: {
      heading: "待機負荷ゼロのAuto-Watch。",
      lead: "常駐デーモンは不要です。Linuxカーネルのinotifyを使ったsystemd --userの.pathユニットにより、~/Applicationsにファイルが入った瞬間だけ起動・処理して終了します。",
      metrics: [
        { value: "0%", label: "待機CPU" },
        { value: "0 MB", label: "待機RAM" },
        { value: "500 ms", label: "コピー完了確認" },
      ],
      commandNote: "GUIまたは上記コマンドから有効化できます。",
    },
    formats: {
      heading: "対応フォーマット。",
      lead: "~/Applicationsへ配置する前に専用のステージング領域で展開します。",
      rows: [
        { ext: ".AppImage", method: "--appimage-extract / 7z", note: "FUSE不要" },
        { ext: ".deb", method: "ar x + tar", note: "全Linuxディストリ対応" },
        { ext: ".tar.gz / .tgz", method: "tar -xzf", note: "実行ファイルとアイコンを自動検出" },
        { ext: ".tar.xz / .txz", method: "tar -xJf", note: "安全なシンボリックリンク処理" },
        { ext: ".tar.zst / .bz2", method: "tar --zstd / -xjf", note: "高速な最新圧縮形式" },
        { ext: ".zip", method: "7z / unzip", note: "最高解像度アイコンを選定" },
      ],
    },
    tech: {
      heading: "採用テクノロジー。",
      lead: "ブラウザエンジンも常駐デーモンも不要。モダンなシステム技術だけで組まれた軽量ネイティブバイナリです。",
      webNote: "このWebサイトは Next.js 15、React 19、Tailwind CSS v4、GSAP ScrollTrigger、Lenis、Framer Motion で構築されています。",
      items: [
        {
          tag: "CORE",
          name: "Blood 0.0.30",
          role: "ネイティブ言語",
          body: "代数的エフェクトとコンパイル時 needs {} 制約を備えたネイティブ言語。データモデルを純粋に保ちます。",
        },
        {
          tag: "RENDER",
          name: "wgpu-native v29",
          role: "GPU描画UI",
          body: "WebGPUでSVG・PNG・JPEGアイコンとObsidian/Limestoneテーマを直接描画。Electron不使用。",
        },
        {
          tag: "WATCH",
          name: "systemd .path + inotify",
          role: "待機負荷ゼロ監視",
          body: "カーネル通知でファイル追加時のみ imager scan --wait --notify を実行し、完了後すぐ終了します。",
        },
        {
          tag: "UNPACK",
          name: "POSIX ar / tar / 7z・unzip",
          role: "ユニバーサル展開",
          body: "標準コマンドで .AppImage・.deb・.tar.*・.zip を展開。sudo・FUSE・dpkg-deb不要。",
        },
        {
          tag: "DESKTOP",
          name: "XDG & Hicolor 準拠",
          role: "ランチャー & PATH統合",
          body: ".desktop登録、hicolorアイコン配置、検証済み ~/.local/bin リンクを自動管理します。",
        },
        {
          tag: "SAFETY",
          name: "ステージング & 保護ガード",
          role: "非破壊ライフサイクル",
          body: "アトミックな入れ替え、シンボリックリンク検証、トラバーサル拒否、アイコン保持で安全に運用できます。",
        },
      ],
    },
    craft: {
      heading: "日常利用を守る設計。",
      items: [
        {
          title: "安全なアイコン差し替え",
          body: "SVG・PNG・JPG・ICO対応。新アイコンを検証してから旧ファイルを置き換えます。",
        },
        {
          title: "リンク先の検証",
          body: "~/.local/bin内の既存コマンドを上書きしないよう、必ず対象を確認します。",
        },
        {
          title: "アトミックな更新",
          body: "展開が失敗してもメタデータ保存完了まで既存バンドルは保持されます。",
        },
      ],
    },
    installSection: {
      heading: "imager.josumaru.dev から導入",
      lead: "~/.local/bin/imagerへ導入するPOSIXシェルスクリプト。実行前に /install で確認できます。",
      tabs: {
        curl: "クイック導入",
        watch: "Auto-Watch付き",
        manual: "ソースからビルド",
      },
      curlHint: "Linuxバイナリを取得し、~/.local/bin/imager配置とランチャー登録を行います。",
      watchHint: "クイック導入に加え、待機負荷ゼロのsystemd --user .pathを有効化します。",
      manualHint: "Blood 0.0.30とwgpu-native v29が必要です。",
      copy: "コピー",
      copied: "コピー済",
      downloadLink: "バイナリ直接取得",
      uninstallLink: "削除スクリプト",
      requirementsTitle: "動作環境",
      requirementsBody: "Linux x86_64 / arm64。zenity・kdialogがあればダイアログ、notify-sendがあれば通知を利用できます。",
    },
    closing: {
      heading: "Linuxのダウンロードを、一か所に。",
      cta: "Imagerを導入",
    },
    footer: {
      tagline: "ユニバーサルLinuxアプリマネージャー。~/Applicationsに入れるだけで即座に起動できます。",
      note: "sudo不要、散らからない。",
      columns: {
        navigate: "メニュー",
        commands: "コマンド",
        openSource: "GitHub",
      },
      githubCta: "Josumaru/imager",
      openSourceLinks: {
        repo: "ソースコード",
        releases: "リリース",
        issues: "Issues",
        profile: "@Josumaru",
      },
      links: {
        install: "/install",
        download: "/download",
        uninstall: "/uninstall",
      },
      builtWith: "Blood 0.0.30 & wgpu-native",
      craftedBy: "制作:",
      backToTop: "トップへ",
      domain: "imager.josumaru.dev",
    },
  },
};
