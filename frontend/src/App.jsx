import { Link, Route, Routes } from "react-router-dom";
import PageEditor from "./pages/PageEditor.jsx";
import SiteDetail from "./pages/SiteDetail.jsx";
import SiteList from "./pages/SiteList.jsx";
import TemplateGallery from "./pages/TemplateGallery.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Site Builder Admin</div>
        <nav>
          <Link to="/">Sites</Link>
          <Link to="/templates">Templates</Link>
        </nav>
      </header>

      <main className="page-container">
        <Routes>
          <Route path="/" element={<SiteList />} />
          <Route path="/sites/:siteId" element={<SiteDetail />} />
          <Route path="/sites/:siteId/pages/:pageId" element={<PageEditor />} />
          <Route path="/templates" element={<TemplateGallery />} />
        </Routes>
      </main>
    </div>
  );
}
