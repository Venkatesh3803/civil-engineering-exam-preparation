/* ============================================================
   VIEW — Subject dashboard / roadmap
   ============================================================ */

window.ViewSubject = function (root, subjectId) {
  const subject = SYLLABUS.getSubject(subjectId || "som");
  if (!subject) { root.innerHTML = `<p>Subject not found.</p>`; return; }

  if (!subject.parts) {
    root.innerHTML = `
      <div class="empty">
        <h3>${UI.esc(subject.title)} is not open yet</h3>
        <p>Per the agreed workflow, content is developed subject by subject. Strength of Materials is the active subject. This roadmap entry will unlock when you ask to move on.</p>
        <a class="btn btn-primary" href="#/subject/som">Go to Strength of Materials</a>
      </div>`;
    return;
  }

  const topics = subject.parts.flatMap(p => p.topics);
  const total = topics.length;
  const done = topics.filter(t => Store.isDone(t.id)).length;
  const started = topics.filter(t => Object.keys(Store.topic(t.id).visited || {}).length > 0 || Store.isDone(t.id)).length;
  const pending = total - done;
  const pct = Math.round((done / total) * 100);

  function row(t) {
    const isAvailable = t.status === "available" && !!getTopicContent(t.id);
    const isDone = Store.isDone(t.id);
    const topicContent = getTopicContent(t.id);
    const contentSections = topicContent ? topicContent.sections.length : 0;
    const progress = isAvailable ? Store.sectionProgress(t.id, contentSections) : 0;
    const cls = isDone ? "done" : isAvailable ? "available" : "locked";
    const badge = isDone
      ? `<span class="tag green">${UI.icon("check")} Completed</span>`
      : isAvailable
        ? `<span class="tag amber">Open now</span>`
        : `<span class="tag lock">Planned</span>`;

    const inner = `
      <div class="idx">${isDone ? UI.icon("check") : String(t.no).padStart(2, "0")}</div>
      <div class="tr-main">
        <div class="tr-title">${UI.esc(t.title)} ${badge}</div>
        <div class="tr-sub">${UI.esc(t.subtitle)}</div>
        <div class="tr-chips">${t.chips.map(c => `<span class="chip">${UI.esc(c)}</span>`).join("")}</div>
      </div>
      <div class="tr-right">
        ${isAvailable ? `<div class="tr-prog"><span>${isDone ? "100" : progress}% read</span><div class="bar"><i style="width:${isDone ? 100 : progress}%"></i></div></div>` : `<span class="small mono muted">${t.minutes} min</span>`}
        ${isAvailable ? `<span class="chev">${UI.icon("arrow")}</span>` : `<span class="lock-ico">${UI.icon("lock")}</span>`}
      </div>`;

    if (isAvailable) {
      return `<a class="topic-row ${cls}" href="#/topic/${t.id}" data-part="${t.partId}">${inner}</a>`;
    }
    return `<div class="topic-row ${cls}" data-part="${t.partId}" aria-disabled="true">${inner}</div>`;
  }

  root.innerHTML = `
  <div class="reveal">
    <section class="subject-hero">
      <div>
        <span class="kicker">Subject ${String(subject.no).padStart(2, "0")} · Paper II</span>
        <h1>${UI.esc(subject.title)}</h1>
        <p>${UI.esc(subject.summary)}</p>
        <div class="syllabus-quote">
          <b>Official syllabus extract</b>
          ${UI.esc(subject.syllabusQuote)}
        </div>
      </div>
      <div class="subject-metrics">
        <div class="sm-tile">
          <div class="n">${pct}%</div>
          <div class="l">Completed</div>
          <div class="bar"><i style="width:${pct}%"></i></div>
        </div>
        <div class="sm-tile"><div class="n">${total}</div><div class="l">Total topics</div></div>
        <div class="sm-tile"><div class="n">${done}</div><div class="l">Completed</div></div>
        <div class="sm-tile"><div class="n">${pending}</div><div class="l">Pending</div></div>
      </div>
    </section>

    <div class="part-tabs" role="tablist">
      <button class="part-tab active" data-filter="all" role="tab">All topics <span class="mono" style="opacity:.6">${total}</span></button>
      ${subject.parts.map(p => `<button class="part-tab" data-filter="${p.id}" role="tab">${UI.esc(p.title.replace("Part A — ", "Part A · ").replace("Part B — ", "Part B · "))} <span class="mono" style="opacity:.6">${p.topics.length}</span></button>`).join("")}
    </div>

    <div class="roadmap" id="roadmap">
      ${subject.parts.map(part => `
        <section class="rm-part" data-part-block="${part.id}">
          <div class="rm-part-head">
            <div>
              <h3>${UI.esc(part.title)}</h3>
              <span>${UI.esc(part.note)}</span>
            </div>
            <span>${part.topics.filter(t => Store.isDone(t.id)).length}/${part.topics.length} done</span>
          </div>
          <div class="card" style="border-radius:var(--r-md); overflow:hidden; border-top:0">
            ${part.topics.map(row).join("")}
          </div>
        </section>`).join("")}
    </div>

    <div class="callout note" style="margin-top:.6rem">
      <div class="co-ico">${UI.icon("note")}</div>
      <div>
        <b class="co-title">Sequencing policy</b>
        <p>Topics are opened in official syllabus order. A topic is published only when its concept sections, derivations, visualisations, solved numericals and knowledge check are complete. This avoids the placeholder content you explicitly asked to avoid.</p>
      </div>
    </div>
  </div>`;

  const tabs = root.querySelectorAll("[data-filter]");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const f = tab.dataset.filter;
      root.querySelectorAll("[data-part-block]").forEach(block => {
        block.style.display = (f === "all" || block.dataset.partBlock === f) ? "" : "none";
      });
    });
  });
};
