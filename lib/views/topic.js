/* ============================================================
   VIEW — Topic learning interface
   ============================================================ */

window.ViewTopic = function (root, topicId) {
  const topic = SYLLABUS.getTopic(topicId);
  if (!topic) { root.innerHTML = `<div class="empty"><h3>Topic not found</h3><p>Return to the subject roadmap.</p><a class="btn" href="#/subject/som">Roadmap</a></div>`; return; }

  const content = getTopicContent(topicId);
  const quizData = getTopicQuiz(topicId);
  const isAvailable = topic.status === "available" && content && quizData;

  if (!isAvailable) {
    const idx = SYLLABUS.allTopics("som").findIndex(t => t.id === topicId);
    const prev = idx > 0 ? SYLLABUS.allTopics("som")[idx - 1] : null;
    root.innerHTML = `
      <div class="empty">
        <span class="kicker no-rule">Topic ${String(topic.no).padStart(2, "0")}</span>
        <h3>${UI.esc(topic.title)}</h3>
        <p>${UI.esc(topic.subtitle)}</p>
        <p class="small">This module is scheduled but not yet published. In keeping with the agreed workflow, each topic is developed in full before the next one opens — no placeholder content.</p>
        <div style="display:flex; gap:.5rem; justify-content:center; flex-wrap:wrap">
          <a class="btn btn-primary" href="#/topic/${prev && getTopicContent(prev.id) ? prev.id : "som-01"}">${prev && getTopicContent(prev.id) ? "Open Topic " + String(prev.no).padStart(2, "0") : "Open Topic 01"}</a>
          <a class="btn" href="#/subject/som">Back to roadmap</a>
        </div>
        ${prev ? `<p class="small muted" style="margin-top:1rem">Previous published topic: <a href="#/topic/${prev.id}">${UI.esc(prev.title)}</a></p>` : ""}
      </div>`;
    return;
  }

  const sections = content.sections;
  const defs = content.definitions;
  const formulas = FORMULAS.filter(f => f.topicId === topic.id);
  const st = Store.topic(topic.id);
  const isDone = Store.isDone(topic.id);
  const visitedCount = Object.keys(st.visited || {}).length;
  const progress = Store.sectionProgress(topic.id, sections.length);
  const quizBest = Store.quiz(topic.id).best || 0;
  const bookmarked = Store.isBookmarked(topic.id, null);

  const tocItems = sections.concat([{ id: "quiz", title: "Knowledge Check" }]);

  const somTopics = SYLLABUS.allTopics("som");
  const topicIdx = somTopics.findIndex(t => t.id === topic.id);
  const nextTopic = somTopics[topicIdx + 1] || null;
  const nextIsOpen = nextTopic && nextTopic.status === "available" && getTopicContent(nextTopic.id);
  const prevTopic = somTopics[topicIdx - 1] || null;

  const tocHTML = tocItems.map((s, i) => {
    const isQuiz = s.id === "quiz";
    const done = isQuiz ? quizBest >= quizData.pass : (st.visited && st.visited[s.id]);
    return `<li><a href="#/topic/${topic.id}#${s.id}" data-toc="${s.id}" class="${done ? "done" : ""}">${isQuiz ? "Knowledge Check" : UI.esc(s.title)}</a></li>`;
  }).join("");

  const sectionHTML = sections.map((s, i) => `
    <section class="sec" id="${s.id}" data-sec="${s.id}">
      <div class="sec-head">
        <span class="sec-num">${String(i + 1).padStart(2, "0")}</span>
        <div class="sh-main">
          <h2>${UI.esc(s.title)}</h2>
          <div class="sec-sub">${UI.esc(s.sub)}</div>
        </div>
        <div class="sec-tools">
          <button class="sec-read-btn ${st.visited && st.visited[s.id] ? "done" : ""}" data-read="${s.id}" title="Mark this section as read">${st.visited && st.visited[s.id] ? "Read ✓" : "Mark read"}</button>
          <button data-bookmark-sec="${s.id}" title="Bookmark section" aria-label="Bookmark section">
            ${Store.isBookmarked(topic.id, s.id) ? UI.icon("bookmarkOn") : UI.icon("bookmark")}
          </button>
        </div>
      </div>
      <div class="prose">${s.html}</div>
    </section>`).join("");

  const dockFormulas = formulas.slice(0, 7).map(f => `
    <div class="fcard">
      <div class="f-top"><span class="f-name">${UI.esc(f.name)}</span><span class="f-id">${f.id}</span></div>
      <div class="f-eq">\\[${f.eq}\\]</div>
      <div class="f-vars">${f.vars}</div>
    </div>`).join("");

  root.innerHTML = `
  <div class="topic-wrap reveal">
    <aside class="toc" aria-label="Topic contents">
      <h5>On this page</h5>
      <ol>${tocHTML}</ol>
      <div class="toc-foot">
        <div class="mini" data-toc-mini>${progress}% of this module read</div>
        <div class="toc-prog"><div class="bar"><i data-toc-bar style="width:${progress}%"></i></div><span data-toc-pct>${progress}%</span></div>
        <button class="btn btn-sm btn-block ${isDone ? "btn-soft" : "btn-primary"}" style="margin-top:.7rem" data-complete>
          ${isDone ? "Completed ✓" : "Mark topic complete"}
        </button>
      </div>
    </aside>

    <div class="topic-shell">
      <header class="topic-head">
        <div class="th-top">
          <span class="tag">Topic ${String(topic.no).padStart(2, "0")}</span>
          <span class="tag grey">${UI.esc(topic.partId === "sm" ? "Strength of Materials" : "Theory of Structures")}</span>
          ${isDone ? `<span class="tag green">${UI.icon("check")} Completed</span>` : ""}
          <span class="tag amber">${sections.length} sections · ${topic.minutes} min</span>
        </div>
        <span class="kicker">Module ${String(topic.no).padStart(2, "0")} · ${UI.esc(content.meta.level)}</span>
        <h1>${UI.esc(topic.title)}</h1>
        <p class="th-sub">${UI.esc(topic.subtitle)}</p>
        <div class="th-meta">
          <span>Read: ${visitedCount}/${sections.length} sections</span>
          <span>Quiz best: ${quizBest}%</span>
          <span>${UI.esc(topic.chips.join(" · "))}</span>
        </div>
        <div class="th-actions">
          <button class="btn btn-sm ${bookmarked ? "btn-soft" : ""}" data-bookmark-topic>${bookmarked ? UI.icon("bookmarkOn") : UI.icon("bookmark")} ${bookmarked ? "Bookmarked" : "Bookmark"}</button>
          <button class="btn btn-sm" data-notes>${UI.icon("note")} My notes</button>
          <button class="btn btn-sm" data-revision>${UI.icon("spark")} Revision sheet</button>
          <button class="btn btn-sm btn-ghost" data-quiz-jump>Jump to quiz ${UI.icon("arrow")}</button>
        </div>
      </header>

      <div class="topic-body" id="topicBody">
        ${sectionHTML}

        <section class="sec" id="quiz" data-sec="quiz">
          <div class="sec-head">
            <span class="sec-num">${String(sections.length + 1).padStart(2, "0")}</span>
            <div class="sh-main">
              <h2>Knowledge Check</h2>
              <div class="sec-sub">${quizData.questions.length} questions with instant feedback — conceptual, numerical, multi-select, true/false and short answer.</div>
            </div>
          </div>
          <div class="quiz" id="quizCard">
            <div class="quiz-head">
              <div>
                <span class="kicker no-rule">${UI.esc(quizData.title)}</span>
                <div class="small muted" style="margin-top:.15rem">${quizData.questions.length} questions · pass mark ${quizData.pass}%</div>
              </div>
              <div class="quiz-score">
                <span>Best <b data-quiz-best>${quizBest}%</b></span>
                <span>Pass <b>${quizData.pass}%</b></span>
              </div>
            </div>
            <div class="quiz-body" data-quiz-body></div>
          </div>
        </section>

        <div class="topic-foot">
          <a class="tf-link" href="#/subject/som"><span class="tf-k">Back to</span><span class="tf-t">${UI.icon("back")} Subject roadmap</span></a>
          ${nextTopic
            ? `<a class="tf-link next ${nextIsOpen ? "" : "disabled"}" href="${nextIsOpen ? "#/topic/" + nextTopic.id : "#"}" ${nextIsOpen ? "" : 'aria-disabled="true"'}>
                 <span class="tf-k">Next topic · ${String(nextTopic.no).padStart(2, "0")}</span>
                 <span class="tf-t">${UI.esc(nextTopic.title)} ${nextIsOpen ? UI.icon("arrow") : UI.icon("lock")}</span>
               </a>`
            : `<span class="tf-link next disabled"><span class="tf-k">End of Part A</span><span class="tf-t">Theory of Structures continues in Part B</span></span>`}
        </div>
      </div>
    </div>

    <aside class="dock" aria-label="Quick reference">
      <div class="dock-inner">
        <div class="dock-card">
          <div class="dock-tabs">
            <button class="dock-tab active" data-dock="formulas">Formulas</button>
            <button class="dock-tab" data-dock="defs">Definitions</button>
            <button class="dock-tab" data-dock="revision">Revision</button>
          </div>

          <div class="dock-pane" data-pane="formulas">
            <div class="dock-scroll">${dockFormulas}</div>
            <a class="btn btn-sm btn-block" style="margin-top:.5rem" href="#/formulas">Full formula bank</a>
          </div>

          <div class="dock-pane" data-pane="defs" hidden>
            <div class="dock-scroll">
              <ul class="def-list">
                ${defs.map(d => `<li><b>${UI.esc(d.t)}</b>${UI.esc(d.d)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="dock-pane" data-pane="revision" hidden>
            <div class="dock-scroll">
              <ul class="rev-list">
                ${content.revision.map(r => `<li>${UI.esc(r)}</li>`).join("")}
              </ul>
            </div>
            <button class="btn btn-sm btn-block" style="margin-top:.5rem" data-revision>Open revision sheet</button>
          </div>
        </div>

        <div class="dock-card">
          <h5>Exam traps</h5>
          <ul class="rev-list">
            ${content.examTips.slice(0, 3).map(t => `<li>${UI.esc(t)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </aside>
  </div>`;

  UI.typeset(root);

  /* ---------------- dock tabs ---------------- */
  root.querySelectorAll("[data-dock]").forEach(btn => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-dock]").forEach(b => b.classList.toggle("active", b === btn));
      root.querySelectorAll("[data-pane]").forEach(p => { p.hidden = p.dataset.pane !== btn.dataset.dock; });
    });
  });

  /* ---------------- read + bookmark ---------------- */
  const body = root.querySelector("#topicBody");
  const tocPct = root.querySelector("[data-toc-pct]");
  const tocBar = root.querySelector("[data-toc-bar]");
  const tocMini = root.querySelector("[data-toc-mini]");

  function updateProgress() {
    const p = Store.sectionProgress(topic.id, sections.length);
    if (tocPct) tocPct.textContent = p + "%";
    if (tocBar) tocBar.style.width = p + "%";
    if (tocMini) tocMini.textContent = p + "% of this module read";
    root.querySelectorAll("[data-toc]").forEach(a => {
      const id = a.dataset.toc;
      if (id === "quiz") return;
      if (Store.topic(topic.id).visited && Store.topic(topic.id).visited[id]) a.classList.add("done");
    });
    window.App && App.updateChrome();
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const id = en.target.dataset.sec;
      if (id === "quiz") return;
      Store.visit(topic.id, id);
      const btn = root.querySelector('[data-read="' + id + '"]');
      if (btn) { btn.classList.add("done"); btn.textContent = "Read ✓"; }
      updateProgress();
    });
  }, { threshold: 0.22, rootMargin: "-10% 0px -30% 0px" });

  root.querySelectorAll("section.sec").forEach(sec => observer.observe(sec));

  root.querySelectorAll("[data-read]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.read;
      const t = Store.topic(topic.id);
      if (t.visited && t.visited[id]) {
        Store.unvisit(topic.id, id);
        btn.classList.remove("done");
        btn.textContent = "Mark read";
        const toc = root.querySelector('[data-toc="' + id + '"]');
        if (toc) toc.classList.remove("done");
        updateProgress();
      } else {
        Store.visit(topic.id, id);
        btn.classList.add("done");
        btn.textContent = "Read ✓";
        const toc = root.querySelector('[data-toc="' + id + '"]');
        if (toc) toc.classList.add("done");
        updateProgress();
      }
    });
  });

  root.querySelectorAll("[data-bookmark-sec]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.bookmarkSec;
      const on = Store.toggleBookmark(topic.id, id, topic.title);
      btn.innerHTML = on ? UI.icon("bookmarkOn") : UI.icon("bookmark");
      UI.toast(on ? "Section bookmarked" : "Bookmark removed");
    });
  });

  const bmTopicBtn = root.querySelector("[data-bookmark-topic]");
  if (bmTopicBtn) bmTopicBtn.addEventListener("click", () => {
    const on = Store.toggleBookmark(topic.id, null, topic.title);
    bmTopicBtn.innerHTML = (on ? UI.icon("bookmarkOn") : UI.icon("bookmark")) + (on ? " Bookmarked" : " Bookmark");
    bmTopicBtn.classList.toggle("btn-soft", on);
    UI.toast(on ? "Topic bookmarked" : "Bookmark removed");
  });

  /* ---------------- completion ---------------- */
  const completeBtn = root.querySelector("[data-complete]");
  if (completeBtn) completeBtn.addEventListener("click", () => {
    const next = !Store.isDone(topic.id);
    Store.setDone(topic.id, next);
    completeBtn.textContent = next ? "Completed ✓" : "Mark topic complete";
    completeBtn.className = "btn btn-sm btn-block " + (next ? "btn-soft" : "btn-primary");
    if (next) {
      UI.toast("Topic marked complete");
      const tag = root.querySelector(".th-top");
      if (tag && !root.querySelector(".th-top .tag.green")) tag.insertAdjacentHTML("beforeend", `<span class="tag green">${UI.icon("check")} Completed</span>`);
    } else {
      UI.toast("Completion removed");
    }
    updateProgress();
  });

  /* ---------------- notes / revision / quiz jump ---------------- */
  root.querySelectorAll("[data-notes]").forEach(b => b.addEventListener("click", () => App.openNotes(topic.id)));
  root.querySelectorAll("[data-revision]").forEach(b => b.addEventListener("click", () => App.openRevision(topic.id)));
  const qj = root.querySelector("[data-quiz-jump]");
  if (qj) qj.addEventListener("click", () => document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" }));

  /* ---------------- quiz engine ---------------- */
  initQuiz(root, topic, quizData);

  /* ---------------- TOC active state ---------------- */
  const tocLinks = root.querySelectorAll("[data-toc]");
  const tocObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      tocLinks.forEach(a => a.classList.toggle("active", a.dataset.toc === en.target.id));
    });
  }, { rootMargin: "-15% 0px -70% 0px" });
  root.querySelectorAll("section.sec").forEach(s => tocObs.observe(s));

  root._cleanup = () => { observer.disconnect(); tocObs.disconnect(); };
};

