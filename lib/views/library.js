/* ============================================================
   VIEWS — Formula bank, Practice, Notes
   ============================================================ */

window.ViewFormulas = function (root) {
  const groups = Array.from(new Set(FORMULAS.map(f => f.group)));
  let filter = "all";
  let query = "";

  root.innerHTML = `
  <div class="reveal">
    <div class="lib-head">
      <span class="kicker">Revision library</span>
      <h1>Formula Bank</h1>
      <p>Every formula used in the published modules, with the meaning of each symbol, the conditions under which it is valid, and the units. Formulae are tools with preconditions — the conditions matter as much as the equations.</p>
    </div>

    <div class="lib-toolbar">
      <input type="search" placeholder="Search by name, symbol or condition…" data-fsearch />
      <button class="filter-btn on" data-fgroup="all">All <span class="mono">${FORMULAS.length}</span></button>
      ${groups.map(g => `<button class="filter-btn" data-fgroup="${UI.esc(g)}">${UI.esc(g)}</button>`).join("")}
    </div>

    <div class="formula-grid" data-fgrid></div>
    <p class="small muted" data-fempty style="display:none; margin-top:1rem">No formula matches that search.</p>

    <div class="callout info" style="margin-top:1.5rem">
      <div class="co-ico">${UI.icon("info")}</div>
      <div>
        <b class="co-title">A note on applicability</b>
        <p>A formula is only as good as its assumptions. σ = P/A assumes uniform stress; the elastic relations assume isotropic linear elasticity; the thermal-stress formula assumes full restraint. In an examination, stating the assumption is often worth a mark — and in practice it prevents a wrong answer from looking right.</p>
      </div>
    </div>
  </div>`;

  const grid = root.querySelector("[data-fgrid]");
  const empty = root.querySelector("[data-fempty]");
  const search = root.querySelector("[data-fsearch]");

  function card(f) {
    return `
      <div class="fcard" data-formula="${f.id}">
        <div class="f-top">
          <span class="f-name">${UI.esc(f.name)}</span>
          <span class="f-id">${f.id}</span>
        </div>
        <div class="f-eq">\\[${f.eq}\\]</div>
        <div class="f-vars">${f.vars}</div>
        <div class="f-cond">${UI.esc(f.cond)}</div>
      </div>`;
  }

  function paint() {
    const q = query.toLowerCase();
    const list = FORMULAS.filter(f => {
      const groupOk = filter === "all" || f.group === filter;
      const textOk = !q || (f.name + " " + f.vars + " " + f.cond + " " + f.tags.join(" ")).toLowerCase().includes(q);
      return groupOk && textOk;
    });
    grid.innerHTML = list.map(card).join("");
    empty.style.display = list.length ? "none" : "";
    UI.typeset(grid);
  }

  root.querySelectorAll("[data-fgroup]").forEach(btn => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.fgroup;
      root.querySelectorAll("[data-fgroup]").forEach(b => b.classList.toggle("on", b === btn));
      paint();
    });
  });
  search.addEventListener("input", () => { query = search.value; paint(); });

  paint();
};

