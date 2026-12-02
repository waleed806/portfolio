import { useEffect, useState } from "react";
import {
  FiCheck,
  FiExternalLink,
  FiFolder,
  FiGlobe,
  FiInbox,
  FiLayers,
  FiLock,
  FiLogOut,
  FiMail,
  FiRotateCcw,
  FiSave,
  FiTrash2,
  FiUser,
  FiZap,
} from "react-icons/fi";
import {
  clearAdminToken,
  deleteMessage,
  fetchMessages,
  fetchPortfolioFromApi,
  getAdminToken,
  loadPortfolioData,
  loginAdmin,
  logoutAdmin,
  markMessageRead,
  resetPortfolioOnApi,
  savePortfolioToApi,
} from "../data/portfolioStore";
import { AboutEditor, SkillsEditor } from "./editors/AboutAndSkillsEditor";
import { ContactEditor, ProjectsEditor } from "./editors/ProjectsAndContactEditor";
import { HeroEditor, SiteEditor } from "./editors/SiteAndHeroEditor";
import "./admin.css";

const TABS = [
  { id: "site", label: "Site & Nav", icon: FiGlobe },
  { id: "hero", label: "Hero", icon: FiZap },
  { id: "about", label: "About", icon: FiUser },
  { id: "skills", label: "Skills", icon: FiLayers },
  { id: "projects", label: "Projects", icon: FiFolder },
  { id: "contact", label: "Contact", icon: FiMail },
  { id: "messages", label: "Messages", icon: FiInbox },
];

