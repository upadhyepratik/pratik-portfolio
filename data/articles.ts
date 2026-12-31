/**
 * Typed metadata manifest for all published Signal Tiles articles in Pratik OS.
 *
 * Markdown bodies live under `data/articles/<slug>.md` and are loaded on the
 * server via Node `fs` (`utils/articlesLoader.ts`). Compressed WebP images live
 * under `public/articles/<slug>/`.
 */

export type SignalCategory =
  | "all"
  | "research & strategy"
  | "retro compute & emacs"
  | "game engines & quake"
  | "early web & indie protocols"
  | "ethereum & protocol mechanics";

export type PastelAccent = "mint" | "sky" | "butter" | "lavender" | "peach";

export interface ArticleMeta {
  slug: string;
  title: string;
  category: Exclude<SignalCategory, "all">;
  pastelAccent: PastelAccent;
  readTime: string;
  webpCover: string;
  galleryImages?: string[];
  substackUrl?: string;
  externalUrl?: string;
  summary: string;
  featured?: boolean;
  isWide?: boolean;
}

export const SIGNAL_CATEGORIES: { id: SignalCategory; label: string }[] = [
  { id: "all", label: "all" },
  { id: "research & strategy", label: "research & strategy" },
  { id: "retro compute & emacs", label: "retro compute & emacs" },
  { id: "game engines & quake", label: "game engines & quake" },
  { id: "early web & indie protocols", label: "early web & indie protocols" },
  { id: "ethereum & protocol mechanics", label: "ethereum & protocol mechanics" },
];

export const PASTEL_META: Record<
  PastelAccent,
  { name: string; bgVar: string; borderVar: string; accentVar: string }
> = {
  mint: {
    name: "Mint Cream",
    bgVar: "var(--pastel-mint-bg)",
    borderVar: "var(--pastel-mint-border)",
    accentVar: "var(--pastel-mint-accent)",
  },
  sky: {
    name: "Soft Sky",
    bgVar: "var(--pastel-sky-bg)",
    borderVar: "var(--pastel-sky-border)",
    accentVar: "var(--pastel-sky-accent)",
  },
  butter: {
    name: "Butter Ice",
    bgVar: "var(--pastel-butter-bg)",
    borderVar: "var(--pastel-butter-border)",
    accentVar: "var(--pastel-butter-accent)",
  },
  lavender: {
    name: "Lavender Mist",
    bgVar: "var(--pastel-lavender-bg)",
    borderVar: "var(--pastel-lavender-border)",
    accentVar: "var(--pastel-lavender-accent)",
  },
  peach: {
    name: "Peach Sorbet",
    bgVar: "var(--pastel-peach-bg)",
    borderVar: "var(--pastel-peach-border)",
    accentVar: "var(--pastel-peach-accent)",
  },
};

