import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deletePage, getPage, updatePage } from "../api.js";
import BlockEditor from "../components/BlockEditor.jsx";

export default function PageEditor() {
  const { pageId, siteId } = useParams();
  const [page, setPage] = useState(null);
  const [title, setTitle] = useState("");
  const [path, setPath] = useState("");
  const [blocks, setBlocks] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getPage(pageId)
      .then((data) => {
        setPage(data);
        setTitle(data.title);
        setPath(data.path || "");
        setBlocks(data.blocks || []);
      })
      .catch((err) => setError(err.message));
  }, [pageId]);

  const handleSave = async () => {
    setError(null);
    try {
      await updatePage(pageId, { title, path, blocks });
      navigate(`/sites/${siteId}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this page?")) return;
    try {
      await deletePage(pageId);
      navigate(`/sites/${siteId}`);
    } catch (err) {
      setError(err.message);
    }
  };

  if (!page) {
    return <div className="panel">Loading page…</div>;
  }

  return (
    <div>
      <section className="panel">
        <h2>Edit page</h2>
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>
          Path
          <input value={path} onChange={(e) => setPath(e.target.value)} placeholder="/home" />
        </label>
      </section>

      <section className="panel">
        <BlockEditor blocks={blocks} onChange={setBlocks} />
      </section>

      {error && <div className="error">{error}</div>}

      <section className="button-row">
        <button onClick={handleSave}>Save page</button>
        <button className="danger" onClick={handleDelete}>Delete page</button>
      </section>
    </div>
  );
}
