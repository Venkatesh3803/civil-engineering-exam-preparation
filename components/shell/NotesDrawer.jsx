export default function NotesDrawer() {
  return (
    <div className="overlay" id="notesOverlay" hidden>
      <div className="drawer" role="dialog" aria-modal="true" aria-label="Personal notes">
        <div className="drawer-head">
          <div>
            <span className="kicker">Personal notebook</span>
            <h3 id="notesTitle">Notes</h3>
          </div>
          <button className="icon-btn" id="notesClose" aria-label="Close notes">
            ✕
          </button>
        </div>
        <p className="drawer-hint">Saved locally in this browser. Notes stay with the topic you are reading.</p>
        <textarea id="notesArea" placeholder="Write derivations, doubts, exam tips…" />
        <div className="drawer-foot">
          <span id="notesStatus">Autosaved</span>
          <button className="btn btn-primary" id="notesSave">
            Save note
          </button>
        </div>
      </div>
    </div>
  );
}
