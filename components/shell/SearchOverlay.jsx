import Icon from "@/components/ui/Icon";

export default function SearchOverlay() {
  return (
    <div className="overlay" id="searchOverlay" hidden>
      <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search">
        <div className="search-row">
          <Icon strokeWidth={1.7}>
            <circle cx="11" cy="11" r="7" />
            <path d="m16.5 16.5 4 4" />
          </Icon>
          <input
            id="searchInput"
            type="search"
            placeholder="Search topics, formulas, definitions…"
            autoComplete="off"
          />
          <button className="icon-btn" id="searchClose" aria-label="Close search">
            ✕
          </button>
        </div>
        <div className="search-results" id="searchResults" />
        <div className="search-foot">
          <kbd>↑</kbd>
          <kbd>↓</kbd> navigate <kbd>Esc</kbd> close
        </div>
      </div>
    </div>
  );
}
