import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  Palette,
  ShieldCheck,
  KeyRound,
  Map as MapIcon,
  Workflow,
  Users,
  Wrench,
  TrendingUp,
  Hourglass,
  Landmark,
  Building2,
  Building,
  MapPin,
  Sun,
  Moon,
} from "lucide-react";
import "./About.css";

/* real photos and video (already in src/assets – used on your Home page) */
import unipolePhoto from "../assets/unipole-gachibowli.png";
import skywalkPhoto from "../assets/gachibowli-skywalk.png";
import bridgePhoto from "../assets/foot-over-bridge.jpg";
import logo from "../assets/logo.png";
import KBR_VIDEO from "../assets/Multilevel Rotary Parking by Nava Nirman in association with GHMC at KBR Park - Copy.mp4";

/* =====================================================================
   DATA – edit freely
   ===================================================================== */

const MANIFESTO =
  "We are shaping the future of urban spaces through innovation, intelligent infrastructure, and impactful communication. At Nava Nirman Associates, we transform the way cities move, connect, and grow from smarter parking solutions and safer pedestrian pathways to next-generation.";

const PLACES = [
  { no: "01", name: "Urban centres", line: "Where people shop, meet and spend their evenings." },
  { no: "02", name: "Busy highways", line: "Big formats for big roads, seen from far away." },
  { no: "03", name: "Transit hubs", line: "Bus stops, metro stretches and airport roads." },
  { no: "04", name: "Neighbourhoods", line: "Close to home, where daily decisions are made." },
];

type Build = { title: string; tag: string; text: string; ref: string; img?: string; video?: string };
const BUILDS: Build[] = [
  {
    title: "Multi-level car parking",
    tag: "Build",
    text: "Space-saving parking structures that ease city roads and give brands a captive audience.",
    ref: "KBR Park, Jubilee Hills – with GHMC",
    video: KBR_VIDEO,
  },
  {
    title: "Outdoor media",
    tag: "Advertise",
    text: "Niche static and digital displays that connect brands with their audience as they live their lives.",
    ref: "Across 5 South Indian states",
    img: unipolePhoto,
  },
  {
    title: "Foot over bridges",
    tag: "Connect",
    text: "Safe crossings for pedestrians, with branding that faces traffic in both directions.",
    ref: "Kukatpally, Hyderabad",
    img: bridgePhoto,
  },
];

const VALUES = [
  { icon: Lightbulb, title: "Innovation", text: "We use new technology to make OOH more relevant, responsive and rewarding." },
  { icon: Palette, title: "Creativity", text: "We are known for fresh ideas in display and in how our media is used." },
  { icon: ShieldCheck, title: "Trust", text: "We help brands grow through engagement, fame and trust." },
  { icon: KeyRound, title: "Turn-key", text: "One team handles it all, from the first plan to the final photo proof." },
];

/* Why Nava Nirman Associates */
const WHY = [
  { icon: MapIcon, title: "Urban understanding", text: "Solutions designed around real parking and land constraints." },
  { icon: Workflow, title: "End-to-end capability", text: "Development, construction, operations and maintenance under one approach." },
  { icon: Users, title: "Public-use experience", text: "Practical understanding of facilities serving citizens and visitors." },
  { icon: Wrench, title: "Maintenance discipline", text: "Strong focus on cleanliness, safety, presentation and functionality." },
  { icon: TrendingUp, title: "Scalable approach", text: "Experience that can be adapted to different cities and locations." },
  { icon: Hourglass, title: "Long-term mindset", text: "We focus on the asset's performance throughout its operating life." },
];

/* Our Vision – who we support */
const PARTNERS = [
  { icon: Landmark, label: "Municipal Corporations" },
  { icon: Building2, label: "Urban Local Bodies" },
  { icon: Building, label: "Government agencies" },
];

/* =====================================================================
   SMALL PARTS
   ===================================================================== */

