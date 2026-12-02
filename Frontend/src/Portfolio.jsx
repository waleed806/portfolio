import { useEffect, useRef, useState } from "react";
import { SiGithub } from "react-icons/si";
import {
  CONTACT_ICONS,
  DATA_UPDATED_EVENT,
  TECH_ICONS,
  fetchPortfolioFromApi,
  loadPortfolioData,
  submitContactMessage,
} from "./data/portfolioStore";

function Icon({ k }) {
  const iconData = TECH_ICONS[k];
  if (!iconData) return null;
  const { component: Cmp, color } = iconData;
  return <Cmp className="ic" style={{ color }} aria-hidden="true" />;
}

function Chips({ items, learning }) {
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
}

function Reveal({ as: Tag = "section", className = "", children, ...rest }) {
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
}

function RotatingWord({ words }) {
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
}

function ContactForm({ email, submitLabel, statusMessage }) {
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
    try {
      await submitContactMessage({ name, email: senderEmail, message });
      setStatus("Message sent! Thank you for reaching out.");
      f.reset();
    } catch {
      const body = `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`;
      setStatus(statusMessage || "Opening your email app. Press send there to finish.");
      window.location.href = `mailto:${email}?subject=${encodeURIComponent("Message from " + name)}&body=${encodeURIComponent(body)}`;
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

export default function Portfolio() {
  const [data, setData] = useState(() => loadPortfolioData());

  useEffect(() => {
    fetchPortfolioFromApi()
      .then((remote) => setData(remote))
      .catch(() => {});

    const sync = () => setData(loadPortfolioData());
    window.addEventListener(DATA_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(DATA_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const { site, hero, about, skills, projects, contact } = data;

  return (
    <div className="pf">
      <style>{CSS}</style>

      <nav>
        <div className="in">
          <b>{site.brandName}</b>
          <ul>
            {site.navLinks.map((link, idx) => (
              <li key={`${link.href}-${idx}`}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            {site.resumeUrl && (
              <li>
                <a className="nres" href={site.resumeUrl} download>
                  {site.resumeLabel || "Resume"}
                </a>
              </li>
            )}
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
              <img
                src={hero.avatarUrl || "/avatar.jpg"}
                width="480"
                height="480"
                alt={hero.avatarAlt || "Portrait"}
              />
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
                email={contact.email}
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

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");
html{scroll-behavior:smooth;scroll-padding-top:72px}
.pf{--ink:#111;--mute:#666;--line:#e5e5e5;--soft:#fafafa;color-scheme:light;box-sizing:border-box;margin:0;background:#fff;color:var(--ink);font:16px/1.7 Inter,system-ui,sans-serif;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
.pf *,.pf *::before,.pf *::after{box-sizing:inherit}
.pf a{color:inherit}
.pf :focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.pf nav{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;background:#fff;border-bottom:1px solid var(--line)}
.pf nav .in{max-width:960px;margin:auto;padding:14px 24px;display:flex;justify-content:space-between;align-items:center}
.pf nav b{font-weight:600}
.pf nav ul{display:flex;gap:26px;list-style:none;margin:0;padding:0;align-items:center}
.pf nav a{text-decoration:none;color:var(--mute);font-size:15px;transition:color .2s}
.pf nav a:hover{color:var(--ink)}
.pf .nres{color:var(--ink);font-weight:500;padding:6px 14px;border:1px solid var(--ink);border-radius:6px;transition:background .2s}
.pf nav a.nres:hover{background:var(--soft)}
.pf section{max-width:960px;margin:auto;padding:80px 24px}
.pf h2{font-size:28px;letter-spacing:-.02em;margin:0 0 24px}
.pf .div{width:calc(100% - 48px);max-width:912px;margin:0 auto;border:0;border-top:1px solid var(--line);height:0}

/* Hero */
.pf header{position:relative;overflow:hidden}
.pf header::before{content:"";position:absolute;inset:0;background-image:radial-gradient(#d4d4d4 1px,transparent 1.2px);background-size:24px 24px;-webkit-mask-image:radial-gradient(ellipse 70% 80% at 60% 40%,#000,transparent);mask-image:radial-gradient(ellipse 70% 80% at 60% 40%,#000,transparent)}
.pf .hero{position:relative;z-index:1;display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center;min-height:calc(100vh - 56px)}
.pf .hero h1{font-size:clamp(36px,4.8vw,58px);line-height:1.1;letter-spacing:-.035em;margin:0 0 20px;font-weight:700}
.pf .rot{display:block;min-height:1.15em;color:#6b6b6b}
.pf .rot.sw{animation:sw .35s}
.pf .role{font-size:18px;color:var(--mute);max-width:500px;margin:0 0 28px}
.pf .btns{display:flex;gap:12px;flex-wrap:wrap}
.pf .btn{padding:11px 22px;border-radius:6px;border:1px solid var(--ink);text-decoration:none;font-weight:500;font-size:15px;background:none;transition:transform .2s,background .2s}
.pf .btn.p{background:var(--ink);color:#fff}
.pf .btn:hover{background:var(--soft);transform:translateY(-2px)}
.pf .btn.p:hover{background:#333}
.pf .stack{display:flex;align-items:center;gap:14px;margin-top:40px;padding-top:22px;border-top:1px solid var(--line);flex-wrap:wrap}
.pf .sl{font-size:13px;color:var(--mute);margin-right:4px}
.pf .stack .ic{width:26px;height:26px;transition:transform .2s}
.pf .stack span:hover .ic{transform:translateY(-3px)}
.pf .ph{justify-self:center;width:min(360px,80vw);display:flex;flex-direction:column;gap:40px}
.pf .av{position:relative;width:100%;aspect-ratio:1;border-radius:28px;background:var(--soft);animation:pop .8s .2s cubic-bezier(.2,.7,.2,1) both,fl 6s 1s ease-in-out infinite alternate}
.pf .av::before{content:"";position:absolute;inset:0;border:2px solid var(--ink);border-radius:28px;transform:translate(14px,14px);z-index:-1}
.pf .av img{width:100%;height:100%;object-fit:cover;border-radius:28px;display:block}
.pf .code{width:100%;background:#111;color:#e8e8e8;border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.22);overflow:hidden;animation:up .8s .6s both}
.pf .code .dots{display:flex;align-items:center;gap:6px;padding:10px 14px;border-bottom:1px solid #2a2a2a;font:12px ui-monospace,monospace;color:#888}
.pf .code .dots i{width:9px;height:9px;border-radius:50%;background:#444}
.pf .code .dots span{margin-left:8px}
.pf .code pre{margin:0;padding:14px 18px;font:12.5px/1.9 ui-monospace,SFMono-Regular,monospace;white-space:pre;overflow-x:auto}
.pf .code b{color:#fff;font-weight:600}
.pf .code em{font-style:normal;color:#d0d0d0}
.pf .code u{text-decoration:none;color:#8f8f8f}

/* About */
.pf .ab{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.pf .about p{margin:0 0 16px;color:var(--mute)}
.pf .crud{margin:12px 0 0;padding:0;list-style:none}
.pf .crud li{padding:10px 0;border-top:1px solid var(--line)}
.pf .about .about-code{margin-top:28px;max-width:420px;animation:none;border-radius:10px;box-shadow:0 10px 24px rgba(0,0,0,.12)}
.pf .about .about-code .dots{padding:8px 12px}
.pf .about .about-code pre{font-size:11.5px;line-height:1.75;padding:10px 14px}

/* Skills + chips */
.pf .sk .row{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:18px 0;border-top:1px solid var(--line);align-items:center}
.pf .sk .row:last-child{border-bottom:1px solid var(--line)}
.pf .sk h3{margin:0;font-size:15px;font-weight:500;color:var(--mute)}
.pf .chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}
.pf .chips li{display:flex;align-items:center;gap:8px;padding:5px 14px;border:1px solid var(--line);border-radius:6px;font-size:14px;transition:transform .2s,border-color .2s}
.pf .chips li:hover{transform:translateY(-2px);border-color:var(--ink)}
.pf .chips li.l{border-style:dashed;color:var(--mute)}
.pf .ic{width:16px;height:16px;fill:currentColor;flex:none}
.pf .gl{font:600 11px ui-monospace,monospace;font-style:normal;color:#444;min-width:16px;text-align:center}

/* Projects */
.pf .card{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;padding:28px;border:1px solid var(--line);border-radius:8px;margin-bottom:20px}
.pf .card:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(0,0,0,.07)}
.pf .card{transition:transform .25s,box-shadow .25s,opacity .7s}
.pf .kind{font-size:14px;color:var(--mute);margin-bottom:4px}
.pf .card h3{font-size:22px;letter-spacing:-.02em;margin:0 0 8px}
.pf .card p{margin:0 0 14px;color:var(--mute)}
.pf .pts{margin:0 0 16px;padding:0 0 0 18px}
.pf .pts li{padding:2px 0}
.pf .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.pf .acts a{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:1px solid var(--ink);border-radius:6px;text-decoration:none;font-size:14px;font-weight:500;transition:transform .2s,background .2s}
.pf .acts a:hover{transform:translateY(-2px);background:var(--soft)}
.pf .acts a.p{background:var(--ink);color:#fff}
.pf .acts a.p:hover{background:#333}
.pf .arch{background:var(--soft);border:1px solid var(--line);border-radius:6px;padding:16px;align-self:start;display:flex;flex-direction:column;gap:8px}
.pf .arch h4{margin:0 0 2px;font-size:13px;font-weight:500;color:var(--mute)}
.pf .lay{background:#fff;border:1px solid var(--line);border-radius:6px;padding:8px 12px}
.pf .lay b{display:block;font-size:14px}
.pf .lay span{font-size:13px;color:var(--mute)}

/* Contact */
.pf .contact{padding-bottom:96px}
.pf .cpanel{position:relative;overflow:hidden;display:grid;grid-template-columns:1.15fr .85fr;gap:56px;align-items:center;padding:56px;background:#fff;border:1px solid var(--line);border-radius:20px}
.pf .cpanel::before{content:"";position:absolute;inset:0;background-image:radial-gradient(#d4d4d4 1px,transparent 1.2px);background-size:24px 24px;-webkit-mask-image:radial-gradient(ellipse 80% 90% at 0% 0%,#000,transparent);mask-image:radial-gradient(ellipse 80% 90% at 0% 0%,#000,transparent);pointer-events:none}
.pf .cpanel>*{position:relative}
.pf .cpanel h2{margin:0 0 12px}
.pf .ci-lead{color:var(--mute);margin:0 0 28px}
.pf .cform{display:flex;flex-direction:column;gap:16px}
.pf .cform label{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:500}
.pf .cform input,.pf .cform textarea{width:100%;font:inherit;font-weight:400;padding:11px 14px;border:1px solid var(--line);border-radius:6px;background:#fff;color:var(--ink);resize:vertical}
.pf .cform input:focus,.pf .cform textarea:focus{outline:none;border-color:var(--ink);box-shadow:0 0 0 3px rgba(17,17,17,.08)}
.pf .cform .btn{align-self:flex-start;cursor:pointer;font:inherit;font-weight:500;font-size:15px;line-height:1.7}
.pf .fs{margin:0;font-size:14px;color:var(--mute);min-height:1.4em}
.pf .clist{list-style:none;margin:0;padding:0}
.pf .clist li+li{border-top:1px solid var(--line)}
.pf .clist a{display:flex;align-items:center;gap:16px;padding:16px 0;color:var(--ink);text-decoration:none}
.pf .clist .ci{flex:none;width:42px;height:42px;display:grid;place-items:center;border:1px solid var(--line);border-radius:11px;background:var(--soft);transition:background .2s,color .2s,border-color .2s}
.pf .clist .ic{width:18px;height:18px}
.pf .clist a:hover .ci{background:var(--ink);color:#fff;border-color:var(--ink)}
.pf .clist small{display:block;font-size:13px;line-height:1.3;color:var(--mute)}
.pf .clist b{display:block;font-size:15px;font-weight:500;overflow-wrap:anywhere}
.pf .clist .go{margin-left:auto;padding-left:8px;color:var(--mute);transition:color .2s}
.pf .clist a:hover .go{color:var(--ink)}
.pf footer{max-width:960px;margin:auto;padding:24px;color:var(--mute);font-size:14px;border-top:1px solid var(--line)}

/* Motion */
@keyframes up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
@keyframes sw{0%{opacity:0;transform:translateY(.3em)}100%{opacity:1;transform:none}}
@keyframes fl{to{transform:translateY(-8px)}}
.pf .hl>*{animation:up .7s cubic-bezier(.2,.7,.2,1) both}
.pf .hl>:nth-child(2){animation-delay:.1s}.pf .hl>:nth-child(3){animation-delay:.2s}.pf .hl>:nth-child(4){animation-delay:.3s}
.pf .rv{opacity:0;transform:translateY(24px);transition:opacity .7s,transform .7s cubic-bezier(.2,.7,.2,1)}
.pf .rv.in{opacity:1;transform:none}
.pf .card.rv.in:hover{transform:translateY(-3px)}

@media(max-width:860px){
  .pf .hero{grid-template-columns:1fr;min-height:0;padding-top:36px;gap:36px}
  .pf .ph{order:-1;width:170px;justify-self:start;gap:0}
  .pf .code{display:none}
  .pf .av::before{transform:translate(8px,8px)}
}
@media(max-width:800px){
  .pf .ab,.pf .card{grid-template-columns:1fr}
  .pf .card{padding:20px;gap:20px}
  .pf .sk .row{grid-template-columns:1fr;gap:8px}
  .pf section{padding:56px 20px}
  .pf nav .in{padding:12px 16px}
  .pf nav ul{gap:14px}
  .pf .div{width:calc(100% - 40px)}
  .pf .cpanel{grid-template-columns:1fr;gap:36px;padding:32px 22px;border-radius:16px}
  .pf .contact{padding-bottom:64px}
}
@media(max-width:600px){
  .pf nav .in>b{display:none}
  .pf nav .in{justify-content:flex-end}
  .pf nav ul{gap:12px}
  .pf nav a{font-size:14px}
  .pf .nres{padding:5px 11px}
}
@media(prefers-reduced-motion:reduce){
  .pf *{animation:none!important;transition:none!important}
  .pf .rv{opacity:1;transform:none}
}
`;
