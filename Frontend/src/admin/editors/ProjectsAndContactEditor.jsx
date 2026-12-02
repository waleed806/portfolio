import { FiArrowDown, FiArrowUp, FiPlus, FiTrash2 } from "react-icons/fi";
import { CONTACT_ICONS, TECH_ICONS } from "../../data/portfolioStore";
import { moveAt, removeAt, updateAt } from "./listHelpers";

const EMPTY_PROJECT = {
  kind: "Web app",
  title: "New Project",
  text: "",
  points: [""],
  chips: [],
  github: "",
  preview: "",
  layers: [{ name: "Stack", detail: "" }],
};

export function ProjectsEditor({ projects, onChange }) {
  const setField = (key, val) => onChange({ ...projects, [key]: val });
  const updateProject = (idx, nextProj) =>
    setField("items", updateAt(projects.items, idx, nextProj));
  const techOptions = Object.entries(TECH_ICONS);

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Projects Section</h2>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() =>
              setField("items", [...projects.items, structuredClone(EMPTY_PROJECT)])
            }
          >
            <FiPlus /> Add Project
          </button>
        </div>
        <div className="adm-field">
          <label>Section Title</label>
          <input
            type="text"
            value={projects.title}
            onChange={(e) => setField("title", e.target.value)}
          />
        </div>
      </div>

      {projects.items.map((p, pIdx) => (
        <div className="adm-card" key={pIdx}>
          <div className="adm-card-head">
            <h3>{p.title || "Untitled Project"}</h3>
            <div className="adm-row">
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => setField("items", moveAt(projects.items, pIdx, -1))}
              >
                <FiArrowUp />
              </button>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => setField("items", moveAt(projects.items, pIdx, 1))}
              >
                <FiArrowDown />
              </button>
              <button
                type="button"
                className="adm-btn sm danger"
                onClick={() => setField("items", removeAt(projects.items, pIdx))}
              >
                <FiTrash2 /> Delete
              </button>
            </div>
          </div>

          <div className="adm-grid">
            <div className="adm-field">
              <label>Project Kind / Tag</label>
              <input
                type="text"
                value={p.kind}
                onChange={(e) => updateProject(pIdx, { ...p, kind: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Project Title</label>
              <input
                type="text"
                value={p.title}
                onChange={(e) => updateProject(pIdx, { ...p, title: e.target.value })}
              />
            </div>
            <div className="adm-field full">
              <label>Summary Description</label>
              <textarea
                value={p.text}
                onChange={(e) => updateProject(pIdx, { ...p, text: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>GitHub URL (optional)</label>
              <input
                type="url"
                value={p.github}
                placeholder="https://github.com/..."
                onChange={(e) => updateProject(pIdx, { ...p, github: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Live Preview URL (optional)</label>
              <input
                type="url"
                value={p.preview}
                placeholder="https://..."
                onChange={(e) => updateProject(pIdx, { ...p, preview: e.target.value })}
              />
            </div>
          </div>

          <div className="adm-subcard">
            <div className="adm-row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>Key Bullet Points</strong>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => updateProject(pIdx, { ...p, points: [...p.points, ""] })}
              >
                <FiPlus /> Add Point
              </button>
            </div>
            {p.points.map((pt, ptIdx) => (
              <div className="adm-row" key={ptIdx}>
                <input
                  type="text"
                  value={pt}
                  onChange={(e) =>
                    updateProject(pIdx, {
                      ...p,
                      points: updateAt(p.points, ptIdx, e.target.value),
                    })
                  }
                  style={{ flex: 1, padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                />
                <button
                  type="button"
                  className="adm-btn sm danger"
                  onClick={() =>
                    updateProject(pIdx, { ...p, points: removeAt(p.points, ptIdx) })
                  }
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>

          <div className="adm-subcard">
            <div className="adm-row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>Tech Chips</strong>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() =>
                  updateProject(pIdx, {
                    ...p,
                    chips: [...p.chips, { label: "Tech", icon: "", glyph: "" }],
                  })
                }
              >
                <FiPlus /> Add Chip
              </button>
            </div>
            {p.chips.map((chip, cIdx) => (
              <div className="adm-row" key={cIdx} style={{ flexWrap: "wrap" }}>
                <input
                  type="text"
                  value={chip.label}
                  placeholder="Label"
                  onChange={(e) =>
                    updateProject(pIdx, {
                      ...p,
                      chips: updateAt(p.chips, cIdx, { ...chip, label: e.target.value }),
                    })
                  }
                  style={{ flex: "1 1 150px", padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                />
                <select
                  value={chip.icon || ""}
                  onChange={(e) =>
                    updateProject(pIdx, {
                      ...p,
                      chips: updateAt(p.chips, cIdx, { ...chip, icon: e.target.value }),
                    })
                  }
                  style={{ flex: "0 1 150px", padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                >
                  <option value="">No icon</option>
                  {techOptions.map(([k, { label }]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="adm-btn sm danger"
                  onClick={() =>
                    updateProject(pIdx, { ...p, chips: removeAt(p.chips, cIdx) })
                  }
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>

          <div className="adm-subcard">
            <div className="adm-row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>Structure Layers</strong>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() =>
                  updateProject(pIdx, {
                    ...p,
                    layers: [...p.layers, { name: "Layer", detail: "" }],
                  })
                }
              >
                <FiPlus /> Add Layer
              </button>
            </div>
            {p.layers.map((layer, lIdx) => (
              <div className="adm-row" key={lIdx} style={{ flexWrap: "wrap" }}>
                <input
                  type="text"
                  value={layer.name}
                  placeholder="Layer (e.g. API)"
                  onChange={(e) =>
                    updateProject(pIdx, {
                      ...p,
                      layers: updateAt(p.layers, lIdx, { ...layer, name: e.target.value }),
                    })
                  }
                  style={{ width: 140, padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                />
                <input
                  type="text"
                  value={layer.detail}
                  placeholder="Technologies / details"
                  onChange={(e) =>
                    updateProject(pIdx, {
                      ...p,
                      layers: updateAt(p.layers, lIdx, { ...layer, detail: e.target.value }),
                    })
                  }
                  style={{ flex: 1, padding: "7px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
                />
                <button
                  type="button"
                  className="adm-btn sm danger"
                  onClick={() =>
                    updateProject(pIdx, { ...p, layers: removeAt(p.layers, lIdx) })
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

export function ContactEditor({ contact, onChange }) {
  const setField = (key, val) => onChange({ ...contact, [key]: val });
  const iconOptions = Object.entries(CONTACT_ICONS);

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Contact Section & Form</h2>
        </div>
        <div className="adm-grid">
          <div className="adm-field">
            <label>Section Title</label>
            <input
              type="text"
              value={contact.title}
              onChange={(e) => setField("title", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Lead Subtitle</label>
            <input
              type="text"
              value={contact.lead}
              onChange={(e) => setField("lead", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Form Destination Email</label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setField("email", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Submit Button Label</label>
            <input
              type="text"
              value={contact.submitLabel}
              onChange={(e) => setField("submitLabel", e.target.value)}
            />
          </div>
          <div className="adm-field full">
            <label>Form Status Message</label>
            <input
              type="text"
              value={contact.statusMessage}
              onChange={(e) => setField("statusMessage", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Contact Links</h2>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() =>
              setField("links", [
                ...contact.links,
                { icon: "link", label: "Website", value: "", href: "https://", ext: true },
              ])
            }
          >
            <FiPlus /> Add Link
          </button>
        </div>
        {contact.links.map((item, idx) => (
          <div className="adm-subcard" key={idx}>
            <div className="adm-row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>{item.label || "Contact Link"}</strong>
              <div className="adm-row">
                <button
                  type="button"
                  className="adm-btn sm"
                  onClick={() => setField("links", moveAt(contact.links, idx, -1))}
                >
                  <FiArrowUp />
                </button>
                <button
                  type="button"
                  className="adm-btn sm"
                  onClick={() => setField("links", moveAt(contact.links, idx, 1))}
                >
                  <FiArrowDown />
                </button>
                <button
                  type="button"
                  className="adm-btn sm danger"
                  onClick={() => setField("links", removeAt(contact.links, idx))}
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>

            <div className="adm-grid">
              <div className="adm-field">
                <label>Icon</label>
                <select
                  value={item.icon}
                  onChange={(e) =>
                    setField("links", updateAt(contact.links, idx, { ...item, icon: e.target.value }))
                  }
                >
                  {iconOptions.map(([k, { label }]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="adm-field">
                <label>Label</label>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) =>
                    setField("links", updateAt(contact.links, idx, { ...item, label: e.target.value }))
                  }
                />
              </div>
              <div className="adm-field">
                <label>Display Value</label>
                <input
                  type="text"
                  value={item.value}
                  onChange={(e) =>
                    setField("links", updateAt(contact.links, idx, { ...item, value: e.target.value }))
                  }
                />
              </div>
              <div className="adm-field">
                <label>Target URL / href</label>
                <input
                  type="text"
                  value={item.href}
                  onChange={(e) =>
                    setField("links", updateAt(contact.links, idx, { ...item, href: e.target.value }))
                  }
                />
              </div>
            </div>
            <label className="adm-check">
              <input
                type="checkbox"
                checked={Boolean(item.ext)}
                onChange={(e) =>
                  setField("links", updateAt(contact.links, idx, { ...item, ext: e.target.checked }))
                }
              />
              Open in new tab (external link)
            </label>
          </div>
        ))}
      </div>
    </>
  );
}
