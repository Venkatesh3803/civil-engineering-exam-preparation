import Rail from "./Rail";
import Topbar from "./Topbar";
import SiteFooter from "./SiteFooter";
import SearchOverlay from "./SearchOverlay";
import NotesDrawer from "./NotesDrawer";
import Toast from "./Toast";

/**
 * The persistent application chrome. The legacy engine (lib/)
 * renders each route into <main id="view"> and drives the
 * crumbs, search, notes drawer and toast by their ids.
 */
export default function AppShell() {
  return (
    <>
      <a className="skip-link" href="#view">
        Skip to content
      </a>
      <div className="app" id="app">
        <Rail />
        <div className="shell">
          <Topbar />
          <main id="view" tabIndex={-1} />
          <SiteFooter />
        </div>
      </div>
      <SearchOverlay />
      <NotesDrawer />
      <Toast />
    </>
  );
}
