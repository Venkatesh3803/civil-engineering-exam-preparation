/* ============================================================
   APP — router, chrome, search, notes, revision.
   ============================================================ */

window.App = (function () {
  const view = document.getElementById("view");
  const crumbs = document.getElementById("crumbs");
  let currentPath = null;
  let currentTopicId = null;
  let searchIndex = null;
  let searchSel = 0;
  let results = [];
  let notesTopic = null;
  let saveTimer = null;

  /* ---------------- routing ---------------- */
  function parseHash() {
    let raw = location.hash.replace(/^#/, "");
    if (!raw || raw === "/") return { path: "/", anchor: "" };
    const parts = raw.split("#");
    let path = parts[0];
    const anchor = parts[1] || "";
    if (!path.startsWith("/")) path = "/" + path;
    return { path, anchor };
  }

  function navigate() {
    const { path, anchor } = parseHash();
    if (path !== currentPath) {
      currentPath = path;
      render(path, anchor);
    } else if (anchor) {
      scrollToAnchor(anchor);
    }
    /* close mobile rail */
    document.getElementById("rail").classList.remove("open");
  }

  function scrollToAnchor(id) {
    if (!id) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function render(path, anchor) {
    if (view._cleanup) { try { view._cleanup(); } catch (e) {} }
    Scenes.destroyAll();
    Charts.destroyAll();

    const route = path || "/";
    document.body.dataset.view = route.split("/")[1] || "home";

    if (route === "/") {
      currentTopicId = null;
      ViewDashboard(view);
      setCrumbs([{ t: "Dashboard" }]);
      setNav("home");
      document.title = "Structura — Civil Engineering Academy";
    } else if (route.startsWith("/subject/")) {
      const id = route.split("/")[2];
      currentTopicId = null;
      ViewSubject(view, id);
      const s = SYLLABUS.getSubject(id);
      setCrumbs([{ t: "Dashboard", href: "#/" }, { t: s ? s.short : "Subject" }]);
      setNav("subject");
      document.title = (s ? s.title : "Subject") + " — Structura";
    } else if (route.startsWith("/topic/")) {
      const id = route.split("/")[2];
      currentTopicId = id;
      ViewTopic(view, id);
      const t = SYLLABUS.getTopic(id);
      setCrumbs([{ t: "Dashboard", href: "#/" }, { t: "Strength of Materials", href: "#/subject/som" }, { t: t ? t.title : "Topic" }]);
      setNav("subject");
      document.title = (t ? t.title : "Topic") + " — Structura";
    } else if (route === "/formulas") {
      currentTopicId = null;
      ViewFormulas(view);
      setCrumbs([{ t: "Dashboard", href: "#/" }, { t: "Formula bank" }]);
      setNav("formulas");
      document.title = "Formula Bank — Structura";
    } else if (route === "/practice") {
      currentTopicId = null;
      ViewPractice(view);
      setCrumbs([{ t: "Dashboard", href: "#/" }, { t: "Practice" }]);
      setNav("practice");
      document.title = "Practice — Structura";
    } else if (route === "/notes") {
      currentTopicId = null;
      ViewNotes(view);
      setCrumbs([{ t: "Dashboard", href: "#/" }, { t: "My notes" }]);
      setNav("notes");
      document.title = "My Notes — Structura";
    } else {
      location.hash = "#/";
      return;
    }

    UI.typeset(view);
    updateChrome();
    window.scrollTo({ top: 0, behavior: "auto" });

    if (route.startsWith("/topic/")) {
      Scenes.initAll(view);
      Charts.initAll(view);
    }
    if (anchor) scrollToAnchor(anchor);
  }

  function setNav(key) {
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === key));
  }

  function setCrumbs(list) {
    crumbs.innerHTML = list.map((c, i) => {
      const last = i === list.length - 1;
      const node = c.href ? `<a href="${c.href}">${UI.esc(c.t)}</a>` : `<span class="${last ? "cur" : ""}">${UI.esc(c.t)}</span>`;
      return (i ? `<span class="sep">/</span>` : "") + node;
    }).join("");
  }

  /* ---------------- chrome ---------------- */
  function updateChrome() {
    const s = Store.stats();
    const pctEl = document.getElementById("railPct");
    const fillEl = document.getElementById("railFill");
    const capEl = document.getElementById("railCaption");
    if (pctEl) pctEl.textContent = s.pct + "%";
    if (fillEl) fillEl.style.width = s.pct + "%";
    if (capEl) capEl.textContent = s.done + " of " + s.total + " topics in Strength of Materials";
  }

  /* ---------------- search ---------------- */
  function buildSearch() {
    const idx = [];
    SYLLABUS.allTopics("som").forEach(t => {
      idx.push({
        title: t.title,
        desc: "Topic " + String(t.no).padStart(2, "0") + " · " + (t.status === "available" ? "Open module" : "Planned"),
        icon: String(t.no).padStart(2, "0"),
        href: "#/topic/" + t.id,
        keys: (t.title + " " + t.subtitle + " " + t.chips.join(" ")).toLowerCase()
      });
    });
    Object.keys(window.CONTENTS || {}).forEach(id => {
      const c = window.CONTENTS[id];
      const ct = SYLLABUS.getTopic(id);
      const topicTitle = ct ? ct.title : id;
      c.sections.forEach((s, i) => {
        idx.push({
          title: s.title,
          desc: "Section " + String(i + 1).padStart(2, "0") + " · " + topicTitle,
          icon: "§",
          href: "#/topic/" + id + "#" + s.id,
          keys: (s.title + " " + s.sub + " " + s.html.replace(/<[^>]*>/g, " ")).toLowerCase()
        });
      });
      (c.definitions || []).forEach(d => {
        idx.push({ title: d.t, desc: "Definition · " + topicTitle, icon: "D", href: "#/topic/" + id + "#fundamentals", keys: (d.t + " " + d.d).toLowerCase() });
      });
    });
    FORMULAS.forEach(f => {
      idx.push({
        title: f.name,
        desc: "Formula · " + f.group,
        icon: "ƒ",
        href: "#/formulas",
        keys: (f.name + " " + f.group + " " + f.vars + " " + f.tags.join(" ")).toLowerCase()
      });
    });
    SYLLABUS.subjects.forEach(s => {
      idx.push({ title: s.title, desc: "Subject " + String(s.no).padStart(2, "0") + (s.status === "active" ? " · open" : " · upcoming"), icon: String(s.no).padStart(2, "0"), href: "#/subject/" + s.id, keys: (s.title + " " + (s.summary || "")).toLowerCase() });
    });
    return idx;
  }

  function openSearch() {
    if (!searchIndex) searchIndex = buildSearch();
    document.getElementById("searchOverlay").hidden = false;
    const input = document.getElementById("searchInput");
    input.value = "";
    input.focus();
    searchSel = 0;
    paintResults("");
  }

  function closeSearch() {
    document.getElementById("searchOverlay").hidden = true;
  }

  function paintResults(q) {
    const box = document.getElementById("searchResults");
    const query = q.trim().toLowerCase();
    if (!query) {
      results = [
        { title: "Simple Stresses & Strains", desc: "Topic 01 · start here", icon: "01", href: "#/topic/som-01" },
        { title: "Compound Bars & Temperature Stresses", desc: "Topic 02 · equilibrium + compatibility", icon: "02", href: "#/topic/som-02" },
        { title: "Formula Bank", desc: `${FORMULAS.length} verified formulae with conditions`, icon: "ƒ", href: "#/formulas" },
        { title: "Practice", desc: "Knowledge checks and attempt history", icon: "Q", href: "#/practice" }
      ];
    } else {
      results = searchIndex
        .map(item => {
          const titleIdx = item.title.toLowerCase().indexOf(query);
          const keyIdx = item.keys.indexOf(query);
          let score = 0;
          if (titleIdx === 0) score = 100;
          else if (titleIdx > 0) score = 60;
          else if (keyIdx >= 0) score = 30;
          return { item, score };
        })
        .filter(x => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map(x => x.item);
    }
    searchSel = 0;
    if (!results.length) {
      box.innerHTML = `<div class="search-empty">No match for “${UI.esc(q)}”. Try “stress”, “Poisson”, “torsion” or a formula.</div>`;
      return;
    }
    box.innerHTML = results.map((r, i) => `
      <a class="sr-item ${i === 0 ? "sel" : ""}" href="${r.href}" data-sr="${i}">
        <span class="sr-ico">${UI.esc(r.icon)}</span>
        <span><span class="sr-t">${UI.esc(r.title)}</span><br><span class="sr-d">${UI.esc(r.desc)}</span></span>
      </a>`).join("");
    box.querySelectorAll("[data-sr]").forEach(a => {
      a.addEventListener("click", () => closeSearch());
    });
  }

  function moveSearch(delta) {
    const items = Array.from(document.querySelectorAll(".sr-item"));
    if (!items.length) return;
    searchSel = (searchSel + delta + items.length) % items.length;
    items.forEach((a, i) => a.classList.toggle("sel", i === searchSel));
    items[searchSel].scrollIntoView({ block: "nearest" });
  }

  /* ---------------- notes ---------------- */
  function openNotes(topicId) {
    const t = SYLLABUS.getTopic(topicId);
    notesTopic = topicId;
    document.getElementById("notesTitle").textContent = t ? t.title : "Notes";
    const note = Store.note(topicId);
    const area = document.getElementById("notesArea");
    area.value = note.text || "";
    document.getElementById("notesStatus").textContent = note.updatedAt ? "Last saved " + UI.timeAgo(note.updatedAt) : "Autosaves locally";
    document.getElementById("notesOverlay").hidden = false;
    setTimeout(() => area.focus(), 60);
  }

  function saveNotes(showToast) {
    if (!notesTopic) return;
    const area = document.getElementById("notesArea");
    Store.saveNote(notesTopic, area.value);
    document.getElementById("notesStatus").textContent = "Saved " + new Date().toLocaleTimeString();
    if (showToast) UI.toast("Note saved");
  }

  /* ---------------- revision ---------------- */
  function openRevision(topicId) {
    const id = topicId || currentTopicId || Store.lastTopic() || "som-01";
    const t = SYLLABUS.getTopic(id);
    const content = getTopicContent(id);
    if (!t || !content) { UI.toast("Revision sheet is not available for that topic"); return; }
    const formulas = FORMULAS.filter(f => f.topicId === id);

    let overlay = document.getElementById("revOverlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "overlay";
      overlay.id = "revOverlay";
      document.body.appendChild(overlay);
    }
    overlay.hidden = false;
    overlay.innerHTML = `
      <div class="rev-sheet" role="dialog" aria-modal="true" aria-label="Revision sheet">
        <div class="rev-head">
          <div>
            <span class="kicker no-rule">Revision sheet</span>
            <h3>${UI.esc(t.title)}</h3>
          </div>
          <div style="display:flex; gap:.4rem">
            <button class="btn btn-sm" data-rev-print>Print</button>
            <button class="icon-btn" data-rev-close aria-label="Close">✕</button>
          </div>
        </div>
        <div class="rev-body">
          <div class="rev-block">
            <h4>Formulae — with conditions</h4>
            <div class="rev-grid">
              ${formulas.map(f => `<div class="fcard">
                <div class="f-top"><span class="f-name">${UI.esc(f.name)}</span><span class="f-id">${f.id}</span></div>
                <div class="f-eq">\\[${f.eq}\\]</div>
                <div class="f-vars">${f.vars}</div>
                <div class="f-cond">${UI.esc(f.cond)}</div>
              </div>`).join("")}
            </div>
          </div>
          <div class="rev-block">
            <h4>Key definitions</h4>
            <ul class="rev-list rev-defs">
              ${content.definitions.map(d => `<li><strong>${UI.esc(d.t)}:</strong> ${UI.esc(d.d)}</li>`).join("")}
            </ul>
          </div>
          <div class="rev-block">
            <h4>Ten things to remember</h4>
            <ul class="rev-list">
              ${content.revision.map(r => `<li>${UI.esc(r)}</li>`).join("")}
            </ul>
          </div>
          <div class="rev-block">
            <h4>Examination traps</h4>
            <ul class="rev-list">
              ${content.examTips.map(r => `<li>${UI.esc(r)}</li>`).join("")}
            </ul>
          </div>
          <p class="small muted">Generated from the ${UI.esc(t.title)} module · Structura · HMWSSB Manager (Civil)</p>
        </div>
      </div>`;
    UI.typeset(overlay);
    document.body.style.overflow = "hidden";
    overlay.querySelector("[data-rev-close]").addEventListener("click", closeRevision);
    overlay.querySelector("[data-rev-print]").addEventListener("click", () => window.print());
    overlay.addEventListener("click", ev => { if (ev.target === overlay) closeRevision(); });
  }

  function closeRevision() {
    const o = document.getElementById("revOverlay");
    if (o) o.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------------- events ---------------- */
  function bind() {
    window.addEventListener("hashchange", navigate);
    document.getElementById("railToggle").addEventListener("click", () => {
      document.getElementById("rail").classList.toggle("open");
    });
    document.getElementById("searchOpen").addEventListener("click", openSearch);
    document.getElementById("searchClose").addEventListener("click", closeSearch);
    document.getElementById("searchOverlay").addEventListener("click", ev => {
      if (ev.target.id === "searchOverlay") closeSearch();
    });
    document.getElementById("searchInput").addEventListener("input", ev => paintResults(ev.target.value));

    document.getElementById("notesClose").addEventListener("click", () => { saveNotes(false); document.getElementById("notesOverlay").hidden = true; });
    document.getElementById("notesOverlay").addEventListener("click", ev => {
      if (ev.target.id === "notesOverlay") { saveNotes(false); document.getElementById("notesOverlay").hidden = true; }
    });
    document.getElementById("notesSave").addEventListener("click", () => saveNotes(true));
    document.getElementById("notesArea").addEventListener("input", () => {
      clearTimeout(saveTimer);
      document.getElementById("notesStatus").textContent = "Saving…";
      saveTimer = setTimeout(() => saveNotes(false), 700);
    });

    document.getElementById("revisionBtn").addEventListener("click", () => openRevision(currentTopicId));

    document.addEventListener("keydown", ev => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      if ((isMac ? ev.metaKey : ev.ctrlKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        openSearch();
      }
      if (ev.key === "Escape") {
        const so = document.getElementById("searchOverlay");
        if (!so.hidden) { closeSearch(); return; }
        closeRevision();
        const no = document.getElementById("notesOverlay");
        if (!no.hidden) { saveNotes(false); no.hidden = true; }
      }
      const so = document.getElementById("searchOverlay");
      if (!so.hidden) {
        if (ev.key === "ArrowDown") { ev.preventDefault(); moveSearch(1); }
        if (ev.key === "ArrowUp") { ev.preventDefault(); moveSearch(-1); }
        if (ev.key === "Enter") {
          const items = document.querySelectorAll(".sr-item");
          if (items[searchSel]) { items[searchSel].click(); location.hash = items[searchSel].getAttribute("href").replace(/^#/, ""); }
        }
      }
    });

    /* close rail when clicking content on mobile */
    document.getElementById("view").addEventListener("click", () => {
      if (window.innerWidth <= 860) document.getElementById("rail").classList.remove("open");
    });

    Store.subscribe(updateChrome);
  }

  function init() {
    bind();
    navigate();
    updateChrome();
  }

  return { init, render, navigate, updateChrome, openNotes, openRevision, closeRevision, currentTopicId: () => currentTopicId };
})();

/* Boot once. The Next.js client shell imports this module after
   DOMContentLoaded may already have fired, so initialise immediately
   when the document is ready and guard against double-init. */
window.__structuraBooted = window.__structuraBooted || false;
function bootStructura() {
  if (window.__structuraBooted) return;
  window.__structuraBooted = true;
  App.init();
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootStructura);
} else {
  bootStructura();
}
