import Icon from "@/components/ui/Icon";

const NAV_ITEMS = [
  {
    href: "#/",
    nav: "home",
    label: "Dashboard",
    icon: <path d="M4 11 12 4l8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
  },
  {
    href: "#/subject/som",
    nav: "subject",
    label: "Syllabus",
    icon: (
      <>
        <path d="M3 20h18M5 20V9l7-4 7 4v11" />
        <path d="M9 20v-6h6v6" />
      </>
    )
  },
  {
    href: "#/formulas",
    nav: "formulas",
    label: "Formula Bank",
    icon: (
      <>
        <path d="M4 6h9M4 12h6M4 18h9" />
        <path d="m15 13 5 6m0-6-5 6" />
      </>
    )
  },
  {
    href: "#/practice",
    nav: "practice",
    label: "Practice",
    icon: (
      <>
        <path d="M5 4h14v16H5z" />
        <path d="M8 9h8M8 13h5M8 17h3" />
      </>
    )
  },
  {
    href: "#/notes",
    nav: "notes",
    label: "My Notes",
    icon: (
      <>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M15 3v5h4M9 12h7M9 16h5" />
      </>
    )
  }
];

function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M3 27 16 4l13 23" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.5 27 16 15.5 22.5 27" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4.5 21h23" stroke="currentColor" strokeWidth="1" opacity=".45" />
      <circle cx="16" cy="4" r="2" fill="currentColor" />
    </svg>
  );
}

function NavItem({ href, nav, label, icon }) {
  return (
    <a className="nav-item" href={href} data-nav={nav}>
      <Icon>{icon}</Icon>
      <span>{label}</span>
    </a>
  );
}

export default function Rail() {
  return (
    <aside className="rail" id="rail">
      <div className="rail-head">
        <a className="brand" href="#/" aria-label="Structura home">
          <span className="brand-mark" aria-hidden="true">
            <BrandMark />
          </span>
          <span className="brand-text">
            <strong>STRUCTURA</strong>
            <small>Civil Engineering Academy</small>
          </span>
        </a>
      </div>

      <nav className="rail-nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <NavItem key={item.nav} {...item} />
        ))}
      </nav>

      <div className="rail-progress">
        <div className="rp-label">
          <span>Overall progress</span>
          <b id="railPct">0%</b>
        </div>
        <div className="rp-track">
          <div className="rp-fill" id="railFill" />
        </div>
        <p id="railCaption">1 of 17 topics in Strength of Materials</p>
        <a href="#/subject/som" className="rp-link">
          View roadmap <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="rail-foot">
        <div className="exam-chip">
          <span className="dot" />
          <div>
            <b>HMWSSB · Manager</b>
            <small>Paper II — Civil (Degree)</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
