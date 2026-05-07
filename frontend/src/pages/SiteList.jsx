import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createSite, deleteSite, getSites } from "../api.js";

export default function SiteList() {
  const [sites, setSites] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    getSites().then(setSites).catch((err) => setError(err.message));
  }, []);

  const reload = () => getSites().then(setSites).catch((err) => setError(err.message));

  const handleCreate = async (event) => {
    event.preventDefault();
    setError(null);
    try {
      await createSite({ name, description });
      setName("");
      setDescription("");
      reload();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (siteId) => {
    if (!window.confirm("Delete this site?")) return;
    try {
      await deleteSite(siteId);
      reload();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <section className="panel">
        <h2>Sites</h2>
        <form className="form-grid" onSubmit={handleCreate}>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Description
            <input value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <button type="submit">Create site</button>
        </form>
        {error && <div className="error">{error}</div>}
      </section>

      <section className="panel">
        <h3>Existing sites</h3>
        {sites.length === 0 ? (
          <p>No sites yet. Create one above.</p>
        ) : (
          <div className="grid-list">
            {sites.map((site) => (
              <article key={site.id} className="card">
                <h4>{site.name}</h4>
                <p>{site.description || "No description."}</p>
                <div className="card-actions">
                  <Link to={`/sites/${site.id}`}>Open</Link>
                  <button onClick={() => handleDelete(site.id)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
