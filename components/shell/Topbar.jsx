import Icon from "@/components/ui/Icon";

export default function Topbar() {
  return (
    <header className="topbar">
      <button className="icon-btn rail-toggle" id="railToggle" aria-label="Open navigation">
        <Icon strokeWidth={1.8}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </Icon>
      </button>
      <nav className="crumbs" id="crumbs" aria-label="Breadcrumb" />
      <div className="top-actions">
        <button className="search-btn" id="searchOpen">
          <Icon strokeWidth={1.7}>
            <circle cx="11" cy="11" r="7" />
            <path d="m16.5 16.5 4 4" />
          </Icon>
          <span>Search topics, formulas…</span>
          <kbd>Ctrl K</kbd>
        </button>
        <button className="icon-btn" id="revisionBtn" title="Revision mode" aria-label="Revision mode">
          <Icon strokeWidth={1.7}>
            <path d="M12 3v3m0 12v3M4.2 7.5l2.6 1.5m10.4 6 2.6 1.5M4.2 16.5l2.6-1.5m10.4-6 2.6 1.5" />
            <circle cx="12" cy="12" r="4" />
          </Icon>
        </button>
      </div>
    </header>
  );
}
