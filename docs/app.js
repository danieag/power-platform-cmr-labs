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
    activeId: allChapters[0] ? allChapters[0].id : "0.1",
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

  let state = loadState();
  // Apply optional URL query params (?lab=1.3&env=US&sol=ContosoEquipmentHub&prefix=dny)
  try {
    const params = new URLSearchParams(window.location.search || "");
    const pLab = params.get("lab");
    if (pLab && allChapters.some((c) => c.id === pLab.trim())) state.activeId = pLab.trim();
    const pEnv = params.get("env");
    if (pEnv) state.envAlias = pEnv.trim();
    const pSol = params.get("sol");
    if (pSol) state.solutionName = pSol.trim();
    const pPfx = params.get("prefix");
    if (pPfx) state.publisherPrefix = pPfx.trim();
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
    if (e.key === "Escape") setDrawerOpen(false);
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

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flush();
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
        // Soft-wrapped continuation of the current paragraph or list item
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
      if (b.type === "ul-item") {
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

    manifest.sections.forEach((sec) => {
      const matching = (sec.chapters || []).filter((ch) => {
        if (state.trackFilter !== "all" && !ch.track.startsWith(state.trackFilter)) return false;
        if (!q) return true;
        return (
          ch.id.toLowerCase().includes(q) ||
          ch.title.toLowerCase().includes(q) ||
          ch.skills.toLowerCase().includes(q) ||
          sec.title.toLowerCase().includes(q)
        );
      });
      if (!matching.length) return;

      const secEl = document.createElement("div");
      secEl.className = "nav-section";
      const h = document.createElement("div");
      h.className = "nav-section-title";
      h.textContent = sec.title;
      secEl.appendChild(h);

      matching.forEach((ch) => {
        const isDone = state.completed.includes(ch.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `nav-item${ch.id === state.activeId ? " active" : ""}${isDone ? " done" : ""}`;
        btn.innerHTML = `<span class="nav-status">${isDone ? "✓" : ""}</span><span class="nav-id">${escapeHtml(ch.id)}</span><span class="nav-label">${escapeHtml(ch.title)}</span>`;
        btn.addEventListener("click", () => {
          state.activeId = ch.id;
          saveState();
          setDrawerOpen(false);
          renderNav();
          renderChapter();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        secEl.appendChild(btn);
      });

      navTree.appendChild(secEl);
    });
  }

  function toggleComplete(id, forceVal) {
    const idx = state.completed.indexOf(id);
    const shouldAdd = typeof forceVal === "boolean" ? forceVal : idx === -1;
    if (shouldAdd && idx === -1) state.completed.push(id);
    if (!shouldAdd && idx !== -1) state.completed.splice(idx, 1);
    saveState();
    updateProgress();
    renderNav();
  }

  function renderChapter() {
    const idx = Math.max(0, allChapters.findIndex((c) => c.id === state.activeId));
    const ch = allChapters[idx];
    if (!ch) return;

    const prev = idx > 0 ? allChapters[idx - 1] : null;
    const next = idx < allChapters.length - 1 ? allChapters[idx + 1] : null;
    const isDone = state.completed.includes(ch.id);
    const promptSteps = Array.isArray(ch.prompts) && ch.prompts.length
      ? ch.prompts.map((p) => ({ title: p.title || "Personalized Copy Prompt", text: interpolate(p.text) }))
      : [{ title: "Personalized Copy Prompt", text: interpolate(ch.prompt) }];
    const livePrompt = promptSteps[0].text;
    const liveAltPrompt = ch.altPrompt ? interpolate(ch.altPrompt) : "";
    const githubUrl = `https://github.com/${manifest.repoSlug}/blob/main/${ch.file}`;
    const multiStep = promptSteps.length > 1;

    const promptsHtml = promptSteps.map((step, i) => {
      const isFirst = i === 0;
      const isLast = i === promptSteps.length - 1;
      const badgeLabel = multiStep ? `Step ${i + 1} of ${promptSteps.length}` : "Live-filled from top bar";
      return `
        <section class="card prompt-card">
          <h3>
            <span>${escapeHtml(step.title)}</span>
            <span class="badge">${escapeHtml(badgeLabel)}</span>
          </h3>
          <div class="prompt-actions">
            <button class="btn btn-primary copy-step-btn" data-step-index="${i}" type="button">${multiStep ? `Copy Prompt ${i + 1}` : "Copy Prompt"}</button>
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
        <span class="badge accent">${escapeHtml(ch.sectionTitle)}</span>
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
      ${ch.studioPrep ? `<section class="card callout-warn prose"><h3>One-Time Studio Prep (Before Running the Prompt)</h3>${renderMarkdownBlock(interpolate(ch.studioPrep))}</section>` : ""}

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
      nextBtn.addEventListener("click", () => {
        state.activeId = next.id;
        saveState();
        renderNav();
        renderChapter();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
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
      topNextBtn.addEventListener("click", () => {
        state.activeId = next.id;
        saveState();
        renderNav();
        renderChapter();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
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

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    state.completed = [];
    saveState();
    updateProgress();
    renderNav();
    renderChapter();
    showToast("Lab progress reset.");
  });

  updateProgress();
  renderNav();
  renderChapter();
})();
