import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BASE_URL, createPage, getPagesForSite, getSites, updateSite } from "../api.js";

export default function SiteDetail() {
  const { siteId } = useParams();
  const [site, setSite] = useState(null);
  const [pages, setPages] = useState([]);
  const [title, setTitle] = useState("");
  const [path, setPath] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getSites()
      .then((sites) => {
        const current = sites.find((item) => item.id === Number(siteId));
        if (!current) {
          setError("Site not found");
          return;
        }
        setSite(current);
        setDescription(current.description || "");
      })
      .catch((err) => setError(err.message));
    getPagesForSite(siteId).then(setPages).catch((err) => setError(err.message));
  }, [siteId]);

  const refresh = () => {
    getPagesForSite(siteId).then(setPages).catch((err) => setError(err.message));
  };

  const handleCreatePage = async (event) => {
    event.preventDefault();
    setError(null);
    try {
      const page = await createPage(siteId, {
        title: title || "Untitled page",
        path: path || "/page",
        blocks: [],
      });
      navigate(`/sites/${siteId}/pages/${page.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSiteSave = async () => {
    setError(null);
    try {
      await updateSite(siteId, { description });
      setSite({ ...site, description });
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) {
    return <div className="panel error">{error}</div>;
  }

  if (!site) {
    return <div className="panel">Loading site…</div>;
  }

  return (
    <div>
      <section className="panel">
        <h2>{site.name}</h2>
        <label>
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <button onClick={handleSiteSave}>Save site</button>
          <a
            href={`${BASE_URL}/sites/${siteId}/render`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              border: "none", borderRadius: "999px", padding: "0.85rem 1.25rem",
              color: "#0f172a", background: "#60a5fa", textDecoration: "none",
              fontWeight: 600, fontSize: "inherit",
            }}
          >
            View Published Site
          </a>
        </div>
      </section>

      <section className="panel">
        <h3>Pages</h3>
        <form className="form-grid" onSubmit={handleCreatePage}>
          <label>
            Page title
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label>
            Page path
            <input value={path} onChange={(e) => setPath(e.target.value)} placeholder="/home" />
          </label>
          <button type="submit">Create page</button>
        </form>

        {pages.length === 0 ? (
          <p>No pages yet. Add a page above.</p>
        ) : (
          <ul className="list">
            {pages.map((page) => (
              <li key={page.id} className="list-item">
                <Link to={`/sites/${siteId}/pages/${page.id}`}>{page.title}</Link>
                <span>{page.path || "No path"}</span>
                <a
                  href={`${BASE_URL}/sites/${siteId}/pages/${page.id}/render`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "0.85rem" }}
                >
                  Preview
                </a>
              </li>
            ))}
          </ul>
        )}
        {error && <div className="error">{error}</div>}
      </section>

      <section className="panel">
        <button onClick={refresh}>Refresh pages</button>
      </section>
    </div>
  );
}
