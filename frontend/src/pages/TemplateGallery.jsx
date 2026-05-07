import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPage, getSites } from "../api.js";

const templates = [
  {
    id: "homepage",
    title: "Homepage",
    blocks: [
      { type: "heading", content: "Welcome to your site" },
      { type: "text", content: "Use the editor to build your page with headings, text, images, and buttons." },
      { type: "button", content: "Get started", href: "/contact" },
    ],
  },
  {
    id: "feature-list",
    title: "Feature page",
    blocks: [
      { type: "heading", content: "Features" },
      { type: "text", content: "Manage multiple page sections using reusable blocks." },
      { type: "button", content: "Explore features", href: "/features" },
    ],
  },
];

export default function TemplateGallery() {
  const [sites, setSites] = useState([]);
  const [selectedSiteId, setSelectedSiteId] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getSites().then((data) => {
      setSites(data);
      if (data.length > 0) {
        setSelectedSiteId(String(data[0].id));
      }
    }).catch((err) => setError(err.message));
  }, []);

  const handleCreateTemplate = async (template) => {
    if (!selectedSiteId) {
      setError("Select a site first.");
      return;
    }
    setError(null);
    try {
      const page = await createPage(selectedSiteId, {
        title: template.title,
        path: `/${template.id}`,
        blocks: template.blocks,
      });
      navigate(`/sites/${selectedSiteId}/pages/${page.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <section className="panel">
        <h2>Template gallery</h2>
        <label>
          Create page in site
          <select value={selectedSiteId} onChange={(event) => setSelectedSiteId(event.target.value)}>
            <option value="">Select a site</option>
            {sites.map((site) => (
              <option key={site.id} value={site.id}>{site.name}</option>
            ))}
          </select>
        </label>
      </section>

      <section className="grid-list">
        {templates.map((template) => (
          <article key={template.id} className="card">
            <h3>{template.title}</h3>
            <p>{template.blocks.map((block) => block.type).join(", ")}</p>
            <button onClick={() => handleCreateTemplate(template)}>Create from template</button>
          </article>
        ))}
      </section>

      {error && <div className="error">{error}</div>}
    </div>
  );
}
