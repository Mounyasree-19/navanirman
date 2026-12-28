import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Check,
  Sparkles,
  BarChart3,
  Wrench,
  MapPinned,
  MonitorPlay,
  Award,
  IndianRupee,
  LayoutGrid,
  Landmark,
  Building2,
  ShieldCheck,
  ClipboardList,
  CalendarCheck,
  Hammer,
  Camera,
} from "lucide-react";
import "./OohDoohMedia.css";

/* your real site photos (all in src/assets) */
import airportUnipole from "../assets/unipole-gachibowli.png";
import hitechSkywalk from "../assets/hitech-skywalk.png";
import gachibowliSkywalk from "../assets/gachibowli-skywalk.png";
import digitalScreen from "../assets/digital-screen.jpg";
import busShelter from "../assets/bus-shelter.jpg";
import fobPhoto from "../assets/fob-hero.jpg";

/* ======================================================================
   CONTENT – change text and photos here
   ====================================================================== */

/* What we deliver – front of the card, then the back */
const DELIVER = [
  { icon: BarChart3, title: "Data-driven campaigns", back: "Intelligent campaigns that reach the right audience." },
  { icon: Wrench, title: "Turn-key service", back: "From site planning and installation to upkeep – one team does it all." },
  { icon: MapPinned, title: "Niche assets", back: "Sites across urban centres, highways, transit hubs and neighbourhoods." },
  { icon: MonitorPlay, title: "Static & digital", back: "Innovative static and digital displays across South India." },
  { icon: Award, title: "Award-winning work", back: "Recognised with numerous awards for creativity and results." },
];

/* Our formats. Swap a photo when you have the real one */
const FORMATS = [
  { name: "Hoardings & unipoles", img: airportUnipole },
  { name: "Cantilevers", img: hitechSkywalk },
  { name: "Arches", img: gachibowliSkywalk },
  { name: "Bus shelters", img: busShelter },
  { name: "Foot over bridge panels", img: fobPhoto },
  { name: "Digital (LED) displays", img: digitalScreen },
  { name: "Mall media", img: digitalScreen },
  { name: "Airport media", img: airportUnipole },
];

/* Value to urban bodies */
const CITY_VALUE = [
  { icon: IndianRupee, title: "Steady non-tax revenue", text: "Regular income for the city from every site." },
  { icon: LayoutGrid, title: "Organised, clutter-free media", text: "Planned sites instead of random boards." },
  { icon: Landmark, title: "Ads that help fund public assets", text: "Advertising pays for bridges, shelters and more." },
  { icon: Building2, title: "Modern digital city image", text: "Clean LED displays that make the city look ahead." },
  { icon: ShieldCheck, title: "Professional upkeep of sites", text: "Lit, clean and safe for the full term." },
];

/* How a campaign goes live */
const STEPS = [
  { icon: ClipboardList, title: "Plan", text: "We study your goal and shortlist the sites that reach your audience.", img: hitechSkywalk },
  { icon: CalendarCheck, title: "Book", text: "You get site photos, locations and a clear quote. We lock in your dates.", img: gachibowliSkywalk },
  { icon: Hammer, title: "Install", text: "Our own team prints, mounts and lights your campaign on time.", img: fobPhoto },
  { icon: Camera, title: "Maintain & report", text: "Photo proof from every site, and upkeep for the whole campaign.", img: airportUnipole },
];

/* ======================================================================
   HELPERS
   ====================================================================== */

/* moves to the next item every few seconds */
function useAutoStep(count: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setI((x) => (x + 1) % count), ms);
    return () => clearTimeout(id);
  }, [i, count, ms]);
  return [i, setI] as const;
}

/* counts up from 0 when it comes into view */
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - start) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* ======================================================================
   SECTIONS
   ====================================================================== */

/* ---------- 2. Numbers ---------- */
function Numbers() {
  const items = [
    { to: 565, suffix: "+", label: "Locations across South India" },
    { to: 14, suffix: "+", label: "Years in outdoor media" },
    { to: 10, suffix: "M+", label: "People reached" },
  ];
  return (
    <section className="oo-numbers">
      {items.map((it) => (
        <div key={it.label} className="oo-number">
          <strong>
            <CountUp to={it.to} suffix={it.suffix} />
          </strong>
          <span>{it.label}</span>
        </div>
      ))}
    </section>
  );
}

