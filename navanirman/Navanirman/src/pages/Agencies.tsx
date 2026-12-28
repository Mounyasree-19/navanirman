import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clock,
  FileText,
  Camera,
  Tv,
  Smartphone,
  Newspaper,
  Radio,
  Plus,
  Equal,
  Sparkles,
  Building2,
} from "lucide-react";
import "./Agencies.css";

/* photos from src/assets */
import hitechSkywalk from "../assets/hitech-skywalk.png";

/* ---------------- content – change text here ---------------- */

/* sample rows shown on the "media plan" card in the hero */
const PLAN_ROWS = [
  { site: "Sky Walk", area: "Hitech City", size: "40 × 10 ft" },
  { site: "Unipole", area: "Airport Road", size: "40 × 20 ft" },
  { site: "Foot Over Bridge", area: "Kukatpally", size: "60 × 8 ft" },
  { site: "Bus Shelter", area: "Jubilee Hills", size: "10 × 6 ft" },
];


const STATS = [
  { value: 70, label: "of active time is spent away from home" },
  { value: 36, label: "more alert when outside their home" },
  { value: 49, label: "visited a website because of an outdoor ad" },
];

/* media mix "equations" */
const MIX = [
  { key: "tv", icon: Tv, label: "TV", result: "All-day recall", text: "TV tells the story at home, outdoor repeats it on the road to work and the shops." },
  { key: "digital", icon: Smartphone, label: "Digital", result: "More searches", text: "People see the hoarding, then search on their phone. Outdoor sparks, digital converts." },
  { key: "print", icon: Newspaper, label: "Print", result: "Launch scale", text: "Print gives the details, outdoor gives the size. Together a launch feels citywide." },
  { key: "radio", icon: Radio, label: "Radio", result: "Double impact", text: "Radio talks to drivers, outdoor shows them the brand on the same road." },
];

/* bento grid – first item is the big tile */
const BENTO = [
  { icon: Building2, title: "Direct from the owner", text: "We build, own and maintain our sites – clear rates, real availability, no middlemen." },
  { icon: Clock, title: "Fast plans", text: "Shortlists with photos and locations, ready for your client meeting." },
  { icon: FileText, title: "Client-ready proposals", text: "Neat plans with sizes and audience notes you can present as your own." },
  { icon: Camera, title: "Proof, every time", text: "Dated launch photos and site reports to forward to your client." },
];

/* network map – positions are % of the map box (illustration only, not to scale) */
const AREAS = [
  { name: "Kukatpally", x: 22, y: 22 },
  { name: "Hitech City", x: 28, y: 50 },
  { name: "Gachibowli", x: 18, y: 72 },
  { name: "Jubilee Hills", x: 55, y: 44 },
  { name: "Banjara Hills", x: 68, y: 60 },
  { name: "Airport Road", x: 72, y: 88 },
];
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [2, 5],
];

const STEPS = [
  { title: "Send the brief", text: "Brand, target audience, cities, budget and dates." },
  { title: "Get the plan", text: "A shortlist of sites with photos, maps and sizes – ready for your client." },
  { title: "We execute", text: "Our team prints, installs and launches on schedule." },
  { title: "You report", text: "Dated launch photos and updates to share with your client." },
];

const FAQS = [
  { q: "Do you work with advertising and media agencies?", a: "Yes. We partner with creative, media and digital agencies and support them with plans, execution and reporting." },
  { q: "Can you send plans we can present to our clients?", a: "Yes – neat plans with site photos, locations and sizes for your client presentations." },
  { q: "Do you handle printing and installation?", a: "Yes. Printing, mounting, lighting checks and maintenance are all done by our own team." },
  { q: "Can we book a single site?", a: "Yes – from one unipole to a citywide campaign across several formats." },
  { q: "Do you cover cities outside Hyderabad?", a: "Yes – Telangana, Andhra Pradesh, Karnataka, Tamil Nadu and Kerala." },
];

