import { FiArrowDown, FiArrowUp, FiPlus, FiTrash2 } from "react-icons/fi";
import { TECH_ICONS } from "../../data/portfolioStore";
import { moveAt, removeAt, updateAt } from "./listHelpers";

export function AboutEditor({ about, onChange }) {
  const setField = (key, val) => onChange({ ...about, [key]: val });

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <h2>About Section</h2>
        </div>
        <div className="adm-grid">
          <div className="adm-field">
            <label>Section Title</label>
            <input
              type="text"
              value={about.title}
              onChange={(e) => setField("title", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Checklist Heading</label>
            <input
              type="text"
              value={about.checklistHeading}
              onChange={(e) => setField("checklistHeading", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Code Snippet Filename</label>
            <input
              type="text"
              value={about.codeFilename}
              onChange={(e) => setField("codeFilename", e.target.value)}
            />
          </div>
          <div className="adm-field full">
            <label>Code Snippet</label>
            <textarea
              className="mono"
              rows={6}
              value={about.codeSnippet}
              onChange={(e) => setField("codeSnippet", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Bio Paragraphs</h2>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() => setField("paragraphs", [...about.paragraphs, ""])}
          >
            <FiPlus /> Add Paragraph
          </button>
        </div>
        {about.paragraphs.map((p, idx) => (
          <div className="adm-row" key={idx} style={{ alignItems: "flex-start" }}>
            <textarea
              rows={3}
              value={p}
              onChange={(e) =>
                setField("paragraphs", updateAt(about.paragraphs, idx, e.target.value))
              }
              style={{ flex: 1, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 7, font: "inherit" }}
            />
            <button
              type="button"
              className="adm-btn sm danger"
              onClick={() => setField("paragraphs", removeAt(about.paragraphs, idx))}
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Backend Checklist Items</h2>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() => setField("checklistItems", [...about.checklistItems, ""])}
          >
            <FiPlus /> Add Item
          </button>
        </div>
        {about.checklistItems.map((item, idx) => (
          <div className="adm-row" key={idx}>
            <input
              type="text"
              value={item}
              onChange={(e) =>
                setField("checklistItems", updateAt(about.checklistItems, idx, e.target.value))
              }
              style={{ flex: 1, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
            />
            <button
              type="button"
              className="adm-btn sm"
              onClick={() => setField("checklistItems", moveAt(about.checklistItems, idx, -1))}
            >
              <FiArrowUp />
            </button>
            <button
              type="button"
              className="adm-btn sm"
              onClick={() => setField("checklistItems", moveAt(about.checklistItems, idx, 1))}
            >
              <FiArrowDown />
            </button>
            <button
              type="button"
              className="adm-btn sm danger"
              onClick={() => setField("checklistItems", removeAt(about.checklistItems, idx))}
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export function SkillsEditor({ skills, onChange }) {
  const setField = (key, val) => onChange({ ...skills, [key]: val });
  const iconOptions = Object.entries(TECH_ICONS);

  const updateCategory = (idx, nextCat) =>
    setField("categories", updateAt(skills.categories, idx, nextCat));

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Skills Section</h2>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() =>
              setField("categories", [
                ...skills.categories,
                { name: "New Category", learning: false, items: [] },
              ])
            }
          >
            <FiPlus /> Add Category
          </button>
        </div>
        <div className="adm-field">
          <label>Section Title</label>
          <input
            type="text"
            value={skills.title}
            onChange={(e) => setField("title", e.target.value)}
          />
        </div>
      </div>

      {skills.categories.map((cat, catIdx) => (
        <div className="adm-card" key={catIdx}>
          <div className="adm-card-head">
            <h3>{cat.name || "Untitled Category"}</h3>
            <div className="adm-row">
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => setField("categories", moveAt(skills.categories, catIdx, -1))}
              >
                <FiArrowUp />
              </button>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => setField("categories", moveAt(skills.categories, catIdx, 1))}
              >
                <FiArrowDown />
              </button>
              <button
                type="button"
                className="adm-btn sm danger"
                onClick={() => setField("categories", removeAt(skills.categories, catIdx))}
              >
                <FiTrash2 /> Remove
              </button>
            </div>
          </div>

          <div className="adm-grid">
            <div className="adm-field">
              <label>Category Name</label>
              <input
                type="text"
                value={cat.name}
                onChange={(e) => updateCategory(catIdx, { ...cat, name: e.target.value })}
              />
            </div>
            <div className="adm-field" style={{ justifyContent: "flex-end" }}>
              <label className="adm-check" style={{ textTransform: "none", fontSize: 13 }}>
                <input
                  type="checkbox"
                  checked={Boolean(cat.learning)}
                  onChange={(e) => updateCategory(catIdx, { ...cat, learning: e.target.checked })}
                />
                Dashed &ldquo;Learning&rdquo; chip style
              </label>
            </div>
          </div>

          <div className="adm-subcard">
            <div className="adm-row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>Skill Chips</strong>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() =>
                  updateCategory(catIdx, {
                    ...cat,
                    items: [...cat.items, { label: "New Skill", icon: "", glyph: "" }],
                  })
                }
              >
                <FiPlus /> Add Chip
              </button>
            </div>

            {cat.items.map((item, itemIdx) => (
              <div className="adm-row" key={itemIdx} style={{ flexWrap: "wrap" }}>
                <input
                  type="text"
                  value={item.label}
                  placeholder="Skill name"
                  onChange={(e) =>
                    updateCategory(catIdx, {
                      ...cat,
                      items: updateAt(cat.items, itemIdx, { ...item, label: e.target.value }),
                    })
                  }
                  style={{ flex: "1 1 160px", padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                />
                <select
                  value={item.icon || ""}
                  onChange={(e) =>
                    updateCategory(catIdx, {
                      ...cat,
                      items: updateAt(cat.items, itemIdx, { ...item, icon: e.target.value }),
                    })
                  }
                  style={{ flex: "0 1 160px", padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                >
                  <option value="">No icon</option>
                  {iconOptions.map(([k, { label }]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={item.glyph || ""}
                  placeholder="Glyph (optional)"
                  onChange={(e) =>
                    updateCategory(catIdx, {
                      ...cat,
                      items: updateAt(cat.items, itemIdx, { ...item, glyph: e.target.value }),
                    })
                  }
                  style={{ width: 110, padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                />
                <button
                  type="button"
                  className="adm-btn sm danger"
                  onClick={() =>
                    updateCategory(catIdx, { ...cat, items: removeAt(cat.items, itemIdx) })
                  }
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
