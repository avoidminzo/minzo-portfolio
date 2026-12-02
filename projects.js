/**
 * PORTFOLIO PROJECTS DATA — MINZO (MINZONABIDO)
 * ---------------------------------------------------------------------------
 * Edit, reorder, or replace any project below with your own work.
 *
 * Fields:
 *  - slug:        URL hash identifier (e.g. #work/kinetix-api)
 *  - title:       Project title shown below the card & in the project window
 *  - year:        Year string (e.g. "2026")
 *  - layout:      "featured-right" | "featured-left" | "pair-tall" | "pair-wide"
 *                 Controls the staggered asymmetric editorial rhythm like aerukart.com/work
 *  - categories:  Filter tags matching the filter bar:
 *                 "UI DESIGN" | "FRONTEND" | "BACKEND" | "PYTHON" | "NODE.JS"
 *  - image:       Path to cover image (or replace with your own screenshot / mockup)
 *  - summary:     Short 1–2 sentence overview in the project window
 *  - client:      Client or concept label
 *  - discipline:  Role / focus area
 *  - deliverables: Array of uppercase deliverable tags
 *  - tools:       Tech stack badges shown in the "Tools used" grid
 *  - overview:    Detailed paragraphs for the project window case study
 *  - metrics:     3 highlight stats shown in the project window
 *  - codeSnippet: Optional architecture / code preview shown in the project window
 *  - liveUrl:     Optional live demo URL (set to "#" or your repo URL)
 *  - repoUrl:     GitHub repository URL
 */

