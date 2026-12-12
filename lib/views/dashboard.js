/* ============================================================
   VIEW — Dashboard
   ============================================================ */

window.ViewDashboard = function (root) {
  const state = Store.state;
  const som = SYLLABUS.allTopics("som");
  const open = availableTopics("som");

  const last = Store.lastTopic();
  let nextTopic = null;
  if (last && getTopicContent(last) && !Store.isDone(last)) nextTopic = SYLLABUS.getTopic(last);
  if (!nextTopic) nextTopic = open.find(t => !Store.isDone(t.id)) || null;
  if (!nextTopic && last && getTopicContent(last)) nextTopic = SYLLABUS.getTopic(last);
  if (!nextTopic) nextTopic = open[open.length - 1] || SYLLABUS.getTopic("som-01") || som[0];

  const nextContent = nextTopic ? getTopicContent(nextTopic.id) : null;
  const sectionCount = nextContent ? nextContent.sections.length : 0;
  const nextProgress = nextContent ? Store.sectionProgress(nextTopic.id, sectionCount) : 0;
  const isDone = nextTopic ? Store.isDone(nextTopic.id) : false;
  const quiz = nextTopic ? Store.quiz(nextTopic.id) : { best: 0 };
  const stats = Store.stats();
  const totalSOM = SYLLABUS.totalTopics("som");
  const doneCount = som.filter(t => Store.isDone(t.id)).length;
  const startedCount = som.filter(t => ((Store.topic(t.id).visited && Object.keys(Store.topic(t.id).visited).length) || Store.isDone(t.id)) && !Store.isDone(t.id)).length;
  const overallPct = Math.round(((doneCount + (isDone ? 0 : nextProgress / 100 * 0.5)) / totalSOM) * 100);

  const rawTopic = nextTopic;
  const minutes = rawTopic ? rawTopic.minutes : 0;

  const today = new Date();
  const fIndex = (today.getFullYear() * 372 + today.getMonth() * 31 + today.getDate()) % FORMULAS.length;
  const fod = FORMULAS[fIndex];

  const recent = Store.recent(4);

  function subjectCard(s) {
    if (s.status === "active") {
      const topics = s.parts.flatMap(p => p.topics);
      const done = topics.filter(t => Store.isDone(t.id)).length;
      const pct = Math.round((done / topics.length) * 100);
      return `
        <a class="subject-card active" href="#/subject/${s.id}">
          <span class="num">SUBJECT ${String(s.no).padStart(2, "0")}</span>
          <h4>${UI.esc(s.title)}</h4>
          <p>${UI.esc(s.summary.split(";")[0])}.</p>
          <div class="sc-foot">
            <span class="tag green">In progress</span>
            <span class="small mono muted">${done}/${topics.length}</span>
          </div>
          <div class="mini-bar"><i style="width:${pct}%"></i></div>
        </a>`;
    }
    return `
      <div class="subject-card locked">
        <span class="num">SUBJECT ${String(s.no).padStart(2, "0")}</span>
        <h4>${UI.esc(s.title)}</h4>
        <p>${UI.esc(s.summary.split(";")[0])}.</p>
        <div class="sc-foot">
          <span class="tag lock">${UI.icon("lock")} Upcoming</span>
          <span class="small mono muted">${s.topics ? s.topics.length : 0} topics</span>
        </div>
      </div>`;
  }

  root.innerHTML = `
  <div class="reveal">
    <section class="hero">
      <div class="hero-inner">
        <div>
          <span class="kicker">HMWSSB · Manager (Civil) · Paper II</span>
          <h1>Every structure is a conversation between load and deformation.</h1>
          <p>Learn it from first principles — with derived formulae, interactive 3D models, verified numericals and examination-level practice. You are currently in <strong style="color:#e6f2f6">Strength of Materials</strong>.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/topic/${nextTopic.id}">${UI.icon("play")} ${nextProgress > 0 ? "Continue learning" : "Start Topic " + String(nextTopic.no).padStart(2, "0")}</a>
            <a class="btn btn-ghost" href="#/subject/som">View subject roadmap ${UI.icon("arrow")}</a>
          </div>
        </div>
        <div class="hero-dial">
          <div class="dial">
            ${UI.ring(overallPct)}
            <div class="dial-num"><b>${overallPct}%</b><span>overall</span></div>
          </div>
          <div class="dial-legend">
            <b>${doneCount} / ${totalSOM} topics</b>
            completed<br>
            ${startedCount} in progress
          </div>
        </div>
      </div>
    </section>

    <div class="continue-card" style="margin-top:1.15rem">
      <div>
        <span class="kicker">Continue where you left off</span>
        <h3>${rawTopic ? UI.esc(rawTopic.title) : "Simple Stresses & Strains"}</h3>
        <p>${rawTopic ? UI.esc(rawTopic.subtitle) : ""}</p>
        <div class="continue-meta">
          <span>${UI.icon("book")} ${sectionCount} sections</span>
          <span>~${minutes} min</span>
          <span>Quiz best: ${quiz.best || 0}%</span>
          <span>${isDone ? "Completed" : nextProgress + "% read"}</span>
        </div>
      </div>
      <div class="continue-cta">
        <div class="progress-line"><i style="width:${isDone ? 100 : nextProgress}%"></i></div>
        <a class="btn btn-accent" href="#/topic/${nextTopic ? nextTopic.id : "som-01"}">
          ${isDone ? "Revise topic" : nextProgress > 0 ? "Resume" : "Open module"} ${UI.icon("arrow")}
        </a>
      </div>
    </div>

    <div class="grid g-4" style="margin-top:1rem">
      <div class="stat">
        <div class="k">Topics completed</div>
        <div class="v">${doneCount}<small>/ ${totalSOM}</small></div>
        <div class="d">${startedCount} started · ${totalSOM - startedCount} pending</div>
      </div>
      <div class="stat">
        <div class="k">Quiz average</div>
        <div class="v">${stats.quizAvg}<small>%</small></div>
        <div class="d ${stats.quizAvg >= 70 ? "up" : ""}">${stats.quizQuestions} questions attempted</div>
      </div>
      <div class="stat">
        <div class="k">Concepts read</div>
        <div class="v">${stats.sectionsVisited}<small>sections</small></div>
        <div class="d">Across the Strength of Materials modules</div>
      </div>
      <div class="stat">
        <div class="k">My notes</div>
        <div class="v">${stats.notes}<small>notes</small></div>
        <div class="d">${stats.bookmarks} bookmark${stats.bookmarks === 1 ? "" : "s"} saved</div>
      </div>
    </div>

    <div class="dash-cols">
      <div>
        <div class="section-head" style="margin-top:.4rem">
          <div>
            <span class="kicker">Paper II roadmap</span>
            <h2>The complete syllabus</h2>
          </div>
          <span class="small muted">11 subjects · ${totalSOM} topics in Strength of Materials</span>
        </div>
        <div class="subject-grid">
          ${SYLLABUS.subjects.map(subjectCard).join("")}
        </div>
        <div class="callout info" style="margin-top:1.1rem">
          <div class="co-ico">${UI.icon("info")}</div>
          <div>
            <b class="co-title">Subject-by-subject, as instructed</b>
            <p>Content is being developed strictly in syllabus order, beginning with Strength of Materials. Other subjects remain visible on the roadmap but are not yet open. The next topic opens only after the current one is complete.</p>
          </div>
        </div>
      </div>

      <div class="side-stack" style="margin-top:.4rem">
        <div class="panel-card">
          <h4>Formula of the day <a href="#/formulas">All formulas</a></h4>
          <div class="formula-of-day">$$${fod.eq}$$</div>
          <p class="fod-note"><strong>${UI.esc(fod.name)}.</strong> ${fod.vars.replace(/<b>|<\/b>/g, "")}</p>
        </div>

        <div class="panel-card">
          <h4>Recent activity</h4>
          ${recent.length ? `<ul class="recent-list">
            ${recent.map(a => {
              const t = SYLLABUS.getTopic(a.topicId);
              if (!t) return "";
              return `<li>
                <span class="ico">${String(t.no).padStart(2, "0")}</span>
                <span class="t">${UI.esc(t.title)}</span>
                <span class="d">${UI.timeAgo(a.at)}</span>
              </li>`;
            }).join("")}
          </ul>` : `<p class="empty-note">No activity yet. Opening the first topic will start your progress record — it is saved in this browser only.</p>`}
        </div>

        <div class="panel-card">
          <h4>Practice <a href="#/practice">Open</a></h4>
          <div class="quick-practice">
            <div class="qp-row"><span class="qp-n">10</span> MCQs, multi-select, true/false and numericals</div>
            <div class="qp-row"><span class="qp-n">${quiz.best || 0}%</span> Your best score on this topic</div>
            <div class="qp-row"><span class="qp-n">70%</span> Recommended pass mark</div>
          </div>
          <a class="btn btn-soft btn-block" style="margin-top:.7rem" href="#/topic/${nextTopic.id}#quiz">Take the knowledge check</a>
        </div>

        <div class="panel-card">
          <h4>Revision mode</h4>
          <p class="empty-note" style="margin-bottom:.6rem">Condense the current topic into formulae, definitions and exam traps — printable and distraction-free.</p>
          <button class="btn btn-block" data-open-revision>${UI.icon("spark")} Open revision sheet</button>
        </div>
      </div>
    </div>
  </div>`;

  root.querySelectorAll("[data-open-revision]").forEach(btn => {
    btn.addEventListener("click", () => window.App.openRevision(nextTopic ? nextTopic.id : "som-01"));
  });
};