/* manifesto – words light up as you scroll */
function Manifesto() {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [lit, setLit] = useState(0);
  const words = MANIFESTO.split(" ");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // start lighting when the text enters the lower part of the screen, finish near the middle
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      setLit(Math.round(Math.min(1, Math.max(0, p)) * words.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [words.length]);

  return (
    <p className="ab-manifesto" ref={ref}>
      {words.map((w, i) => {
        const key = /Out-of-Home|Nava|Nirman|turn-key/.test(w);
        return (
          <span key={i} className={`${i < lit ? "on" : ""} ${key ? "key" : ""}`}>
            {w}{" "}
          </span>
        );
      })}
    </p>
  );
}

/* WHY US – six panels in a row; the open one widens. Moves on by itself */
function WhyUs() {
  const [open, setOpen] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setOpen((o) => (o + 1) % WHY.length), 3800);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <section className="ab-section ab-why">
      <div className="ab-why-top">
        <div className="ab-head">
          <span className="ab-kicker">Why Nava Nirman Associates</span>
          <h2>Built for the city. Run for the long term.</h2>
        </div>
        <p className="ab-why-lead">
          Our value is in combining infrastructure capability with long-term operational discipline.
        </p>
      </div>

      <div className="ab-why-row">
        {WHY.map(({ icon: Icon, title, text }, i) => (
          <button
            key={title}
            type="button"
            className={`ab-why-panel ${i === open ? "on" : ""}`}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            aria-expanded={i === open}
          >
            <span className="ab-why-icon">
              <Icon size={24} />
            </span>
            <span className="ab-why-title">{title}</span>
            <span className="ab-why-text">{text}</span>
            <span className="ab-why-bar">
              <i key={i === open ? `on-${open}` : "off"} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* how far you have scrolled through a tall section: 0 at its top, 1 at its end */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      const v = range > 0 ? -r.top / range : 0;
      setP(Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return [ref, p] as const;
}

/* OUR VISION – "the city wakes up": as you scroll, the photo goes from night to day
   and the vision appears word by word */
const VISION_WORDS =
  "To bring practical, sustainable and professionally managed urban parking solutions to cities across India.".split(" ");
const VISION_KEY = /practical|sustainable|professionally|managed/;

function Vision() {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const day = Math.min(1, p / 0.7); // night → day over the first 70% of the scroll
  const lit = Math.round(Math.min(1, p / 0.75) * VISION_WORDS.length);
  const end = Math.min(1, Math.max(0, (p - 0.72) / 0.2)); // partners appear at the end

  return (
    <section className="ab-vision" ref={ref} style={{ "--day": day, "--end": end } as CSSProperties}>
      <div className="ab-vision-stick">
        <img className="ab-vision-img" src={skywalkPhoto} alt="" />
        <span className="ab-vision-night" />
        <span className="ab-vision-sun" />

        {/* night → day dial */}
        <div className="ab-vision-dial" aria-hidden="true">
          <Moon size={16} />
          <span className="ab-vision-track">
            <i style={{ width: `${day * 100}%` }} />
          </span>
          <Sun size={16} />
        </div>

        <div className="ab-vision-in">
          <span className="ab-kicker ab-kicker--light">Our vision</span>
          <p className="ab-vision-sub">Partnering with cities to create better urban infrastructure.</p>
          <h2 className="ab-vision-quote">
            {VISION_WORDS.map((w, i) => (
              <span key={i} className={`${i < lit ? "on" : ""} ${VISION_KEY.test(w) ? "key" : ""}`}>
                {w}{" "}
              </span>
            ))}
          </h2>
          <div className="ab-vision-end">
            <p>
              Nava Nirman Associates combines proven project experience, infrastructure capability and long-term
              maintenance expertise to support the evolving needs of:
            </p>
            <ul className="ab-vision-partners">
              {PARTNERS.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={18} /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <span className="ab-vision-hint" style={{ opacity: 1 - day }}>
          Scroll to wake up the city
        </span>
      </div>
    </section>
  );
}

/* WHAT WE BUILD – the page turns sideways: three full-screen real scenes slide past as you scroll */
function Builds() {
  const [ref, p] = useScrollProgress<HTMLElement>();
  const n = BUILDS.length;
  // hold still a moment at the start and the end, slide in between
  const q = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
  const active = Math.round(q * (n - 1));
  return (
    <section className="ab-builds" ref={ref} style={{ height: `${n * 100 + 40}vh` }}>
      <div className="ab-builds-stick">
        <div className="ab-builds-head">
          <span className="ab-kicker ab-kicker--light">What we build</span>
          <h2>More than advertising.</h2>
          <ol className="ab-builds-steps">
            {BUILDS.map((b, i) => (
              <li key={b.title} className={i === active ? "on" : i < active ? "done" : ""}>
                {b.tag}
              </li>
            ))}
          </ol>
        </div>

        <div
          className="ab-builds-track"
          style={{ width: `${n * 100}vw`, transform: `translateX(${-q * (n - 1) * 100}vw)` }}
        >
          {BUILDS.map((b, i) => {
            const local = q * (n - 1) - i; // -1 … 0 … 1 around this scene
            return (
              <article key={b.title} className={`ab-scene ${i === active ? "on" : ""}`}>
                <div className="ab-scene-media" style={{ transform: `translateX(${local * 18}vw) scale(1.15)` }}>
                  {b.video ? (
                    <video src={b.video} autoPlay muted loop playsInline aria-hidden="true" />
                  ) : (
                    <img src={b.img} alt={b.title} />
                  )}
                </div>
                <span className="ab-scene-shade" />
                <div className="ab-scene-text">
                  <span className="ab-scene-tag">{b.tag}</span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                  <span className="ab-scene-ref">
                    <MapPin size={16} /> {b.ref}
                  </span>
                </div>
                <span className="ab-scene-big" aria-hidden="true">
                  {b.tag}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* VALUES – four quarters around your logo, like a compass.
   They come together when you scroll to them; one lights up at a time */
function Values() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setOpen((o) => (o + 1) % VALUES.length), 3500);
    return () => window.clearTimeout(id);
  }, [open, paused, seen]);

  const ActiveIcon = VALUES[open].icon;

  return (
    <section className="ab-section ab-values">
      <div className="ab-head ab-head--center">
        <span className="ab-kicker">What drives us</span>
        <h2>Four words we work by.</h2>
      </div>

      <div
        className={`ab-compass ${seen ? "seen" : ""}`}
        ref={ref}
        onMouseLeave={() => setPaused(false)}
      >
        {VALUES.map(({ icon: Icon, title, text }, i) => (
          <button
            key={title}
            type="button"
            className={`ab-quarter ab-quarter--${i} ${i === open ? "on" : ""}`}
            onMouseEnter={() => {
              setOpen(i);
              setPaused(true);
            }}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
          >
            <span className="ab-quarter-icon">
              <Icon size={24} />
            </span>
            <strong>{title}</strong>
            <span className="ab-quarter-text">{text}</span>
          </button>
        ))}

        {/* centre badge */}
        <div className="ab-hub" aria-hidden="true">
          <span className="ab-hub-ring" />
          <span className="ab-hub-pointer" style={{ transform: `rotate(${[-45, 45, 225, 135][open]}deg)` }} />
          <span className="ab-hub-in">
            <img src={logo} alt="" />
            <span key={open} className="ab-hub-word">
              <ActiveIcon size={16} /> {VALUES[open].title}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */
export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="ab-page">
      {/* ================= HERO ================= */}
      <section className="ab-hero">
        <span className="ab-kicker">About us</span>
        <h1>
          We are
          <br />
          <span className="ab-out">Out-of-Home.</span>
        </h1>
        <div className="ab-hero-foot">
          <p>
            Hyderabad-born. South India-wide. We build the places brands are seen – and the city infrastructure
            people use every day.
          </p>
          <div className="ab-hero-stats">
            <div>
              <strong>5</strong>
              <span>States</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Businesses</span>
            </div>
            <div>
              <strong>1</strong>
              <span>Team</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MANIFESTO ================= */}
      <section className="ab-section" id="overview">
        <Manifesto />
        <div className="ab-two">
          <p>
            We provide niche OOH assets that connect brands to their target audiences as they live their lives. We
            are known for innovation in display and the creativity of our medium – static and digital – across
            South India.
          </p>
          <p>
            Our belief in the value of OOH, our expertise and our willingness to push boundaries have earned us
            many awards and achievements, and the trust of the brands and agencies we work with.
          </p>
        </div>
      </section>

      {/* ================= OUR VISION ================= */}
      <Vision />

      {/* ================= WHY NAVA NIRMAN ================= */}
      <WhyUs />

      {/* ================= WHAT WE BUILD ================= */}
      <Builds />

      {/* ================= WHERE WE SHOW UP ================= */}
      <section className="ab-section ab-places">
        <div className="ab-head">
          <span className="ab-kicker">Where we show up</span>
          <h2>Front and centre where people live, work and travel.</h2>
        </div>
        <ul className="ab-rows">
          {PLACES.map((p) => (
            <li key={p.no}>
              <span className="ab-no" aria-hidden="true" />
              <strong>{p.name}</strong>
              <em>{p.line}</em>
              <ArrowUpRight className="ab-arrow" size={28} />
            </li>
          ))}
        </ul>
      </section>

      {/* ================= VALUES ================= */}
      <Values />

      {/* ================= CTA ================= */}
      <section className="ab-cta">
        <h2>
          Let's build something <span>people will see.</span>
        </h2>
        <div className="ab-cta-btns">
          <Link to="/contact" className="ab-btn">
            Work with us <ArrowRight size={18} />
          </Link>
          <Link to="/careers" className="ab-btn ab-btn--line">
            Join our team <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}