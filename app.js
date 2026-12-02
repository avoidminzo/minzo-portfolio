(function () {
  "use strict";

  const PROJECTS = window.PORTFOLIO_PROJECTS || [];
  let activeFilter = "ALL";
  let activeProjectSlug = null;

  const APPROACH_DATA = [
    {
      title: "UI Design & Visual Systems",
      description:
        "Every interface starts with typography, strict grid alignment, and deliberate contrast. I design dark-mode and editorial web experiences that feel crisp, architectural, and effortless to navigate without visual noise.",
      points: [
        "01 / Swiss Grid & Hierarchy",
        "02 / Custom Motion & Micro-UX",
        "03 / Design Tokens & Components",
        "04 / Responsive Breakpoint Craft"
      ]
    },
    {
      title: "Frontend Engineering (HTML · CSS · JS)",
      description:
        "Designs only come alive when the browser feels instantaneous. I write clean, semantic HTML, modern CSS layouts, and modular JavaScript with smooth 60fps transitions and zero unnecessary bloat.",
      points: [
        "01 / Semantic HTML5 & Accessibility",
        "02 / Modern CSS Grid & Fluid Type",
        "03 / Vanilla JS & Canvas/SVG Motion",
        "04 / Fast First-Paint Performance"
      ]
    },
    {
      title: "Backend & API Architecture (Python · Node.js)",
      description:
        "Behind every sharp interface sits reliable infrastructure. Using Python and Node.js, I build REST & WebSocket APIs, authentication gateways, automation pipelines, and structured data services built to scale.",
      points: [
        "01 / Node.js & Express / WebSockets",
        "02 / Python Async Services & ETL",
        "03 / JWT Auth & Rate Limiting",
        "04 / Clean Schemas & Error Handling"
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     1. ROLLTEXT LETTER ANIMATION
     ------------------------------------------------------------------------ */
  function initRollText(root = document) {
    root.querySelectorAll("[data-roll]").forEach((el) => {
      if (el.dataset.rollReady === "true") return;
      const text = el.textContent;
      el.textContent = "";
      el.setAttribute("aria-label", text);

      [...text].forEach((char, idx) => {
        const span = document.createElement("span");
        span.className = "roll-char";
        span.dataset.char = char === " " ? "\u00A0" : char;
        span.textContent = char === " " ? "\u00A0" : char;
        span.style.setProperty("--roll-delay", `${Math.min(idx * 16, 220)}ms`);
        el.appendChild(span);
      });
      el.dataset.rollReady = "true";
    });
  }

  /* ------------------------------------------------------------------------
     2. BESPOKE VECTOR SCHEMATICS FOR EACH PROJECT
     ------------------------------------------------------------------------ */
  function getSvgArt(slug, gradSuffix = "card") {
    const gradId = `cyanGrad_${gradSuffix}`;
    switch (slug) {
      case "kinetix-api-studio":
        return `
          <svg class="mockup-svg" viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="16" y="16" width="528" height="248" stroke="rgba(255,255,255,0.14)" fill="rgba(4,10,16,0.75)"/>
            <rect x="34" y="34" width="160" height="58" stroke="rgba(18,168,232,0.4)" fill="rgba(18,168,232,0.06)"/>
            <text x="48" y="58" fill="#76838E" font-family="JetBrains Mono" font-size="10">P95 LATENCY</text>
            <text x="48" y="80" fill="#12A8E8" font-family="JetBrains Mono" font-size="20" font-weight="700">14.2 ms</text>
            <rect x="210" y="34" width="160" height="58" stroke="rgba(255,255,255,0.12)" fill="rgba(255,255,255,0.02)"/>
            <text x="224" y="58" fill="#76838E" font-family="JetBrains Mono" font-size="10">THROUGHPUT</text>
            <text x="224" y="80" fill="#F5F7F8" font-family="JetBrains Mono" font-size="20" font-weight="700">12.4k/s</text>
            <rect x="386" y="34" width="140" height="58" stroke="rgba(255,255,255,0.12)" fill="rgba(255,255,255,0.02)"/>
            <text x="400" y="58" fill="#76838E" font-family="JetBrains Mono" font-size="10">STATUS 2XX</text>
            <text x="400" y="80" fill="#F5F7F8" font-family="JetBrains Mono" font-size="20" font-weight="700">99.98%</text>
            <path d="M36 218 L92 192 L138 202 L194 148 L248 164 L302 126 L360 144 L416 112 L472 132 L524 104" stroke="#12A8E8" stroke-width="2.2"/>
            <path d="M36 218 L92 192 L138 202 L194 148 L248 164 L302 126 L360 144 L416 112 L472 132 L524 104 L524 244 L36 244 Z" fill="url(#${gradId})" opacity="0.22"/>
            <circle cx="302" cy="126" r="4" fill="#F5F7F8" stroke="#12A8E8" stroke-width="2"/>
            <circle cx="524" cy="104" r="4" fill="#12A8E8"/>
            <defs>
              <linearGradient id="${gradId}" x1="0" y1="104" x2="0" y2="244" gradientUnits="userSpaceOnUse">
                <stop stop-color="#12A8E8"/>
                <stop offset="1" stop-color="#12A8E8" stop-opacity="0"/>
              </linearGradient>
            </defs>
          </svg>`;
      case "dhaka-transit-pulse":
        return `
          <svg class="mockup-svg" viewBox="0 0 380 340" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="16" width="344" height="308" stroke="rgba(255,255,255,0.14)" fill="rgba(4,10,16,0.78)"/>
            <path d="M58 66 L146 114 L196 184 L298 228 L330 274" stroke="#12A8E8" stroke-width="2.5"/>
            <path d="M68 258 L146 196 L196 184 L256 106 L318 68" stroke="rgba(255,255,255,0.38)" stroke-width="1.5" stroke-dasharray="4 4"/>
            <path d="M196 42 L196 296" stroke="rgba(18,168,232,0.32)" stroke-width="1.5"/>
            <circle cx="146" cy="114" r="6" fill="#03080D" stroke="#12A8E8" stroke-width="2.5"/>
            <circle cx="196" cy="184" r="9" fill="#12A8E8"/>
            <circle cx="196" cy="184" r="18" stroke="rgba(18,168,232,0.4)"/>
            <circle cx="298" cy="228" r="6" fill="#03080D" stroke="#F5F7F8" stroke-width="2"/>
            <rect x="34" y="256" width="136" height="48" fill="#060D14" stroke="rgba(255,255,255,0.16)"/>
            <text x="46" y="276" fill="#12A8E8" font-family="JetBrains Mono" font-size="9">MRT LINE-06 · LIVE</text>
            <text x="46" y="294" fill="#F5F7F8" font-family="JetBrains Mono" font-size="12">NEXT: 02m 40s</text>
          </svg>`;
      case "vespera-commerce":
        return `
          <svg class="mockup-svg" viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="18" width="440" height="244" stroke="rgba(255,255,255,0.14)" fill="rgba(5,11,17,0.82)"/>
            <rect x="38" y="38" width="208" height="204" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)"/>
            <polygon points="142,74 198,176 86,176" stroke="#12A8E8" stroke-width="1.8" fill="rgba(18,168,232,0.09)"/>
            <rect x="266" y="42" width="174" height="24" fill="rgba(255,255,255,0.06)"/>
            <text x="276" y="58" fill="#F5F7F8" font-family="Satoshi, sans-serif" font-size="11" font-weight="700">VESPERA / EDITION 04</text>
            <line x1="266" y1="84" x2="420" y2="84" stroke="rgba(255,255,255,0.12)"/>
            <rect x="266" y="102" width="142" height="10" fill="rgba(255,255,255,0.2)"/>
            <rect x="266" y="122" width="110" height="10" fill="rgba(255,255,255,0.1)"/>
            <rect x="266" y="160" width="84" height="32" stroke="rgba(255,255,255,0.16)"/>
            <text x="284" y="180" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">$240</text>
            <rect x="266" y="204" width="174" height="36" fill="#12A8E8"/>
            <text x="308" y="226" fill="#03080D" font-family="JetBrains Mono" font-size="11" font-weight="700">ADD TO BAG ↗</text>
          </svg>`;
      case "pyforge-cli-monitor":
        return `
          <svg class="mockup-svg" viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="18" width="524" height="244" stroke="rgba(255,255,255,0.15)" fill="rgba(3,8,13,0.86)"/>
            <rect x="44" y="52" width="112" height="52" stroke="#12A8E8" fill="rgba(18,168,232,0.08)"/>
            <text x="58" y="74" fill="#12A8E8" font-family="JetBrains Mono" font-size="10">INGEST</text>
            <text x="58" y="92" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">2,540 jobs</text>
            <path d="M156 78 L216 78 L216 140 L236 140" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
            <path d="M156 78 L216 78 L216 202 L236 202" stroke="rgba(18,168,232,0.6)" stroke-width="1.5"/>
            <rect x="236" y="114" width="132" height="52" stroke="rgba(255,255,255,0.18)" fill="rgba(255,255,255,0.03)"/>
            <text x="250" y="136" fill="#76838E" font-family="JetBrains Mono" font-size="10">WORKER_01</text>
            <text x="250" y="154" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">ASYNC OK</text>
            <rect x="236" y="176" width="132" height="52" stroke="#12A8E8" fill="rgba(18,168,232,0.1)"/>
            <text x="250" y="198" fill="#12A8E8" font-family="JetBrains Mono" font-size="10">WORKER_02</text>
            <text x="250" y="216" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">STREAMING</text>
            <path d="M368 140 L410 140 L410 170 L430 170" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
            <path d="M368 202 L410 202 L410 170 L430 170" stroke="#12A8E8" stroke-width="1.5"/>
            <rect x="430" y="144" width="90" height="52" stroke="rgba(255,255,255,0.22)" fill="#F2F4F6"/>
            <text x="444" y="174" fill="#060D14" font-family="JetBrains Mono" font-size="11" font-weight="700">COMMIT</text>
          </svg>`;
      case "nocturne-audio-lab":
        return `
          <svg class="mockup-svg" viewBox="0 0 380 340" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="16" width="344" height="308" stroke="rgba(255,255,255,0.14)" fill="rgba(4,10,16,0.85)"/>
            <rect x="44" y="48" width="18" height="110" fill="rgba(18,168,232,0.25)"/>
            <rect x="44" y="94" width="18" height="64" fill="#12A8E8"/>
            <rect x="74" y="48" width="18" height="110" fill="rgba(18,168,232,0.2)"/>
            <rect x="74" y="72" width="18" height="86" fill="#12A8E8"/>
            <rect x="104" y="48" width="18" height="110" fill="rgba(255,255,255,0.08)"/>
            <rect x="104" y="114" width="18" height="44" fill="#F5F7F8"/>
            <rect x="134" y="48" width="18" height="110" fill="rgba(18,168,232,0.2)"/>
            <rect x="134" y="58" width="18" height="100" fill="#12A8E8"/>
            <rect x="164" y="48" width="18" height="110" fill="rgba(255,255,255,0.08)"/>
            <rect x="164" y="100" width="18" height="58" fill="#12A8E8"/>
            <rect x="194" y="48" width="18" height="110" fill="rgba(255,255,255,0.08)"/>
            <rect x="194" y="84" width="18" height="74" fill="#F5F7F8"/>
            <rect x="224" y="48" width="18" height="110" fill="rgba(18,168,232,0.2)"/>
            <rect x="224" y="108" width="18" height="50" fill="#12A8E8"/>
            <rect x="254" y="48" width="18" height="110" fill="rgba(255,255,255,0.08)"/>
            <rect x="254" y="68" width="18" height="90" fill="#12A8E8"/>
            <rect x="284" y="48" width="18" height="110" fill="rgba(255,255,255,0.08)"/>
            <rect x="284" y="122" width="18" height="36" fill="#F5F7F8"/>
            <rect x="314" y="48" width="18" height="110" fill="rgba(18,168,232,0.2)"/>
            <rect x="314" y="90" width="18" height="68" fill="#12A8E8"/>
            <rect x="44" y="192" width="64" height="38" fill="#12A8E8"/>
            <rect x="120" y="192" width="64" height="38" stroke="rgba(255,255,255,0.2)"/>
            <rect x="196" y="192" width="64" height="38" fill="rgba(18,168,232,0.35)" stroke="#12A8E8"/>
            <rect x="272" y="192" width="60" height="38" stroke="rgba(255,255,255,0.2)"/>
            <rect x="44" y="244" width="64" height="38" stroke="rgba(255,255,255,0.2)"/>
            <rect x="120" y="244" width="64" height="38" fill="#F2F4F6"/>
            <rect x="196" y="244" width="64" height="38" stroke="rgba(255,255,255,0.2)"/>
            <rect x="272" y="244" width="60" height="38" fill="#12A8E8"/>
          </svg>`;
      case "sentriauth-gateway":
        return `
          <svg class="mockup-svg" viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="18" width="440" height="244" stroke="rgba(255,255,255,0.14)" fill="rgba(4,10,16,0.85)"/>
            <polygon points="130,62 192,88 192,158 130,214 68,158 68,88" stroke="#12A8E8" stroke-width="2" fill="rgba(18,168,232,0.09)"/>
            <polyline points="104,136 124,156 160,114" stroke="#F5F7F8" stroke-width="2.5"/>
            <rect x="228" y="64" width="204" height="44" stroke="rgba(255,255,255,0.14)" fill="rgba(255,255,255,0.02)"/>
            <text x="242" y="90" fill="#12A8E8" font-family="JetBrains Mono" font-size="11">JWT ROTATION · 0.4ms</text>
            <rect x="228" y="120" width="204" height="44" stroke="rgba(255,255,255,0.14)" fill="rgba(255,255,255,0.02)"/>
            <text x="242" y="146" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">RATE QUOTA · 120/min</text>
            <rect x="228" y="176" width="204" height="44" stroke="rgba(18,168,232,0.4)" fill="rgba(18,168,232,0.06)"/>
            <text x="242" y="202" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">EDGE GUARD · ACTIVE</text>
          </svg>`;
      case "monolith-notes":
        return `
          <svg class="mockup-svg" viewBox="0 0 560 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="18" width="524" height="244" stroke="rgba(255,255,255,0.14)" fill="rgba(4,10,16,0.84)"/>
            <line x1="120" y1="140" x2="220" y2="82" stroke="rgba(18,168,232,0.55)" stroke-width="1.5"/>
            <line x1="220" y1="82" x2="340" y2="128" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
            <line x1="120" y1="140" x2="244" y2="206" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
            <line x1="244" y1="206" x2="340" y2="128" stroke="#12A8E8" stroke-width="1.8"/>
            <line x1="340" y1="128" x2="454" y2="90" stroke="rgba(18,168,232,0.55)" stroke-width="1.5"/>
            <line x1="340" y1="128" x2="438" y2="202" stroke="rgba(255,255,255,0.28)" stroke-width="1.5"/>
            <circle cx="120" cy="140" r="8" fill="#03080D" stroke="#12A8E8" stroke-width="2"/>
            <circle cx="220" cy="82" r="7" fill="#03080D" stroke="#F5F7F8" stroke-width="2"/>
            <circle cx="340" cy="128" r="12" fill="#12A8E8"/>
            <circle cx="244" cy="206" r="7" fill="#03080D" stroke="#12A8E8" stroke-width="2"/>
            <circle cx="454" cy="90" r="8" fill="#03080D" stroke="#F5F7F8" stroke-width="2"/>
            <circle cx="438" cy="202" r="7" fill="#03080D" stroke="#12A8E8" stroke-width="2"/>
            <rect x="34" y="34" width="144" height="30" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)"/>
            <text x="46" y="53" fill="#A8B3BD" font-family="JetBrains Mono" font-size="10">⌘K · [[SYSTEMS]]</text>
          </svg>`;
      default:
        return `
          <svg class="mockup-svg" viewBox="0 0 380 340" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="16" width="344" height="308" stroke="rgba(255,255,255,0.14)" fill="rgba(4,10,16,0.85)"/>
            <rect x="38" y="42" width="304" height="54" stroke="#12A8E8" fill="rgba(18,168,232,0.07)"/>
            <text x="52" y="66" fill="#12A8E8" font-family="JetBrains Mono" font-size="10">200 OK · HMAC VERIFIED</text>
            <text x="52" y="84" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">POST /webhooks/payment.succeeded</text>
            <rect x="38" y="114" width="304" height="54" stroke="rgba(255,255,255,0.14)" fill="rgba(255,255,255,0.02)"/>
            <text x="52" y="138" fill="#76838E" font-family="JetBrains Mono" font-size="10">RETRY_01 · 18ms</text>
            <text x="52" y="156" fill="#F5F7F8" font-family="JetBrains Mono" font-size="11">evt_94b2c1a8_dispatched</text>
            <rect x="38" y="186" width="304" height="108" stroke="rgba(255,255,255,0.12)" fill="rgba(2,6,10,0.9)"/>
            <text x="52" y="214" fill="#A8B3BD" font-family="JetBrains Mono" font-size="10">{ "event": "charge.captured",</text>
            <text x="52" y="236" fill="#12A8E8" font-family="JetBrains Mono" font-size="10">  "signature": "v1=9f4a8c...",</text>
            <text x="52" y="258" fill="#A8B3BD" font-family="JetBrains Mono" font-size="10">  "delivered": true }</text>
          </svg>`;
    }
  }

  function buildSchematicMarkup(project, gradSuffix = "card") {
    return `
      <div class="ui-mockup">
        <div class="mockup-chrome">
          <div class="mockup-dots"><i></i><i></i><i></i></div>
          <span>${project.accentLabel || "SYSTEM PREVIEW"}</span>
        </div>
        <div class="mockup-canvas">
          ${getSvgArt(project.slug, gradSuffix)}
        </div>
        <div class="mockup-footer-bar">
          <span class="mockup-pulse">ACTIVE BUILD</span>
          <span>${project.tools.slice(0, 3).join(" · ")}</span>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. RENDER ASYMMETRIC STAGGERED PROJECT ARCHIVE
     ------------------------------------------------------------------------ */
  function createProjectCard(project, cardSizeClass) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `project-card ${cardSizeClass}`;
    btn.dataset.slug = project.slug;
    btn.setAttribute("aria-label", `Open project window for ${project.title}`);

    const tagsHtml = project.categories
      .slice(0, 2)
      .map((cat) => `<span class="project-tag">${cat}</span>`)
      .join("");

    // 4x3 organic block reveal timings matching aerukart.com/work
    const organicDelays = [0, 180, 90, 260, 120, 40, 220, 65, 150, 290, 80, 200];
    const maskCells = organicDelays
      .map((delay) => `<span style="transition-delay:${delay}ms"></span>`)
      .join("");

    const imgHtml = project.image
      ? `<img src="${project.image}" alt="${project.title}" loading="lazy" onerror="this.remove()" />`
      : "";

    btn.innerHTML = `
      <div class="project-frame">
        <div class="project-visual">
          ${buildSchematicMarkup(project)}
          ${imgHtml}
        </div>
        <div class="image-mask" aria-hidden="true">${maskCells}</div>
        <div class="project-tags">${tagsHtml}</div>
        <div class="project-view-prompt" aria-hidden="true">
          <span class="prompt-arrow">↗</span>
          <span class="prompt-label" data-roll>View</span>
        </div>
      </div>
      <div class="project-meta">
        <h2 class="project-title">${project.title} <span class="title-arrow">↗</span></h2>
        <time class="project-year">${project.year}</time>
      </div>
    `;

    initRollText(btn);

    // Subtle 3D curved/perspective hover + cursor-following [↗][View] prompt
    const frame = btn.querySelector(".project-frame");
    const prompt = btn.querySelector(".project-view-prompt");
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = null;

    const tickPrompt = () => {
      curX += (targetX - curX) * 0.16;
      curY += (targetY - curY) * 0.16;
      prompt.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      if (Math.abs(targetX - curX) > 0.3 || Math.abs(targetY - curY) > 0.3) {
        rafId = requestAnimationFrame(tickPrompt);
      } else {
        rafId = null;
      }
    };

    btn.addEventListener("mousemove", (e) => {
      const rect = frame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = `perspective(950px) rotateX(${(-ny * 3.2).toFixed(2)}deg) rotateY(${(nx * 3.2).toFixed(2)}deg)`;

      // Position floating [↗][View] near cursor, clamped inside card bounds
      const maxX = Math.max(0, rect.width - 132);
      const maxY = Math.max(0, rect.height - 68);
      targetX = Math.min(Math.max(e.clientX - rect.left - 34, 0), maxX);
      targetY = Math.min(Math.max(e.clientY - rect.top - 34, 0), maxY);
      if (!rafId) rafId = requestAnimationFrame(tickPrompt);
    });

    btn.addEventListener("mouseleave", () => {
      frame.style.transform = "";
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(tickPrompt);
    });

    btn.addEventListener("click", () => openProjectWindow(project.slug));
    return btn;
  }

  function renderArchive(filter = "ALL") {
    const archive = document.getElementById("projectsArchive");
    const counter = document.getElementById("shownCounter");
    const totalLabel = document.getElementById("totalCountLabel");
    if (!archive) return;

    const filtered =
      filter === "ALL"
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(filter));

    if (totalLabel) {
      totalLabel.textContent = `${PROJECTS.length} PROJECTS`;
    }
    if (counter) {
      counter.textContent = `${filtered.length} ${filtered.length === 1 ? "PROJECT" : "PROJECTS"} SHOWN`;
    }

    archive.innerHTML = "";

    // Build editorial alternating rhythm when showing ALL, or clean paired rhythm when filtered
    let i = 0;
    let featuredToggle = true;
    let pairToggle = false;

    while (i < filtered.length) {
      const current = filtered[i];

      if (filter === "ALL" && (current.layout === "featured-right" || current.layout === "featured-left")) {
        const row = document.createElement("div");
        const alignClass = featuredToggle ? "archive-row--featured-right" : "archive-row--featured-left";
        featuredToggle = !featuredToggle;
        row.className = `archive-row ${alignClass}`;
        row.appendChild(createProjectCard(current, "project-card--featured"));
        archive.appendChild(row);
        i += 1;
      } else if (i + 1 < filtered.length) {
        const next = filtered[i + 1];
        const row = document.createElement("div");
        row.className = `archive-row archive-row--pair ${pairToggle ? "is-reversed" : ""}`;
        row.appendChild(createProjectCard(current, pairToggle ? "project-card--wide" : "project-card--tall"));
        row.appendChild(createProjectCard(next, pairToggle ? "project-card--tall" : "project-card--wide"));
        pairToggle = !pairToggle;
        archive.appendChild(row);
        i += 2;
      } else {
        const row = document.createElement("div");
        row.className = "archive-row archive-row--single";
        row.appendChild(createProjectCard(current, "project-card--featured"));
        archive.appendChild(row);
        i += 1;
      }
    }

    observeCards();
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL & MOSAIC TILE OBSERVERS
     ------------------------------------------------------------------------ */
  function observeCards() {
    const cards = document.querySelectorAll(".project-card");
    if (!("IntersectionObserver" in window)) {
      cards.forEach((c) => c.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    cards.forEach((c) => observer.observe(c));
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("is-visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((t) => obs.observe(t));
  }

  /* ------------------------------------------------------------------------
     5. PROJECT WINDOW (CASE STUDY OVERLAY + WIPE TRANSITION)
     ------------------------------------------------------------------------ */
  function runTransitionWipe(onMidpoint) {
    const cover = document.getElementById("transitionCover");
    if (!cover) {
      onMidpoint();
      return;
    }

    cover.classList.remove("is-leaving");
    cover.classList.add("is-entering");

    setTimeout(() => {
      onMidpoint();
      cover.classList.remove("is-entering");
      cover.classList.add("is-leaving");
      setTimeout(() => {
        cover.classList.remove("is-leaving");
      }, 420);
    }, 280);
  }

  function populateProjectWindow(project) {
    const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
    const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

    document.getElementById("pwIndex").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(
      PROJECTS.length
    ).padStart(2, "0")}`;
    document.getElementById("pwAccentLabel").textContent = project.accentLabel || "CASE STUDY";
    document.getElementById("pwTitle").textContent = project.title;
    document.getElementById("pwSummary").textContent = project.summary;
    document.getElementById("pwDiscipline").textContent = project.discipline;
    document.getElementById("pwClientYear").textContent = `${project.client} · ${project.year}`;
    document.getElementById("pwRepoLink").href = project.repoUrl || "https://github.com/avoidminzo";

    document.getElementById("pwDeliverables").innerHTML = project.deliverables
      .map((item) => `<span>${item}</span>`)
      .join("");

    const pwImg = document.getElementById("pwImage");
    const pwFallback = document.getElementById("pwFallback");
    pwFallback.innerHTML = buildSchematicMarkup(project, "pw");

    if (project.image) {
      pwImg.style.display = "block";
      pwImg.src = project.image;
      pwImg.alt = project.title;
      pwImg.onerror = () => {
        pwImg.style.display = "none";
      };
    } else {
      pwImg.style.display = "none";
      pwImg.removeAttribute("src");
    }

    document.getElementById("pwCode").textContent = project.codeSnippet || "// Architecture snippet coming soon.";

    document.getElementById("pwMetrics").innerHTML = project.metrics
      .map(
        (m) => `
      <div class="pw-metric-cell">
        <span>${m.label}</span>
        <strong>${m.value}</strong>
      </div>`
      )
      .join("");

    document.getElementById("pwOverview").innerHTML = project.overview.map((p) => `<p>${p}</p>`).join("");

    document.getElementById("pwTools").innerHTML = project.tools.map((t) => `<span>${t}</span>`).join("");

    document.getElementById("pwNextTitle").textContent = nextProject.title;
    document.getElementById("pwNextSub").textContent = `${nextProject.discipline} · ${nextProject.year}`;
    document.getElementById("pwNextBtn").onclick = () => openProjectWindow(nextProject.slug);

    // Reset stage tab to Visual Preview
    setStageTab("visual");
    document.getElementById("pwScroll").scrollTop = 0;
  }

  function setStageTab(tabName) {
    document.querySelectorAll(".pw-stage-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.stage === tabName);
    });
    document.getElementById("pwVisualPane").classList.toggle("is-active", tabName === "visual");
    document.getElementById("pwCodePane").classList.toggle("is-active", tabName === "code");
  }

  function openProjectWindow(slug, skipWipe = false) {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (!project) return;

    const win = document.getElementById("projectWindow");
    const activate = () => {
      activeProjectSlug = slug;
      populateProjectWindow(project);
      win.classList.add("is-open");
      win.setAttribute("aria-hidden", "false");
      document.body.classList.add("window-open");
      if (window.location.hash !== `#work/${slug}`) {
        history.replaceState(null, "", `#work/${slug}`);
      }
    };

    if (skipWipe) {
      activate();
    } else {
      runTransitionWipe(activate);
    }
  }

  function closeProjectWindow() {
    const win = document.getElementById("projectWindow");
    if (!win.classList.contains("is-open")) return;

    runTransitionWipe(() => {
      activeProjectSlug = null;
      win.classList.remove("is-open");
      win.setAttribute("aria-hidden", "true");
      document.body.classList.remove("window-open");
      history.replaceState(null, "", "#work");
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE APPROACH TABS, DHAKA CLOCK & BRIEF COMPOSER
     ------------------------------------------------------------------------ */
  function renderApproachPanel(index) {
    const panel = document.getElementById("approachPanel");
    if (!panel) return;
    const data = APPROACH_DATA[index] || APPROACH_DATA[0];
    panel.innerHTML = `
      <div>
        <span class="eyebrow">PILLAR 0${Number(index) + 1}</span>
        <h3>${data.title}</h3>
        <p>${data.description}</p>
      </div>
      <div class="approach-points">
        ${data.points.map((pt) => `<div class="approach-point">${pt}</div>`).join("")}
      </div>
    `;
  }

  function initApproachTabs() {
    const tabs = document.querySelectorAll(".approach-tab");
    renderApproachPanel(0);

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        renderApproachPanel(Number(tab.dataset.approach));
      });
    });
  }

  function initDhakaClock() {
    const clockEl = document.getElementById("dhakaClock");
    if (!clockEl) return;

    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
        clockEl.textContent = `DHAKA · ${fmt} BST`;
      } catch {
        clockEl.textContent = "DHAKA · UTC+6";
      }
    };

    update();
    setInterval(update, 1000);
  }

  function initBriefComposer() {
    const copyOnlyBtn = document.getElementById("copyOnlyBtn");
    const status = document.getElementById("briefStatus");
    if (!copyOnlyBtn) return;

    const buildBriefText = () => {
      const name = document.getElementById("briefName").value.trim() || "Client";
      const email = document.getElementById("briefEmail")?.value.trim() || "N/A";
      const scope = document.getElementById("briefScope").value.trim() || "Web / Backend / UI";
      const msg = document.getElementById("briefMessage").value.trim() || "Let's collaborate.";
      return `Hi Minzo! Project inquiry from ${name} (${email})\nScope: ${scope}\nDetails: ${msg}`;
    };

    copyOnlyBtn.addEventListener("click", async () => {
      const text = buildBriefText();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          status.textContent = "COPIED TO CLIPBOARD ✓";
          status.style.color = "var(--cyan-primary)";
        } else {
          status.textContent = "SELECT & COPY MANUALLY";
        }
      } catch {
        status.textContent = "SELECT & COPY MANUALLY";
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. HEADER SCROLL STATE, SCROLLSPY & MOBILE MENU
     ------------------------------------------------------------------------ */
  function initHeaderAndNav() {
    const header = document.getElementById("siteHeader");
    const navLinks = document.querySelectorAll(".main-nav .nav-link");
    const sections = ["work", "about", "approach", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      if (window.scrollY > 24) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }

      const scrollPos = window.scrollY + 220;
      let currentId = "work";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === currentId);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile Drawer
    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      const toggleDrawer = (forceClose = false) => {
        const willOpen = forceClose ? false : !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", willOpen);
        menuBtn.classList.toggle("is-open", willOpen);
        menuBtn.setAttribute("aria-expanded", String(willOpen));
        drawer.setAttribute("aria-hidden", String(!willOpen));
      };

      menuBtn.addEventListener("click", () => toggleDrawer());
      drawer.querySelectorAll("[data-close-drawer]").forEach((link) => {
        link.addEventListener("click", () => toggleDrawer(true));
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. FILTER BAR & EVENT BOOTSTRAP
     ------------------------------------------------------------------------ */
  function initFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeFilter = btn.dataset.filter;
        renderArchive(activeFilter);
      });
    });
  }

  function initProjectWindowEvents() {
    document.getElementById("pwCloseBtn").addEventListener("click", closeProjectWindow);
    document.getElementById("pwEscBtn").addEventListener("click", closeProjectWindow);

    document.querySelectorAll(".pw-stage-tab").forEach((tab) => {
      tab.addEventListener("click", () => setStageTab(tab.dataset.stage));
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeProjectSlug) {
        closeProjectWindow();
      }
    });

    const openContactBtn = document.getElementById("openContactModal");
    if (openContactBtn) {
      openContactBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const input = document.getElementById("briefName");
        if (input) {
          input.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => input.focus(), 350);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. LENIS-STYLE SMOOTH INERTIA WHEEL SCROLL (DESKTOP)
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let currentScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let isTicking = false;

    const clampTarget = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));
    };

    const tick = () => {
      currentScroll += (targetScroll - currentScroll) * 0.11;
      window.scrollTo(0, currentScroll);
      if (Math.abs(targetScroll - currentScroll) > 0.6) {
        requestAnimationFrame(tick);
      } else {
        window.scrollTo(0, targetScroll);
        isTicking = false;
      }
    };

    window.addEventListener(
      "wheel",
      (e) => {
        if (activeProjectSlug) return; // Let Project Window scroll natively
        e.preventDefault();
        if (!isTicking) {
          currentScroll = window.scrollY;
          targetScroll = window.scrollY;
        }
        targetScroll += e.deltaY;
        clampTarget();
        if (!isTicking) {
          isTicking = true;
          requestAnimationFrame(tick);
        }
      },
      { passive: false }
    );

    window.addEventListener(
      "scroll",
      () => {
        if (!isTicking) {
          currentScroll = window.scrollY;
          targetScroll = window.scrollY;
        }
      },
      { passive: true }
    );
  }

  function checkInitialHash() {
    const hash = window.location.hash;
    if (hash.startsWith("#work/")) {
      const slug = hash.replace("#work/", "").trim();
      openProjectWindow(slug, true);
    } else if (activeProjectSlug) {
      closeProjectWindow();
    }
  }

  window.addEventListener("hashchange", checkInitialHash);

  document.addEventListener("DOMContentLoaded", () => {
    initRollText();
    renderArchive("ALL");
    initFilters();
    initScrollReveals();
    initApproachTabs();
    initDhakaClock();
    initBriefComposer();
    initHeaderAndNav();
    initProjectWindowEvents();
    initSmoothScroll();
    checkInitialHash();
  });
})();