export const ARTICLES_MANIFEST: ArticleMeta[] = [
  /* ── FEATURED WIDE (2×1): RESEARCH & STRATEGY ───────────────────── */
  {
    slug: "four_forecasts_seven_years_and_the_quiet_reinvention_of_work",
    title: "WEF Future of Jobs Report (2020–2027) Analysis",
    category: "research & strategy",
    pastelAccent: "butter",
    readTime: "8 min read",
    webpCover: "/articles/WEF-Future-of-Jobs-2020-2027-webp/1.webp",
    galleryImages: [
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/1.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/2.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/3.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/4.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/5.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/6.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/7.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/8.webp",
      "/articles/WEF-Future-of-Jobs-2020-2027-webp/9.webp",
    ],
    substackUrl:
      "https://substack.com/@pratikupadhye/note/p-229844395?r=8qfjcp&utm_source=notes-share-action&utm_medium=web",
    externalUrl: "https://www.linkedin.com/in/pratikupadhye",
    summary:
      "Four editions of the World Economic Forum’s Future of Jobs Report (2020–2027) compared side by side—automation reality checks, skill shifts, degree signals, and what they mean for building a career.",
    featured: true,
    isWide: true,
  },

  /* ── RETRO COMPUTE & EMACS (MINT CREAM) ─────────────────────────── */
  {
    slug: "emacs-parsing-the-future-on-a-40-year-old-editor",
    title: "Emacs: Parsing the Future on a 40-Year-Old Editor",
    category: "retro compute & emacs",
    pastelAccent: "mint",
    readTime: "2 min read",
    webpCover:
      "/articles/emacs-parsing-the-future-on-a-40-year-old-editor/img-1.webp",
    summary:
      "Emacs blends Tree-sitter, readable rx regex, a custom regex engine, and so-long safeguards to outparse many modern IDEs.",
  },
  {
    slug: "emacs-where-text-becomes-everything",
    title: "Emacs: Where Text Becomes Everything",
    category: "retro compute & emacs",
    pastelAccent: "mint",
    readTime: "2 min read",
    webpCover: "/articles/emacs-where-text-becomes-everything/img-1.webp",
    summary:
      "Emacs made plain text a platform: Org notebooks, Dired files, DocView PDFs, Projects, and Eshell—one editable, scriptable workspace.",
  },
  {
    slug: "remote-as-if-local-emacs-s-one-path-superpower",
    title: "Remote, As If Local: Emacs’s One-Path Superpower",
    category: "retro compute & emacs",
    pastelAccent: "mint",
    readTime: "2 min read",
    webpCover:
      "/articles/remote-as-if-local-emacs-s-one-path-superpower/img-1.webp",
    summary:
      "TRAMP made SSH, sudo, Docker & ADB feel local; with ange-ftp, auth-source & SQLite, Emacs anticipated remote-first development.",
  },
  {
    slug: "why-emacs-was-the-first-real-super-app",
    title: "Why Emacs Was the First Real Super App",
    category: "retro compute & emacs",
    pastelAccent: "mint",
    readTime: "2 min read",
    webpCover: "/articles/why-emacs-was-the-first-real-super-app/img-1.webp",
    summary:
      "Mail, IRC, web, calendars—Emacs packed an internet into Lisp buffers long before modern suites, chat apps, or browsers.",
  },
  {
    slug: "your-laptop-is-a-lisp-machine",
    title: "Your Laptop Is a Lisp Machine",
    category: "retro compute & emacs",
    pastelAccent: "mint",
    readTime: "3 min read",
    webpCover: "/articles/your-laptop-is-a-lisp-machine/img-1.webp",
    summary:
      "Emacs is a modern Lisp machine: JIT-compiled Lisp, hot-swappable C modules, and fast snapshot boot—beyond a text editor.",
  },

  /* ── GAME ENGINES & QUAKE (PEACH SORBET) ────────────────────────── */
  {
    slug: "the-code-that-fooled-a-generation-of-gamers",
    title: "The Code That Fooled a Generation of Gamers",
    category: "game engines & quake",
    pastelAccent: "peach",
    readTime: "6 min read",
    webpCover: "/articles/the-code-that-fooled-a-generation-of-gamers/img-1.webp",
    summary:
      "Quake faked motion with a 256-value lookup and UV offsets—shimmering water, drifting skies—the blueprint for modern shaders.",
  },
  {
    slug: "how-quake-rewrote-the-rules-of-hardware",
    title: "How Quake Rewrote the Rules of Hardware",
    category: "game engines & quake",
    pastelAccent: "peach",
    readTime: "5 min read",
    webpCover: "/articles/how-quake-rewrote-the-rules-of-hardware/img-1.webp",
    summary:
      "WAD hot-reloads, direct port probes, and LD_PRELOAD shims—Quake’s duct-tape hacks made messy 90s PCs play.",
  },
  {
    slug: "how-a-single-line-of-quake-s-code-predicted-the-future-of-ga",
    title: "How a Single Line of Quake's Code Predicted the Future of Gaming",
    category: "game engines & quake",
    pastelAccent: "peach",
    readTime: "4 min read",
    webpCover:
      "/articles/how-a-single-line-of-quake-s-code-predicted-the-future-of-ga/img-1.webp",
    summary:
      "Quake’s 1996 code pioneered fair play with remote screenshots and CRC file checks—proto anti-cheat that shaped modern gaming.",
  },
  {
    slug: "the-hidden-humor-of-quake-s-code",
    title: "The Hidden Humor of Quake’s Code",
    category: "game engines & quake",
    pastelAccent: "peach",
    readTime: "4 min read",
    webpCover: "/articles/the-hidden-humor-of-quake-s-code/img-1.webp",
    summary:
      "Quake’s code talks back: quitting taunts, honest load screens, and silly XOR secrets show the human makers behind the game.",
  },

  /* ── EARLY WEB & INDIE PROTOCOLS (SOFT SKY) ─────────────────────── */
  {
    slug: "drawing-the-web-by-hand",
    title: "Drawing the Web by Hand",
    category: "early web & indie protocols",
    pastelAccent: "sky",
    readTime: "3 min read",
    webpCover: "/articles/drawing-the-web-by-hand/img-1.webp",
    summary:
      "Mosaic’s handcrafted GUI and heuristic HTML made text clickable widgets, the moment the Web became touchable.",
  },
  {
    slug: "mosaic-the-everything-browser",
    title: "Mosaic, the Everything Browser",
    category: "early web & indie protocols",
    pastelAccent: "sky",
    readTime: "2 min read",
    webpCover: "/articles/mosaic-the-everything-browser/img-1.webp",
    summary:
      "In 1993, Mosaic juggled web and pre-web: HTTP, FTP, Gopher, WAIS, NNTP—and user-agent spoofs—an Internet in one window.",
  },
  {
    slug: "mosaic-the-stylus-browser",
    title: "Mosaic, the Stylus Browser",
    category: "early web & indie protocols",
    pastelAccent: "sky",
    readTime: "2 min read",
    webpCover: "/articles/mosaic-the-stylus-browser/img-1.webp",
    summary:
      "Stylus ink, HDF data, and DTM messaging—Mosaic hinted at a browser as canvas and lab bench, not just a reader.",
  },
  {
    slug: "small-web-big-impact",
    title: "Small Web Big Impact",
    category: "early web & indie protocols",
    pastelAccent: "sky",
    readTime: "3 min read",
    webpCover: "/articles/small-web-big-impact/img-1.webp",
    summary:
      "Mosaic proved small code can change the world: a few C files and a Makefile birthed the clickable web.",
  },
  {
    slug: "the-annotation-web-we-lost",
    title: "The Annotation Web We Lost",
    category: "early web & indie protocols",
    pastelAccent: "sky",
    readTime: "2 min read",
    webpCover: "/articles/the-annotation-web-we-lost/img-1.webp",
    summary:
      "In 1993, Mosaic shipped personal notes, shared annotations, and scriptable popups—an interactive web we abandoned.",
  },
  {
    slug: "the-code-that-connected-a-generation",
    title: "The Code That Connected a Generation",
    category: "game engines & quake",
    pastelAccent: "peach",
    readTime: "3 min read",
    webpCover: "/articles/the-code-that-connected-a-generation/img-1.webp",
    summary:
      "In net_main.c & net_dgrm.c, Quake forged deathmatch: fast UDP packets, console connects, mod-friendly code, and a random heartbeat.",
  },

  /* ── ETHEREUM & PROTOCOL MECHANICS (LAVENDER MIST) ──────────────── */
  {
    slug: "ethereum-pruning-uncovered-the-secret-to-staying-decentraliz",
    title: "Ethereum Pruning Uncovered: The Secret to Staying Decentralized",
    category: "ethereum & protocol mechanics",
    pastelAccent: "lavender",
    readTime: "4 min read",
    webpCover:
      "/articles/ethereum-pruning-uncovered-the-secret-to-staying-decentraliz/img-1.webp",
    summary:
      "Pruning removes stale state while “ancients” store history; archive mode is optional—cutting disk use so more people can run Ethereum nodes.",
  },
  {
    slug: "from-vault-to-assistant-how-eip-4337-turns-wallets-into-smar",
    title:
      "From Vault to Assistant: How EIP-4337 Turns Wallets into Smart Accounts",
    category: "ethereum & protocol mechanics",
    pastelAccent: "lavender",
    readTime: "3 min read",
    webpCover:
      "/articles/from-vault-to-assistant-how-eip-4337-turns-wallets-into-smar/img-1.webp",
    summary:
      "EIP-4337 makes wallets smart: rules, 2FA, social recovery, sponsored gas—policy-based signing enforced in Geth.",
  },
  {
    slug: "the-12-second-clock-how-ethereum-s-code-created-a-global-hea",
    title:
      "The 12-Second Clock: How Ethereum's Code Created a Global Heartbeat",
    category: "ethereum & protocol mechanics",
    pastelAccent: "lavender",
    readTime: "3 min read",
    webpCover:
      "/articles/the-12-second-clock-how-ethereum-s-code-created-a-global-hea/img-1.webp",
    summary:
      "Geth keeps Ethereum on a 12-second beat with timestamp validation, config constants, and consensus rules—global trust by code.",
  },
  {
    slug: "the-burn-ethereum-s-code-revolutionized-its-economy",
    title: "The Burn: Ethereum's Code Revolutionized Its Economy",
    category: "ethereum & protocol mechanics",
    pastelAccent: "lavender",
    readTime: "4 min read",
    webpCover:
      "/articles/the-burn-ethereum-s-code-revolutionized-its-economy/img-1.webp",
    summary:
      "EIP-1559 ends fee auctions with a self-adjusting base fee and burn—fairer pricing, enforced in Geth’s code.",
  },
  {
    slug: "the-end-of-waiting-snap-sync-s-snapshot-that-rebooted-ethere",
    title:
      "The End of Waiting: Snap Sync’s Snapshot that Rebooted Ethereum’s Speed",
    category: "ethereum & protocol mechanics",
    pastelAccent: "lavender",
    readTime: "4 min read",
    webpCover:
      "/articles/the-end-of-waiting-snap-sync-s-snapshot-that-rebooted-ethere/img-1.webp",
    summary:
      "Snap Sync lets new Ethereum nodes catch up in days via a verified state snapshot—Merkle-proofed speed without sacrificing trust.",
  },
];