/* ---------------------------------------------------------- */
window.ViewPractice = function (root) {
  const open = availableTopics("som");
  const stats = Store.stats();
  const planned = SYLLABUS.allTopics("som").filter(t => t.status === "planned").slice(0, 2);

  const quizCards = open.map(t => {
    const quiz = getTopicQuiz(t.id);
    const q = Store.quiz(t.id);
    const typeCount = quiz.questions.reduce((acc, qq) => {
      acc[qq.type] = (acc[qq.type] || 0) + 1;
      return acc;
    }, {});
    return { t, quiz, q, typeCount };
  });

  const attempts = [];
  open.forEach(t => {
    const q = Store.quiz(t.id);
    (q.attempts || []).forEach(a => attempts.push(Object.assign({ topicId: t.id, title: t.title }, a)));
  });
  attempts.sort((a, b) => b.at - a.at);
  const shown = attempts.slice(0, 12);

  root.innerHTML = `
  <div class="reveal">
    <div class="lib-head">
      <span class="kicker">Test yourself</span>
      <h1>Practice &amp; Knowledge Checks</h1>
      <p>Short, focused question sets with instant feedback and full explanations. The pass standard is deliberately set at 70%: below that, revisit the concept sections before retrying.</p>
    </div>

    <div class="dash-cols" style="margin-top:1.2rem">
      <div>
        ${quizCards.map(({ t, quiz, q, typeCount }) => `
        <div class="continue-card" style="margin-bottom:.9rem">
          <div>
            <span class="kicker">Topic ${String(t.no).padStart(2, "0")} · available now</span>
            <h3>${UI.esc(t.title)} — Knowledge Check</h3>
            <p>${quiz.questions.length} questions · mixed format · instant explanations</p>
            <div class="continue-meta">
              <span>${typeCount.mcq || 0} single-answer</span>
              <span>${typeCount.multi || 0} multiple-select</span>
              <span>${typeCount.tf || 0} true/false</span>
              <span>${typeCount.short || 0} numerical</span>
            </div>
          </div>
          <div class="continue-cta">
            <div class="progress-line"><i style="width:${q.best || 0}%"></i></div>
            <a class="btn btn-accent" href="#/topic/${t.id}#quiz">${q.best ? "Retry quiz" : "Start quiz"} ${UI.icon("arrow")}</a>
          </div>
        </div>`).join("")}

        <div class="section-head">
          <div><span class="kicker">History</span><h2>Your attempts</h2></div>
          <span class="small muted">${attempts.length} recorded</span>
        </div>

        ${shown.length ? `<div class="card" style="overflow:hidden">
          ${shown.map(a => {
            const pass = a.pct >= 70;
            return `
            <div style="display:flex; align-items:center; gap:1rem; padding:.7rem 1rem; border-bottom:1px solid var(--line-2)">
              <span class="tag ${pass ? "green" : "grey"}">${a.pct}%</span>
              <span style="flex:1; font-size:.82rem">${UI.esc(a.title)} <span class="muted">· ${a.correct} of ${a.total} correct</span></span>
              <span class="small muted mono">${UI.timeAgo(a.at)}</span>
            </div>`;
          }).join("")}
        </div>` : `<div class="empty" style="padding:2rem 1rem">
          <h3 style="font-size:1rem">No attempts yet</h3>
          <p>Take a knowledge check at the end of a module. Every attempt is stored locally so you can see whether revision is working.</p>
        </div>`}

        <div class="section-head">
          <div><span class="kicker">Coming next</span><h2>Planned practice sets</h2></div>
        </div>
        <div class="grid g-2">
          ${planned.map(t => `
          <div class="card card-pad" style="opacity:.7">
            <span class="tag lock">Locked</span>
            <h4 style="font-family:var(--sans); font-size:.9rem; margin:.5rem 0 .25rem">${UI.esc(t.title)}</h4>
            <p class="small muted" style="margin:0">Unlocks with Module ${String(t.no).padStart(2, "0")}.</p>
          </div>`).join("")}
        </div>
      </div>

      <div class="side-stack">
        <div class="panel-card">
          <h4>Performance</h4>
          <div class="stat" style="border:0; padding:.2rem 0">
            <div class="k">Quiz average</div>
            <div class="v">${stats.quizAvg}<small>%</small></div>
            <div class="d">${stats.quizQuestions} questions attempted</div>
          </div>
          <div style="border-top:1px solid var(--line-2); margin-top:.5rem; padding-top:.6rem">
            ${quizCards.map(({ t, q }) => `
              <div style="display:flex; align-items:center; gap:.6rem; padding:.3rem 0; font-size:.78rem">
                <span class="mono muted" style="width:1.4rem">${String(t.no).padStart(2, "0")}</span>
                <span style="flex:1">${UI.esc(t.title)}</span>
                <b class="mono">${q.best || 0}%</b>
              </div>`).join("")}
          </div>
        </div>
        <div class="panel-card">
          <h4>How it is scored</h4>
          <ul class="rev-list">
            <li>Single-answer and true/false: 1 mark, no partial credit.</li>
            <li>Multiple-select: full marks only when every correct option and no incorrect option is chosen.</li>
            <li>Numerical: accepted within a small tolerance to reflect rounding.</li>
            <li>Best score is retained; every attempt is listed.</li>
            <li>Passing the quiz does not automatically complete the topic unless every section has also been read.</li>
          </ul>
        </div>
        <div class="panel-card">
          <h4>Exam technique</h4>
          <p class="empty-note">Answer the conceptual questions first, then the numericals. In a timed paper, write the formula and the substitution before calculating — method marks are awarded even when arithmetic slips.</p>
        </div>
      </div>
    </div>
  </div>`;
};

