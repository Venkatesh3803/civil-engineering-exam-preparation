/* ============================================================
   STORE — local progress, notes, bookmarks, quiz results
   Everything persists in localStorage under a single key.
   ============================================================ */

window.Store = (function () {
  const KEY = "structura.v2";
  const listeners = new Set();

  const defaults = {
    version: 2,
    sections: {},      // topicId -> { visited: {secId:true}, done:bool, updatedAt }
    quiz: {},          // topicId -> { best, attempts: [{correct,total,at}] }
    notes: {},         // topicId -> { text, updatedAt }
    bookmarks: [],     // [{ id, topicId, sectionId?, title, at }]
    lastTopic: null,
    lastAt: null,
    activity: [],      // [{ topicId, at, type }]
    revision: false,
    streak: { days: [], }
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(defaults);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredClone(defaults), parsed);
    } catch (e) {
      return structuredClone(defaults);
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* storage may be unavailable */ }
    listeners.forEach(fn => { try { fn(state); } catch (e) {} });
  }

  function topic(id) {
    if (!state.sections[id]) {
      state.sections[id] = { visited: {}, done: false, updatedAt: null };
    }
    return state.sections[id];
  }

  return {
    get state() { return state; },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },

    topic(id) { return topic(id); },

    visit(topicId, sectionId) {
      const t = topic(topicId);
      if (!sectionId) return;
      if (t.visited[sectionId]) return;
      t.visited[sectionId] = true;
      t.updatedAt = Date.now();
      state.lastTopic = topicId;
      state.lastAt = Date.now();
      pushActivity(topicId, "visited");
      save();
    },

    unvisit(topicId, sectionId) {
      const t = topic(topicId);
      if (t.visited) delete t.visited[sectionId];
      t.updatedAt = Date.now();
      save();
      return t;
    },

    setDone(topicId, done) {
      const t = topic(topicId);
      t.done = !!done;
      t.updatedAt = Date.now();
      if (done) {
        t.visited = t.visited || {};
        pushActivity(topicId, "completed");
      }
      save();
      return t.done;
    },

    isDone(topicId) { return !!topic(topicId).done; },

    sectionProgress(topicId, totalSections) {
      const t = topic(topicId);
      const n = Object.keys(t.visited || {}).length;
      if (totalSections <= 0) return t.done ? 100 : 0;
      const pct = Math.min(100, Math.round((n / totalSections) * 100));
      return t.done ? 100 : pct;
    },

    touchTopic(topicId) {
      state.lastTopic = topicId;
      state.lastAt = Date.now();
      save();
    },

    /* -------- quiz -------- */
    quiz(topicId) {
      return state.quiz[topicId] || { best: 0, attempts: [] };
    },

    recordQuiz(topicId, correct, total) {
      const q = state.quiz[topicId] || { best: 0, attempts: [] };
      const pct = total ? Math.round((correct / total) * 100) : 0;
      q.best = Math.max(q.best || 0, pct);
      q.attempts = (q.attempts || []).concat([{ correct, total, pct, at: Date.now() }]).slice(-12);
      state.quiz[topicId] = q;
      pushActivity(topicId, "quiz");
      save();
      return q;
    },

    /* -------- notes -------- */
    note(topicId) {
      return state.notes[topicId] || { text: "", updatedAt: null };
    },

    saveNote(topicId, text) {
      text = String(text || "");
      if (!text.trim()) {
        delete state.notes[topicId];
      } else {
        state.notes[topicId] = { text, updatedAt: Date.now() };
      }
      save();
      return this.note(topicId);
    },

    allNotes() {
      return Object.keys(state.notes)
        .map(id => Object.assign({ topicId: id }, state.notes[id]))
        .filter(n => n.text && n.text.trim())
        .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    },

    /* -------- bookmarks -------- */
    isBookmarked(topicId, sectionId) {
      return state.bookmarks.some(b => b.topicId === topicId && (b.sectionId || null) === (sectionId || null));
    },

    toggleBookmark(topicId, sectionId, title) {
      const i = state.bookmarks.findIndex(b => b.topicId === topicId && (b.sectionId || null) === (sectionId || null));
      if (i >= 0) {
        state.bookmarks.splice(i, 1);
        save();
        return false;
      }
      state.bookmarks.push({ topicId, sectionId: sectionId || null, title: title || "", at: Date.now() });
      save();
      return true;
    },

    bookmarks() { return state.bookmarks.slice(); },

    /* -------- activity -------- */
    recent(n) {
      const out = [];
      const seen = new Set();
      for (const a of state.activity) {
        if (seen.has(a.topicId)) continue;
        seen.add(a.topicId);
        out.push(a);
        if (out.length >= (n || 4)) break;
      }
      return out;
    },

    lastTopic() { return state.lastTopic; },

    /* -------- revision mode -------- */
    revision(on) {
      if (typeof on === "boolean") { state.revision = on; save(); }
      return state.revision;
    },

    /* -------- aggregate stats -------- */
    stats() {
      const som = window.SYLLABUS.allTopics("som");
      const done = som.filter(t => topic(t.id).done).length;
      const started = som.filter(t => Object.keys(topic(t.id).visited || {}).length > 0 || topic(t.id).done).length;
      let quizTotal = 0, quizBest = [];
      Object.keys(state.quiz).forEach(id => {
        const q = state.quiz[id];
        (q.attempts || []).forEach(a => { quizTotal += a.total || 0; });
        if (q.best) quizBest.push(q.best);
      });
      const avg = quizBest.length ? Math.round(quizBest.reduce((a, b) => a + b, 0) / quizBest.length) : 0;
      const sectionsVisited = Object.keys(state.sections).reduce((n, id) => n + Object.keys(state.sections[id].visited || {}).length, 0);
      return {
        total: som.length,
        done,
        started,
        pct: som.length ? Math.round((done / som.length) * 100) : 0,
        startedPct: som.length ? Math.round((started / som.length) * 100) : 0,
        sectionsVisited,
        quizAvg: avg,
        quizQuestions: quizTotal,
        notes: this.allNotes().length,
        bookmarks: state.bookmarks.length
      };
    },

    reset() {
      state = structuredClone(defaults);
      save();
    }
  };

  function pushActivity(topicId, type) {
    state.activity = (state.activity || []).filter(a => !(a.topicId === topicId && a.type === type));
    state.activity.unshift({ topicId, type, at: Date.now() });
    state.activity = state.activity.slice(0, 30);
  }
})();
