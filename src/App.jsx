import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { play, unlockAudio } from "./sound.js";
import cardBack from "./assets/card-back.webp";
import AboutDetails from "./AboutDetails.jsx";
import andikaProfile from "./assets/andika-profile.webp";   // 512px copy of andika-profile.png (1.6 MB -> ~30 KB)
import {
  ArrowUpRight, ChevronLeft, ChevronRight, Github, Linkedin, Mail, Volume2, VolumeX, X,
  Code2, WashingMachine, Flower2, Database, Cloud, MessageSquare, CalendarDays, Bot, Palette
} from "lucide-react";

// Set `image` to a path/URL of the real project screenshot (e.g. "/projects/nova.jpg", file in /public/projects).
// While it is empty, the card shows the foil suit placeholder in the same spot.
const projects = [
  {
    n: "01",
    image: "/projects/dik-laundry/logo.svg",
    heroImage: "/projects/dik-laundry/admin-dashboard.jpg",
    title: "DIK-LAUNDRY",
    type: "Laundry POS & operations",
    tag: "Full Stack",
    tone: "cyan",
    icon: <WashingMachine />,
    isReal: true,
    liveUrl: "https://dik-laundry.vercel.app",
    repoUrl: "https://github.com/andikakml/dik-laundry",
    description: "A modern laundry operations and POS management system built for real daily shop workflows.",
    overview: "Dik-Laundry is a full-stack laundry POS and operations platform designed for daily shop management—combining fast order intake, customizable multi-step laundry workflows, public token-based customer tracking, WhatsApp digital receipts, strict Admin/Staff role separation, and cashflow vs. receivables financial reporting.",
    role: "Full Stack Developer",
    timeline: "Production · 2026",
    stack: ["Laravel 13", "Blade", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    artifacts: [
      { title: "Staff workbench & WA alerts", image: "/projects/dik-laundry/staff-workbench.jpg" },
      { title: "Public customer tracking", image: "/projects/dik-laundry/public-tracking.jpg" },
      { title: "Cashflow & financial reports", image: "/projects/dik-laundry/financial-reports.jpg" },
      { title: "Dynamic services & stages", image: "/projects/dik-laundry/services-stages.jpg" },
    ],
  },
  {
    n: "02",
    image: "/projects/palette-lab/logo.svg",
    heroImage: "/projects/palette-lab/generator.png",
    title: "PALETTE LAB",
    type: "Design tooling",
    tag: "Frontend",
    tone: "violet",
    icon: <Palette />,
    isReal: true,
    liveUrl: "https://dk-palette-lab.vercel.app",
    repoUrl: "https://github.com/andikakml/palette-lab",
    description: "A modern client-side color palette and design tokens studio for generating, testing, and exporting accessible color systems.",
    overview: "Palette Lab is a 100% client-side design tooling app built for UI/UX designers and frontend developers—combining instant 5-color harmony generation with perceptual OKLCH 50–950 shade scales, real-time WCAG 2.1 contrast checking with auto-fix, interactive Light/Dark UI previews, and one-click export to CSS, Tailwind v4/v3, JSON tokens, and high-res PNG cards.",
    role: "Frontend Developer",
    timeline: "Production · 2026",
    stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite", "HTML5 Canvas", "Vercel"],
    artifacts: [
      { title: "WCAG 2.1 contrast checker", image: "/projects/palette-lab/contrast-checker.jpg" },
      { title: "Live UI preview · Light mode", image: "/projects/palette-lab/preview-light.jpg" },
      { title: "Live UI preview · Dark mode", image: "/projects/palette-lab/preview-dark.jpg" },
      { title: "Design token & PNG export", image: "/projects/palette-lab/token-export.png" },
    ],
  },
  {
    n: "03",
    image: "/projects/timeblock-desk/logo.svg",
    heroImage: "/projects/timeblock-desk/weekly-planner.jpg",
    title: "TIMEBLOCK",
    type: "Scheduling tool",
    tag: "Frontend",
    tone: "slate",
    icon: <CalendarDays />,
    isReal: true,
    liveUrl: "https://timeblock-desk.vercel.app",
    repoUrl: "https://github.com/andikakml/timeblock-desk",
    description: "A calm, 100% client-side weekly time-blocking planner for scheduling focus blocks, managing task backlogs, and staying on track.",
    overview: "Timeblock is a modern client-side scheduling studio built for deep work and weekly clarity—combining a 7-day drag-to-schedule grid with 15-minute snap resizing and automatic overlap layout, an unscheduled task backlog, a focused Agenda view with daily progress tracking, Web Worker & Web Audio focus reminders, a built-in Pomodoro timer, command palette, and Light/Dark themes.",
    role: "Frontend Developer",
    timeline: "Production · 2026",
    stack: ["React 19", "TypeScript", "Tailwind CSS v4", "Vite", "Native Date APIs", "Vercel"],
    artifacts: [
      { title: "Agenda view & daily progress", image: "/projects/timeblock-desk/agenda-view.jpg" },
      { title: "Reminders & focus alerts", image: "/projects/timeblock-desk/reminders-panel.jpg" },
      { title: "Time block editor & repeat rules", image: "/projects/timeblock-desk/block-editor.jpg" },
      { title: "Weekly planner · Light mode", image: "/projects/timeblock-desk/weekly-light.jpg" },
    ],
  },
  {
    n: "04",
    image: "/projects/lilium-amor/cover.jpg",
    heroImage: "/projects/lilium-amor/hero-lily.jpg",
    title: "LILIUM AMOR",
    type: "3D WebGL generative art",
    tag: "3D WebGL",
    tone: "blue",
    icon: <Flower2 />,
    isReal: true,
    liveUrl: "https://lilium-amor.vercel.app",
    repoUrl: "https://github.com/andikakml/lilium-amor",
    description: "An interactive 3D WebGL Oriental Lily sculpted entirely from 681 ways to say 'I love you' across world languages and regional dialects.",
    overview: "Lilium Amor is an interactive 3D generative typography experience built with Three.js—weaving 681 multilingual 'I love you' phrases across petals, leaves, stem, pistil, and stamens in real time. Visitors can orbit 360°, search any language or dialect with instant autocomplete, click individual phrases to zoom into glowing 3D petal callouts, toggle UnrealBloom glow vs. crisp typography, and replay the swirling bloom formation.",
    role: "Creative Frontend Developer",
    timeline: "Production · 2026",
    stack: ["Three.js", "WebGL", "JavaScript", "UnrealBloomPass", "Vite", "Vercel"],
    artifacts: [
      { title: "Instant search across 681 languages", image: "/projects/lilium-amor/language-search.jpg" },
      { title: "Interactive 3D petal callout & detail", image: "/projects/lilium-amor/petal-callout.jpg" },
      { title: "Crisp typography & stamen close-up", image: "/projects/lilium-amor/crisp-typography.jpg" },
      { title: "Swirling 3D bloom formation replay", image: "/projects/lilium-amor/swirl-formation.jpg" },
    ],
  },
  { n: "05", image: "", title: "PULSE API", type: "Developer tooling", tag: "Backend", tone: "cyan", icon: <Database />, description: "A REST API concept demonstrating structured endpoints, validation, and maintainable backend patterns.", overview: "Pulse API is a backend service concept designed around predictable REST endpoints, consistent validation, and clear resource organization.", role: "Backend Developer", timeline: "Concept study · 2026", stack: ["Node.js", "Express", "REST API", "Database"], artifacts: ["API resource map", "Endpoint reference", "Request validation", "Data model"] },
  { n: "06", image: "", title: "ORBIT NOTES", type: "Productivity app", tag: "Full Stack", tone: "slate", icon: <Code2 />, description: "A lightweight notes concept for capturing ideas and keeping everyday work organized.", overview: "Orbit Notes is a lightweight productivity concept for capturing thoughts, organizing notes, and finding information without friction.", role: "Full Stack Developer", timeline: "Concept study · 2026", stack: ["React", "Node.js", "Authentication", "Database"], artifacts: ["Notes workspace", "Editor & formatting", "Collections", "Search experience"] },
  { n: "07", image: "", title: "CLOUDLINE", type: "Infrastructure dashboard", tag: "DevOps", tone: "cyan", icon: <Cloud />, description: "A monitoring concept for keeping an eye on services, deployments, and uptime in one place.", overview: "Cloudline is a concept dashboard that gathers service health, deployment history, and alerts into a calm, readable overview for small teams.", role: "Full Stack Developer", timeline: "Concept study · 2026", stack: ["React", "Node.js", "Docker", "CI/CD"], artifacts: ["Service status board", "Deployment timeline", "Alert rules", "Usage metrics"] },
  { n: "08", image: "", title: "CHATTERBOX", type: "Messaging app", tag: "Full Stack", tone: "violet", icon: <MessageSquare />, description: "A real-time chat concept with channels, direct messages, and a clean conversation view.", overview: "Chatterbox explores real-time messaging with channels, presence, and threaded replies, designed to stay fast and uncluttered.", role: "Full Stack Developer", timeline: "Concept study · 2026", stack: ["React", "WebSocket", "Node.js", "Database"], artifacts: ["Channel list", "Conversation view", "Direct messages", "Notifications"] },
  { n: "09", image: "", title: "AUTOPILOT", type: "AI assistant", tag: "Full Stack", tone: "blue", icon: <Bot />, description: "An assistant concept that automates small repetitive tasks and summarizes the results.", overview: "Autopilot is a concept for an AI-powered helper that handles routine workflows, explains what it did, and keeps the user in control.", role: "Full Stack Developer", timeline: "Concept study · 2026", stack: ["React", "Node.js", "LLM API", "Queue"], artifacts: ["Task builder", "Run history", "Result summaries", "Settings & limits"] },
];

// ---- Card-deck motion ------------------------------------------------------
// Resting pose of a card that sits `k` places from the front of the deck.
// The whole fan is shifted back by half its spread so the deck sits dead-centre.
// Every card in the deck stays visible: each one behind the front card peeks out as a thin sliver.
const PEEK = projects.length - 1;
const fanSpread = () => (typeof window !== "undefined" && window.innerWidth <= 700 ? 6 : 9);
const restOf = (k) => {
  const sp = fanSpread(); const d = Math.min(k, PEEK);
  return { x: -d * sp + PEEK * sp / 2, y: -d * 2.2 + PEEK * 1.1, rotation: -d * 1.9 + PEEK * 0.95, rotationX: 0, rotationY: 0, scale: 1, opacity: 1 - k * 0.025 };
};
const rand = gsap.utils.random;
// Each project is dealt as a playing card: ace-high, one suit per project.
const FACES = [
  { rank: "A", suit: "♠", red: false },
  { rank: "K", suit: "♥", red: true },
  { rank: "Q", suit: "♦", red: true },
  { rank: "J", suit: "♣", red: false },
  { rank: "10", suit: "♠", red: false },
  { rank: "9", suit: "♥", red: true },
  { rank: "8", suit: "♦", red: true },
  { rank: "7", suit: "♣", red: false },
  { rank: "6", suit: "♠", red: false },
];
// ---- Ivory card art -----------------------------------------------------------
// Shared gradients: dark ink for black suits, crimson for red suits, and gold for the medallion. Rendered once per page.
const FoilDefs = React.memo(function FoilDefs() {
  const stops = {
    ink: [["0", "#2a2822"], ["1", "#14130f"]],
    crimson: [["0", "#a8333a"], ["1", "#7a1f27"]],
    gold: [["0", "#f0d58a"], ["0.5", "#c9a55a"], ["1", "#a98443"]],
  };
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {Object.entries(stops).map(([name, list]) => (
          <linearGradient key={name} id={`foil-${name}`} x1="0" y1="0" x2="0.6" y2="1">
            {list.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
});
function PipShape({ suit }) {
  if (suit === "♠") return <path d="M50 6C50 6 8 40 8 68C8 86 22 96 34 96C41 96 46 92 48 88C48 98 44 108 36 114L64 114C56 108 52 98 52 88C54 92 59 96 66 96C78 96 92 86 92 68C92 40 50 6 50 6Z" />;
  if (suit === "♥") return <path d="M50 112C50 112 6 78 6 42C6 24 18 14 32 14C42 14 49 20 50 28C51 20 58 14 68 14C82 14 94 24 94 42C94 78 50 112 50 112Z" />;
  if (suit === "♦") return <path d="M50 4C60 30 78 50 90 60C78 70 60 90 50 116C40 90 22 70 10 60C22 50 40 30 50 4Z" />;
  return (<><circle cx="50" cy="31" r="21" /><circle cx="27" cy="68" r="21" /><circle cx="73" cy="68" r="21" /><path d="M50 62C50 92 46 105 36 114L64 114C54 105 50 92 50 62Z" /></>);
}
// Small suit symbol (corner indices and chips) — SVG so it never turns into an emoji.
function SuitMark({ suit, red }) {
  return (
    <svg className="suit-mark" viewBox="0 0 100 120" aria-hidden="true" fill={`url(#foil-${red ? "crimson" : "ink"})`}><PipShape suit={suit} /></svg>
  );
}
// Placeholder for the image window (until `image` is set): graphite card-back lattice, a faint suit, and the project icon in a platinum medallion.
function CardArt({ suit, icon }) {
  return (
    <div className="cf-placeholder" aria-hidden="true">
      <i className="cf-lattice" />
      <svg className="cf-watermark" viewBox="0 0 100 120" fill="#dfe5ee"><PipShape suit={suit} /></svg>
      <span className="cf-medallion">{icon}</span>
    </div>
  );
}

// One playing card. Big serif rank + small suit in the corners (like a printed deck), a SQUARE window for the project image,
// the title bottom-left, and the arrow in the top-right corner.
const CardFace = React.memo(function CardFace({ project, face, showArrow = true }) {
  const rc = face.red ? "is-red" : "";
  return (
    <>
      <div className={`cf-index tl ${rc}`} aria-hidden="true"><b>{face.rank}</b><SuitMark suit={face.suit} red={face.red} /></div>
      <div className={`cf-index br ${rc}`} aria-hidden="true"><b>{face.rank}</b><SuitMark suit={face.suit} red={face.red} /></div>
      {showArrow && <span className="cf-arrow" aria-hidden="true"><ArrowUpRight /></span>}
      <div className="cf-art">
        {project.image
          ? <img src={project.image} alt="" loading="lazy" decoding="async" draggable="false" />
          : <CardArt suit={face.suit} icon={project.icon} />}
      </div>
      <div className="cf-caption"><h2>{project.title}</h2><small>{project.type}</small></div>
      <div className="card-gloss" aria-hidden="true" />
      <div className="card-sheen" aria-hidden="true" />
    </>
  );
});
const ABOUT_INTRO_TEXT = "Hi, I’m Andika, a Full Stack Developer. I build thoughtful digital experiences across frontend and backend development, combining clean interfaces, reliable systems, and careful attention to detail. I enjoy turning ideas into useful digital products and continuously learning modern web technologies.";
const ABOUT_INTRO_CHARS = Array.from(ABOUT_INTRO_TEXT);
const PROJECT_TAGS = ["All", ...Array.from(new Set(projects.map((p) => p.tag)))];
const projectSlug = (p) => p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const parseHash = () => {
  if (typeof window === "undefined") return { page: "about", project: null };
  const raw = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  if (!raw || raw === "about") return { page: "about", project: null };
  if (raw === "contact") return { page: "contact", project: null };
  if (raw === "works") return { page: "works", project: null };
  if (raw.startsWith("works/")) {
    const slug = raw.slice(6);
    const match = projects.find((p) => projectSlug(p) === slug) || null;
    return { page: "works", project: match };
  }
  return { page: "about", project: null };
};
const faceOf = (project) => FACES[Math.max(0, projects.findIndex((p) => p.n === project.n)) % FACES.length];
const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const initialRoute = useRef(parseHash()).current;
  const [mode, setMode] = useState("deck");
  const [page, setPage] = useState(initialRoute.page);
  const [listFilter, setListFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [entered, setEntered] = useState(false);
  const [gateMounted, setGateMounted] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const aboutCopyRef = useRef(null);
  const aboutBarRef = useRef(null);
  const [dayPhase, setDayPhase] = useState(() => { const h = new Date().getHours(); return h >= 6 && h < 16 ? "day" : h >= 16 && h < 19 ? "sunset" : h >= 4 && h < 6 ? "dawn" : "night"; });
  const soundRef = useRef(false);
  const audioContextRef = useRef(null);
  const lastScrollSoundRef = useRef(0);
  const [activeProject, setActiveProject] = useState(initialRoute.project);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [projectDirection, setProjectDirection] = useState("next");
  const [detailClosing, setDetailClosing] = useState(false);
  const [flyProject, setFlyProject] = useState(null);   // the card that flies between the list and the detail view
  const [listBusy, setListBusy] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const lightboxRef = useRef(null);
  lightboxRef.current = lightbox;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copiedTimerRef = useRef(0);
  const onCopyEmail = () => {
    navigator.clipboard?.writeText("andikakamaluddin1@gmail.com");
    window.clearTimeout(copiedTimerRef.current);
    setCopiedEmail(true);
    copiedTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
  };
  useEffect(() => () => window.clearTimeout(copiedTimerRef.current), []);
  const flyRef = useRef(null);
  const flyPlanRef = useRef(null);
  const closingRef = useRef(false);
  const closeRef = useRef(null);
  const prevPageRef = useRef(initialRoute.page);
  // Clicking the profile does not navigate anywhere: it just says "yeaayyy" for a second and the photo does a little happy hop.
  const [yay, setYay] = useState(false);
  const [yayKey, setYayKey] = useState(0);
  const yayTimerRef = useRef(0);
  const onBrandClick = () => {
    window.clearTimeout(yayTimerRef.current);
    setYayKey((k) => k + 1);
    setYay(true);
    playSound("yay");
    yayTimerRef.current = window.setTimeout(() => setYay(false), 1000);
  };
  useEffect(() => () => window.clearTimeout(yayTimerRef.current), []);
  const initialIdx = initialRoute.project ? Math.max(0, projects.findIndex((p) => p.n === initialRoute.project.n)) : 0;
  const [currentProjectIndex, setCurrentProjectIndex] = useState(initialIdx);
  const caseStudyRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const indexRef = useRef(initialIdx);
  const introRef = useRef(null);
  const dealingUntilRef = useRef(0);
  const hoverRectRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const previewRef = useRef(null);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const frameRef = useRef(0);
  const dragRef = useRef({ active: false, x: 0, y: 0, moved: false });
  const suppressClickRef = useRef(false);
  const openingRef = useRef(false);
  const lastTouchRef = useRef(0);
  // Browsers fire fake mouse events after a tap; ignore them so hover states don't get stuck on touch screens.
  const touchRecent = () => performance.now() - lastTouchRef.current < 900;

  // Loading progress is tied to actual app readiness: React mount, web fonts, and a painted frame.
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      setLoadProgress(12);
      await new Promise((resolve) => requestAnimationFrame(resolve));
      if (cancelled) return;
      setLoadProgress(35);
      try { if (document.fonts?.ready) await document.fonts.ready; } catch {}
      if (cancelled) return;
      setLoadProgress(82);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (cancelled) return;
      setLoadProgress(100);
      window.setTimeout(() => { if (!cancelled) setLoading(false); }, 280);
    };
    run();
    return () => { cancelled = true; };
  }, []);

  // All sounds live in sound.js (synthesised card-room foley). They only play once the visitor switches Sound on.
  const playSound = (kind = "tap", arg) => {
    if (!soundRef.current) return;
    play(kind, arg);
  };

  // Ambient lighting follows the device's local clock and refreshes once per minute.
  useEffect(() => {
    const updatePhase = () => {
      const h = new Date().getHours();
      setDayPhase(h >= 6 && h < 16 ? "day" : h >= 16 && h < 19 ? "sunset" : h >= 4 && h < 6 ? "dawn" : "night");
    };
    updatePhase();
    const timer = window.setInterval(updatePhase, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const toggleSound = () => {
    const next = !soundRef.current;
    if (next) { unlockAudio(); play("on"); } else play("off");
    soundRef.current = next;
    setSound(next);
  };

  useEffect(() => { soundRef.current = sound; }, [sound]);

  // First screen after loading: choose to enter with or without sound. Clicking is the user gesture browsers need to start audio,
  // so "with sound" means the shuffle you see next is already audible.
  const enterSite = (withSound) => {
    if (withSound) {
      unlockAudio();
      soundRef.current = true;
      setSound(true);
      play("enter");
    }
    setEntered(true);
    window.setTimeout(() => setGateMounted(false), 700);
  };

  useEffect(() => {
    const onClick = (event) => {
      const el = event.target.closest?.('button, a, [role="button"], .menu-backdrop');
      if (!el || el.closest(".sound-button, .gate-btn")) return;       // Sound toggle & Enter gate play their own sound
      if (el.closest(".poker-card, .list-project-row, .brand")) return; // these play their own sound
      if (el.matches(".menu-tab")) playSound("menu");
      else if (el.matches(".close-menu, .menu-backdrop")) playSound("menuClose");
      else if (el.matches(".detail-close, .detail-backdrop")) playSound("close");
      else if (el.closest(".mode-switch, .list-filters")) playSound("switch");
      else if (el.closest(".case-navigation")) playSound("flick");
      else if (el.matches(".copy-email")) playSound("copy");
      else if (el.closest(".menu-panel nav")) playSound("navigate");
      else if (el.matches(".about-btn, .case-link-btn, .contact-email") || el.closest(".contact-socials, .socials")) playSound("cta");
      else playSound("tap");
    };
    const onPointerOver = (event) => {
      if (event.pointerType === "touch" || touchRecent()) return;
      const el = event.target.closest?.('.menu-panel nav button, .about-btn, .about-card, .case-navigation button');
      if (!el || el.contains(event.relatedTarget)) return;
      playSound("chip");
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onPointerOver, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onPointerOver, true);
    };
  }, []);

  // Opening a project from the deck: the card is picked up, comes toward the camera, and dissolves into the detail view.
  const openProject = (project, cardEl) => {
    if (suppressClickRef.current) { suppressClickRef.current = false; return; }
    if (openingRef.current) return;
    playSound("open");
    if (prefersReducedMotion()) { setActiveProject(project); return; }
    if (!cardEl) { openFromList(project); return; }
    openingRef.current = true;
    setHoveredProject(null);
    dealingUntilRef.current = performance.now() + 1200;
    const cards = getCards();
    const others = cards.filter((c) => c !== cardEl);
    gsap.killTweensOf(cards);
    hoverQuickRef.current.el = null;
    cardEl.dataset.picked = "1";
    const w = cardEl.offsetWidth, h = cardEl.offsetHeight;
    const fit = Math.min((window.innerWidth * 0.86) / w, (window.innerHeight * 0.9) / h);
    const r = restOf(0);
    const tl = gsap.timeline();
    tl.set(cardEl, { transformPerspective: 1200 }, 0)
      // 1. chosen: lifts off the deck and squares up
      .to(cardEl, { y: r.y - 24, scale: 1.1, rotation: 0, rotationX: 0, rotationY: 0, duration: 0.22, ease: "power2.out" }, 0)
      .to(others, { opacity: 0, duration: 0.32, ease: "power1.in" }, 0.05)
      // 2. comes toward the camera
      .to(cardEl, { x: 0, y: 0, scale: fit, duration: 0.5, ease: "power3.in" }, 0.22)
      .to(cardEl, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0.55)
      // 3. detail view takes over; the deck quietly resets behind it
      .call(() => setActiveProject(project), null, 0.54)
      .call(() => {
        delete cardEl.dataset.picked;
        gsap.set(cardEl, { transformPerspective: 0 });
        layoutDeck(cards);
        openingRef.current = false;
      }, null, 0.85);
  };

  // List mode: the little preview card is chosen, comes toward the camera and dissolves into the detail view.
  const openFromList = (project) => {
    if (openingRef.current) return;
    openingRef.current = true;
    const prev = previewRef.current;
    const w = prev?.offsetWidth || 170, h = prev?.offsetHeight || 240;
    let sx, sy;
    if (prev) { sx = gsap.getProperty(prev, "x"); sy = gsap.getProperty(prev, "y"); }
    else {
      const px = pointerRef.current.x || window.innerWidth / 2, py = pointerRef.current.y || window.innerHeight / 2;
      sx = Math.min(px + 36, window.innerWidth - w - 12); sy = Math.min(Math.max(12, py - h / 2), window.innerHeight - h - 12);
    }
    const fit = Math.min((window.innerWidth * 0.86) / w, (window.innerHeight * 0.9) / h);
    flyPlanRef.current = (el) => {
      gsap.set(el, { x: sx, y: sy, scale: 1, rotation: 0, opacity: 1 });
      setListBusy(true);
      gsap.timeline()
        .to(el, { y: sy - 18, scale: 1.1, duration: 0.22, ease: "power2.out" }, 0)
        .to(el, { x: (window.innerWidth - w) / 2, y: (window.innerHeight - h) / 2, scale: fit, duration: 0.5, ease: "power3.in" }, 0.22)
        .to(el, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0.55)
        .call(() => setActiveProject(project), null, 0.54)
        .call(() => { setFlyProject(null); setListBusy(false); openingRef.current = false; }, null, 0.85);
    };
    setHoveredProject(null);
    setFlyProject(project);
  };

  // Closing the detail view plays the opening backwards: the card comes back from the camera to where it was picked up.
  const closeToDeck = (project) => {
    const cards = getCards();
    const n = cards.length;
    const i = projects.findIndex((p) => p.n === project.n);
    if (!n || i < 0) { setActiveProject(null); setDetailClosing(false); closingRef.current = false; return; }
    if (indexRef.current !== i) { indexRef.current = i; setCurrentProjectIndex(i); }   // the project we are closing becomes the front card
    gsap.killTweensOf(cards);
    hoverQuickRef.current.el = null;
    layoutDeck(cards);
    const el = cards[i], others = cards.filter((c) => c !== el);
    const fit = Math.min((window.innerWidth * 0.86) / el.offsetWidth, (window.innerHeight * 0.9) / el.offsetHeight);
    el.dataset.picked = "1";
    dealingUntilRef.current = performance.now() + 1200;
    gsap.set(el, { x: 0, y: 0, scale: fit, rotation: 0, rotationX: 0, rotationY: 0, opacity: 0, transformPerspective: 1200 });
    gsap.set(others, { opacity: 0 });
    gsap.timeline()
      .to(el, { opacity: 1, duration: 0.18, ease: "power1.out" }, 0.04)
      .to(el, { ...restOf(0), duration: 0.55, ease: "power3.out" }, 0.1)
      .call(() => { setActiveProject(null); setDetailClosing(false); }, null, 0.3)
      .to(others, { opacity: (idx, target) => restOf((cards.indexOf(target) - i + n) % n).opacity, duration: 0.4, ease: "power1.out" }, 0.35)
      .call(() => {
        delete el.dataset.picked;
        gsap.set(el, { transformPerspective: 0 });
        layoutDeck(cards);
        closingRef.current = false;
      }, null, 0.75);
  };
  const closeToList = (project) => {
    const row = document.querySelector(`[data-project="${project.n}"]`);
    flyPlanRef.current = (el) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const fit = Math.min((window.innerWidth * 0.86) / w, (window.innerHeight * 0.9) / h);
      const rr = row ? row.getBoundingClientRect() : { left: window.innerWidth * 0.3, width: window.innerWidth * 0.4, top: window.innerHeight / 2, height: 0 };
      const ex = Math.min(rr.left + rr.width * 0.6, window.innerWidth - w - 24);
      const ey = Math.min(Math.max(12, rr.top + rr.height / 2 - h / 2), window.innerHeight - h - 12);
      gsap.set(el, { x: (window.innerWidth - w) / 2, y: (window.innerHeight - h) / 2, scale: fit, rotation: 0, opacity: 0 });
      setListBusy(true);
      gsap.timeline()
        .to(el, { opacity: 1, duration: 0.18, ease: "power1.out" }, 0.04)
        .to(el, { x: ex, y: ey, scale: 1, duration: 0.55, ease: "power3.out" }, 0.1)
        .call(() => { setActiveProject(null); setDetailClosing(false); }, null, 0.3)
        .call(() => setListBusy(false), null, 0.4)
        .to(el, { opacity: 0, duration: 0.25, ease: "power1.in" }, 0.62)
        .call(() => { setFlyProject(null); closingRef.current = false; }, null, 0.9);
    };
    setFlyProject(project);
  };
  const closeProject = (withSound) => {
    if (!activeProject || closingRef.current || openingRef.current) return;
    if (withSound) playSound("close");
    if (prefersReducedMotion()) { setActiveProject(null); return; }
    closingRef.current = true;
    setDetailClosing(true);
    setHoveredProject(null);
    if (mode === "deck") closeToDeck(activeProject); else closeToList(activeProject);
  };
  closeRef.current = closeProject;

  // Runs a queued fly-card animation as soon as the card is on screen.
  useLayoutEffect(() => {
    if (!flyProject || !flyPlanRef.current || !flyRef.current) return;
    const plan = flyPlanRef.current;
    flyPlanRef.current = null;
    plan(flyRef.current);
  }, [flyProject]);

  const getCards = () => cardRefs.current.filter(Boolean);

  // Place every card on the table as one neat pile (before the shuffle starts).
  const gatherPile = (cards) => {
    const n = cards.length;
    cards.forEach((el, i) => {
      const k = (i - indexRef.current + n) % n;
      gsap.set(el, { xPercent: -50, yPercent: -50, x: 0, y: 0, rotation: 0, rotationX: 0, rotationY: 0, scale: 1, opacity: 1, zIndex: n - k });
      el.dataset.back = "1";   // the pile starts face-down: the card back shows until the flip
    });
  };

  // Turn a face-down card over: edge-on, swap to the face, finish the turn.
  const flipUp = (el, tl, at) => {
    tl.set(el, { transformPerspective: 1100 }, at)
      .to(el, { rotationY: 90, duration: 0.17, ease: "power2.in" }, at)
      .call(() => { delete el.dataset.back; }, null, at + 0.17)
      .fromTo(el, { rotationY: -90 }, { rotationY: 0, duration: 0.26, ease: "power2.out" }, at + 0.17)
      .set(el, { transformPerspective: 0 }, at + 0.43);
  };

  const layoutDeck = (cards) => {
    const n = cards.length;
    cards.forEach((el, i) => {
      const k = (i - indexRef.current + n) % n;
      gsap.set(el, { xPercent: -50, yPercent: -50, ...restOf(k), zIndex: n - k });
      delete el.dataset.back;
    });
  };

  // Riffle shuffle: cut the pile in two, then let the cards fall back in alternating.
  const riffleShuffle = () => {
    const cards = getCards();
    const n = cards.length;
    if (!n) return;
    if (prefersReducedMotion()) { layoutDeck(cards); return; }
    dealingUntilRef.current = performance.now() + (0.8 + n * 0.07) * 1000 + 100 + 800;
    playSound("shuffle", n);
    gatherPile(cards);
    const w = cards[0].offsetWidth;
    const ordered = cards
      .map((el, i) => ({ el, k: (i - indexRef.current + n) % n }))
      .sort((a, b) => a.k - b.k);
    const tl = gsap.timeline();
    ordered.forEach(({ el, k }) => {
      const left = k % 2 === 0;
      tl.to(el, {
        x: (left ? -1 : 1) * w * 0.62,
        y: rand(-10, 6),
        rotation: (left ? -1 : 1) * rand(7, 11),
        duration: 0.32,
        ease: "power3.out",
      }, 0.02 * k);
    });
    [...ordered].reverse().forEach(({ el, k }, order) => {
      tl.to(el, { ...restOf(k), duration: 0.4, ease: "back.out(1.5)" }, 0.4 + order * 0.07);
    });
    // The deck is square again, still face-down. Now it turns over, back of the fan first, the front card last.
    const flipAt = 0.4 + (n - 1) * 0.07 + 0.4 + 0.04;
    tl.call(() => playSound("reveal"), null, flipAt);
    [...ordered].reverse().forEach(({ el }, order) => flipUp(el, tl, flipAt + order * 0.035));
    introRef.current = tl;
  };

  // One deal: the top card is flicked out to the side and slips under the deck,
  // while the rest of the cards bounce forward a little like loose, shuffled cards.
  const stepDeck = (dir) => {
    if (openingRef.current) return;
    const cards = getCards();
    const n = cards.length;
    if (n < 2) return;
    if (introRef.current) { introRef.current.progress(1); introRef.current = null; }
    gsap.killTweensOf(cards);
    hoverQuickRef.current.el = null;
    cards.forEach((el) => { delete el.dataset.flying; delete el.dataset.back; });

    const oldIndex = indexRef.current;
    const newIndex = (oldIndex + dir + n) % n;
    indexRef.current = newIndex;
    setCurrentProjectIndex(newIndex);
    setHoveredProject(null); // the card under the cursor just changed; the next mouse move picks the new one
    hoverRectRef.current = null;
    hoverQuickRef.current.el = null;
    playSound("scroll");
    dealingUntilRef.current = performance.now() + 560;

    if (prefersReducedMotion()) {
      // Reduced motion: no flick or overshoot, just a short, calm slide into place.
      cards.forEach((el, i) => {
        const kNew = (i - newIndex + n) % n;
        gsap.set(el, { zIndex: n - kNew });
        gsap.to(el, { ...restOf(kNew), duration: 0.22, ease: "power1.out" });
      });
      return;
    }

    const moverIdx = dir === 1 ? oldIndex : (oldIndex + n - 1) % n;
    const w = cards[moverIdx].offsetWidth;
    const h = cards[moverIdx].offsetHeight;

    cards.forEach((el, i) => {
      const kNew = (i - newIndex + n) % n;
      const rest = restOf(kNew);
      if (i === moverIdx) {
        el.dataset.flying = "1";
        const tl = gsap.timeline({ onComplete: () => { delete el.dataset.flying; } });
        if (dir === 1) {
          tl.set(el, { zIndex: n + 2 })
            .to(el, { x: w * 0.8, y: -h * 0.05, rotation: rand(12, 17), scale: 1.05, duration: 0.2, ease: "power2.out" })
            .set(el, { zIndex: n - kNew })
            .to(el, { ...rest, duration: 0.34, ease: "back.out(1.35)" });
        } else {
          tl.set(el, { zIndex: 0 })
            .to(el, { x: w * 0.8, y: h * 0.04, rotation: rand(10, 14), scale: 1.02, opacity: 1, duration: 0.2, ease: "power2.out" })
            .set(el, { zIndex: n + 2 })
            .to(el, { ...rest, duration: 0.34, ease: "back.out(1.35)" })
            .set(el, { zIndex: n - kNew });
        }
      } else {
        gsap.set(el, { zIndex: n - kNew });
        gsap.timeline({ delay: kNew * 0.018 })
          .to(el, {
            x: rest.x + rand(-9, 9),
            y: rest.y + rand(-5, 5),
            rotation: rest.rotation + rand(-4, 4),
            opacity: rest.opacity,
            scale: 1,
            duration: 0.15,
            ease: "power1.out",
          })
          .to(el, { ...rest, duration: 0.38, ease: "back.out(1.8)" });
      }
    });
  };

  // Front card lifts and tilts toward the cursor, like a card held up to the light.
  // Mouse moves arrive far faster than frames; apply only the latest position once per frame with quickTo (zero tween churn).
  const hoverFrameRef = useRef({ id: 0, el: null, x: 0, y: 0 });
  const hoverQuickRef = useRef({ el: null, y: null, scale: null, rx: null, ry: null });
  const hoverCard = (event, i) => {
    if (performance.now() < dealingUntilRef.current || prefersReducedMotion()) return;
    const n = projects.length;
    if ((i - indexRef.current + n) % n !== 0) return;
    const el = event.currentTarget;
    // Measure the card once, at rest. Measuring the lifted / tilted card on every move made the tilt feed back on itself and jitter.
    if (event.type === "mouseenter" || !hoverRectRef.current) hoverRectRef.current = el.getBoundingClientRect();
    const f = hoverFrameRef.current;
    f.el = el; f.x = event.clientX; f.y = event.clientY;
    if (f.id) return;
    f.id = requestAnimationFrame(() => {
      f.id = 0;
      const r = hoverRectRef.current;
      if (!f.el || !r) return;
      const px = Math.min(1, Math.max(0, (f.x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (f.y - r.top) / r.height));
      f.el.style.setProperty("--mx", `${Math.round(px * 100)}%`);
      f.el.style.setProperty("--my", `${Math.round(py * 100)}%`);
      const q = hoverQuickRef.current;
      if (q.el !== f.el) {
        q.el = f.el;
        q.y = gsap.quickTo(f.el, "y", { duration: 0.35, ease: "power2.out" });
        q.scale = gsap.quickTo(f.el, "scale", { duration: 0.35, ease: "power2.out" });
        q.rx = gsap.quickTo(f.el, "rotationX", { duration: 0.35, ease: "power2.out" });
        q.ry = gsap.quickTo(f.el, "rotationY", { duration: 0.35, ease: "power2.out" });
      }
      const rest = restOf(0);
      q.y(rest.y - 16);
      q.scale(1.04);
      q.ry((px - 0.5) * 14);
      q.rx(-(py - 0.5) * 12);
    });
  };
  // Touch: the front card tilts toward the finger while it is pressed, like hovering on desktop.
  const tiltTouch = (touch) => {
    if (!touch || performance.now() < dealingUntilRef.current || prefersReducedMotion()) return;
    const el = cardRefs.current[indexRef.current];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (touch.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (touch.clientY - r.top) / r.height));
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.dataset.touch = "1";
    const rest = restOf(0);
    gsap.to(el, { y: rest.y - 10, scale: 1.03, rotationY: (px - 0.5) * 12, rotationX: -(py - 0.5) * 10, duration: 0.3, ease: "power2.out", overwrite: "auto" });
  };
  const untiltTouch = () => {
    getCards().forEach((el) => { delete el.dataset.touch; });
    if (performance.now() < dealingUntilRef.current) return;
    const el = cardRefs.current[indexRef.current];
    if (el) gsap.to(el, { ...restOf(0), duration: 0.45, ease: "power3.out", overwrite: "auto" });
  };
  const unhoverCard = (i) => {
    cancelAnimationFrame(hoverFrameRef.current.id); hoverFrameRef.current.id = 0; hoverFrameRef.current.el = null;
    hoverQuickRef.current.el = null;
    if (performance.now() < dealingUntilRef.current) return;
    const n = projects.length;
    const el = cardRefs.current[i];
    hoverRectRef.current = null;
    if (!el || (i - indexRef.current + n) % n !== 0) return;
    gsap.to(el, { ...restOf(0), duration: 0.5, ease: "power3.out", overwrite: "auto" });
  };

  // List mode: a little playing card follows the cursor.
  const previewQuickRef = useRef({ el: null, x: null, y: null, w: 170, h: 240 });
  const placePreview = (immediate) => {
    const el = previewRef.current;
    if (!el) return;
    const pq = previewQuickRef.current;
    if (pq.el !== el) {
      pq.el = el;
      pq.w = el.offsetWidth || 170;
      pq.h = el.offsetHeight || 240;
      pq.x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
      pq.y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
    }
    const { x, y } = pointerRef.current;
    const w = pq.w, h = pq.h;
    let tx = x + 36;
    let ty = Math.min(Math.max(12, y - h / 2), window.innerHeight - h - 12);
    if (pointerRef.current.touch) {
      // A finger covers the spot it presses, so the card floats above it (or below, near the top edge).
      tx = Math.min(Math.max(12, x - w / 2), window.innerWidth - w - 12);
      ty = y - h - 28 >= 12 ? y - h - 28 : Math.min(y + 44, window.innerHeight - h - 12);
    } else if (tx + w > window.innerWidth - 24) tx = x - 36 - w;
    el.style.setProperty("--mx", `${Math.round((x / window.innerWidth) * 100)}%`);
    el.style.setProperty("--my", `${Math.round((y / window.innerHeight) * 100)}%`);
    if (immediate) gsap.set(el, { x: tx, y: ty });
    else { pq.x(tx); pq.y(ty); }
  };
  const listFrameRef = useRef(0);
  const onListMove = (event) => {
    if (touchRecent()) return;
    pointerRef.current = { x: event.clientX, y: event.clientY };
    if (listFrameRef.current) return;
    listFrameRef.current = requestAnimationFrame(() => { listFrameRef.current = 0; placePreview(false); });
  };
  useEffect(() => {
    if (!hoveredProject || mode !== "list") return;
    if (!pointerRef.current.x) pointerRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    placePreview(true);
    return () => {
      if (listFrameRef.current) { cancelAnimationFrame(listFrameRef.current); listFrameRef.current = 0; }
    };
  }, [hoveredProject?.n, mode]);

  // Position cards before first paint, then shuffle once the loader is gone.
  useLayoutEffect(() => {
    if (page !== "works" || mode !== "deck") return;
    const cards = getCards();
    if (prefersReducedMotion()) layoutDeck(cards); else gatherPile(cards);
  }, [page, mode]);

  useEffect(() => {
    if (page !== "works" || mode !== "deck" || loading || !entered) return;
    riffleShuffle();
    return () => { introRef.current?.kill(); introRef.current = null; };
  }, [page, mode, loading, entered]);

  // Scroll / swipe / arrow keys deal the deck. Tuned to react instantly.
  useEffect(() => {
    if (page !== "works" || mode !== "deck") return;
    const stage = stageRef.current;
    if (!stage) return;
    const LOCK_MS = 260;
    let acc = 0, lastStepAt = 0, lastWheelAt = 0, lastAbs = 0, waitFresh = false;
    let touchY = 0;

    const step = (dir) => {
      const now = performance.now();
      if (now - lastStepAt < LOCK_MS) return false;
      lastStepAt = now;
      stepDeck(dir);
      return true;
    };

    const onWheel = (event) => {
      event.preventDefault();
      const now = performance.now();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : 1);
      const abs = Math.abs(delta);
      if (now - lastWheelAt > 140) { acc = 0; waitFresh = false; }
      lastWheelAt = now;
      // Ignore the decaying inertia tail of a trackpad swipe after a card was dealt.
      if (waitFresh) {
        const growing = abs > lastAbs * 1.15;
        lastAbs = abs;
        if (!growing && abs < 90) return;
        waitFresh = false;
      }
      lastAbs = abs;
      acc += delta;
      if (Math.abs(acc) >= 28) {
        if (step(acc > 0 ? 1 : -1)) waitFresh = true;
        acc = 0;
      }
    };

    const onTouchStart = (event) => {
      lastTouchRef.current = performance.now();
      touchY = event.touches[0]?.clientY ?? 0;
      tiltTouch(event.touches[0]);
    };
    const onTouchMove = (event) => {
      lastTouchRef.current = performance.now();
      const y = event.touches[0]?.clientY ?? touchY;
      const delta = touchY - y;
      if (Math.abs(delta) > 34 && step(delta > 0 ? 1 : -1)) touchY = y;
      else tiltTouch(event.touches[0]);
    };
    const onTouchEnd = () => { lastTouchRef.current = performance.now(); untiltTouch(); };
    const onKey = (event) => {
      if (event.target.closest?.("input, textarea")) return;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") step(1);
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") step(-1);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: true });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    stage.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      stage.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [page, mode]);

  // About details fade up as they scroll into view
  useEffect(() => {
    if (page !== "about") return;
    const section = document.querySelector(".about-page");
    if (!section) return;
    const items = section.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          if (section.scrollTop > 40) playSound("revealSection");
          io.unobserve(en.target);
        }
      });
    }, { root: section, threshold: 0.12 });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [page]);

  useEffect(() => {
    if (page !== "about") return;
    const section = document.querySelector(".about-page");
    const copyEl = aboutCopyRef.current;
    if (!section || !copyEl) return;
    const reading = section.querySelector(".about-reading");
    const spans = copyEl.children;
    const total = spans.length;
    if (!total) return;

    let maxReadingScroll = 1;
    let maxPageScroll = 1;
    let prevLit = -1;
    let rafId = 0;

    const measure = () => {
      maxReadingScroll = Math.max(1, (reading ? reading.offsetHeight : section.scrollHeight) - section.clientHeight);
      maxPageScroll = Math.max(1, section.scrollHeight - section.clientHeight);
    };

    const applyProgress = () => {
      rafId = 0;
      const top = section.scrollTop;
      const pageProgress = Math.max(0, Math.min(1, top / maxPageScroll));
      if (aboutBarRef.current) {
        aboutBarRef.current.style.transform = `scaleX(${pageProgress})`;
      }
      const progress = Math.max(0, Math.min(1, top / maxReadingScroll));
      const nextLit = Math.floor(progress * (total - 1)) + 1;
      if (nextLit === prevLit) return;
      if (prevLit < 0) {
        for (let i = 0; i < total; i++) spans[i].classList.toggle("is-lit", i < nextLit);
      } else if (nextLit > prevLit) {
        for (let i = prevLit; i < nextLit && i < total; i++) spans[i].classList.add("is-lit");
      } else {
        for (let i = nextLit; i < prevLit && i < total; i++) spans[i].classList.remove("is-lit");
      }
      prevLit = nextLit;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(applyProgress);
    };
    const onResize = () => {
      measure();
      if (!rafId) rafId = requestAnimationFrame(applyProgress);
    };

    measure();
    applyProgress();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    if (ro && section.lastElementChild) ro.observe(section.lastElementChild);
    section.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro?.disconnect();
      section.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [page]);

  const openLightbox = (project, targetSrc) => {
    const items = [
      ...(project.heroImage ? [{ src: project.heroImage, alt: `${project.title} — Overview` }] : []),
      ...project.artifacts
        .filter((item) => typeof item !== "string" && item.image)
        .map((item) => ({ src: item.image, alt: `${project.title} — ${item.title}` })),
    ];
    if (!items.length) return;
    const idx = Math.max(0, items.findIndex((it) => it.src === targetSrc));
    playSound("open");
    setLightbox({ items, index: idx });
  };
  const closeLightbox = () => {
    if (!lightboxRef.current) return;
    playSound("close");
    setLightbox(null);
  };
  const stepLightbox = (dir) => {
    setLightbox((lb) => {
      if (!lb || lb.items.length < 2) return lb;
      playSound("flick");
      return { ...lb, index: (lb.index + dir + lb.items.length) % lb.items.length };
    });
  };

  useEffect(() => {
    const onKey = (event) => {
      if (lightboxRef.current) {
        if (event.key === "Escape") { closeLightbox(); return; }
        if (event.key === "ArrowRight") { stepLightbox(1); return; }
        if (event.key === "ArrowLeft") { stepLightbox(-1); return; }
        return;
      }
      if (event.key === "Escape") {
        setMenuOpen((open) => {
          if (open) playSound("menuClose");
          return false;
        });
        closeRef.current?.(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setMenuOpen(false);
    setLightbox(null);
    if (prevPageRef.current !== page) {
      prevPageRef.current = page;
      setActiveProject(null);
    }
  }, [page]);

  // Sync URL hash for deep linking (#about, #works, #works/<slug>, #contact) & browser Back/Forward
  const pageRef = useRef(page);
  pageRef.current = page;
  const activeProjectRef = useRef(activeProject);
  activeProjectRef.current = activeProject;
  useEffect(() => {
    const target = page === "works" && activeProject ? `#works/${projectSlug(activeProject)}` : `#${page}`;
    if (page === "about" && !activeProject && !window.location.hash) return;
    if (window.location.hash !== target) {
      window.history.pushState(null, "", target);
    }
  }, [page, activeProject]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setLightbox(null);
      setMenuOpen(false);
      if (next.page !== pageRef.current) {
        prevPageRef.current = next.page;
        setPage(next.page);
        setActiveProject(next.project);
        if (next.project) {
          const idx = projects.findIndex((p) => p.n === next.project.n);
          if (idx >= 0) { indexRef.current = idx; setCurrentProjectIndex(idx); }
        }
        return;
      }
      if (next.page === "works") {
        if (!next.project && activeProjectRef.current) {
          closeRef.current?.(true);
        } else if (next.project && next.project.n !== activeProjectRef.current?.n) {
          setActiveProject(next.project);
        }
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const switchProject = (direction) => {
    if (!activeProject) return;
    const currentIndex = projects.findIndex((project) => project.n === activeProject.n);
    const offset = direction === "previous" ? -1 : 1;
    const nextProject = projects[(currentIndex + offset + projects.length) % projects.length];
    setProjectDirection(direction);
    setActiveProject(nextProject);
  };

  useEffect(() => {
    if (activeProject && caseStudyRef.current) {
      caseStudyRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [activeProject?.n]);

  const navigate = (nextPage) => {
    setMenuOpen(false);
    setPage(nextPage);
  };

  const activeFace = activeProject ? faceOf(activeProject) : null;
  const neighbourFace = (offset) => faceOf(projects[(projects.findIndex((p) => p.n === activeProject.n) + offset + projects.length) % projects.length]);
  const SUITS = ["♠", "♥", "♦", "♣"];

  return (
    <main className={`portfolio-app phase-${dayPhase}`}>
      <FoilDefs />
      {loading && (
        <div className="loading-screen" role="status" aria-live="polite" aria-label={`Loading ${loadProgress}%`}>
          <div className="loading-number">{loadProgress}<span>%</span></div>
          <div className="loading-track"><i style={{ width: `${loadProgress}%` }} /></div>
          <small>PREPARING EXPERIENCE</small>
        </div>
      )}
      {!loading && gateMounted && (
        <div className={`enter-gate ${entered ? "is-leaving" : ""}`} role="dialog" aria-modal="true" aria-label="Choose how to enter">
          <div className="gate-card">
            <span className="gate-mark"><img src={andikaProfile} alt="Andika profile" /></span>
            <small>ANDIKA · PORTFOLIO</small>
            <h1>Enter the deck</h1>
            <p>The cards have a voice: shuffles, flicks and taps. You can switch sound on or off at any time.</p>
            <div className="gate-actions">
              <button className="gate-btn primary" autoFocus onClick={() => enterSite(true)}><Volume2 size={17} /><span>Enter with sound</span></button>
              <button className="gate-btn" onClick={() => enterSite(false)}><VolumeX size={17} /><span>Enter without sound</span></button>
            </div>
          </div>
        </div>
      )}
      <header className="topbar">
        <button className={`brand ${yay ? "is-yay" : ""}`} onClick={onBrandClick} aria-label="Andika profile">
          <span className="brand-mark"><img src={andikaProfile} alt="Andika profile" /></span>
          <span className="brand-copy">
            <strong>andika</strong>
            {/* <small>full stack developer</small> */}
          </span>
          <span className="brand-hint" aria-hidden="true">click me</span>
          {yay && <span className="brand-yay" key={`t${yayKey}`} role="status">yeaayyy</span>}
          {yay && (
            <span className="brand-sparks" key={`s${yayKey}`} aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--a": `${i * 36}deg`, "--d": `${38 + (i % 3) * 12}px` }} />)}
            </span>
          )}
        </button>

        {page === "works" && (
          <div className="mode-switch">
            <button className={mode === "deck" ? "selected" : ""} onClick={() => setMode("deck")}>deck</button>
            <button className={mode === "list" ? "selected" : ""} onClick={() => setMode("list")}>list</button>
            <span className="switch-divider" />
            <button className="sound-button" onClick={toggleSound} aria-label="Toggle sound">
              {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span>sound</span>
            </button>
          </div>
        )}
      </header>

      {page === "works" && (
        <section className={`work-page ${mode === "list" ? "list-mode" : ""}`}>
          {mode === "deck" ? (
            <div className="spiral-stage poker-deck-stage" ref={stageRef}>
              <div className="deck-counter" aria-live="polite">
                <strong>{String(currentProjectIndex + 1).padStart(2, "0")}</strong>
                <span>/</span>
                <small>{String(projects.length).padStart(2, "0")}</small>
              </div>
              <div className="deck-hint"><em><i className="hint-pc">SCROLL</i><i className="hint-touch">SWIPE</i> TO SHUFFLE</em> <span>↓</span></div>
              <div className="spiral-vignette" />
              {projects.map((project, index) => {
                const deckOffset = (index - currentProjectIndex + projects.length) % projects.length;
                return (
                <article
                  key={project.n}
                  ref={(el) => { cardRefs.current[index] = el; }}
                  className={`project-card poker-card tone-${project.tone} ${deckOffset === 0 ? "is-front" : "is-behind"}`}
                  style={{ "--k": deckOffset }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${project.title} project details`}
                  onMouseEnter={(event) => { if (touchRecent()) return; setHoveredProject(project); if (index === indexRef.current) playSound("hover"); hoverCard(event, index); }}
                  onMouseMove={(event) => {
                    if (touchRecent()) return;
                    if (index === indexRef.current && hoveredProject?.n !== project.n) setHoveredProject(project);
                    hoverCard(event, index);
                  }}
                  onMouseLeave={() => { if (touchRecent()) return; setHoveredProject(null); unhoverCard(index); }}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  onClick={(event) => openProject(project, event.currentTarget)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProject(project, event.currentTarget);
                    }
                  }}
                >
                  <CardFace project={project} face={FACES[index % FACES.length]} />
                  <span className="card-back" aria-hidden="true" style={{ backgroundImage: `url(${cardBack})` }} />
                </article>
              );})}
              {hoveredProject && (() => { const f = faceOf(hoveredProject); return (
                <div className="spiral-hover-label" key={hoveredProject.n}>
                  <span className={`hover-chip ${f.red ? "is-red" : ""}`}><b>{f.rank}</b><SuitMark suit={f.suit} red={f.red} /></span>
                  <strong>{hoveredProject.title}</strong>
                  <ArrowUpRight size={16} />
                </div>
              ); })()}
            </div>
          ) : (
            <>
            <div className={`list-projects ${listBusy ? "is-busy" : ""}`} onMouseMove={onListMove}>
              <div className="list-filters" role="tablist" aria-label="Filter projects by category">
                {PROJECT_TAGS.map((tag) => (
                  <button
                    key={tag}
                    role="tab"
                    aria-selected={listFilter === tag}
                    className={listFilter === tag ? "is-active" : ""}
                    onClick={() => { setHoveredProject(null); setListFilter(tag); }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              {(listFilter === "All" ? projects : projects.filter((p) => p.tag === listFilter)).map((project) => {
                const f = faceOf(project);
                return (
                <article
                  key={project.n}
                  data-project={project.n}
                  className={`list-project-row ${hoveredProject && hoveredProject.n !== project.n ? "is-muted" : ""} ${hoveredProject?.n === project.n ? "is-hovered" : ""}`}
                  onMouseEnter={() => { if (!touchRecent()) { setHoveredProject(project); playSound("hover"); } }}
                  onMouseLeave={() => { if (!touchRecent()) setHoveredProject(null); }}
                  onPointerDown={(event) => {
                    if (event.pointerType === "mouse") return;
                    lastTouchRef.current = performance.now();
                    pointerRef.current = { x: event.clientX, y: event.clientY, touch: true };
                    setHoveredProject(project);
                  }}
                  onPointerUp={(event) => { if (event.pointerType !== "mouse") { lastTouchRef.current = performance.now(); setHoveredProject(null); } }}
                  onPointerCancel={(event) => { if (event.pointerType !== "mouse") setHoveredProject(null); }}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  role="button"
                  tabIndex={0}
                  onClick={() => openProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProject(project);
                    }
                  }}
                >
                  <span className={`list-index ${f.red ? "is-red" : ""}`} aria-hidden="true"><b>{f.rank}</b><SuitMark suit={f.suit} red={f.red} /><span className="card-gloss" /></span>
                  <div><small>{project.type}</small><h2>{project.title}</h2></div>
                  <span className="list-tag">{project.tag}</span>
                  <ArrowUpRight className="list-arrow" />
                </article>
              );})}
            </div>
            {flyProject && (
              <div className="list-hover-card fly-card" ref={flyRef} aria-hidden="true" style={{ opacity: 0 }}>
                <div className={`poker-card mini-card tone-${flyProject.tone}`}>
                  <CardFace project={flyProject} face={faceOf(flyProject)} showArrow={false} />
                </div>
              </div>
            )}
            {hoveredProject && (
              <div className="list-hover-card" ref={previewRef} key={hoveredProject.n} aria-hidden="true">
                <div className={`poker-card mini-card tone-${hoveredProject.tone}`}>
                  <CardFace project={hoveredProject} face={faceOf(hoveredProject)} showArrow={false} />
                </div>
              </div>
            )}
            </>
          )}
        </section>
      )}

      {page === "about" && (
        <section className="inner-page about-page">
          <div className="about-scroll-progress" aria-hidden="true"><i ref={aboutBarRef} /></div>
          <div className="about-reading">
            <div className="about-sticky">
              <div className="inner-eyebrow">A LITTLE ABOUT ME</div>
            <p className="about-kinetic-copy" ref={aboutCopyRef} aria-label={ABOUT_INTRO_TEXT}>
              {ABOUT_INTRO_CHARS.map((char, index) => <span key={index}>{char}</span>)}
            </p>
            </div>
          </div>
          <AboutDetails photo={andikaProfile} />
        </section>
      )}

      {page === "contact" && (
        <section className="inner-page contact-page">
          <div className="contact-main">
            <div className="inner-eyebrow">LET’S TALK ✦ </div>
            <h1>contact</h1>
            <p className="contact-intro">Available worldwide for full-stack engineering, cloud infrastructure, and creative digital collaborations.</p>
            <a className="contact-email" href="mailto:andikakamaluddin1@gmail.com">andikakamaluddin1<span className="email-at">@gmail.com</span></a>
            <button className={`copy-email ${copiedEmail ? "is-copied" : ""}`} onClick={onCopyEmail}>{copiedEmail ? "COPIED ✓" : "COPY EMAIL"}</button>
            <div className="contact-info-grid">
              <div className="contact-info-block"><span>LOCATION</span><strong>Remote collaboration</strong><small>Worldwide remote collaboration</small></div>
              <div className="contact-info-block"><span>AVAILABILITY</span><strong><i /> Available</strong><small>Open for freelance and remote work</small></div>
              <div className="contact-info-block"><span>CONNECT</span><div className="contact-socials"><a href="https://github.com/andikakml" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://linkedin.com/in/andika-‎kamaluddin-19046b329" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://instagram.com/and.ka_k" target="_blank" rel="noreferrer">INSTAGRAM ↗</a></div></div>
            </div>
          </div>
        </section>
      )}

      {activeProject && (
        <div className={`project-detail-overlay ${detailClosing ? "is-closing" : ""}`} role="dialog" aria-modal="true" aria-labelledby="project-detail-title">
          <button className="detail-backdrop" onClick={() => closeProject()} aria-label="Close project details" />
          <section className="project-case-study" ref={caseStudyRef}>
            <div className="case-topbar">
              <span className="case-brand"><span className="brand-mark"><img src={andikaProfile} alt="Andika profile" /></span><span>andika <small>selected work</small></span></span>
              <button className="detail-close" onClick={() => closeProject()}>close <X size={16} /></button>
            </div>
            <div key={activeProject.n} className={`case-content project-transition-${projectDirection}`}>
              <div className="case-heading">
                <div className="detail-number"><span className={`hover-chip inline ${activeFace.red ? "is-red" : ""}`}><b>{activeFace.rank}</b><i>{activeFace.suit}</i></span><span>PROJECT {activeProject.n} / {activeProject.isReal ? "LIVE PROJECT" : "CONCEPT"}</span></div>
                <h1 id="project-detail-title">{activeProject.title.toLowerCase()}</h1>
                <p>{activeProject.type}</p>
              </div>

              <div className={`case-hero tone-${activeProject.tone}`}>
                <div className="case-hero-copy">
                  <div className={`poker-card mini-card hero-card tone-${activeProject.tone}`} aria-hidden="true">
                    <CardFace project={activeProject} face={activeFace} showArrow={false} />
                  </div>
                  <span>PROJECT PREVIEW</span>
                  <strong>{activeProject.title}</strong>
                  <p>{activeProject.description}</p>
                  {(activeProject.liveUrl || activeProject.repoUrl) && (
                    <div className="case-hero-actions">
                      {activeProject.liveUrl && (
                        <a className="about-btn primary case-link-btn" href={activeProject.liveUrl} target="_blank" rel="noreferrer">
                          <span>Live Demo</span>
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                      {activeProject.repoUrl && (
                        <a className="about-btn case-link-btn" href={activeProject.repoUrl} target="_blank" rel="noreferrer">
                          <Github size={16} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <div className="case-product-mock">
                  <div className="mock-top"><i /><i /><i /><span>{activeProject.liveUrl ? activeProject.liveUrl.replace(/^https?:\/\//, "") : `${activeProject.title.toLowerCase().replaceAll(" ", "")}.app`}</span></div>
                  {activeProject.heroImage ? (
                    <button
                      type="button"
                      className="mock-body mock-screenshot is-zoomable"
                      onClick={() => openLightbox(activeProject, activeProject.heroImage)}
                      aria-label={`Zoom ${activeProject.title} preview screenshot`}
                    >
                      <img src={activeProject.heroImage} alt={`${activeProject.title} preview`} loading="lazy" decoding="async" />
                    </button>
                  ) : (
                    <div className="mock-body">
                      <div className="mock-sidebar"><b>{activeProject.icon}</b><i /><i /><i /><i /></div>
                      <div className="mock-main">
                        <div className="mock-welcome"><span>Workspace overview</span><b>Good afternoon, Andika</b></div>
                        <div className="mock-metrics"><i /><i /><i /></div>
                        <div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /><span /></div>
                        <div className="mock-table"><i /><i /><i /><i /></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <section className="case-overview">
                <div><span className="case-section-label">OVERVIEW</span><p>{activeProject.overview}</p></div>
                <div className="case-facts">
                  <div><small>ROLE</small><strong>{activeProject.role}</strong></div>
                  <div><small>STACK</small><div className="detail-stack">{activeProject.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
                  <div><small>TIMELINE</small><strong>{activeProject.timeline}</strong></div>
                </div>
              </section>

              <section className="case-artifacts">
                <div className="case-artifacts-heading"><div><span className="case-section-label">INSIDE THE PROJECT</span><h2>Additional details</h2></div><span>04 CARDS</span></div>
                <div className="artifact-grid">
                  {activeProject.artifacts.map((item, index) => {
                    const label = typeof item === "string" ? item : item.title;
                    const img = typeof item === "string" ? "" : item.image;
                    return (
                      <article className={`artifact-card artifact-${index + 1}`} key={label}>
                        <div className="artifact-window">
                          <div className="artifact-window-top"><i /><i /><i /><span>{String(index + 1).padStart(2, "0")}</span></div>
                          {img ? (
                            <button
                              type="button"
                              className="artifact-window-content artifact-screenshot is-zoomable"
                              onClick={() => openLightbox(activeProject, img)}
                              aria-label={`Zoom ${label} screenshot`}
                            >
                              <img src={img} alt={label} loading="lazy" decoding="async" />
                            </button>
                          ) : (
                            <div className="artifact-window-content">
                              <div className="artifact-side"><b>{activeProject.icon}</b><i /><i /><i /><i /></div>
                              <div className="artifact-lines"><strong>{label}</strong><div className="artifact-metric-row"><i /><i /><i /></div><div className="artifact-bars"><i /><i /><i /><i /><i /></div><div className="artifact-list-lines"><i /><i /><i /></div></div>
                            </div>
                          )}
                        </div>
                        <div className="artifact-caption"><span className={`artifact-chip ${index % 4 === 1 || index % 4 === 2 ? "is-red" : ""}`}><b>{index + 1}</b><i>{SUITS[index % 4]}</i></span><strong>{label}</strong></div>
                      </article>
                    );
                  })}
                </div>
              </section>

              <div className="case-navigation">
                <button onClick={() => switchProject("previous")}><span className={`hover-chip ${neighbourFace(-1).red ? "is-red" : ""}`}><b>{neighbourFace(-1).rank}</b><i>{neighbourFace(-1).suit}</i></span><small>PREVIOUS WORK</small><strong>{projects[(projects.findIndex(p => p.n === activeProject.n) + projects.length - 1) % projects.length].title}</strong></button>
                <button onClick={() => switchProject("next")}><span className={`hover-chip ${neighbourFace(1).red ? "is-red" : ""}`}><b>{neighbourFace(1).rank}</b><i>{neighbourFace(1).suit}</i></span><small>NEXT WORK</small><strong>{projects[(projects.findIndex(p => p.n === activeProject.n) + 1) % projects.length].title}</strong></button>
              </div>
              {!activeProject.isReal && (
                <div className="case-disclaimer">Concept project for portfolio demonstration · Replace with actual project material when available</div>
              )}
            </div>
          </section>
        </div>
      )}

      {lightbox && (
        <div className="lightbox-overlay" role="dialog" aria-modal="true" aria-label={lightbox.items[lightbox.index]?.alt || "Image preview"}>
          <button className="lightbox-backdrop" onClick={closeLightbox} aria-label="Close preview" />
          <div className="lightbox-shell">
            <div className="lightbox-topbar">
              <span className="lightbox-caption">
                <strong>{lightbox.items[lightbox.index]?.alt}</strong>
                {lightbox.items.length > 1 && <small>{lightbox.index + 1} / {lightbox.items.length}</small>}
              </span>
              <button className="lightbox-close" onClick={closeLightbox} aria-label="Close preview"><X size={18} /></button>
            </div>
            <div className="lightbox-stage">
              {lightbox.items.length > 1 && (
                <button className="lightbox-nav prev" onClick={() => stepLightbox(-1)} aria-label="Previous screenshot"><ChevronLeft size={22} /></button>
              )}
              <img src={lightbox.items[lightbox.index]?.src} alt={lightbox.items[lightbox.index]?.alt || ""} />
              {lightbox.items.length > 1 && (
                <button className="lightbox-nav next" onClick={() => stepLightbox(1)} aria-label="Next screenshot"><ChevronRight size={22} /></button>
              )}
            </div>
          </div>
        </div>
      )}

      <button className="menu-tab" onClick={() => setMenuOpen(true)} aria-label="Open menu">
        {Array.from({ length: 4 }, (_, index) => <span key={index}>open menu</span>)}
      </button>

      <div className={`menu-overlay ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />
        <aside className="menu-panel">
          <button className="close-menu" onClick={() => setMenuOpen(false)}>close <X size={16} /></button>
          <nav>
            <button className={page === "about" ? "current" : ""} onClick={() => navigate("about")}>about</button>
            <button className={page === "works" ? "current" : ""} onClick={() => navigate("works")}>works</button>
            <button className={page === "contact" ? "current" : ""} onClick={() => navigate("contact")}>contact</button>
          </nav>
          <div className="menu-bottom">
            <button onClick={toggleSound}>{sound ? <Volume2 /> : <VolumeX />} sound {sound ? "on" : "off"}</button>
            <div className="socials">
              <a href="https://github.com/andikakml" target="_blank" rel="noreferrer"><Github /></a>
              <a href="https://linkedin.com/in/andika-‎kamaluddin-19046b329" target="_blank" rel="noreferrer"><Linkedin /></a>
              <a href="mailto:andikakamaluddin1@gmail.com"><Mail /></a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
