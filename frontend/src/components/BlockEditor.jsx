const blockTypes = [
  { value: "heading", label: "Heading" },
  { value: "text", label: "Text" },
  { value: "image", label: "Image" },
  { value: "button", label: "Button" },
];

function createBlock(type) {
  switch (type) {
    case "heading":
      return { type, content: "Heading text" };
    case "text":
      return { type, content: "Paragraph text" };
    case "image":
      return { type, src: "https://via.placeholder.com/600x240", alt: "Placeholder image" };
    case "button":
      return { type, content: "Click me", href: "/" };
    default:
      return { type, content: "New block" };
  }
}

function renderBlockPreview(block, index) {
  switch (block.type) {
    case "heading":
      return (
        <div key={index} className="preview-block preview-heading">
          <h3>{block.content}</h3>
        </div>
      );
    case "text":
      return (
        <div key={index} className="preview-block preview-text">
          <p>{block.content}</p>
        </div>
      );
    case "image":
      return (
        <div key={index} className="preview-block preview-image">
          <img src={block.src || "https://via.placeholder.com/600x240"} alt={block.alt || "Image block"} />
        </div>
      );
    case "button":
      return (
        <div key={index} className="preview-block preview-button">
          <a href={block.href || "#"}>{block.content}</a>
        </div>
      );
    default:
      return (
        <div key={index} className="preview-block preview-default">
          {block.content || "Unknown block"}
        </div>
      );
  }
}

export default function BlockEditor({ blocks, onChange }) {
  const handleAdd = (type) => {
    onChange([...blocks, createBlock(type)]);
  };

  const handleDelete = (index) => {
    onChange(blocks.filter((_, idx) => idx !== index));
  };

  const moveBlock = (index, direction) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= blocks.length) {
      return;
    }
    const updated = [...blocks];
    const item = updated[index];
    updated[index] = updated[nextIndex];
    updated[nextIndex] = item;
    onChange(updated);
  };

  const setBlockValue = (index, key, value) => {
    const updated = [...blocks];
    updated[index] = { ...updated[index], [key]: value };
    onChange(updated);
  };

  return (
    <div>
      {blocks.length === 0 ? (
        <div className="panel">
          <p>No blocks yet. Rendered page content will appear here once blocks are added.</p>
        </div>
      ) : (
        <>
          <div className="block-list">
            {blocks.map((block, index) => (
              <section key={index} className="block-card">
                <div className="block-header">
                  <strong>{block.type.toUpperCase()}</strong>
                  <div className="block-actions">
                    <button type="button" onClick={() => moveBlock(index, -1)} disabled={index === 0}>
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => moveBlock(index, 1)}
                      disabled={index === blocks.length - 1}
                    >
                      ↓
                    </button>
                    <button type="button" onClick={() => handleDelete(index)} className="danger">
                      Delete
                    </button>
                  </div>
                </div>

                {block.type === "heading" && (
                  <label>
                    Heading text
                    <input
                      value={block.content || ""}
                      onChange={(e) => setBlockValue(index, "content", e.target.value)}
                    />
                  </label>
                )}

                {block.type === "text" && (
                  <label>
                    Paragraph text
                    <textarea
                      value={block.content || ""}
                      onChange={(e) => setBlockValue(index, "content", e.target.value)}
                    />
                  </label>
                )}

                {block.type === "image" && (
                  <>
                    <label>
                      Image URL
                      <input
                        value={block.src || ""}
                        onChange={(e) => setBlockValue(index, "src", e.target.value)}
                      />
                    </label>
                    <label>
                      Alt text
                      <input
                        value={block.alt || ""}
                        onChange={(e) => setBlockValue(index, "alt", e.target.value)}
                      />
                    </label>
                  </>
                )}

                {block.type === "button" && (
                  <>
                    <label>
                      Button text
                      <input
                        value={block.content || ""}
                        onChange={(e) => setBlockValue(index, "content", e.target.value)}
                      />
                    </label>
                    <label>
                      URL
                      <input
                        value={block.href || ""}
                        onChange={(e) => setBlockValue(index, "href", e.target.value)}
                      />
                    </label>
                  </>
                )}
              </section>
            ))}
          </div>

          <section className="preview-panel">
            <h3>Page preview</h3>
            <div className="preview-list">
              {blocks.map((block, index) => renderBlockPreview(block, index))}
            </div>
          </section>
        </>
      )}

      <div className="toolbar bottom-toolbar">
        <span>Add block:</span>
        {blockTypes.map((blockType) => (
          <button
            type="button"
            key={blockType.value}
            onClick={() => handleAdd(blockType.value)}
          >
            {blockType.label}
          </button>
        ))}
      </div>
    </div>
  );
}