window.PORTFOLIO_PROJECTS = [
  {
    slug: "kinetix-api-studio",
    title: "Kinetix API Studio",
    year: "2026",
    layout: "featured-right",
    categories: ["BACKEND", "UI DESIGN", "NODE.JS"],
    image: "./assets/projects/kinetix-api.jpg",
    accentLabel: "TELEMETRY & API CONSOLE",
    summary:
      "A real-time API observability console and request playground built with Node.js WebSockets and a sharp Swiss-grid dark interface.",
    client: "Concept Studio",
    discipline: "Backend Architecture & UI Design",
    deliverables: ["API GATEWAY", "WEBSOCKET STREAM", "UI DESIGN SYSTEM", "DARK CONSOLE"],
    tools: ["Node.js", "JavaScript", "HTML5", "CSS3", "WebSockets"],
    metrics: [
      { label: "MEDIAN LATENCY", value: "14ms" },
      { label: "EVENTS / SEC", value: "12.4K" },
      { label: "UPTIME SLA", value: "99.98%" }
    ],
    overview: [
      "Kinetix API Studio reimagines developer telemetry without noisy dashboards. Designed around strict vertical alignment and high-contrast monochrome surfaces, every route, status code, and payload diff stays scannable at a glance.",
      "Under the hood, a lightweight Node.js streaming worker aggregates incoming request spans over persistent WebSockets, letting engineers replay edge failures and inspect headers in real time."
    ],
    codeSnippet: `// Node.js stream aggregator — Kinetix Telemetry
export async function streamSpan(socket, span) {
  const payload = {
    route: span.method + " " + span.path,
    status: span.code,
    latencyMs: Number(span.duration.toFixed(2)),
    region: "dac-edge-01"
  };
  socket.send(JSON.stringify(payload));
}`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  },
  {
    slug: "dhaka-transit-pulse",
    title: "Dhaka Transit Pulse",
    year: "2026",
    layout: "pair-tall",
    categories: ["UI DESIGN", "FRONTEND", "PYTHON"],
    image: "./assets/projects/dhaka-transit.jpg",
    accentLabel: "CIVIC MOBILITY UI",
    summary:
      "Live urban commuter dashboard visualizing metro rail intervals, bus corridor congestion, and route ETAs across Dhaka.",
    client: "Urban Lab Concept",
    discipline: "UI Design & Data Visualization",
    deliverables: ["INTERFACE DESIGN", "ROUTE ENGINE", "PYTHON ETL", "RESPONSIVE WEB"],
    tools: ["Python", "HTML5", "CSS3", "JavaScript", "Canvas API"],
    metrics: [
      { label: "CORRIDORS MAPPED", value: "42" },
      { label: "REFRESH CADENCE", value: "5s" },
      { label: "LIGHTHOUSE SCORE", value: "99" }
    ],
    overview: [
      "Built with Bangladesh commuters in mind, Dhaka Transit Pulse strips away map clutter to highlight only active arterial corridors, transfer hubs, and live headway timers.",
      "A Python ingestion pipeline normalizes GTFS and crowd-sourced GPS pings into compact JSON frames consumed by a 60fps HTML5 Canvas layer."
    ],
    codeSnippet: `# Python headway calculator
def estimate_headway(timestamps: list[int]) -> float:
    gaps = [b - a for a, b in zip(timestamps, timestamps[1:])]
    return round(sum(gaps) / max(len(gaps), 1), 1)`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  },
  {
    slug: "vespera-commerce",
    title: "Vespera Commerce",
    year: "2025",
    layout: "pair-wide",
    categories: ["UI DESIGN", "FRONTEND", "NODE.JS"],
    image: "./assets/projects/vespera-commerce.jpg",
    accentLabel: "EDITORIAL STOREFRONT",
    summary:
      "Headless dark-mode storefront pairing editorial lookbook pacing with an instant Node.js cart and checkout service.",
    client: "Vespera Studio",
    discipline: "UI Design & Full-Stack Web",
    deliverables: ["DESIGN DIRECTION", "FRONTEND BUILD", "CART API", "MICRO-INTERACTIONS"],
    tools: ["HTML5", "CSS3", "JavaScript", "Node.js", "REST API"],
    metrics: [
      { label: "FIRST PAINT", value: "0.6s" },
      { label: "CHECKOUT STEPS", value: "2" },
      { label: "CONVERSION LIFT", value: "+34%" }
    ],
    overview: [
      "Vespera rejects generic e-commerce templates in favor of magazine-grade whitespace, crisp 0px borders, and tactile hover states.",
      "A zero-framework JavaScript front end communicates with a stateless Node.js order service for sub-second variant switching and stock validation."
    ],
    codeSnippet: `// Instant cart state sync
async function syncCartItem(sku, qty) {
  const res = await fetch("/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sku, qty })
  });
  return res.json();
}`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  },
  {
    slug: "pyforge-cli-monitor",
    title: "PyForge CLI & Monitor",
    year: "2025",
    layout: "featured-left",
    categories: ["PYTHON", "BACKEND"],
    image: "./assets/projects/pyforge-cli.jpg",
    accentLabel: "ASYNC TASK ENGINE",
    summary:
      "Distributed Python background worker runner with a browser-based DAG inspector, retry policies, and live log tailing.",
    client: "Open Source Concept",
    discipline: "Python Backend & Tooling",
    deliverables: ["PYTHON PACKAGE", "ASYNC QUEUE", "WEB INSPECTOR", "CLI TOOLING"],
    tools: ["Python", "AsyncIO", "WebSockets", "JavaScript", "CSS3"],
    metrics: [
      { label: "CONCURRENT JOBS", value: "2,500+" },
      { label: "MEMORY FOOTPRINT", value: "38MB" },
      { label: "RETRY PRECISION", value: "100%" }
    ],
    overview: [
      "PyForge bridges terminal speed and visual clarity. Developers trigger async pipelines from the CLI and immediately inspect worker bottlenecks in a browser window.",
      "Built on Python asyncio primitives with zero heavy broker dependencies for solo developers and lean backend teams."
    ],
    codeSnippet: `# PyForge async worker decorator
@forge.task(retries=3, backoff="exponential")
async def render_invoice(order_id: str) -> dict:
    data = await db.fetch_order(order_id)
    return await pdf_engine.compile(data)`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  },
  {
    slug: "nocturne-audio-lab",
    title: "Nocturne Audio Lab",
    year: "2025",
    layout: "pair-tall",
    categories: ["FRONTEND", "UI DESIGN"],
    image: "./assets/projects/nocturne-audio.jpg",
    accentLabel: "WEB AUDIO INSTRUMENT",
    summary:
      "Browser-native polyphonic synthesizer and 16-step sequencer sculpted in pure JavaScript, CSS Grid, and the Web Audio API.",
    client: "Creative Experiment",
    discipline: "Creative Frontend & UI Design",
    deliverables: ["SYNTH ENGINE", "STEP SEQUENCER", "CUSTOM CONTROLS", "AUDIO VISUALIZER"],
    tools: ["JavaScript", "Web Audio API", "HTML5", "CSS3", "Canvas"],
    metrics: [
      { label: "BUNDLE SIZE", value: "18KB" },
      { label: "AUDIO LATENCY", value: "<8ms" },
      { label: "PRESET PATCHES", value: "24" }
    ],
    overview: [
      "Inspired by hardware studio racks, Nocturne turns the browser into a tactile dark-glass instrument with zero external libraries.",
      "Custom rotary encoders, real-time FFT spectrum bars, and keyboard-playable octaves make sound sketching effortless."
    ],
    codeSnippet: `// Web Audio oscillator voice
function triggerVoice(ctx, freq, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(freq, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.45);
  osc.connect(gain).connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.46);
}`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  },
  {
    slug: "sentriauth-gateway",
    title: "SentriAuth Gateway",
    year: "2025",
    layout: "pair-wide",
    categories: ["NODE.JS", "BACKEND"],
    image: "./assets/projects/sentri-auth.jpg",
    accentLabel: "ZERO-TRUST AUTH PROXY",
    summary:
      "Lightweight Node.js authentication gateway handling rotating JWTs, sliding rate limits, and anomaly audit logs.",
    client: "SaaS Infrastructure",
    discipline: "Backend Security & API Design",
    deliverables: ["AUTH MIDDLEWARE", "RATE LIMITER", "AUDIT DASHBOARD", "TOKEN ROTATION"],
    tools: ["Node.js", "JavaScript", "HTML5", "CSS3", "Crypto API"],
    metrics: [
      { label: "TOKEN VERIFY", value: "0.4ms" },
      { label: "BRUTE BLOCKS", value: "99.9%" },
      { label: "ZERO DEPS", value: "CORE" }
    ],
    overview: [
      "SentriAuth sits in front of microservices to unify session validation, device fingerprinting, and per-IP token buckets without bloating application code.",
      "Includes a clean administrative window for revoking active sessions and inspecting geographic login spikes."
    ],
    codeSnippet: `// Sliding-window rate guard in Node.js
export function checkQuota(bucket, limit = 120) {
  const now = Date.now();
  bucket.hits = bucket.hits.filter(ts => now - ts < 60_000);
  if (bucket.hits.length >= limit) return false;
  bucket.hits.push(now);
  return true;
}`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  },
  {
    slug: "monolith-notes",
    title: "Monolith Notes",
    year: "2024",
    layout: "featured-right",
    categories: ["UI DESIGN", "FRONTEND", "NODE.JS"],
    image: "./assets/projects/monolith-notes.jpg",
    accentLabel: "KNOWLEDGE GRAPH",
    summary:
      "Keyboard-first markdown workspace with bidirectional backlinks, interactive node graphs, and local-first Node.js sync.",
    client: "Personal Productivity",
    discipline: "UI Design & Full-Stack App",
    deliverables: ["MARKDOWN PARSER", "GRAPH RENDERER", "COMMAND PALETTE", "SYNC SERVER"],
    tools: ["JavaScript", "Node.js", "HTML5", "CSS3", "SVG Graph"],
    metrics: [
      { label: "SEARCH SPEED", value: "3ms" },
      { label: "SHORTCUTS", value: "36" },
      { label: "OFFLINE READY", value: "100%" }
    ],
    overview: [
      "Monolith Notes eliminates sidebar clutter by combining a distraction-free editorial canvas with an instant Ctrl+K command launcher.",
      "Notes live as plain markdown files synchronized by a lightweight Node.js file watcher."
    ],
    codeSnippet: `// Bidirectional [[wiki-link]] extractor
const extractLinks = (md) =>
  [...md.matchAll(/\\[\\[([^\\]]+)\\]\\]/g)].map(m => m[1].trim());`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  },
  {
    slug: "breezepay-webhook-hub",
    title: "BreezePay Webhook Hub",
    year: "2024",
    layout: "pair-tall",
    categories: ["PYTHON", "BACKEND", "NODE.JS"],
    image: "./assets/projects/breezepay-hub.jpg",
    accentLabel: "EVENT DELIVERY ENGINE",
    summary:
      "Resilient payment webhook dispatcher featuring HMAC signature verification, dead-letter replay queues, and payload inspection.",
    client: "FinTech Prototype",
    discipline: "Backend Engineering & DevTools UI",
    deliverables: ["WEBHOOK QUEUE", "HMAC SIGNING", "REPLAY UI", "PYTHON SDK"],
    tools: ["Python", "Node.js", "JavaScript", "HTML5", "CSS3"],
    metrics: [
      { label: "DELIVERY RATE", value: "99.95%" },
      { label: "MAX RETRIES", value: "8x" },
      { label: "HMAC SHA-256", value: "VERIFIED" }
    ],
    overview: [
      "Built to solve silent payment-callback failures for local merchant integrations, BreezePay logs every delivery attempt with raw headers and response timings.",
      "Engineers can inspect failed JSON payloads in the project window and trigger one-click deterministic replays."
    ],
    codeSnippet: `# Python HMAC-SHA256 webhook signature
import hmac, hashlib

def sign_payload(secret: bytes, body: bytes) -> str:
    digest = hmac.new(secret, body, hashlib.sha256).hexdigest()
    return f"t=1,v1={digest}"`,
    liveUrl: "https://github.com/avoidminzo",
    repoUrl: "https://github.com/avoidminzo"
  }
];