/* ---------------------------------------------------------- */
window.ViewNotes = function (root) {
  const notes = Store.allNotes();
  const marks = Store.bookmarks();

  root.innerHTML = `
  <div class="reveal">
    <div class="lib-head">
      <span class="kicker">Personal</span>
      <h1>My Notes &amp; Bookmarks</h1>
      <p>Your notes are stored in this browser only. They are attached to the topic you were reading, so the context is never lost.</p>
    </div>

    <div class="section-head" style="margin-top:1rem">
      <div><span class="kicker">Notebook</span><h2>Written notes</h2></div>
      <span class="small muted">${notes.length} note${notes.length === 1 ? "" : "s"}</span>
    </div>

    ${notes.length ? `<div class="notes-grid">
      ${notes.map(n => {
        const t = SYLLABUS.getTopic(n.topicId);
        return `<div class="note-card">
          <h4>${t ? UI.esc(t.title) : UI.esc(n.topicId)}</h4>
          <p>${UI.esc(n.text.length > 260 ? n.text.slice(0, 260) + "…" : n.text)}</p>
          <div class="nmeta">
            <span>${UI.timeAgo(n.updatedAt)}</span>
            <span style="display:flex; gap:.5rem">
              ${t ? `<a href="#/topic/${n.topicId}">Open topic</a>` : ""}
              <a href="#" data-del-note="${n.topicId}">Delete</a>
            </span>
          </div>
        </div>`;
      }).join("")}
    </div>` : `<div class="empty">
      <h3>No notes yet</h3>
      <p>Open a topic and use the “My notes” button to record a derivation, a doubt or an exam tip. Notes autosave to this browser.</p>
      <a class="btn btn-primary" href="#/topic/${(availableTopics("som").slice(-1)[0] || { id: "som-01" }).id}">Open a module</a>
    </div>`}

    <div class="section-head">
      <div><span class="kicker">Saved for later</span><h2>Bookmarks</h2></div>
      <span class="small muted">${marks.length} saved</span>
    </div>

    ${marks.length ? `<div class="card" style="overflow:hidden">
      ${marks.slice().reverse().map(b => {
        const t = SYLLABUS.getTopic(b.topicId);
        if (!t) return "";
        return `<a href="#/topic/${b.topicId}${b.sectionId ? "#" + b.sectionId : ""}" style="display:flex; align-items:center; gap:.8rem; padding:.7rem 1rem; border-bottom:1px solid var(--line-2); color:inherit">
          <span class="tag">${b.sectionId || "Topic"}</span>
          <span style="flex:1; font-size:.85rem">${UI.esc(t.title)}</span>
          <span class="small muted mono">${UI.timeAgo(b.at)}</span>
        </a>`;
      }).join("")}
    </div>` : `<p class="empty-note">No bookmarks yet. Bookmark a whole topic or an individual section while reading.</p>`}
  </div>`;

  root.querySelectorAll("[data-del-note]").forEach(a => {
    a.addEventListener("click", ev => {
      ev.preventDefault();
      Store.saveNote(a.dataset.delNote, "");
      UI.toast("Note deleted");
      App.render();
    });
  });
};
