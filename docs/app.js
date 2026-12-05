(() => {
  const STORAGE_KEY = "pp_cmr_labs_state_v1";
  const THEME_KEY = "pp_cmr_labs_theme_v1";
  const SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  const manifest = window.LABS_MANIFEST;
  if (!manifest || !Array.isArray(manifest.sections)) {
    document.getElementById("chapterView").innerHTML =
      '<div class="card"><h3>Lab manifest not loaded</h3><p>Run <code>.\\scripts\\Build-DocsManifest.ps1</code> to build <code>docs/labs-data.js</code>.</p></div>';
    return;
  }

  const allChapters = [];
  manifest.sections.forEach((sec) => {
    (sec.chapters || []).forEach((ch) => {
      allChapters.push({ ...ch, sectionTitle: sec.title, sectionSlug: sec.slug });
    });
  });

  const defaultState = {
    envAlias: "my-lab-env",
    solutionName: "ContosoEquipmentHub",
    publisherPrefix: "dny",
    defaultPrefixV2: true,
    completed: [],
    activeId: manifest.welcome ? "welcome" : (allChapters[0] ? allChapters[0].id : "0.1"),
    trackFilter: "all",
    search: "",
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState, ...parsed };
      if (!parsed.defaultPrefixV2 && merged.publisherPrefix === "clab") {
        merged.publisherPrefix = "dny";
      }
      if (merged.trackFilter === "Deep Dive") {
        merged.trackFilter = "all";
      }
      merged.defaultPrefixV2 = true;
      return merged;
    } catch {
      return { ...defaultState };
    }
  }

  const orderedIds = allChapters.map((c) => c.id);
  const validIdSet = new Set(orderedIds);

  function parseDoneParam(raw) {
    const out = [];
    String(raw || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((token) => {
        if (token.includes("-")) {
          const parts = token.split("-").map((s) => s.trim());
          if (parts.length === 2) {
            const sIdx = orderedIds.indexOf(parts[0]);
            const eIdx = orderedIds.indexOf(parts[1]);
            if (sIdx !== -1 && eIdx !== -1 && sIdx <= eIdx) {
              for (let k = sIdx; k <= eIdx; k++) out.push(orderedIds[k]);
            }
          }
        } else if (validIdSet.has(token)) {
          out.push(token);
        }
      });
    return out;
  }

  function compactDoneIds(ids) {
    const set = new Set(ids);
    const idxs = [];
    orderedIds.forEach((id, i) => {
      if (set.has(id)) idxs.push(i);
    });
    if (!idxs.length) return "";
    const ranges = [];
    let start = idxs[0];
    let prev = idxs[0];
    for (let i = 1; i < idxs.length; i++) {
      if (idxs[i] === prev + 1) {
        prev = idxs[i];
      } else {
        ranges.push(prev - start >= 2 ? `${orderedIds[start]}-${orderedIds[prev]}` : idxs.slice(idxs.indexOf(start), idxs.indexOf(prev) + 1).map((x) => orderedIds[x]).join(","));
        start = prev = idxs[i];
      }
    }
    ranges.push(prev - start >= 2 ? `${orderedIds[start]}-${orderedIds[prev]}` : idxs.slice(idxs.indexOf(start), idxs.indexOf(prev) + 1).map((x) => orderedIds[x]).join(","));
    return ranges.join(",");
  }

  let state = loadState();
  // Apply optional URL query params (?view=welcome | ?section=02-model-apps-genpage | ?lab=1.3&env=...&sol=...&prefix=...&done=0.1-5.5 | ?reset=1)
  try {
    const params = new URLSearchParams(window.location.search || "");
    if (params.get("reset") === "1") {
      state = { ...defaultState };
      try {
        const cleanUrl = new URL(window.location.href);
        ["reset", "done", "lab", "section", "guide", "view", "env", "sol", "prefix"].forEach((k) => cleanUrl.searchParams.delete(k));
        window.history.replaceState({}, "", cleanUrl.toString());
      } catch {
        // Ignore history API restrictions
      }
    } else {
      const pView = params.get("view");
      const pSection = params.get("section");
      const pGuide = params.get("guide");
      const pLab = params.get("lab");
      if (pView === "welcome" && manifest.welcome) {
        state.activeId = "welcome";
      } else if (pGuide && manifest.sections.some((s) => s.slug === pGuide.trim() && s.knowledge)) {
        state.activeId = `guide:${pGuide.trim()}`;
      } else if (pSection && manifest.sections.some((s) => s.slug === pSection.trim())) {
        state.activeId = `sec:${pSection.trim()}`;
      } else if (pLab && allChapters.some((c) => c.id === pLab.trim())) {
        state.activeId = pLab.trim();
      }
      const pEnv = params.get("env");
      if (pEnv) state.envAlias = pEnv.trim();
      const pSol = params.get("sol");
      if (pSol) state.solutionName = pSol.trim();
      const pPfx = params.get("prefix");
      if (pPfx) state.publisherPrefix = pPfx.trim();
      const pDone = params.get("done");
      if (pDone !== null) {
        const merged = new Set(Array.isArray(state.completed) ? state.completed : []);
        parseDoneParam(pDone).forEach((id) => merged.add(id));
        state.completed = Array.from(merged);
      }
    }
  } catch {
    // Ignore malformed query strings
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }
  saveState();

  const envInput = document.getElementById("envAlias");
  const solInput = document.getElementById("solutionName");
  const prefixInput = document.getElementById("publisherPrefix");
  const searchInput = document.getElementById("searchInput");
  const sidebarEl = document.getElementById("sidebar");
  const drawerToggle = document.getElementById("drawerToggle");
  const drawerClose = document.getElementById("drawerClose");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const navTree = document.getElementById("navTree");
  const chapterView = document.getElementById("chapterView");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const toastEl = document.getElementById("toast");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, alt) {
    if (!lightboxEl || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) lightboxCaption.textContent = alt || "";
    lightboxEl.classList.add("open");
    lightboxEl.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove("open");
    lightboxEl.setAttribute("aria-hidden", "true");
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxEl) {
    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  function setDrawerOpen(open) {
    if (!sidebarEl) return;
    const isOpen = Boolean(open);
    sidebarEl.classList.toggle("open", isOpen);
    if (drawerBackdrop) drawerBackdrop.classList.toggle("open", isOpen);
    if (drawerToggle) drawerToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (drawerToggle) {
    drawerToggle.addEventListener("click", () => {
      setDrawerOpen(!sidebarEl.classList.contains("open"));
    });
  }
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      closeLightbox();
    }
  });

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Ignore storage restrictions
    }
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme, persist) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    if (themeToggle && themeIcon && themeLabel) {
      const isLight = next === "light";
      themeIcon.innerHTML = isLight ? MOON_SVG : SUN_SVG;
      themeLabel.textContent = isLight ? "Dark" : "Light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.title = isLight ? "Switch to dark mode" : "Switch to light mode";
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  applyTheme(getInitialTheme(), false);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      applyTheme(next, true);
      showToast(next === "light" ? "Switched to light mode" : "Switched to dark mode");
    });
  }

  envInput.value = state.envAlias;
  solInput.value = state.solutionName;
  prefixInput.value = state.publisherPrefix;

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(text) {
    let s = escapeHtml(text);
    // Markdown links: [label](https://...) or repo-relative links
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, rawUrl) => {
      let href = rawUrl;
      if (/^https?:\/\//i.test(rawUrl)) {
        href = rawUrl;
      } else if (/^\.\.\//.test(rawUrl)) {
        const cleaned = rawUrl.replace(/^(\.\.\/)+/, "");
        href = `https://github.com/${manifest.repoSlug}/blob/main/${cleaned}`;
      } else {
        return label;
      }
      return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
    });
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  function parseTableCells(line) {
    return line
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());
  }

  function isTableSepLine(line) {
    return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line);
  }

  function renderMarkdownBlock(md) {
    if (!md) return "";
    const lines = md.split(/\r?\n/);
    const blocks = [];
    let current = null;

    const flush = () => {
      if (current) {
        blocks.push(current);
        current = null;
      }
    };

    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i];
      const line = rawLine.trim();
      // Collapsible <details><summary>...</summary>...</details>
      if (/^<details(?:\s+open)?>/i.test(line)) {
        flush();
        const isOpen = /\bopen\b/i.test(line);
        let summary = "See more";
        const innerLines = [];
        i++;
        while (i < lines.length && !/^<\/details>/i.test(lines[i].trim())) {
          const curTrim = lines[i].trim();
          const sumMatch = curTrim.match(/^<summary>(.*?)<\/summary>$/i);
          if (sumMatch && summary === "See more") {
            summary = sumMatch[1].trim();
          } else {
            innerLines.push(lines[i]);
          }
          i++;
        }
        blocks.push({ type: "details", summary, open: isOpen, body: innerLines.join("\n").trim() });
        continue;
      }
      // Fenced code blocks (```lang ... ```)
      if (/^```/.test(line)) {
        flush();
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i++;
        }
        blocks.push({ type: "code", text: codeLines.join("\n") });
        continue;
      }
      if (!line) {
        flush();
        continue;
      }
      // Subheadings (### or ####)
      if (/^#{3,4}\s+/.test(line)) {
        flush();
        blocks.push({ type: "subhead", text: line.replace(/^#{3,4}\s+/, "") });
        continue;
      }
      // Markdown pipe table detection
      if (line.includes("|") && i + 1 < lines.length && isTableSepLine(lines[i + 1].trim())) {
        flush();
        const headers = parseTableCells(line);
        const rows = [];
        i += 2;
        while (i < lines.length && lines[i].trim().includes("|") && !/^#{1,6}\s/.test(lines[i].trim())) {
          rows.push(parseTableCells(lines[i].trim()));
          i++;
        }
        i--;
        blocks.push({ type: "table", headers, rows });
        continue;
      }
      if (/^>\s*/.test(line)) {
        const cleaned = line.replace(/^>\s*/, "");
        if (current && current.type === "quote") {
          current.lines.push(cleaned);
        } else {
          flush();
          current = { type: "quote", lines: [cleaned] };
        }
      } else if (/^[-*]\s+/.test(line)) {
        flush();
        current = { type: "ul-item", text: line.replace(/^[-*]\s+/, "") };
      } else if (/^\d+\.\s+/.test(line)) {
        flush();
        current = { type: "ol-item", text: line.replace(/^\d+\.\s+/, "") };
      } else if (current && current.type !== "quote") {
        current.text += " " + line;
      } else {
        flush();
        current = { type: "p", text: line };
      }
    }
    flush();

    const CALLOUT_META = {
      TIP: {
        cls: "callout-tip",
        label: "Key Takeaway",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
      },
      IMPORTANT: {
        cls: "callout-important",
        label: "Important",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
      },
      WARNING: {
        cls: "callout-warning",
        label: "Watch Out",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      },
      NOTE: {
        cls: "callout-note",
        label: "Good to Know",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
      },
    };

    let html = "";
    let listTag = null;
    const closeList = () => {
      if (listTag) {
        html += `</${listTag}>`;
        listTag = null;
      }
    };

    for (const b of blocks) {
      if (b.type === "details") {
        closeList();
        const innerHtml = renderMarkdownBlock(b.body);
        html += `
          <details class="md-details"${b.open ? " open" : ""}>
            <summary class="md-details-summary">
              <span class="md-details-chevron" aria-hidden="true">▸</span>
              <span class="md-details-title">${formatInline(b.summary)}</span>
              <span class="md-details-hint">See details</span>
            </summary>
            <div class="md-details-body">${innerHtml}</div>
          </details>`;
      } else if (b.type === "code") {
        closeList();
        html += `<pre class="md-code"><code>${escapeHtml(b.text)}</code></pre>`;
      } else if (b.type === "subhead") {
        closeList();
        html += `<h4 class="md-subhead">${formatInline(b.text)}</h4>`;
      } else if (b.type === "quote") {
        closeList();
        const qLines = b.lines || [];
        const alertMatch = qLines.length ? qLines[0].match(/^\[!(TIP|IMPORTANT|WARNING|NOTE)\](?:\s+(.+))?$/i) : null;
        if (alertMatch) {
          const kind = alertMatch[1].toUpperCase();
          const meta = CALLOUT_META[kind] || CALLOUT_META.NOTE;
          const customLabel = alertMatch[2] ? alertMatch[2].trim() : meta.label;
          const bodyMd = qLines.slice(1).join("\n").trim();
          html += `
            <div class="md-callout ${meta.cls}">
              <div class="md-callout-head">
                <span class="md-callout-icon" aria-hidden="true">${meta.icon}</span>
                <span>${formatInline(customLabel)}</span>
              </div>
              <div class="md-callout-body">${renderMarkdownBlock(bodyMd)}</div>
            </div>`;
        } else {
          html += `<blockquote class="md-callout callout-note"><div class="md-callout-body">${renderMarkdownBlock(qLines.join("\n"))}</div></blockquote>`;
        }
      } else if (b.type === "table") {
        closeList();
        const headHtml = b.headers.map((h) => `<th>${formatInline(h)}</th>`).join("");
        const bodyHtml = b.rows
          .map((r) => `<tr>${r.map((cell) => `<td>${formatInline(cell)}</td>`).join("")}</tr>`)
          .join("");
        html += `<div class="table-wrap"><table class="md-table"><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`;
      } else if (b.type === "ul-item") {
        if (listTag !== "ul") { closeList(); html += "<ul>"; listTag = "ul"; }
        html += `<li>${formatInline(b.text)}</li>`;
      } else if (b.type === "ol-item") {
        if (listTag !== "ol") { closeList(); html += "<ol>"; listTag = "ol"; }
        html += `<li>${formatInline(b.text)}</li>`;
      } else {
        closeList();
        html += `<p>${formatInline(b.text)}</p>`;
      }
    }
    closeList();
    return html;
  }

  function renderGallerySection(images, title) {
    if (!Array.isArray(images) || !images.length) return "";
    const itemsHtml = images.map((img, i) => `
      <figure class="gallery-card" data-gallery-src="${escapeHtml(img.src)}" data-gallery-alt="${escapeHtml(img.alt)}" tabindex="0" role="button" aria-label="Zoom screenshot ${i + 1}: ${escapeHtml(img.alt)}">
        <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
        ${img.alt ? `<figcaption>${escapeHtml(img.alt)}</figcaption>` : ""}
      </figure>
    `).join("");
    return `
      <section class="card">
        <h3>
          <span>${escapeHtml(title || "What You'll Build (Visual Preview)")}</span>
          <span class="badge">Click any image to zoom</span>
        </h3>
        <div class="gallery-grid">${itemsHtml}</div>
      </section>
    `;
  }

  function bindGalleryEvents() {
    chapterView.querySelectorAll(".gallery-card").forEach((card) => {
      const open = () => {
        openLightbox(card.getAttribute("data-gallery-src"), card.getAttribute("data-gallery-alt"));
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function navigateTo(targetId) {
    state.activeId = targetId;
    saveState();
    setDrawerOpen(false);
    renderNav();
    renderChapter();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function interpolate(text) {
    const env = (state.envAlias || "<YOUR_ENV_ALIAS>").trim() || "<YOUR_ENV_ALIAS>";
    const sol = (state.solutionName || "<YOUR_SOLUTION_NAME>").trim() || "<YOUR_SOLUTION_NAME>";
    const pfx = (state.publisherPrefix || "<YOUR_PREFIX>").trim() || "<YOUR_PREFIX>";
    return String(text || "")
      .replaceAll("<YOUR_ENV_ALIAS>", env)
      .replaceAll("<YOUR_SOLUTION_NAME>", sol)
      .replaceAll("<YOUR_PREFIX>", pfx);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label || "Copied to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(label || "Copied to clipboard");
    }
  }

  function updateProgress() {
    const doneCount = state.completed.length;
    const total = allChapters.length;
    progressText.textContent = `${doneCount} / ${total} done`;
    const ratio = total ? doneCount / total : 0;
    progressFill.style.transform = `scaleX(${ratio})`;
  }

  function renderNav() {
    const q = (state.search || "").toLowerCase().trim();
    navTree.innerHTML = "";

    // Top Introductory Chapter: Welcome & Lab Overview
    if (manifest.welcome && (!q || "welcome overview intro plugins getting started".includes(q))) {
      const wBtn = document.createElement("button");
      wBtn.type = "button";
      wBtn.className = `nav-item nav-welcome${state.activeId === "welcome" ? " active" : ""}`;
      wBtn.innerHTML = `<span class="nav-id">★</span><span class="nav-label">Welcome &amp; Lab Overview</span>`;
      wBtn.addEventListener("click", () => navigateTo("welcome"));
      navTree.appendChild(wBtn);
    }

    const CORE_INCLUDE_SECTIONS = ["01-", "02-", "03-", "05-", "08-"];

    manifest.sections.forEach((sec) => {
      const slug = String(sec.slug || "");
      const matching = (sec.chapters || []).filter((ch) => {
        if (state.trackFilter === "CMR") {
          if (!slug.startsWith("00-") && !slug.startsWith("01-") && !slug.startsWith("06-")) return false;
        } else if (state.trackFilter === "Core") {
          const inCoreOptionalSection = CORE_INCLUDE_SECTIONS.some((p) => slug.startsWith(p));
          if (!ch.track.startsWith("Core") && !inCoreOptionalSection) return false;
        } else if (state.trackFilter !== "all" && !ch.track.startsWith(state.trackFilter)) {
          return false;
        }
        if (!q) return true;
        return (
          ch.id.toLowerCase().includes(q) ||
          ch.title.toLowerCase().includes(q) ||
          ch.skills.toLowerCase().includes(q) ||
          sec.title.toLowerCase().includes(q) ||
          (sec.summary || "").toLowerCase().includes(q)
        );
      });
      if (!matching.length) return;

      const secEl = document.createElement("div");
      secEl.className = "nav-section";
      const h = document.createElement("div");
      h.className = "nav-section-title";
      h.textContent = sec.title;
      secEl.appendChild(h);

      // Clickable Section Introduction / Overview row
      const secKey = `sec:${sec.slug}`;
      const overviewBtn = document.createElement("button");
      overviewBtn.type = "button";
      overviewBtn.className = `nav-item nav-overview${state.activeId === secKey ? " active" : ""}`;
      const imgCount = Array.isArray(sec.images) ? sec.images.length : 0;
      const imgBadge = imgCount > 0 ? ` (${imgCount} preview${imgCount > 1 ? "s" : ""})` : "";
      overviewBtn.innerHTML = `<span class="nav-id">Intro</span><span class="nav-label">Section Overview${imgBadge}</span>`;
      overviewBtn.addEventListener("click", () => navigateTo(secKey));
      secEl.appendChild(overviewBtn);

      // Optional Section Knowledge & Architecture Guide row
      if (sec.knowledge) {
        const guideKey = `guide:${sec.slug}`;
        const guideBtn = document.createElement("button");
        guideBtn.type = "button";
        guideBtn.className = `nav-item nav-guide${state.activeId === guideKey ? " active" : ""}`;
        guideBtn.innerHTML = `<span class="nav-id">Guide</span><span class="nav-label">Knowledge &amp; Architecture</span>`;
        guideBtn.addEventListener("click", () => navigateTo(guideKey));
        secEl.appendChild(guideBtn);
      }

      matching.forEach((ch) => {
        const isDone = state.completed.includes(ch.id);
        const row = document.createElement("div");
        row.className = `nav-row${ch.id === state.activeId ? " active" : ""}${isDone ? " done" : ""}`;

        const chk = document.createElement("button");
        chk.type = "button";
        chk.className = "nav-check";
        chk.setAttribute("role", "checkbox");
        chk.setAttribute("aria-checked", String(isDone));
        chk.setAttribute("aria-label", `Mark Lab ${ch.id} as ${isDone ? "not done" : "done"}`);
        chk.title = isDone ? `Mark Lab ${ch.id} as not done` : `Mark Lab ${ch.id} as done`;
        chk.textContent = isDone ? "✓" : "";
        chk.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleComplete(ch.id);
          if (
            state.activeId === ch.id ||
            state.activeId === "welcome" ||
            (typeof state.activeId === "string" && state.activeId.startsWith("sec:"))
          ) {
            renderChapter();
          }
        });

        const linkBtn = document.createElement("button");
        linkBtn.type = "button";
        linkBtn.className = "nav-link";
        linkBtn.innerHTML = `<span class="nav-id">${escapeHtml(ch.id)}</span><span class="nav-label">${escapeHtml(ch.title)}</span>`;
        linkBtn.addEventListener("click", () => navigateTo(ch.id));

        row.appendChild(chk);
        row.appendChild(linkBtn);
        secEl.appendChild(row);
      });

      navTree.appendChild(secEl);
    });
  }

  const SECTION_ICONS = {
    "00": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    "01": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    "02": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    "03": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    "04": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h8M8 14h5"/></svg>',
    "05": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    "06": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    "07": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    "08": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    "09": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    "10": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
  };

  function getSectionIcon(slug) {
    const num = String(slug || "").slice(0, 2);
    return SECTION_ICONS[num] || SECTION_ICONS["00"];
  }

  function parseMarkdownTable(md) {
    const lines = String(md || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (let i = 0; i < lines.length - 1; i++) {
      if (lines[i].includes("|") && isTableSepLine(lines[i + 1])) {
        const headers = parseTableCells(lines[i]);
        const rows = [];
        for (let j = i + 2; j < lines.length && lines[j].includes("|"); j++) {
          rows.push(parseTableCells(lines[j]));
        }
        return { headers, rows };
      }
    }
    return null;
  }

  function renderQuickFactsBlock(body) {
    const items = [];
    String(body || "").split(/\r?\n/).forEach((rawLine) => {
      const m = rawLine.trim().match(/^[-*]\s+\*\*([^*:]+):?\*\*:?\s*(.+)$/);
      if (m) items.push({ label: m[1].trim(), value: m[2].trim() });
    });
    if (!items.length) return null;
    return `
      <div class="facts-grid">
        ${items.map((it) => `
          <div class="fact-tile">
            <span class="fact-label">${escapeHtml(it.label)}</span>
            <span class="fact-value">${formatInline(it.value)}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderVisualStepsBlock(body) {
    const items = [];
    String(body || "").split(/\r?\n/).forEach((rawLine) => {
      const m = rawLine.trim().match(/^(\d+)\.\s+\*\*([^*:]+):?\*\*:?\s*(.+)$/);
      if (m) items.push({ num: m[1], title: m[2].trim(), desc: m[3].trim() });
    });
    if (!items.length) return null;
    return `
      <div class="steps-grid">
        ${items.map((it) => `
          <div class="step-card">
            <div class="step-num">${escapeHtml(it.num)}</div>
            <div class="step-body">
              <div class="step-title">${formatInline(it.title)}</div>
              <div class="step-desc">${formatInline(it.desc)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderSkillCardsBlock(body) {
    const tbl = parseMarkdownTable(body);
    if (!tbl || tbl.headers.length < 3 || !tbl.rows.length) return null;
    return `
      <div class="skill-cards-grid">
        ${tbl.rows.map((r) => `
          <article class="skill-card">
            <div class="skill-card-head">${formatInline(r[0] || "")}</div>
            <p class="skill-card-desc">${formatInline(r[1] || "")}</p>
            <div class="skill-card-use">
              <span class="skill-use-label">Common use cases</span>
              <span>${formatInline(r[2] || "")}</span>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderScenarioVisualDiagram() {
    const workloads = [
      { num: "02", name: "Model-Driven App & GenPages", sub: "Back-office console & React dashboards" },
      { num: "03", name: "Power Automate", sub: "Escalations, testing & diagnostics" },
      { num: "04", name: "Canvas App", sub: "Live Studio coauthoring" },
      { num: "05", name: "Power Apps Code App", sub: "React/Vite + M365 + Work IQ" },
      { num: "06", name: "CMR Apps", sub: "Git-native apps, cross-env Dataverse & Fabric" },
      { num: "07", name: "Power Pages Portal", sub: "External vendor SPA + AI summary" },
      { num: "08", name: "Copilot Studio", sub: "Cloud AI agent & workflows" },
      { num: "09", name: "Pro-Dev Deep Dives", sub: "PCF, MCP Apps, Mobile & Mining" },
    ];
    return `
      <div class="arch-visual">
        <div class="arch-core">
          <div class="arch-core-badge">ONE SHARED DATAVERSE CORE</div>
          <div class="arch-core-title">${escapeHtml(interpolate("<YOUR_SOLUTION_NAME>"))}</div>
          <div class="arch-core-pills">
            <span>Asset Categories</span>
            <span>Site Locations (5)</span>
            <span>Equipment Assets</span>
            <span>Service Requests</span>
            <span>Contacts (N:N)</span>
          </div>
        </div>
        <div class="arch-arrow" aria-hidden="true">↓ Powers 8 connected experiences ↓</div>
        <div class="arch-spokes">
          ${workloads.map((w) => `
            <div class="arch-spoke">
              <span class="arch-spoke-icon">${SECTION_ICONS[w.num] || ""}</span>
              <div>
                <div class="arch-spoke-name">${escapeHtml(w.name)}</div>
                <div class="arch-spoke-sub">${escapeHtml(w.sub)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderIntroCardBlock(block, isWelcome) {
    const heading = block.heading || "";
    const body = interpolate(block.body || "");

    if (/^Quick Facts$/i.test(heading)) {
      const factsHtml = renderQuickFactsBlock(body);
      if (factsHtml) {
        return `<section class="card card-facts"><h3><span>${formatInline(heading)}</span></h3>${factsHtml}</section>`;
      }
    }

    if (/^(How It Works|Two Ways to Start)/i.test(heading)) {
      const stepsHtml = renderVisualStepsBlock(body);
      if (stepsHtml) {
        return `<section class="card"><h3><span>${formatInline(heading)}</span></h3>${stepsHtml}</section>`;
      }
    }

    if (/^Skills in /i.test(heading)) {
      const cardsHtml = renderSkillCardsBlock(body);
      if (cardsHtml) {
        return `
          <section class="card">
            <h3>
              <span>${formatInline(heading)}</span>
              <span class="badge">Plain-English guide</span>
            </h3>
            ${cardsHtml}
          </section>
        `;
      }
    }

    if (isWelcome && /^One Shared Scenario/i.test(heading)) {
      return `
        <section class="card prose">
          <h3><span>${formatInline(heading)}</span></h3>
          ${renderScenarioVisualDiagram()}
          ${renderMarkdownBlock(body)}
        </section>
      `;
    }

    return `
      <section class="card prose">
        <h3><span>${formatInline(heading)}</span></h3>
        ${renderMarkdownBlock(body)}
      </section>
    `;
  }

  function renderWelcomeView() {
    const w = manifest.welcome;
    if (!w) {
      navigateTo(allChapters[0] ? allChapters[0].id : "0.1");
      return;
    }
    const firstChapterId = allChapters[0] ? allChapters[0].id : "0.1";
    const sec2 = manifest.sections.find((s) => s.slug.startsWith("02-"));
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${w.file}`;

    const blocksHtml = (w.blocks || []).map((b) => renderIntroCardBlock(b, true)).join("");

    const sectionTilesHtml = manifest.sections.map((sec) => {
      const doneInSec = (sec.chapters || []).filter((c) => state.completed.includes(c.id)).length;
      const totalInSec = (sec.chapters || []).length;
      const num = String(sec.slug || "").slice(0, 2);
      const shortName = String(sec.title || "").replace(/^Section\s+\d+\s*[·\-–—]\s*/i, "");
      const imgNote = Array.isArray(sec.images) && sec.images.length ? ` · ${sec.images.length} preview${sec.images.length > 1 ? "s" : ""}` : "";
      const summary = String(sec.summary || "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
      const trimmedSummary = summary.length > 110 ? summary.slice(0, 108).trim() + "…" : summary;
      return `
        <button class="section-tile" type="button" data-sec-slug="${escapeHtml(sec.slug)}">
          <div class="section-tile-top">
            <span class="section-tile-icon">${getSectionIcon(sec.slug)}</span>
            <span class="section-tile-num">Section ${escapeHtml(num)}</span>
            <span class="section-tile-track">${escapeHtml(sec.track)}</span>
          </div>
          <span class="section-tile-title">${escapeHtml(shortName)}</span>
          ${trimmedSummary ? `<span class="section-tile-desc">${escapeHtml(trimmedSummary)}</span>` : ""}
          <span class="section-tile-meta">${totalInSec} labs (${doneInSec} done)${imgNote}</span>
        </button>
      `;
    }).join("");

    chapterView.innerHTML = `
      <div class="chapter-switcher-bar">
        <button id="topDrawerBtn" class="btn" type="button">☰ All Chapters</button>
        <span class="chapter-switcher-pos">Welcome · ${manifest.sections.length} Sections · ${allChapters.length} Labs</span>
        <button id="topStartBtn" class="btn btn-primary" type="button">Start Lab 0.1 →</button>
      </div>

      <div class="badges">
        <span class="badge accent">Interactive Guide</span>
        <span class="badge">${manifest.sections.length} Sections</span>
        <span class="badge">${allChapters.length} Hands-On Labs</span>
        <span class="badge">Scenario: ${escapeHtml(manifest.scenario)}</span>
      </div>
      <h2 class="chapter-title">${escapeHtml(w.title)}</h2>

      <section class="card welcome-hero prose">
        ${renderMarkdownBlock(interpolate(w.intro))}
        <div class="hero-actions">
          <button id="heroStartBtn" class="btn btn-primary" type="button">Start Lab 0.1 — Pick Environment →</button>
          <button id="heroSec0Btn" class="btn" type="button">Open Section 0 Overview</button>
          ${sec2 ? `<button id="heroSec2Btn" class="btn" type="button">Preview Section 2 Screenshots</button>` : ""}
        </div>
      </section>

      ${renderGallerySection(w.images, "What You'll Build (Live Screenshots)")}

      ${blocksHtml}

      <section class="card">
        <h3>
          <span>Explore All ${manifest.sections.length} Lab Sections</span>
          <span class="badge">Click any card to open its overview &amp; skills</span>
        </h3>
        <div class="section-grid">${sectionTilesHtml}</div>
      </section>

      <footer class="chapter-footer">
        <div></div>
        <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View Welcome Markdown on GitHub ↗</a>
        <div>
          <button id="footerStartBtn" class="btn btn-primary" type="button">Begin Section 0 Overview →</button>
        </div>
      </footer>
    `;

    const topDrawerBtn = document.getElementById("topDrawerBtn");
    if (topDrawerBtn) topDrawerBtn.addEventListener("click", () => setDrawerOpen(true));
    const topStartBtn = document.getElementById("topStartBtn");
    if (topStartBtn) topStartBtn.addEventListener("click", () => navigateTo(firstChapterId));
    const heroStartBtn = document.getElementById("heroStartBtn");
    if (heroStartBtn) heroStartBtn.addEventListener("click", () => navigateTo(firstChapterId));
    const heroSec0Btn = document.getElementById("heroSec0Btn");
    if (heroSec0Btn && manifest.sections[0]) heroSec0Btn.addEventListener("click", () => navigateTo(`sec:${manifest.sections[0].slug}`));
    const heroSec2Btn = document.getElementById("heroSec2Btn");
    if (heroSec2Btn && sec2) heroSec2Btn.addEventListener("click", () => navigateTo(`sec:${sec2.slug}`));
    const footerStartBtn = document.getElementById("footerStartBtn");
    if (footerStartBtn && manifest.sections[0]) footerStartBtn.addEventListener("click", () => navigateTo(`sec:${manifest.sections[0].slug}`));

    chapterView.querySelectorAll(".section-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const slug = tile.getAttribute("data-sec-slug");
        if (slug) navigateTo(`sec:${slug}`);
      });
    });

    bindGalleryEvents();
  }

  function renderSectionOverview(slug) {
    const secIdx = manifest.sections.findIndex((s) => s.slug === slug);
    const sec = manifest.sections[secIdx];
    if (!sec) {
      renderWelcomeView();
      return;
    }

    const firstCh = sec.chapters && sec.chapters[0] ? sec.chapters[0] : null;
    const prevSec = secIdx > 0 ? manifest.sections[secIdx - 1] : null;
    const nextSec = secIdx < manifest.sections.length - 1 ? manifest.sections[secIdx + 1] : null;
    const doneInSec = (sec.chapters || []).filter((c) => state.completed.includes(c.id)).length;
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${sec.readmeFile}`;

    const blocksHtml = (sec.introBlocks || []).map((b) => renderIntroCardBlock(b, false)).join("");

    const chaptersListHtml = (sec.chapters || []).map((ch) => {
      const isDone = state.completed.includes(ch.id);
      return `
        <div class="chapter-row${isDone ? " done" : ""}">
          <button class="nav-check chapter-check" type="button" data-check-id="${escapeHtml(ch.id)}" role="checkbox" aria-checked="${isDone}" aria-label="Mark Lab ${escapeHtml(ch.id)} as ${isDone ? "not done" : "done"}" title="${isDone ? `Mark Lab ${escapeHtml(ch.id)} as not done` : `Mark Lab ${escapeHtml(ch.id)} as done`}">${isDone ? "✓" : ""}</button>
          <button class="chapter-row-open" type="button" data-ch-id="${escapeHtml(ch.id)}">
            <div class="chapter-row-left">
              <span class="nav-id">Lab ${escapeHtml(ch.id)}</span>
              <span class="chapter-row-title">${escapeHtml(ch.title)}</span>
            </div>
            <span class="chapter-row-meta">${escapeHtml(ch.time || "")}</span>
          </button>
        </div>
      `;
    }).join("");

    chapterView.innerHTML = `
      <div class="chapter-switcher-bar">
        <button id="topDrawerBtn" class="btn" type="button">☰ All Chapters</button>
        <span class="chapter-switcher-pos">Section Intro (${doneInSec}/${(sec.chapters || []).length} done)</span>
        ${firstCh ? `<button id="topStartSecBtn" class="btn btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)} →</button>` : ""}
      </div>

      <div class="badges">
        <span class="badge accent">Section Overview</span>
        <span class="badge">${escapeHtml(sec.track)}</span>
        <span class="badge">${(sec.chapters || []).length} Chapters</span>
        ${doneInSec === (sec.chapters || []).length && (sec.chapters || []).length > 0 ? '<span class="badge done">✓ Section Completed</span>' : `<span class="badge">${doneInSec} / ${(sec.chapters || []).length} done</span>`}
      </div>
      <div class="section-title-row">
        <span class="section-hero-icon">${getSectionIcon(sec.slug)}</span>
        <h2 class="chapter-title">${escapeHtml(sec.title)}</h2>
      </div>

      <section class="card welcome-hero prose">
        ${renderMarkdownBlock(interpolate(sec.intro || sec.summary))}
        <div class="hero-actions">
          ${sec.knowledge ? `<button id="openKnowledgeBtn" class="btn btn-primary" type="button">Read Knowledge &amp; Architecture Guide →</button>` : ""}
          ${firstCh ? `<button id="startFirstChBtn" class="btn${sec.knowledge ? "" : " btn-primary"}" type="button">Start Lab ${escapeHtml(firstCh.id)} — ${escapeHtml(firstCh.title)} →</button>` : ""}
          <button id="backWelcomeBtn" class="btn" type="button">← Welcome Overview</button>
        </div>
      </section>

      ${renderGallerySection(sec.images, "What You'll Build in This Section")}

      ${blocksHtml}

      <section class="card">
        <h3>
          <span>Chapters in This Section</span>
          <span class="badge">Click any lab to open its prompts</span>
        </h3>
        <div class="section-chapters-list">${chaptersListHtml}</div>
      </section>

      <footer class="chapter-footer">
        <div>
          ${prevSec ? `<button id="prevSecBtn" class="btn" type="button">← Previous Section</button>` : `<button id="prevWelcomeBtn" class="btn" type="button">← Welcome Overview</button>`}
        </div>
        <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View Section README on GitHub ↗</a>
        <div>
          ${firstCh ? `<button id="footerStartSecBtn" class="btn btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)} →</button>` : (nextSec ? `<button id="nextSecBtn" class="btn btn-primary" type="button">Next Section →</button>` : "")}
        </div>
      </footer>
    `;

    const topDrawerBtn = document.getElementById("topDrawerBtn");
    if (topDrawerBtn) topDrawerBtn.addEventListener("click", () => setDrawerOpen(true));
    const openKnowledgeBtn = document.getElementById("openKnowledgeBtn");
    if (openKnowledgeBtn && sec.knowledge) openKnowledgeBtn.addEventListener("click", () => navigateTo(`guide:${sec.slug}`));
    const topStartSecBtn = document.getElementById("topStartSecBtn");
    if (topStartSecBtn && firstCh) topStartSecBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const startFirstChBtn = document.getElementById("startFirstChBtn");
    if (startFirstChBtn && firstCh) startFirstChBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const footerStartSecBtn = document.getElementById("footerStartSecBtn");
    if (footerStartSecBtn && firstCh) footerStartSecBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const backWelcomeBtn = document.getElementById("backWelcomeBtn");
    if (backWelcomeBtn) backWelcomeBtn.addEventListener("click", () => navigateTo("welcome"));
    const prevWelcomeBtn = document.getElementById("prevWelcomeBtn");
    if (prevWelcomeBtn) prevWelcomeBtn.addEventListener("click", () => navigateTo("welcome"));
    const prevSecBtn = document.getElementById("prevSecBtn");
    if (prevSecBtn && prevSec) prevSecBtn.addEventListener("click", () => navigateTo(`sec:${prevSec.slug}`));
    const nextSecBtn = document.getElementById("nextSecBtn");
    if (nextSecBtn && nextSec) nextSecBtn.addEventListener("click", () => navigateTo(`sec:${nextSec.slug}`));

    chapterView.querySelectorAll(".chapter-row-open").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-ch-id");
        if (cid) navigateTo(cid);
      });
    });

    chapterView.querySelectorAll(".chapter-check").forEach((chk) => {
      chk.addEventListener("click", (e) => {
        e.stopPropagation();
        const cid = chk.getAttribute("data-check-id");
        if (!cid) return;
        toggleComplete(cid);
        renderSectionOverview(slug);
      });
    });

    bindGalleryEvents();
  }

  function renderKnowledgeGuide(slug) {
    const secIdx = manifest.sections.findIndex((s) => s.slug === slug);
    const sec = manifest.sections[secIdx];
    if (!sec || !sec.knowledge) {
      renderSectionOverview(slug);
      return;
    }

    const k = sec.knowledge;
    const firstCh = sec.chapters && sec.chapters[0] ? sec.chapters[0] : null;
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${k.file}`;
    const blocks = Array.isArray(k.blocks) ? k.blocks : [];

    const tocHtml = blocks.length > 2 ? `
      <nav class="guide-toc" aria-label="Knowledge Guide Topics">
        <div class="guide-toc-top">
          <span class="guide-toc-label">Jump to topic</span>
          <button type="button" id="toggleAllDetailsBtn" class="guide-expand-btn">Expand all details</button>
        </div>
        <div class="guide-toc-pills">
          ${blocks.map((b, i) => {
            const cleanTitle = String(b.heading || "").replace(/^\d+\.\s*/, "");
            return `<button type="button" class="guide-toc-pill" data-guide-target="guide-sec-${i}"><span class="guide-pill-num">${String(i + 1).padStart(2, "0")}</span>${escapeHtml(cleanTitle)}</button>`;
          }).join("")}
        </div>
      </nav>
    ` : "";

    const renderGuideVisualForHeading = (secSlug, heading) => {
      if (secSlug.startsWith("01-") && /Tooling|Fits Together/i.test(heading)) {
        const layers = [
          { tag: "MCP", title: "Dataverse MCP Server", desc: "Fast conversational discovery, `describe`, SQL `read_query`, and single-record ops" },
          { tag: "CLI", title: "Dataverse CLI (`dataverse`) & PAC CLI (`pac`)", desc: "Authenticated API requests, solution export/import/unpack, and environment auth" },
          { tag: "SDK", title: "Python SDK (`PowerPlatform-Dataverse-Client`)", desc: "Scripted schema/metadata CRUD, batch upserts, and reproducible automation" },
          { tag: "API", title: "Dataverse OData Web API (`v9.2`) + FetchXML", desc: "Underlying REST layer for complex aggregates, Alternate Key PATCH, and FormXML" },
        ];
        return `
          <div class="stack-diagram" aria-label="Dataverse Tooling Layers">
            ${layers.map((l) => `
              <div class="stack-layer">
                <span class="stack-tag">${l.tag}</span>
                <div class="stack-body">
                  <strong>${formatInline(l.title)}</strong>
                  <span>${formatInline(l.desc)}</span>
                </div>
              </div>
            `).join("")}
          </div>`;
      }
      if (secSlug.startsWith("05-") && /Local Preview|Inner Loop/i.test(heading)) {
        const stages = [
          { n: "1", t: "Baseline Push", cmd: "pa app push --solution-id", sub: "One-time scaffold into your solution" },
          { n: "2", t: "Generate Types", cmd: "pa app add data-source", sub: "Strongly typed Dataverse & M365 clients" },
          { n: "3", t: "Local Play", cmd: "npm run dev", sub: "Hot reload inside real Power Apps host" },
          { n: "4", t: "Ship to Solution", cmd: "npm run build && pa app push", sub: "Updates hosted app inside your solution" },
        ];
        return `
          <div class="flow-strip" aria-label="Power Apps Code Apps Inner Loop">
            ${stages.map((s) => `
              <div class="flow-step">
                <div class="flow-step-head"><span class="flow-step-num">${s.n}</span><strong>${s.t}</strong></div>
                <code class="flow-step-cmd">${s.cmd}</code>
                <span class="flow-step-sub">${s.sub}</span>
              </div>
            `).join("")}
          </div>`;
      }
      if (secSlug.startsWith("06-") && /Inner Loop|Git/i.test(heading)) {
        const stages = [
          { n: "1", t: "Local Dev", cmd: "ms app dev", sub: "Vite hot reload inside App Player" },
          { n: "2", t: "Git Push", cmd: "git push", sub: "Saves code + Secret Scan (live untouched)" },
          { n: "3", t: "Cloud Preview", cmd: "ms app play --mode preview", sub: "On-demand build for any branch/commit" },
          { n: "4", t: "Deploy Live", cmd: "ms app deploy", sub: "Explicit promotion to stable live URL" },
          { n: "5", t: "Rollback", cmd: "--commit <sha>", sub: "Instant revert to any past commit" },
        ];
        return `
          <div class="flow-strip" aria-label="5-stage Git-native Inner Loop">
            ${stages.map((s) => `
              <div class="flow-step">
                <div class="flow-step-head"><span class="flow-step-num">${s.n}</span><strong>${s.t}</strong></div>
                <code class="flow-step-cmd">${s.cmd}</code>
                <span class="flow-step-sub">${s.sub}</span>
              </div>
            `).join("")}
          </div>`;
      }
      if (secSlug.startsWith("06-") && /How It Fits Together|Architecture/i.test(heading)) {
        const layers = [
          { tag: "Layer 1", title: "Coding Agent + CMR Plugin", desc: "25 guided skills in Copilot / Claude Code" },
          { tag: "Layer 2", title: "Global `ms` CLI (`@microsoft/cmr-cli`)", desc: "Auth, scaffold, connectors, Git, preview, deploy & share" },
          { tag: "Layer 3", title: "Your React / Vite Repo", desc: "`ms.config.json` + typed `generated/` services + `@microsoft/cmr-apps`" },
          { tag: "Layer 4", title: "Copilot Managed Runtime Host", desc: "Microsoft hosting, Entra ID SSO, CSP, DLP/ACP & Purview audit" },
        ];
        return `
          <div class="stack-diagram" aria-label="Copilot Managed Runtime 4-Layer Architecture">
            ${layers.map((l) => `
              <div class="stack-layer">
                <span class="stack-tag">${l.tag}</span>
                <div class="stack-body">
                  <strong>${formatInline(l.title)}</strong>
                  <span>${formatInline(l.desc)}</span>
                </div>
              </div>
            `).join("")}
          </div>`;
      }
      return "";
    };

    const blocksHtml = blocks.map((b, i) => {
      const cleanHeading = String(b.heading || "").replace(/^\d+\.\s*/, "");
      return `
      <section class="card prose guide-block" id="guide-sec-${i}">
        <h3 class="guide-block-head">
          <span class="guide-head-left">
            <span class="guide-num">${String(i + 1).padStart(2, "0")}</span>
            <span>${formatInline(cleanHeading)}</span>
          </span>
        </h3>
        ${renderGuideVisualForHeading(sec.slug, b.heading)}
        ${renderMarkdownBlock(interpolate(b.body))}
      </section>
    `;
    }).join("");

    chapterView.innerHTML = `
      <div class="chapter-switcher-bar">
        <button id="topDrawerBtn" class="btn" type="button">☰ All Chapters</button>
        <span class="chapter-switcher-pos">Knowledge Guide · ${escapeHtml(sec.title)}</span>
        ${firstCh ? `<button id="topStartSecBtn" class="btn btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)} →</button>` : ""}
      </div>

      <div class="badges">
        <button id="backSecBadge" class="badge accent badge-link" type="button">← ${escapeHtml(sec.title)} (Overview)</button>
        <span class="badge done">Knowledge &amp; Architecture Guide</span>
        <span class="badge">${blocks.length} Core Topics</span>
      </div>
      <div class="section-title-row">
        <span class="section-hero-icon">${getSectionIcon(sec.slug)}</span>
        <h2 class="chapter-title">${escapeHtml(k.title || `${sec.title} — Knowledge Guide`)}</h2>
      </div>

      <section class="card welcome-hero prose">
        ${renderMarkdownBlock(interpolate(k.intro || ""))}
        ${tocHtml}
        <div class="hero-actions">
          ${firstCh ? `<button id="startFirstChBtn" class="btn btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)} — ${escapeHtml(firstCh.title)} →</button>` : ""}
          <button id="backSecBtn" class="btn" type="button">← Section Overview</button>
        </div>
      </section>

      ${renderGallerySection(k.images, "Visual Architecture Reference")}

      ${blocksHtml}

      <footer class="chapter-footer">
        <div>
          <button id="footerSecBtn" class="btn" type="button">← Section Overview</button>
        </div>
        <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View Knowledge Guide on GitHub ↗</a>
        <div>
          ${firstCh ? `<button id="footerStartSecBtn" class="btn btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)} →</button>` : ""}
        </div>
      </footer>
    `;

    const topDrawerBtn = document.getElementById("topDrawerBtn");
    if (topDrawerBtn) topDrawerBtn.addEventListener("click", () => setDrawerOpen(true));
    const backSecBadge = document.getElementById("backSecBadge");
    if (backSecBadge) backSecBadge.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const backSecBtn = document.getElementById("backSecBtn");
    if (backSecBtn) backSecBtn.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const footerSecBtn = document.getElementById("footerSecBtn");
    if (footerSecBtn) footerSecBtn.addEventListener("click", () => navigateTo(`sec:${sec.slug}`));
    const topStartSecBtn = document.getElementById("topStartSecBtn");
    if (topStartSecBtn && firstCh) topStartSecBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const startFirstChBtn = document.getElementById("startFirstChBtn");
    if (startFirstChBtn && firstCh) startFirstChBtn.addEventListener("click", () => navigateTo(firstCh.id));
    const footerStartSecBtn = document.getElementById("footerStartSecBtn");
    if (footerStartSecBtn && firstCh) footerStartSecBtn.addEventListener("click", () => navigateTo(firstCh.id));

    chapterView.querySelectorAll(".guide-toc-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const targetId = pill.getAttribute("data-guide-target");
        const el = targetId ? document.getElementById(targetId) : null;
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const toggleAllBtn = document.getElementById("toggleAllDetailsBtn");
    if (toggleAllBtn) {
      let expanded = false;
      toggleAllBtn.addEventListener("click", () => {
        expanded = !expanded;
        chapterView.querySelectorAll(".md-details").forEach((d) => {
          d.open = expanded;
        });
        toggleAllBtn.textContent = expanded ? "Collapse all details" : "Expand all details";
      });
    }

    bindGalleryEvents();
  }

  function toggleComplete(id, forceVal) {
    const idx = state.completed.indexOf(id);
    const shouldAdd = typeof forceVal === "boolean" ? forceVal : idx === -1;
    if (shouldAdd && idx === -1) state.completed.push(id);
    if (!shouldAdd && idx !== -1) state.completed.splice(idx, 1);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("done")) {
        const compact = compactDoneIds(state.completed);
        if (compact) url.searchParams.set("done", compact);
        else url.searchParams.delete("done");
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore history API restrictions
    }
    saveState();
    updateProgress();
    renderNav();
  }

  function renderCmrGitLifecycleVisual() {
    const stages = [
      { n: "1", t: "Sign In", cmd: "ms auth login", sub: "One-time Entra ID login" },
      { n: "2", t: "Create / Init", cmd: "ms app create | init", sub: "New app or onboard existing" },
      { n: "3", t: "Local Dev", cmd: "ms app dev", sub: "Vite HMR + Local Play URL" },
      { n: "4", t: "Push Branch", cmd: "git push", sub: "Secret Scan · live untouched" },
      { n: "5", t: "Cloud Preview", cmd: "ms app play --mode preview", sub: "On-demand branch build" },
      { n: "6", t: "Deploy Live", cmd: "ms app deploy", sub: "Stable governed Live URL" },
    ];
    return `
      <div class="cmr-lifecycle-visual" aria-label="CMR End-to-End Lifecycle and Git Rollback Diagram">
        <div class="flow-strip">
          ${stages.map((s) => `
            <div class="flow-step">
              <div class="flow-step-head"><span class="flow-step-num">${s.n}</span><strong>${s.t}</strong></div>
              <code class="flow-step-cmd">${s.cmd}</code>
              <span class="flow-step-sub">${s.sub}</span>
            </div>
          `).join("")}
        </div>
        <div class="git-branch-box">
          <div class="git-branch-title">How Git Branching, Cloud Preview &amp; Instant Short-SHA Rollback Work Together</div>
          <svg class="git-branch-svg" viewBox="0 0 760 158" role="img" aria-label="Git main branch with V1_SHA and V2_SHA commits, feature branch feat/shift-banner-v2 for cloud preview, and instant rollback arrow back to V1_SHA">
            <!-- main track -->
            <text x="14" y="46" class="gb-lane-label">main</text>
            <line x1="92" y1="42" x2="640" y2="42" class="gb-line-main" />
            <!-- feature branch track -->
            <text x="14" y="106" class="gb-lane-label gb-lane-feat">feat/v2</text>
            <path d="M 210 42 C 236 42, 236 102, 266 102 L 424 102 C 454 102, 454 42, 480 42" class="gb-line-feat" fill="none" />
            <!-- V1 commit -->
            <circle cx="150" cy="42" r="9" class="gb-node-v1" />
            <text x="150" y="23" text-anchor="middle" class="gb-commit-lbl">V1_SHA</text>
            <text x="150" y="65" text-anchor="middle" class="gb-sub-lbl">Live v1</text>
            <!-- branch commit -->
            <circle cx="345" cy="102" r="9" class="gb-node-feat" />
            <text x="345" y="128" text-anchor="middle" class="gb-commit-lbl gb-feat-txt">Push → Cloud Preview URL</text>
            <text x="345" y="143" text-anchor="middle" class="gb-sub-lbl">ms app play --mode preview --branch feat/shift-banner-v2</text>
            <!-- V2 merged commit -->
            <circle cx="520" cy="42" r="9" class="gb-node-v2" />
            <text x="520" y="23" text-anchor="middle" class="gb-commit-lbl">V2_SHA</text>
            <text x="520" y="65" text-anchor="middle" class="gb-sub-lbl">Live v2 (merged)</text>
            <!-- Rollback arc -->
            <path d="M 520 53 C 460 88, 220 88, 158 51" class="gb-line-rollback" fill="none" stroke-dasharray="5 4" />
            <polygon points="150,48 162,48 158,57" class="gb-arrow-rollback" />
            <rect x="242" y="61" width="194" height="20" rx="10" class="gb-pill-bg" />
            <text x="339" y="75" text-anchor="middle" class="gb-rollback-txt">Rollback: --commit V1_SHA</text>
            <!-- Live pointer callout -->
            <rect x="646" y="24" width="104" height="36" rx="8" class="gb-live-box" />
            <text x="698" y="40" text-anchor="middle" class="gb-live-title">LIVE URL</text>
            <text x="698" y="53" text-anchor="middle" class="gb-live-sub">Explicit deploy only</text>
          </svg>
        </div>
      </div>
    `;
  }

  function renderChapter() {
    if (state.activeId === "welcome") {
      renderWelcomeView();
      return;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("sec:")) {
      renderSectionOverview(state.activeId.slice(4));
      return;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("guide:")) {
      renderKnowledgeGuide(state.activeId.slice(6));
      return;
    }

    const idx = Math.max(0, allChapters.findIndex((c) => c.id === state.activeId));
    const ch = allChapters[idx];
    if (!ch) return;

    const prev = idx > 0 ? allChapters[idx - 1] : null;
    const next = idx < allChapters.length - 1 ? allChapters[idx + 1] : null;
    const isDone = state.completed.includes(ch.id);
    const promptSteps = Array.isArray(ch.prompts) && ch.prompts.length
      ? ch.prompts.map((p) => ({ title: p.title || "Personalized Copy Prompt", note: p.note || "", text: interpolate(p.text) }))
      : [{ title: "Personalized Copy Prompt", note: "", text: interpolate(ch.prompt) }];
    const livePrompt = promptSteps[0].text;
    const liveAltPrompt = ch.altPrompt ? interpolate(ch.altPrompt) : "";
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${ch.file}`;
    const multiStep = promptSteps.length > 1;
    const pickAnyOptional = multiStep && (/optional|pick any/i.test(ch.mode || "") || promptSteps.every((s) => /^(Option|Bonus)\b/i.test(s.title)));

    const promptsHtml = promptSteps.map((step, i) => {
      const isFirst = i === 0;
      const isLast = i === promptSteps.length - 1;
      const badgeLabel = pickAnyOptional
        ? `Optional · ${i + 1} of ${promptSteps.length}`
        : (multiStep ? `Step ${i + 1} of ${promptSteps.length}` : "Live-filled from top bar");
      const copyBtnLabel = pickAnyOptional
        ? `Copy Option ${i + 1}`
        : (multiStep ? `Copy Prompt ${i + 1}` : "Copy Prompt");
      return `
        <section class="card prompt-card">
          <h3>
            <span>${escapeHtml(step.title)}</span>
            <span class="badge">${escapeHtml(badgeLabel)}</span>
          </h3>
          ${step.note ? `<div class="prose">${renderMarkdownBlock(interpolate(step.note))}</div>` : ""}
          <div class="prompt-actions">
            <button class="btn btn-primary copy-step-btn" data-step-index="${i}" type="button">${copyBtnLabel}</button>
            ${isLast && next ? `<button id="copyAndNextBtn" class="btn btn-success" type="button">Mark Done &amp; Copy Lab ${escapeHtml(next.id)} ➔</button>` : ""}
            ${isLast && !next ? `<button id="markDoneBtn" class="btn btn-success" type="button">${isDone ? "Completed ✓" : "Mark Chapter Complete"}</button>` : ""}
            ${isFirst ? `<button id="copyShortcutBtn" class="btn" type="button">Copy Repo Shortcut (Run Lab ${escapeHtml(ch.id)})</button>` : ""}
            ${isLast ? `<button id="toggleDoneBtn" class="btn" type="button">${isDone ? "Undo Complete" : "Mark Done"}</button>` : ""}
          </div>
          <pre class="prompt-pre" id="${isFirst ? "promptPre" : `promptPre_${i}`}">${escapeHtml(step.text)}</pre>
        </section>`;
    }).join("");

    chapterView.innerHTML = `
      <div class="chapter-switcher-bar">
        <button id="topDrawerBtn" class="btn" type="button">☰ All Chapters</button>
        <span class="chapter-switcher-pos">Lab ${escapeHtml(ch.id)} (${idx + 1} / ${allChapters.length})</span>
        <div>
          ${prev ? `<button id="topPrevBtn" class="btn" type="button" title="Previous: Lab ${escapeHtml(prev.id)}">←</button>` : ""}
          ${next ? `<button id="topNextBtn" class="btn btn-primary" type="button" title="Next: Lab ${escapeHtml(next.id)}">Next →</button>` : ""}
        </div>
      </div>
      <div class="badges">
        <button id="secOverviewBadge" class="badge accent badge-link" type="button" title="Open section introduction &amp; screenshots">← ${escapeHtml(ch.sectionTitle)} (Overview)</button>
        ${ch.time ? `<span class="badge">${escapeHtml(ch.time)}</span>` : ""}
        ${ch.track ? `<span class="badge">${escapeHtml(ch.track)}</span>` : ""}
        ${ch.mode ? `<span class="badge">${escapeHtml(ch.mode)}</span>` : ""}
        ${isDone ? '<span class="badge done">✓ Completed</span>' : ""}
      </div>
      <h2 class="chapter-title">Lab ${escapeHtml(ch.id)} — ${escapeHtml(ch.title)}</h2>
      <p class="skills-line"><strong>Skills:</strong> ${formatInline(ch.skills)}</p>

      ${ch.goal ? `<section class="card prose"><h3>Goal</h3>${renderMarkdownBlock(interpolate(ch.goal))}</section>` : ""}
      ${ch.lifecycle ? `
        <section class="card prose">
          <h3>
            <span>Lifecycle Diagram &amp; Command Reference</span>
            <span class="badge accent">Create/Init → Dev → Branch &amp; Preview → Deploy ↔ Rollback</span>
          </h3>
          ${ch.id === "6.3" ? renderCmrGitLifecycleVisual() : ""}
          ${renderMarkdownBlock(interpolate(ch.lifecycle))}
        </section>
      ` : ""}
      ${ch.prereq ? `<section class="card prose"><h3>Prerequisites</h3>${renderMarkdownBlock(interpolate(ch.prereq))}</section>` : ""}
      ${ch.howItWorks ? `<section class="card prose"><h3>How It Works (Step-by-Step &amp; Skills Breakdown)</h3>${renderMarkdownBlock(interpolate(ch.howItWorks))}</section>` : ""}
      ${Array.isArray(ch.previewImages) && ch.previewImages.length ? renderGallerySection(ch.previewImages, "Visual Preview — Live Progression") : ""}
      ${ch.studioPrep ? `
        <section class="card callout-warn prose">
          <h3>
            <span>One-Time Studio Prep (Before Running the Prompt)</span>
            ${Array.isArray(ch.studioPrepImages) && ch.studioPrepImages.length ? '<span class="badge">Click any image to zoom</span>' : ''}
          </h3>
          ${renderMarkdownBlock(interpolate(ch.studioPrep))}
          ${Array.isArray(ch.studioPrepImages) && ch.studioPrepImages.length ? `
            <div class="gallery-grid">
              ${ch.studioPrepImages.map((img, i) => `
                <figure class="gallery-card" data-gallery-src="${escapeHtml(img.src)}" data-gallery-alt="${escapeHtml(img.alt)}" tabindex="0" role="button" aria-label="Zoom screenshot ${i + 1}: ${escapeHtml(img.alt)}">
                  <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy" />
                  ${img.alt ? `<figcaption>${escapeHtml(img.alt)}</figcaption>` : ""}
                </figure>
              `).join("")}
            </div>` : ""}
        </section>` : ""}

      ${promptsHtml}

      ${liveAltPrompt ? `
        <section class="card prompt-card">
          <h3>
            <span>${escapeHtml(ch.altPromptTitle || "Alternative Copy Prompt")}</span>
            <span class="badge">Optional Fast-Track</span>
          </h3>
          ${ch.altPromptNote ? `<div class="prose">${renderMarkdownBlock(interpolate(ch.altPromptNote))}</div>` : ""}
          <div class="prompt-actions">
            <button id="copyAltPromptBtn" class="btn btn-primary" type="button">Copy Alternative Prompt</button>
          </div>
          <pre class="prompt-pre" id="altPromptPre">${escapeHtml(liveAltPrompt)}</pre>
        </section>` : ""}

      ${ch.expect ? `<section class="card prose"><h3>What to Expect &amp; Approvals</h3>${renderMarkdownBlock(interpolate(ch.expect))}</section>` : ""}

      ${ch.verifyItems && ch.verifyItems.length ? `
        <section class="card">
          <h3>Verify It Worked</h3>
          <ul class="checklist">
            ${ch.verifyItems.map((item, i) => `
              <li>
                <input type="checkbox" id="chk_${i}" />
                <label for="chk_${i}">${formatInline(interpolate(item))}</label>
              </li>`).join("")}
          </ul>
        </section>` : ""}

      ${ch.troubleshoot ? `<section class="card prose"><h3>Troubleshooting</h3>${renderMarkdownBlock(interpolate(ch.troubleshoot))}</section>` : ""}

      <footer class="chapter-footer">
        <div>
          ${prev ? `<button id="prevBtn" class="btn" type="button">← Lab ${escapeHtml(prev.id)}: ${escapeHtml(prev.title)}</button>` : ""}
        </div>
        <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">View Markdown on GitHub ↗</a>
        <div>
          ${next ? `<button id="nextBtn" class="btn btn-primary" type="button">Lab ${escapeHtml(next.id)}: ${escapeHtml(next.title)} →</button>` : ""}
        </div>
      </footer>
    `;

    chapterView.querySelectorAll(".copy-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const stepIdx = Number(btn.getAttribute("data-step-index") || "0");
        const step = promptSteps[stepIdx];
        if (!step) return;
        const msg = multiStep
          ? `Copied Lab ${ch.id} Prompt ${stepIdx + 1} of ${promptSteps.length}!`
          : `Copied personalized prompt for Lab ${ch.id}!`;
        copyText(step.text, msg);
      });
    });

    const copyAltPromptBtn = document.getElementById("copyAltPromptBtn");
    if (copyAltPromptBtn && liveAltPrompt) {
      copyAltPromptBtn.addEventListener("click", () => {
        copyText(liveAltPrompt, `Copied alternative fast-track prompt for Lab ${ch.id}!`);
      });
    }

    document.getElementById("copyShortcutBtn").addEventListener("click", () => {
      copyText(`Run Lab ${ch.id}`, `Copied "Run Lab ${ch.id}"!`);
    });

    document.getElementById("toggleDoneBtn").addEventListener("click", () => {
      toggleComplete(ch.id);
      renderChapter();
    });

    const copyAndNextBtn = document.getElementById("copyAndNextBtn");
    if (copyAndNextBtn && next) {
      copyAndNextBtn.addEventListener("click", () => {
        toggleComplete(ch.id, true);
        state.activeId = next.id;
        saveState();
        renderNav();
        renderChapter();
        copyText(interpolate(next.prompt), `Lab ${ch.id} marked done — Lab ${next.id} prompt copied!`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const markDoneBtn = document.getElementById("markDoneBtn");
    if (markDoneBtn) {
      markDoneBtn.addEventListener("click", () => {
        toggleComplete(ch.id, true);
        renderChapter();
        showToast("Congratulations — final chapter marked complete!");
      });
    }

    const prevBtn = document.getElementById("prevBtn");
    if (prevBtn && prev) {
      prevBtn.addEventListener("click", () => {
        state.activeId = prev.id;
        saveState();
        renderNav();
        renderChapter();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn && next) {
      nextBtn.addEventListener("click", () => navigateTo(next.id));
    }

    const secOverviewBadge = document.getElementById("secOverviewBadge");
    if (secOverviewBadge) {
      secOverviewBadge.addEventListener("click", () => navigateTo(`sec:${ch.sectionSlug}`));
    }

    const topDrawerBtn = document.getElementById("topDrawerBtn");
    if (topDrawerBtn) {
      topDrawerBtn.addEventListener("click", () => setDrawerOpen(true));
    }
    const topPrevBtn = document.getElementById("topPrevBtn");
    if (topPrevBtn && prev) {
      topPrevBtn.addEventListener("click", () => {
        state.activeId = prev.id;
        saveState();
        renderNav();
        renderChapter();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const topNextBtn = document.getElementById("topNextBtn");
    if (topNextBtn && next) {
      topNextBtn.addEventListener("click", () => navigateTo(next.id));
    }

    bindGalleryEvents();
  }

  [envInput, solInput, prefixInput].forEach((el) => {
    el.addEventListener("input", () => {
      state.envAlias = envInput.value;
      state.solutionName = solInput.value;
      state.publisherPrefix = prefixInput.value;
      saveState();
      renderChapter();
    });
  });

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    renderNav();
  });

  document.querySelectorAll(".track-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".track-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.trackFilter = btn.dataset.track;
      renderNav();
    });
  });

  const resetModal = document.getElementById("resetModal");
  const resetCancelBtn = document.getElementById("resetCancelBtn");
  const resetConfirmBtn = document.getElementById("resetConfirmBtn");
  const resetCopyAgentBtn = document.getElementById("resetCopyAgentBtn");
  const topbarResetBtn = document.getElementById("topbarResetBtn");
  const sidebarResetBtn = document.getElementById("resetProgressBtn");

  function openResetModal() {
    if (!resetModal) return;
    resetModal.classList.add("open");
    resetModal.setAttribute("aria-hidden", "false");
    if (resetCancelBtn) resetCancelBtn.focus();
  }

  function closeResetModal() {
    if (!resetModal) return;
    resetModal.classList.remove("open");
    resetModal.setAttribute("aria-hidden", "true");
  }

  function performLabReset() {
    state = { ...defaultState };
    envInput.value = state.envAlias;
    solInput.value = state.solutionName;
    prefixInput.value = state.publisherPrefix;
    searchInput.value = "";
    document.querySelectorAll(".track-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.track === "all");
    });
    try {
      const url = new URL(window.location.href);
      ["reset", "done", "lab", "section", "guide", "view", "env", "sol", "prefix"].forEach((k) => url.searchParams.delete(k));
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history API restrictions
    }
    saveState();
    closeResetModal();
    setDrawerOpen(false);
    updateProgress();
    renderNav();
    renderChapter();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Lab progress reset.");
  }

  if (topbarResetBtn) topbarResetBtn.addEventListener("click", openResetModal);
  if (sidebarResetBtn) sidebarResetBtn.addEventListener("click", openResetModal);
  if (resetCancelBtn) resetCancelBtn.addEventListener("click", closeResetModal);
  if (resetConfirmBtn) resetConfirmBtn.addEventListener("click", performLabReset);
  if (resetCopyAgentBtn) {
    resetCopyAgentBtn.addEventListener("click", () => {
      copyText("Reset lab", 'Copied "Reset lab" — paste in chat to clear agent state files too!');
    });
  }
  if (resetModal) {
    resetModal.addEventListener("click", (e) => {
      if (e.target === resetModal) closeResetModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeResetModal();
  });

  updateProgress();
  renderNav();
  renderChapter();
})();
