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
        ["reset", "done", "lab", "section", "view", "env", "sol", "prefix"].forEach((k) => cleanUrl.searchParams.delete(k));
        window.history.replaceState({}, "", cleanUrl.toString());
      } catch {
        // Ignore history API restrictions
      }
    } else {
      const pView = params.get("view");
      const pSection = params.get("section");
      const pLab = params.get("lab");
      if (pView === "welcome" && manifest.welcome) {
        state.activeId = "welcome";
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
      const line = lines[i].trim();
      if (!line) {
        flush();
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
        if (current && current.type === "p") {
          current.text += " " + cleaned;
        } else {
          flush();
          current = { type: "p", text: cleaned };
        }
      } else if (/^[-*]\s+/.test(line)) {
        flush();
        current = { type: "ul-item", text: line.replace(/^[-*]\s+/, "") };
      } else if (/^\d+\.\s+/.test(line)) {
        flush();
        current = { type: "ol-item", text: line.replace(/^\d+\.\s+/, "") };
      } else if (current) {
        current.text += " " + line;
      } else {
        current = { type: "p", text: line };
      }
    }
    flush();

    let html = "";
    let listTag = null;
    const closeList = () => {
      if (listTag) {
        html += `</${listTag}>`;
        listTag = null;
      }
    };

    for (const b of blocks) {
      if (b.type === "table") {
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

    manifest.sections.forEach((sec) => {
      const matching = (sec.chapters || []).filter((ch) => {
        if (state.trackFilter !== "all" && !ch.track.startsWith(state.trackFilter)) return false;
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

  function renderWelcomeView() {
    const w = manifest.welcome;
    if (!w) {
      navigateTo(allChapters[0] ? allChapters[0].id : "0.1");
      return;
    }
    const firstChapterId = allChapters[0] ? allChapters[0].id : "0.1";
    const sec2 = manifest.sections.find((s) => s.slug.startsWith("02-"));
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${w.file}`;

    const blocksHtml = (w.blocks || []).map((b) => `
      <section class="card prose">
        <h3>${formatInline(b.heading)}</h3>
        ${renderMarkdownBlock(interpolate(b.body))}
      </section>
    `).join("");

    const sectionTilesHtml = manifest.sections.map((sec) => {
      const doneInSec = (sec.chapters || []).filter((c) => state.completed.includes(c.id)).length;
      const imgNote = Array.isArray(sec.images) && sec.images.length ? ` · ${sec.images.length} screenshot${sec.images.length > 1 ? "s" : ""}` : "";
      return `
        <button class="section-tile" type="button" data-sec-slug="${escapeHtml(sec.slug)}">
          <span class="section-tile-title">${escapeHtml(sec.title)}</span>
          <span class="section-tile-meta">${escapeHtml(sec.track)} · ${(sec.chapters || []).length} labs (${doneInSec} done)${imgNote}</span>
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
        <span class="badge accent">Introduction</span>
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
          <span>Browse All ${manifest.sections.length} Lab Sections</span>
          <span class="badge">Click any section for its overview &amp; chapters</span>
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

    const blocksHtml = (sec.introBlocks || []).map((b) => `
      <section class="card prose">
        <h3>${formatInline(b.heading)}</h3>
        ${renderMarkdownBlock(interpolate(b.body))}
      </section>
    `).join("");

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
        <span class="badge accent">Section Introduction</span>
        <span class="badge">${escapeHtml(sec.track)}</span>
        <span class="badge">${(sec.chapters || []).length} Chapters</span>
        ${doneInSec === (sec.chapters || []).length && (sec.chapters || []).length > 0 ? '<span class="badge done">✓ Section Completed</span>' : `<span class="badge">${doneInSec} / ${(sec.chapters || []).length} done</span>`}
      </div>
      <h2 class="chapter-title">${escapeHtml(sec.title)}</h2>

      <section class="card welcome-hero prose">
        ${renderMarkdownBlock(interpolate(sec.intro || sec.summary))}
        <div class="hero-actions">
          ${firstCh ? `<button id="startFirstChBtn" class="btn btn-primary" type="button">Start Lab ${escapeHtml(firstCh.id)} — ${escapeHtml(firstCh.title)} →</button>` : ""}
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

  function renderChapter() {
    if (state.activeId === "welcome") {
      renderWelcomeView();
      return;
    }
    if (typeof state.activeId === "string" && state.activeId.startsWith("sec:")) {
      renderSectionOverview(state.activeId.slice(4));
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
      ["reset", "done", "lab", "section", "view", "env", "sol", "prefix"].forEach((k) => url.searchParams.delete(k));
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