/* ---------------- helper: number that counts up when seen ---------------- */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    setN(0);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

/* ---------------- helper: circle that fills to a % when seen ---------------- */
function Ring({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="ag-ring" ref={ref}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle className="ag-ring-bg" cx="60" cy="60" r={r} />
        <circle
          className="ag-ring-fill"
          cx="60"
          cy="60"
          r={r}
          strokeDasharray={c}
          strokeDashoffset={on ? c * (1 - value / 100) : c}
        />
      </svg>
      <strong>
        <CountUp to={value} />%
      </strong>
    </div>
  );
}

/* ---------------- page ---------------- */
export default function Agencies() {
  const [mix, setMix] = useState(MIX[0].key);
  const active = MIX.find((m) => m.key === mix) ?? MIX[0];
  const ActiveIcon = active.icon;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ag-page">
      {/* ===== 1. HERO: headline + media-plan card ===== */}
      <section className="ag-hero">
        <div className="ag-hero-text">
          <span className="ag-pill">
            <Sparkles size={14} /> For agencies
          </span>
          <h1>
            Your plan.
            <br />
            <span>Our streets.</span>
          </h1>
          <p>
            Let our experts help your media plans and creative ideas go further for your clients – on
            sites we built, own and maintain.
          </p>
          <div className="ag-actions">
            <Link to="/contact" className="ag-btn ag-btn--maroon">
              Partner With Us <ArrowRight size={18} />
            </Link>
            <a href="#ag-how" className="ag-link">
              See how it works <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* mock media plan, like the ones we send to agencies */}
        <div className="ag-plan" aria-label="Example media plan">
          <div className="ag-plan-top">
            <span className="ag-plan-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <strong>Media Plan – Hyderabad</strong>
            <em>Sample</em>
          </div>
          <div className="ag-plan-photo" style={{ backgroundImage: `url("${hitechSkywalk}")` }} />
          <table>
            <thead>
              <tr>
                <th>Site</th>
                <th>Area</th>
                <th>Size</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PLAN_ROWS.map((r, i) => (
                <tr key={r.site} style={{ animationDelay: `${0.3 + i * 0.12}s` }}>
                  <td>{r.site}</td>
                  <td>{r.area}</td>
                  <td>{r.size}</td>
                  <td>
                    <span className="ag-status">
                      <i /> Available
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="ag-plan-foot">
            <span>4 sites · 1 city</span>
            <span className="ag-plan-ok">
              <Check size={14} /> Ready to present
            </span>
          </div>
        </div>
      </section>

      {/* ===== 3. BIG NUMBERS ===== */}
      <section className="ag-section">
        <div className="ag-intro">
          <h2>
            Add OOH to your media mix to <span>increase reach and visibility.</span>
          </h2>
          <p>
            Out-of-home has the power to inform, persuade and generate action – and it can't be
            skipped, muted or blocked.
          </p>
        </div>
        <div className="ag-numbers">
          {STATS.map((s) => (
            <div className="ag-number" key={s.value}>
              <Ring value={s.value} />
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 4. MEDIA MIX EQUATION ===== */}
      <section className="ag-section ag-section--tint">
        <div className="ag-head">
          <span className="ag-kicker">Better together</span>
          <h2>Pick a channel. Add outdoor. See the result.</h2>
        </div>

        <div className="ag-chips" role="tablist" aria-label="Media channels">
          {MIX.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.key}
                type="button"
                role="tab"
                aria-selected={mix === m.key}
                className={`ag-chip ${mix === m.key ? "is-active" : ""}`}
                onClick={() => setMix(m.key)}
              >
                <Icon size={18} /> {m.label}
              </button>
            );
          })}
        </div>

        <div className="ag-equation" key={active.key} role="tabpanel">
          <div className="ag-eq-box">
            <ActiveIcon size={34} />
            <strong>{active.label}</strong>
          </div>
          <span className="ag-eq-sign">
            <Plus size={28} />
          </span>
          <div className="ag-eq-box ag-eq-box--ooh">
            <Building2 size={34} />
            <strong>Outdoor</strong>
          </div>
          <span className="ag-eq-sign">
            <Equal size={28} />
          </span>
          <div className="ag-eq-box ag-eq-box--result">
            <Sparkles size={34} />
            <strong>{active.result}</strong>
          </div>
          <p className="ag-eq-text">{active.text}</p>
        </div>
      </section>

      {/* ===== 5. BENTO GRID ===== */}
      <section className="ag-section">
        <div className="ag-head">
          <span className="ag-kicker">Why partner with us</span>
          <h2>The outdoor partner that builds its own sites</h2>
        </div>
        <div className="ag-bento">
          {BENTO.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                className={`ag-tile ${i === 0 ? "ag-tile--big" : ""}`}
                key={b.title}
                style={i === 0 ? { backgroundImage: `url("${hitechSkywalk}")` } : undefined}
              >
                <span className="ag-tile-icon">
                  <Icon size={22} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== 6. NETWORK MAP ===== */}
      <section className="ag-section ag-section--tint">
        <div className="ag-network">
          <div className="ag-network-text">
            <span className="ag-kicker">Our network</span>
            <h2>Where your clients' brands can be seen</h2>
            <p>
              From the IT corridor to the airport road, our sites cover the areas where Hyderabad
              works, shops and travels – with campaigns across five South Indian states.
            </p>
            <ul>
              <li>
                <Check size={18} /> IT professionals in Hitech City & Gachibowli
              </li>
              <li>
                <Check size={18} /> Premium audiences in Jubilee & Banjara Hills
              </li>
              <li>
                <Check size={18} /> Travellers on the Shamshabad Airport Road
              </li>
            </ul>
          </div>

          <div className="ag-map" aria-label="Illustration of our Hyderabad network">
            <svg className="ag-map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {LINKS.map(([a, b], i) => (
                <line key={i} x1={AREAS[a].x} y1={AREAS[a].y} x2={AREAS[b].x} y2={AREAS[b].y} />
              ))}
            </svg>
            {AREAS.map((a, i) => (
              <span
                className="ag-pin"
                key={a.name}
                style={{ left: `${a.x}%`, top: `${a.y}%`, animationDelay: `${i * 0.4}s` }}
              >
                <i />
                <em>{a.name}</em>
              </span>
            ))}
            <span className="ag-map-note">Illustration – not to scale</span>
          </div>
        </div>
      </section>

      {/* ===== 7. VERTICAL TIMELINE ===== */}
      <section className="ag-section" id="ag-how">
        <div className="ag-head">
          <span className="ag-kicker">How we work with agencies</span>
          <h2>Simple for you, impressive for your client</h2>
        </div>
        <ol className="ag-timeline">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="ag-tl-num">0{i + 1}</span>
              <div className="ag-tl-card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ===== 8. FAQ ===== */}
      <section className="ag-section ag-section--tint">
        <div className="ag-faq-wrap">
          <div className="ag-faq-head">
            <span className="ag-kicker">FAQs</span>
            <h2>Questions agencies ask us</h2>
            <p>Can't find your answer? Call us or send your brief – we reply fast.</p>
            <Link to="/contact" className="ag-btn ag-btn--maroon">
              Ask Us <ArrowRight size={18} />
            </Link>
          </div>
          <div className="ag-faq">
            {FAQS.map((f, i) => (
              <details className="ag-faq-item" key={f.q} open={i === 0}>
                <summary>
                  {f.q}
                  <Plus size={20} />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 9. FULL-WIDTH CLOSING BANNER ===== */}
      <section className="ag-final">
        <p className="ag-final-big" aria-hidden="true">
          {"PARTNER · GROW · REPEAT · ".repeat(6)}
        </p>
        <div className="ag-final-inner">
          <h2>Let's grow your clients' brands together.</h2>
          <Link to="/contact" className="ag-btn ag-btn--green">
            Become a Partner <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}