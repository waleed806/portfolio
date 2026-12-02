import { FiArrowDown, FiArrowUp, FiPlus, FiTrash2, FiUpload } from "react-icons/fi";
import { TECH_ICONS } from "../../data/portfolioStore";
import { moveAt, readFileAsDataUrl, removeAt, updateAt } from "./listHelpers";

export function SiteEditor({ site, onChange }) {
  const setField = (key, val) => onChange({ ...site, [key]: val });

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Brand & Footer</h2>
        </div>
        <div className="adm-grid">
          <div className="adm-field">
            <label>Navbar Brand Name</label>
            <input
              type="text"
              value={site.brandName}
              onChange={(e) => setField("brandName", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Footer Text</label>
            <input
              type="text"
              value={site.footerText}
              onChange={(e) => setField("footerText", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Resume Button Label</label>
            <input
              type="text"
              value={site.resumeLabel}
              onChange={(e) => setField("resumeLabel", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Resume URL or PDF Upload</label>
            <div className="adm-row">
              <input
                type="text"
                value={site.resumeUrl}
                onChange={(e) => setField("resumeUrl", e.target.value)}
                placeholder="/Waleed_Ahmad_Sofi_Resume.pdf"
              />
              <label className="adm-btn sm" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
                <FiUpload /> Upload
                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  hidden
                  onChange={(e) =>
                    readFileAsDataUrl(e.target.files?.[0], (url) => setField("resumeUrl", url))
                  }
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Navigation Links</h2>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() =>
              setField("navLinks", [...site.navLinks, { label: "New Link", href: "#" }])
            }
          >
            <FiPlus /> Add Link
          </button>
        </div>
        {site.navLinks.map((link, idx) => (
          <div className="adm-row" key={idx}>
            <input
              type="text"
              value={link.label}
              placeholder="Label"
              onChange={(e) =>
                setField("navLinks", updateAt(site.navLinks, idx, { ...link, label: e.target.value }))
              }
              style={{ flex: 1, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
            />
            <input
              type="text"
              value={link.href}
              placeholder="#section"
              onChange={(e) =>
                setField("navLinks", updateAt(site.navLinks, idx, { ...link, href: e.target.value }))
              }
              style={{ flex: 1, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
            />
            <button
              type="button"
              className="adm-btn sm"
              onClick={() => setField("navLinks", moveAt(site.navLinks, idx, -1))}
              title="Move up"
            >
              <FiArrowUp />
            </button>
            <button
              type="button"
              className="adm-btn sm"
              onClick={() => setField("navLinks", moveAt(site.navLinks, idx, 1))}
              title="Move down"
            >
              <FiArrowDown />
            </button>
            <button
              type="button"
              className="adm-btn sm danger"
              onClick={() => setField("navLinks", removeAt(site.navLinks, idx))}
              title="Remove"
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export function HeroEditor({ hero, onChange }) {
  const setField = (key, val) => onChange({ ...hero, [key]: val });

  const toggleStackIcon = (key) => {
    const exists = hero.stackIcons.includes(key);
    setField(
      "stackIcons",
      exists ? hero.stackIcons.filter((k) => k !== key) : [...hero.stackIcons, key]
    );
  };

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Hero Headline & Bio</h2>
        </div>
        <div className="adm-grid">
          <div className="adm-field">
            <label>Heading Line 1</label>
            <input
              type="text"
              value={hero.headingLine1}
              onChange={(e) => setField("headingLine1", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Heading Line 2 Prefix</label>
            <input
              type="text"
              value={hero.headingLine2Prefix}
              onChange={(e) => setField("headingLine2Prefix", e.target.value)}
            />
          </div>
          <div className="adm-field full">
            <label>Role / Intro Paragraph</label>
            <textarea
              value={hero.roleText}
              onChange={(e) => setField("roleText", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Primary Button Label</label>
            <input
              type="text"
              value={hero.primaryCtaLabel}
              onChange={(e) => setField("primaryCtaLabel", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Primary Button Link</label>
            <input
              type="text"
              value={hero.primaryCtaHref}
              onChange={(e) => setField("primaryCtaHref", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Secondary Button Label</label>
            <input
              type="text"
              value={hero.secondaryCtaLabel}
              onChange={(e) => setField("secondaryCtaLabel", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Secondary Button Link</label>
            <input
              type="text"
              value={hero.secondaryCtaHref}
              onChange={(e) => setField("secondaryCtaHref", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Rotating Words</h2>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() => setField("rotatingWords", [...hero.rotatingWords, "new word"])}
          >
            <FiPlus /> Add Word
          </button>
        </div>
        {hero.rotatingWords.map((word, idx) => (
          <div className="adm-row" key={idx}>
            <input
              type="text"
              value={word}
              onChange={(e) =>
                setField("rotatingWords", updateAt(hero.rotatingWords, idx, e.target.value))
              }
              style={{ flex: 1, padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 7 }}
            />
            <button
              type="button"
              className="adm-btn sm"
              onClick={() => setField("rotatingWords", moveAt(hero.rotatingWords, idx, -1))}
            >
              <FiArrowUp />
            </button>
            <button
              type="button"
              className="adm-btn sm"
              onClick={() => setField("rotatingWords", moveAt(hero.rotatingWords, idx, 1))}
            >
              <FiArrowDown />
            </button>
            <button
              type="button"
              className="adm-btn sm danger"
              onClick={() => setField("rotatingWords", removeAt(hero.rotatingWords, idx))}
              disabled={hero.rotatingWords.length <= 1}
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Avatar & Hero Code Card</h2>
        </div>
        <div className="adm-grid">
          <div className="adm-field full">
            <label>Avatar Image URL or Upload</label>
            <div className="adm-row">
              {hero.avatarUrl && (
                <img
                  src={hero.avatarUrl}
                  alt={hero.avatarAlt}
                  className="adm-avatar-preview"
                />
              )}
              <input
                type="text"
                value={hero.avatarUrl}
                onChange={(e) => setField("avatarUrl", e.target.value)}
                placeholder="/avatar.jpg or https://..."
              />
              <label className="adm-btn sm" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
                <FiUpload /> Upload Image
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) =>
                    readFileAsDataUrl(e.target.files?.[0], (url) => setField("avatarUrl", url))
                  }
                />
              </label>
            </div>
          </div>
          <div className="adm-field">
            <label>Avatar Alt Text</label>
            <input
              type="text"
              value={hero.avatarAlt}
              onChange={(e) => setField("avatarAlt", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Code Card Filename</label>
            <input
              type="text"
              value={hero.codeFilename}
              onChange={(e) => setField("codeFilename", e.target.value)}
            />
          </div>
          <div className="adm-field full">
            <label>Code Snippet</label>
            <textarea
              className="mono"
              rows={5}
              value={hero.codeSnippet}
              onChange={(e) => setField("codeSnippet", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Stack Icons</h2>
        </div>
        <div className="adm-field">
          <label>Stack Label</label>
          <input
            type="text"
            value={hero.stackLabel}
            onChange={(e) => setField("stackLabel", e.target.value)}
          />
        </div>
        <div className="adm-icon-grid">
          {Object.entries(TECH_ICONS).map(([key, { component: Cmp, color, label }]) => {
            const selected = hero.stackIcons.includes(key);
            return (
              <button
                type="button"
                key={key}
                className={`adm-icon-pill ${selected ? "selected" : ""}`}
                onClick={() => toggleStackIcon(key)}
              >
                <Cmp style={{ color: selected ? "#fff" : color }} />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