/* ---------- 3. What we deliver – cards flip one by one ---------- */
function Deliver() {
  const [flipped, setFlipped] = useAutoStep(DELIVER.length + 1, 2600);
  return (
    <section className="oo-section">
      <div className="oo-head">
        <span className="oo-kicker">What we deliver</span>
        <h2>
          Five reasons brands <span>choose Nava Nirman.</span>
        </h2>
        <p>Hover or tap a card to see more.</p>
      </div>
      <div className="oo-flips">
        {DELIVER.map((d, i) => {
          const Icon = d.icon;
          return (
            <button
              key={d.title}
              className={`oo-flip ${i < flipped ? "is-flipped" : ""}`}
              onClick={() => setFlipped(i < flipped ? i : i + 1)}
            >
              <span className="oo-flip-inner">
                <span className="oo-flip-front">
                  <Icon size={40} />
                  <strong>{d.title}</strong>
                </span>
                <span className="oo-flip-back">
                  <Sparkles size={22} />
                  <span>{d.back}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- 4. Our formats – photo grid ---------- */
function Formats() {
  return (
    <section className="oo-section oo-section--tint" id="oo-formats">
      <div className="oo-head">
        <span className="oo-kicker">Our formats</span>
        <h2>
          Eight formats. <span>One partner.</span>
        </h2>
        <p>From the highway to the mall, we have a format for every message.</p>
      </div>
      <div className="oo-formats">
        {FORMATS.map((f) => (
          <article key={f.name} className="oo-format">
            <img src={f.img} alt={f.name} />
            <span className="oo-format-shade" />
            <h3>{f.name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 5. Value to urban bodies – list that highlights itself ---------- */
function CityValue() {
  const [active, setActive] = useAutoStep(CITY_VALUE.length, 2800);
  return (
    <section className="oo-section oo-section--dark">
      <div className="oo-city">
        <div className="oo-city-photo">
          <img src={gachibowliSkywalk} alt="Organised sky walk branding in Hyderabad" />
          <span className="oo-city-tag">For cities &amp; urban bodies</span>
        </div>
        <div className="oo-city-text">
          <span className="oo-kicker oo-kicker--light">Value to urban bodies</span>
          <h2>
            Good for brands. <span>Good for the city.</span>
          </h2>
          <ul>
            {CITY_VALUE.map((v, i) => {
              const Icon = v.icon;
              return (
                <li key={v.title}>
                  <button
                    type="button"
                    className={i === active ? "is-active" : ""}
                    onClick={() => setActive(i)}
                  >
                    <span className="oo-city-icon">
                      <Icon size={20} />
                    </span>
                    <span>
                      <strong>{v.title}</strong>
                      <small>{v.text}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. How a campaign goes live ---------- */
function Steps() {
  const [active, setActive] = useAutoStep(STEPS.length, 3200);
  const s = STEPS[active];
  return (
    <section className="oo-section">
      <div className="oo-head">
        <span className="oo-kicker">How it works</span>
        <h2>
          From idea <span>to the street.</span>
        </h2>
      </div>
      <div className="oo-steps">
        <div className="oo-steps-list">
          {STEPS.map((st, i) => {
            const Icon = st.icon;
            return (
              <button
                key={st.title}
                type="button"
                className={i === active ? "is-active" : ""}
                onClick={() => setActive(i)}
              >
                <span className="oo-step-icon">
                  <Icon size={22} />
                </span>
                <span>
                  <strong>{st.title}</strong>
                  <small>{st.text}</small>
                </span>
              </button>
            );
          })}
        </div>
        <div className="oo-steps-photo">
          {STEPS.map((st, i) => (
            <img key={st.title} src={st.img} alt="" className={i === active ? "is-active" : ""} />
          ))}
          <span className="oo-steps-tag">
            <Check size={16} /> {s.title}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   PAGE
   ====================================================================== */
export default function OohDoohMedia() {
  // start at the top when the page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="oo-page">
      {/* ===== 1. HERO ===== */}
      <section className="oo-hero">
        <img className="oo-hero-img" src={hitechSkywalk} alt="" />
        <div className="oo-hero-shade" />
        <div className="oo-hero-content">
          <nav className="oo-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>OOH &amp; DOOH Media</span>
          </nav>
          <span className="oo-kicker">Outdoor Media</span>
          <h1>
            Our OOH &amp; DOOH <span>Media Capability</span>
          </h1>
          <p>South India's leading innovative outdoor advertising company.</p>
          <div className="oo-actions">
            <Link to="/contact" className="oo-btn oo-btn--green">
              Get a Quote <ArrowRight size={18} />
            </Link>
            <a href="#oo-formats" className="oo-btn oo-btn--ghost">
              See our formats
            </a>
          </div>
        </div>
      </section>

      {/* ===== 2. NUMBERS ===== */}
      <Numbers />

      {/* ===== 3. WHAT WE DELIVER ===== */}
      <Deliver />

      {/* ===== 4. OUR FORMATS ===== */}
      <Formats />

      {/* ===== 5. VALUE TO URBAN BODIES ===== */}
      <CityValue />

      {/* ===== 6. HOW IT WORKS ===== */}
      <Steps />

      {/* ===== 7. CALL TO ACTION ===== */}
      <section className="oo-cta">
        <div>
          <h2>Ready to put your brand on the road?</h2>
          <p>Tell us your city, budget and dates – we'll send sites and a quote.</p>
        </div>
        <Link to="/contact" className="oo-btn oo-btn--green">
          Get a Quote <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}