export default function AdminPanel({ onNavigateHome }) {
  const [token, setToken] = useState(() => getAdminToken());

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState("site");
  const [draft, setDraft] = useState(() => loadPortfolioData());
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [messages, setMessages] = useState([]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);

  const loadMessages = () => {
    if (!token) return;
    setLoadingMsgs(true);
    fetchMessages()
      .then((list) => setMessages(list))
      .catch((err) => setErrorMsg(err.message || "Failed to load messages."))
      .finally(() => setLoadingMsgs(false));
  };

  useEffect(() => {
    if (!token) return;
    fetchPortfolioFromApi()
      .then((remote) => {
        setDraft(remote);
        setDirty(false);
      })
      .catch(() => {});
  }, [token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await loginAdmin(email, password);
      setToken(res.token);
      setPassword("");
    } catch (err) {
      setLoginError(err.message || "Login failed.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setToken("");
  };

  const updateSection = (sectionKey, value) => {
    setDraft((prev) => ({ ...prev, [sectionKey]: value }));
    setDirty(true);
    setMessage("");
    setErrorMsg("");
  };

  const handleSave = async () => {
    setSaving(true);
    setErrorMsg("");
    setMessage("");
    try {
      const saved = await savePortfolioToApi(draft);
      setDraft(saved);
      setMessage("Saved successfully.");
      setDirty(false);
    } catch (err) {
      if (err.status === 401) {
        clearAdminToken();
        setToken("");
      } else {
        setErrorMsg(err.message || "Failed to save changes.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset all portfolio content back to defaults?")) return;
    setErrorMsg("");
    try {
      const fresh = await resetPortfolioOnApi();
      setDraft(fresh);
      setMessage("Reset to defaults.");
      setDirty(false);
    } catch (err) {
      setErrorMsg(err.message || "Failed to reset.");
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await markMessageRead(id);
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, read: true } : m)));
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleDeleteMsg = async (id) => {
    try {
      await deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  if (!token) {
    return (
      <div
        className="adm-wrap"
        style={{ display: "grid", gridTemplateColumns: "1fr", placeItems: "center", padding: 24 }}
      >
        <div className="adm-card" style={{ width: "100%", maxWidth: 420 }}>
          <div className="adm-card-head">
            <h2 style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <FiLock /> Portfolio Admin Login
            </h2>
          </div>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="adm-field">
              <label>Admin Email</label>
              <input
                type="email"
                required
                value={email}
                placeholder="Enter admin email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Password</label>
              <input
                type="password"
                required
                value={password}
                placeholder="Enter admin password"
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  border: "1px solid var(--line)",
                  borderRadius: 7,
                  font: "inherit",
                }}
              />
            </div>
            {loginError && (
              <p style={{ margin: 0, color: "var(--danger)", fontSize: 13 }}>{loginError}</p>
            )}
            <button type="submit" className="adm-btn primary" disabled={loggingIn}>
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12, display: "flex", justifyContent: "flex-end" }}>
            <a
              href="/"
              className="adm-btn sm"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome();
                }
              }}
            >
              <FiExternalLink /> View Portfolio
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="adm-wrap">
      <aside className="adm-side">
        <div className="adm-brand">
          <strong>Portfolio Admin</strong>
          <span>Content Manager (A–Z)</span>
        </div>

        <nav className="adm-nav" aria-label="Admin sections">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={tab === id ? "active" : ""}
              onClick={() => {
                setTab(id);
                if (id === "messages" && token) loadMessages();
              }}
            >
              <Icon />
              {label}
            </button>
          ))}
        </nav>

        <div className="adm-side-foot">
          <a
            href="/"
            className="adm-btn"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
          >
            <FiExternalLink /> View Portfolio
          </a>
          <button type="button" className="adm-btn danger" onClick={handleReset}>
            <FiRotateCcw /> Reset Defaults
          </button>
          <button type="button" className="adm-btn" onClick={handleLogout}>
            <FiLogOut /> Log Out
          </button>
        </div>
      </aside>

      <main className="adm-main">
        <header className="adm-top">
          <div className="adm-top-title">
            <h1>{TABS.find((t) => t.id === tab)?.label}</h1>
            <span className={`adm-badge ${dirty ? "dirty" : "saved"}`}>
              {dirty ? "Unsaved changes" : "Synced"}
            </span>
            {message && <span className="adm-toast">{message}</span>}
            {errorMsg && (
              <span style={{ fontSize: 13, color: "var(--danger)", fontWeight: 500 }}>
                {errorMsg}
              </span>
            )}
          </div>

          <div className="adm-actions">
            <button
              type="button"
              className="adm-btn primary"
              onClick={handleSave}
              disabled={saving}
            >
              <FiSave /> {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </header>

        <div className="adm-content">
          {tab === "site" && (
            <SiteEditor site={draft.site} onChange={(v) => updateSection("site", v)} />
          )}
          {tab === "hero" && (
            <HeroEditor hero={draft.hero} onChange={(v) => updateSection("hero", v)} />
          )}
          {tab === "about" && (
            <AboutEditor about={draft.about} onChange={(v) => updateSection("about", v)} />
          )}
          {tab === "skills" && (
            <SkillsEditor skills={draft.skills} onChange={(v) => updateSection("skills", v)} />
          )}
          {tab === "projects" && (
            <ProjectsEditor
              projects={draft.projects}
              onChange={(v) => updateSection("projects", v)}
            />
          )}
          {tab === "contact" && (
            <ContactEditor
              contact={draft.contact}
              onChange={(v) => updateSection("contact", v)}
            />
          )}
          {tab === "messages" && (
            <div className="adm-card">
              <div className="adm-card-head">
                <h2>Contact Form Messages</h2>
              </div>
              {loadingMsgs ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div className="adm-skl" style={{ height: 76 }} />
                  <div className="adm-skl" style={{ height: 76 }} />
                </div>
              ) : messages.length === 0 ? (
                <p style={{ margin: 0, color: "var(--mute)" }}>No messages yet.</p>
              ) : (
                messages.map((m) => (
                  <div className="adm-subcard" key={m._id}>
                    <div className="adm-row" style={{ justifyContent: "space-between" }}>
                      <div>
                        <strong>{m.name}</strong>{" "}
                        <span style={{ color: "var(--mute)" }}>({m.email})</span>
                      </div>
                      <div className="adm-row">
                        {!m.read && (
                          <button
                            type="button"
                            className="adm-btn sm"
                            onClick={() => handleMarkRead(m._id)}
                          >
                            <FiCheck /> Mark Read
                          </button>
                        )}
                        <button
                          type="button"
                          className="adm-btn sm danger"
                          onClick={() => handleDeleteMsg(m._id)}
                        >
                          <FiTrash2 /> Delete
                        </button>
                      </div>
                    </div>
                    <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{m.message}</p>
                    <small style={{ color: "var(--mute)" }}>
                      {new Date(m.createdAt).toLocaleString()} {m.read ? "• Read" : "• Unread"}
                    </small>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