/* ============================================================
   QUIZ
   ============================================================ */
function initQuiz(root, topic, quiz) {
  const body = root.querySelector("[data-quiz-body]");
  const bestEl = root.querySelector("[data-quiz-best]");
  const state = { idx: 0, answers: {}, finished: false };

  const labels = { mcq: "Single answer", multi: "Multiple select", tf: "True / False", short: "Short answer" };

  function answeredCount() { return Object.keys(state.answers).length; }

  function score() {
    return quiz.questions.reduce((n, q) => n + (state.answers[q.id] && state.answers[q.id].correct ? 1 : 0), 0);
  }

  function render() {
    if (state.finished) { renderResult(); return; }
    const q = quiz.questions[state.idx];
    const a = state.answers[q.id];
    const isAnswered = !!a && (q.type !== "multi" || a.checked);

    let optionsHTML = "";
    if (q.type === "mcq" || q.type === "tf") {
      optionsHTML = `<div class="opts">${q.options.map((opt, i) => {
        let cls = "opt";
        if (isAnswered) {
          if (i === q.correct) cls += " correct";
          else if (i === a.selected) cls += " wrong";
          else cls += " dim";
        }
        return `<button class="${cls}" data-opt="${i}" ${isAnswered ? "disabled" : ""}>
          <span class="ol">${String.fromCharCode(65 + i)}</span><span class="ot">${opt}</span>
        </button>`;
      }).join("")}</div>`;
    } else if (q.type === "multi") {
      const chosen = a ? a.selected : [];
      optionsHTML = `<div class="opts">${q.options.map((opt, i) => {
        let cls = "opt";
        if (isAnswered) {
          const should = q.correct.includes(i);
          const got = chosen.includes(i);
          if (should) cls += " correct";
          else if (got) cls += " wrong";
          else cls += " dim";
        } else if (chosen.includes(i)) {
          cls += " picked";
        }
        return `<button class="${cls}" data-opt="${i}" ${isAnswered ? "disabled" : ""}>
          <span class="ol">${chosen.includes(i) ? "✓" : ""}</span><span class="ot">${opt}</span>
        </button>`;
      }).join("")}</div>
      ${!isAnswered ? `<div class="q-actions"><span class="small muted">Select all that apply</span><button class="btn btn-sm btn-primary" data-check>Check answer</button></div>` : ""}`;
    } else if (q.type === "short") {
      optionsHTML = `<div class="text-ans">
        <input type="text" inputmode="decimal" placeholder="Enter a numerical answer${q.unit ? " in " + q.unit : ""}" data-short-input ${isAnswered ? "disabled" : ""} value="${isAnswered ? UI.esc(a.raw || "") : ""}" />
        ${!isAnswered ? `<button class="btn btn-sm btn-primary" data-check>Check</button>` : ""}
      </div>`;
    }

    let fb = "";
    if (isAnswered) {
      const ok = a.correct;
      let correctText = "";
      if (q.type === "mcq" || q.type === "tf") correctText = q.options[q.correct];
      if (q.type === "multi") correctText = q.correct.map(i => q.options[i]).join("; ");
      if (q.type === "short") correctText = q.answers.map(x => x.value).join(" or ") + (q.unit ? " " + q.unit : "");
      fb = `<div class="q-fb show ${ok ? "ok" : "no"}">
        <div class="fb-t">${ok ? "✓ Correct" : "✕ Not quite"}</div>
        ${ok ? "" : `<div style="margin-bottom:.35rem"><strong>Correct answer:</strong> ${correctText}</div>`}
        <div>${q.explain}</div>
      </div>`;
    }

    body.innerHTML = `
      <div class="q active">
        <div class="q-meta">
          <span class="q-type">${labels[q.type]}</span>
          <span class="q-no">Question ${state.idx + 1} of ${quiz.questions.length}</span>
          ${isAnswered ? `<span class="tag ${a.correct ? "green" : "grey"}" style="margin-left:auto">${a.correct ? "+1 point" : "0 points"}</span>` : ""}
        </div>
        <div class="q-prompt">${q.prompt}</div>
        ${optionsHTML}
        ${fb}
        <div class="q-actions">
          <button class="btn btn-sm" data-prev ${state.idx === 0 ? "disabled" : ""}>← Previous</button>
          <span class="small muted">${answeredCount()} of ${quiz.questions.length} answered</span>
          <button class="btn btn-sm btn-primary" data-next ${!isAnswered ? "disabled" : ""}>
            ${state.idx === quiz.questions.length - 1 ? "See results" : "Next →"}
          </button>
        </div>
        <div class="quiz-nav">
          ${quiz.questions.map((qq, i) => {
            const aa = state.answers[qq.id];
            const cls = "qdot" + (i === state.idx ? " cur" : "") + (aa ? (aa.correct ? " right" : " wrong") : "");
            return `<button class="${cls}" data-goto="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
          }).join("")}
        </div>
      </div>`;

    UI.typeset(body);
    bind(q);
  }

  function bind(q) {
    const a = state.answers[q.id];

    body.querySelectorAll("[data-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.dataset.opt, 10);
        if (q.type === "multi") {
          if (state.answers[q.id] && state.answers[q.id].checked) return;
          const cur = (state.answers[q.id] && state.answers[q.id].selected) || [];
          const set = cur.includes(i) ? cur.filter(x => x !== i) : cur.concat([i]);
          state.answers[q.id] = { selected: set, correct: false, checked: false };
          const mark = btn.querySelector(".ol");
          if (mark) mark.textContent = set.includes(i) ? "✓" : "";
          btn.classList.toggle("picked", set.includes(i));
          return;
        }
        if (state.answers[q.id]) return;
        const correct = i === q.correct;
        state.answers[q.id] = { selected: i, correct, raw: q.options[i] };
        render();
      });
    });

    const check = body.querySelector("[data-check]");
    if (check) check.addEventListener("click", () => {
      if (q.type === "multi") {
        const chosen = (state.answers[q.id] && state.answers[q.id].selected) || [];
        if (!chosen.length) { UI.toast("Select at least one option"); return; }
        const correct = chosen.length === q.correct.length && q.correct.every(i => chosen.includes(i));
        state.answers[q.id] = { selected: chosen, correct, checked: true, raw: chosen.map(i => q.options[i]).join("; ") };
        render();
      } else if (q.type === "short") {
        const input = body.querySelector("[data-short-input]");
        const raw = (input.value || "").trim();
        if (!raw) { UI.toast("Enter an answer first"); return; }
        const num = parseFloat(raw.replace(/[^0-9.eE+-]/g, ""));
        let ok = false;
        if (!isNaN(num)) {
          ok = q.answers.some(ans => Math.abs(num - ans.value) <= (ans.tol || 0.02 * Math.abs(ans.value)));
        }
        state.answers[q.id] = { selected: raw, correct: ok, raw };
        render();
      }
    });

    const input = body.querySelector("[data-short-input]");
    if (input) input.addEventListener("keydown", ev => { if (ev.key === "Enter") { const c = body.querySelector("[data-check]"); c && c.click(); } });

    const prev = body.querySelector("[data-prev]");
    if (prev) prev.addEventListener("click", () => { if (state.idx > 0) { state.idx--; render(); } });

    const next = body.querySelector("[data-next]");
    if (next) next.addEventListener("click", () => {
      if (state.idx < quiz.questions.length - 1) {
        state.idx++; render();
      } else {
        finish();
      }
    });

    body.querySelectorAll("[data-goto]").forEach(dot => {
      dot.addEventListener("click", () => { state.idx = parseInt(dot.dataset.goto, 10); render(); });
    });
  }

  function finish() {
    state.finished = true;
    const correct = score();
    const total = quiz.questions.length;
    const pct = Math.round(correct / total * 100);
    Store.recordQuiz(topic.id, correct, total);
    if (bestEl) bestEl.textContent = Math.max(pct, Store.quiz(topic.id).best) + "%";
    if (pct >= quiz.pass) {
      const st = Store.topic(topic.id);
      const allRead = Object.keys(st.visited || {}).length >= ((getTopicContent(topic.id) || { sections: [] }).sections.length);
      if (allRead && !Store.isDone(topic.id)) {
        Store.setDone(topic.id, true);
        UI.toast("Quiz passed and all sections read — topic marked complete");
      }
    }
    App.updateChrome();
    renderResult();
  }

  function renderResult() {
    const correct = score();
    const total = quiz.questions.length;
    const pct = Math.round(correct / total * 100);
    const pass = pct >= quiz.pass;
    const wrong = quiz.questions.filter(q => !state.answers[q.id] || !state.answers[q.id].correct);

    body.innerHTML = `
      <div class="quiz-result">
        <div class="qr-num">${pct}%</div>
        <div class="qr-lbl">${correct} of ${total} correct</div>
        <p>${pass
          ? "You have met the pass standard. Revisit any explanation you are unsure about before moving to the next topic — understanding the reasoning is worth more than the score."
          : "Below the " + quiz.pass + "% standard. That is useful information: read the explanations for the questions you missed, then retry. The same question bank is deliberately reused so you can measure improvement."}</p>
        <div class="qr-actions">
          <button class="btn btn-primary" data-retry>Retry the quiz</button>
          <a class="btn" href="#/formulas">Revise formulae</a>
          <button class="btn btn-ghost" data-review>${wrong.length ? "Review " + wrong.length + " missed" : "Review all"}</button>
        </div>
        ${wrong.length ? `<div style="text-align:left; max-width:640px; margin:1.4rem auto 0">
          <div class="kicker" style="margin-bottom:.5rem">What to revisit</div>
          ${wrong.map(q => `<div class="callout plain" style="display:block"><strong style="font-size:.8rem">${q.prompt}</strong><p style="margin:.35rem 0 0; font-size:.78rem">${q.explain}</p></div>`).join("")}
        </div>` : ""}
      </div>`;

    UI.typeset(body);

    const retry = body.querySelector("[data-retry]");
    if (retry) retry.addEventListener("click", () => {
      state.idx = 0; state.answers = {}; state.finished = false;
      render();
      document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    const review = body.querySelector("[data-review]");
    if (review) review.addEventListener("click", () => {
      state.idx = 0; state.finished = false; render();
      document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  render();
}
