import { memo, useEffect, useRef, useState } from "react";
import { SiGithub } from "react-icons/si";
import {
  CONTACT_ICONS,
  DATA_UPDATED_EVENT,
  TECH_ICONS,
  fetchPortfolioFromApi,
  hasCachedPortfolioData,
  loadPortfolioData,
  submitContactMessage,
} from "./data/portfolioStore";
import "./portfolio.css";

function Icon({ k }) {
  const iconData = TECH_ICONS[k];
  if (!iconData) return null;
  const { component: Cmp, color } = iconData;
  return <Cmp className="ic" style={{ color }} aria-hidden="true" />;
}

const Chips = memo(function Chips({ items, learning }) {
  return (
    <ul className="chips">
      {items.map((item, idx) => (
        <li key={`${item.label}-${idx}`} className={learning ? "l" : undefined}>
          {item.icon && <Icon k={item.icon} />}
          {item.glyph && <i className="gl">{item.glyph}</i>}
          {item.label}
        </li>
      ))}
    </ul>
  );
});

const Reveal = memo(function Reveal({ as: Tag = "section", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window)
  );
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          o.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${className} rv${shown ? " in" : ""}`} {...rest}>
      {children}
    </Tag>
  );
});

const RotatingWord = memo(function RotatingWord({ words }) {
  const list = words && words.length > 0 ? words : ["APIs"];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (list.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % list.length), 2400);
    return () => clearInterval(t);
  }, [list.length]);
  const safeIndex = i % list.length;
  return (
    <span className="rot sw" key={safeIndex}>
      {list[safeIndex]}
    </span>
  );
});

function ContactForm({ submitLabel, statusMessage }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) return f.reportValidity();
    const d = new FormData(f);
    const name = String(d.get("name") || "").trim();
    const senderEmail = String(d.get("email") || "").trim();
    const message = String(d.get("message") || "").trim();

    setSending(true);
    setStatus("");
    try {
      await submitContactMessage({ name, email: senderEmail, message });
      setStatus(statusMessage || "Message sent! Thank you for reaching out.");
      f.reset();
    } catch (err) {
      setStatus(err.message || "Could not send message. Please try again.");
    } finally {
      setSending(false);
    }
  };
  return (
    <form className="cform" onSubmit={onSubmit} noValidate>
      <label>
        Name
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Description
        <textarea name="message" rows={4} required />
      </label>
      <button className="btn p" type="submit" disabled={sending}>
        {sending ? "Sending..." : submitLabel || "Send message"}
      </button>
      <p className="fs" role="status">
        {status}
      </p>
    </form>
  );
}

function PortfolioSkeleton() {
  return (
    <div className="pf" aria-busy="true" aria-label="Loading portfolio">
      <nav>
        <div className="in">
          <div className="skl" style={{ width: 130, height: 22 }} />
          <div style={{ display: "flex", gap: 20 }}>
            <div className="skl" style={{ width: 52, height: 18 }} />
            <div className="skl" style={{ width: 48, height: 18 }} />
            <div className="skl" style={{ width: 64, height: 18 }} />
            <div className="skl" style={{ width: 60, height: 18 }} />
          </div>
        </div>
      </nav>
      <header>
        <section className="hero">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="skl" style={{ width: "75%", height: 52 }} />
            <div className="skl" style={{ width: "55%", height: 52 }} />
            <div className="skl" style={{ width: "90%", height: 22, marginTop: 8 }} />
            <div className="skl" style={{ width: "80%", height: 22 }} />
            <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <div className="skl" style={{ width: 150, height: 44 }} />
              <div className="skl" style={{ width: 130, height: 44 }} />
            </div>
          </div>
          <div className="ph">
            <div className="skl" style={{ width: "100%", aspectRatio: "1", borderRadius: 28 }} />
            <div className="skl" style={{ width: "100%", height: 130, borderRadius: 12 }} />
          </div>
        </section>
      </header>
      <section>
        <div className="skl" style={{ width: 140, height: 32, marginBottom: 24 }} />
        <div className="skl" style={{ width: "100%", height: 180, borderRadius: 8 }} />
      </section>
    </div>
  );
}

export default function Portfolio() {
  const [data, setData] = useState(() => loadPortfolioData());
  const [loading, setLoading] = useState(() => !hasCachedPortfolioData());
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchPortfolioFromApi()
      .then((remote) => {
        if (active) {
          setData(remote);
          setAvatarFailed(false);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    const sync = () => {
      setData(loadPortfolioData());
      setAvatarFailed(false);
    };
    window.addEventListener(DATA_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      active = false;
      window.removeEventListener(DATA_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (loading) {
    return <PortfolioSkeleton />;
  }

  const { site, hero, about, skills, projects, contact } = data;
  const initials = (site.brandName || "P")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
    <div className="pf">
      <nav>
        <div className="in">
          <b>{site.brandName}</b>
          <ul>
            {site.navLinks.map((link, idx) => (
              <li key={`${link.href}-${idx}`}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <header>
        <section className="hero">
          <div className="hl">
            <h1>
              {hero.headingLine1}
              <br />
              {hero.headingLine2Prefix}
              <RotatingWord words={hero.rotatingWords} />
            </h1>
            <p className="role">{hero.roleText}</p>
            <div className="btns">
              {hero.primaryCtaLabel && (
                <a className="btn p" href={hero.primaryCtaHref || "#projects"}>
                  {hero.primaryCtaLabel}
                </a>
              )}
              {hero.secondaryCtaLabel && (
                <a className="btn" href={hero.secondaryCtaHref || "#contact"}>
                  {hero.secondaryCtaLabel}
                </a>
              )}
            </div>
            {hero.stackIcons?.length > 0 && (
              <div className="stack">
                <span className="sl">{hero.stackLabel || "Stack"}</span>
                {hero.stackIcons.map((k, idx) => (
                  <span key={`${k}-${idx}`}>
                    <Icon k={k} />
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="ph">
            <div className="av">
              <div className="av-frame">
                {hero.avatarUrl && !avatarFailed ? (
                  <img
                    src={hero.avatarUrl}
                    width="480"
                    height="480"
                    alt={hero.avatarAlt || "Portrait"}
                    loading="eager"
                    decoding="async"
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <span className="av-fallback" aria-hidden="true">
                    {initials}
                  </span>
                )}
              </div>
            </div>
            {hero.codeSnippet && (
              <div className="code" aria-hidden="true">
                <div className="dots">
                  <i />
                  <i />
                  <i />
                  <span>{hero.codeFilename || "snippet.js"}</span>
                </div>
                <pre>{hero.codeSnippet}</pre>
              </div>
            )}
          </div>
        </section>
      </header>

      <main>
        <hr className="div" />
        <Reveal id="about" className="about">
          <h2>{about.title}</h2>
          <div className="ab">
            <div>
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {about.codeSnippet && (
                <div className="code about-code" aria-hidden="true">
                  <div className="dots">
                    <i />
                    <i />
                    <i />
                    <span>{about.codeFilename || "auth.js"}</span>
                  </div>
                  <pre>{about.codeSnippet}</pre>
                </div>
              )}
            </div>
            <div>
              <p>{about.checklistHeading}</p>
              <ul className="crud">
                {about.checklistItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <hr className="div" />
        <Reveal id="skills" className="sk">
          <h2>{skills.title}</h2>
          {skills.categories.map((cat, idx) => (
            <div className="row" key={`${cat.name}-${idx}`}>
              <h3>{cat.name}</h3>
              <Chips items={cat.items} learning={cat.learning} />
            </div>
          ))}
        </Reveal>

        <hr className="div" />
        <section id="projects">
          <Reveal as="h2">{projects.title}</Reveal>
          {projects.items.map((p, idx) => (
            <Reveal as="article" className="card" key={`${p.title}-${idx}`}>
              <div>
                <div className="kind">{p.kind}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="pts">
                  {p.points.map((t, ptIdx) => (
                    <li key={ptIdx}>{t}</li>
                  ))}
                </ul>
                <Chips items={p.chips} />
                <div className="acts">
                  <a
                    className="p"
                    href={p.github || "#"}
                    target={p.github ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    onClick={(e) => !p.github && e.preventDefault()}
                  >
                    <SiGithub className="ic" aria-hidden="true" />
                    View on GitHub
                  </a>
                  <a
                    href={p.preview || "#"}
                    target={p.preview ? "_blank" : undefined}
                    rel={p.preview ? "noopener noreferrer" : undefined}
                    onClick={(e) => !p.preview && e.preventDefault()}
                  >
                    Preview <span aria-hidden="true">&#8599;</span>
                  </a>
                </div>
              </div>
              <div className="arch">
                <h4>Structure</h4>
                {p.layers.map((layer, lIdx) => (
                  <div className="lay" key={`${layer.name}-${lIdx}`}>
                    <b>{layer.name}</b>
                    <span>{layer.detail}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </section>

        <Reveal id="contact" className="contact">
          <div className="cpanel">
            <div>
              <h2>{contact.title}</h2>
              <p className="ci-lead">{contact.lead}</p>
              <ContactForm
                submitLabel={contact.submitLabel}
                statusMessage={contact.statusMessage}
              />
            </div>
            <ul className="clist">
              {contact.links.map((item, idx) => {
                const iconEntry = CONTACT_ICONS[item.icon] || CONTACT_ICONS.link;
                const Ico = iconEntry.component;
                return (
                  <li key={`${item.label}-${idx}`}>
                    <a
                      href={item.href}
                      {...(item.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="ci">
                        <Ico className="ic" aria-hidden="true" />
                      </span>
                      <span>
                        <small>{item.label}</small>
                        <b>{item.value}</b>
                      </span>
                      {item.ext && (
                        <span className="go" aria-hidden="true">
                          &#8599;
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </main>

      <footer>{site.footerText}</footer>
    </div>
  );
}
