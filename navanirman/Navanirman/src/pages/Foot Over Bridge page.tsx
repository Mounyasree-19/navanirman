import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Accessibility,
  Footprints,
  Car,
  Megaphone,
  Lightbulb,
  ArrowUpDown,
  Hand,
  Cctv,
  Umbrella,
  MoveHorizontal,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import "./Foot Over Bridge page.css";

/* your real bridge photos (all in src/assets) */
import fobPhoto from "../assets/fob-hero.jpg";
import gachibowliSkywalk from "../assets/gachibowli-skywalk.png";
import hitechSkywalk from "../assets/hitech-skywalk.png";

/* ======================================================================
   CONTENT – change text and photos here
   ====================================================================== */

/* the five points – the photo zooms into the matching part of the bridge.
   focus = the spot to zoom into (x% y%), zoom = how close */
const POINTS = [
  {
    icon: Footprints,
    title: "Elevated crossing",
    text: "Elevated crossings keep pedestrians safely away from heavy traffic.",
    img: gachibowliSkywalk,
    focus: "55% 55%",
    zoom: 1.45,
  },
  {
    icon: Car,
    title: "Free-flowing roads",
    text: "Fewer road-level crossings mean smoother, uninterrupted vehicle flow.",
    img: gachibowliSkywalk,
    focus: "45% 90%",
    zoom: 1.35,
  },
  {
    icon: Accessibility,
    title: "Lifts & ramps",
    text: "Provision for lifts and ramps improves access for elderly and differently-abled citizens.",
    img: fobPhoto,
    focus: "12% 45%",
    zoom: 1.25,
  },
  {
    icon: Megaphone,
    title: "Advertising panels",
    text: "Advertising panels on the bridge can support construction and long-term upkeep.",
    img: gachibowliSkywalk,
    focus: "22% 42%",
    zoom: 1.6,
  },
  {
    icon: Lightbulb,
    title: "Clean & well-lit",
    text: "Professional maintenance keeps bridges clean, well-lit and safe.",
    img: hitechSkywalk,
    focus: "50% 50%",
    zoom: 1.15,
  },
];

/* features – one photo tile each. pos = which part of the photo shows in the tile */
const FEATURES = [
  { icon: Umbrella, title: "Covered walkway", text: "Shade from sun and rain on every crossing.", img: gachibowliSkywalk, pos: "55% 50%" },
  { icon: Megaphone, title: "Ad panels, both sides", text: "Facing traffic in each direction.", img: gachibowliSkywalk, pos: "20% 40%" },
  { icon: Lightbulb, title: "LED lighting", text: "Bright and safe after dark.", img: hitechSkywalk, pos: "50% 40%" },
  { icon: Cctv, title: "CCTV", text: "Camera coverage at any hour.", img: hitechSkywalk, pos: "80% 50%" },
  { icon: Hand, title: "Handrails", text: "To steady every step.", img: fobPhoto, pos: "15% 50%" },
  { icon: Footprints, title: "Anti-skid floor", text: "Safe underfoot in the rain.", img: gachibowliSkywalk, pos: "75% 55%" },
  { icon: ArrowUpDown, title: "Lifts & escalators", text: "At the ends, where footfall needs them.", img: fobPhoto, pos: "88% 45%" },
];

/* how a bridge comes up – each picture adds the next piece of the bridge */
const BUILD = [
  { title: "Site study", text: "We study the junction – where people cross and where traffic slows." },
  { title: "Design & approvals", text: "Structural drawings, then approvals from the civic and traffic authorities." },
  { title: "Steel made off-site", text: "Steel parts are fabricated in the workshop, away from the road." },
  { title: "Lifted in at night", text: "Spans go up during night-time traffic blocks, to keep daytime roads moving." },
  { title: "Finishing", text: "Stairs, lifts, roof, lighting and the advertising panels are fitted." },
  { title: "Open & looked after", text: "People cross safely – and we keep the bridge clean, lit and in repair." },
];

const VALUES = [
  "Fewer pedestrian accidents",
  "Smoother traffic at busy junctions",
  "Safer access for all citizens",
  "Advertising-supported upkeep",
  "Clean, well-lit public assets",
  "Long-term infrastructure value",
];

/* moves on by itself every `ms` milliseconds */
function useAutoStep(count: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setI((x) => (x + 1) % count), ms);
    return () => clearTimeout(id);
  }, [i, count, ms]);
  return [i, setI] as const;
}

/* ======================================================================
   A small bridge picture that is built up stage by stage
   ====================================================================== */
function MiniBridge({ stage }: { stage: number }) {
  const night = stage === 3;
  const full = stage >= 4;
  return (
    <svg className={`fp-mini ${night ? "is-night" : ""}`} viewBox="0 0 220 130" aria-hidden="true">
      <rect className="fp-mini-sky" width="220" height="130" />
      {night && <circle className="fp-mini-moon" cx="186" cy="22" r="9" />}
      {/* ground + road */}
      <rect className="fp-mini-ground" y="104" width="220" height="26" />
      <rect className="fp-mini-road" x="40" y="106" width="140" height="14" />
      <line className="fp-mini-dash" x1="44" y1="113" x2="178" y2="113" />

      {/* site study: a pin and people waiting to cross */}
      {stage === 0 && (
        <g>
          <path className="fp-mini-pin" d="M110 44 c-10 0 -17 7 -17 16 c0 12 17 30 17 30 s17 -18 17 -30 c0 -9 -7 -16 -17 -16 z" />
          <circle cx="110" cy="60" r="6" fill="#fff" />
          <circle className="fp-mini-dot" cx="30" cy="100" r="4" />
          <circle className="fp-mini-dot" cx="22" cy="100" r="4" />
          <circle className="fp-mini-dot" cx="192" cy="100" r="4" />
        </g>
      )}

      {/* design: the whole bridge drawn as a dashed outline */}
      {stage === 1 && (
        <g className="fp-mini-plan">
          <rect x="34" y="44" width="152" height="18" />
          <path d="M28 44 Q110 30 192 44" />
          <line x1="48" y1="62" x2="48" y2="104" />
          <line x1="172" y1="62" x2="172" y2="104" />
          <path d="M34 62 L12 104 M186 62 L208 104" />
        </g>
      )}

      {/* steel made off-site: columns up, girder parts on the ground */}
      {stage === 2 && (
        <g>
          <rect className="fp-mini-steel" x="44" y="62" width="8" height="42" />
          <rect className="fp-mini-steel" x="168" y="62" width="8" height="42" />
          <rect className="fp-mini-steel" x="6" y="94" width="30" height="8" />
          <rect className="fp-mini-steel" x="6" y="84" width="30" height="8" />
          <rect className="fp-mini-steel" x="184" y="94" width="30" height="8" />
        </g>
      )}

      {/* lifted in at night: crane hook holding the span */}
      {stage === 3 && (
        <g>
          <rect className="fp-mini-steel" x="44" y="62" width="8" height="42" />
          <rect className="fp-mini-steel" x="168" y="62" width="8" height="42" />
          <line className="fp-mini-cable" x1="110" y1="0" x2="110" y2="30" />
          <line className="fp-mini-cable" x1="110" y1="30" x2="60" y2="44" />
          <line className="fp-mini-cable" x1="110" y1="30" x2="160" y2="44" />
          <rect className="fp-mini-steel" x="36" y="44" width="148" height="12" />
        </g>
      )}

      {/* finished bridge */}
      {full && (
        <g>
          <rect className="fp-mini-steel" x="44" y="62" width="8" height="42" />
          <rect className="fp-mini-steel" x="168" y="62" width="8" height="42" />
          <path className="fp-mini-stairs" d="M34 52 L14 104 L22 104 L40 58 Z M186 52 L206 104 L198 104 L180 58 Z" />
          <rect className="fp-mini-deck" x="34" y="44" width="152" height="18" />
          <rect className="fp-mini-panel" x="42" y="47" width="136" height="12" />
          <path className="fp-mini-roof" d="M28 32 Q110 20 192 32" />
          {[50, 74, 98, 122, 146, 170].map((x) => (
            <line key={x} className="fp-mini-post" x1={x} y1="30" x2={x} y2="44" />
          ))}
          {stage === 5 &&
            [62, 86, 110, 134, 158].map((x) => <circle key={x} className="fp-mini-lamp" cx={x} cy="31" r="2.5" />)}
          {stage === 5 && (
            <g className="fp-mini-walkers">
              <circle cx="80" cy="37" r="3" />
              <circle cx="128" cy="37" r="3" />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

/* a small car seen from the side, used in the compare scene */
const CAR_SIDE =
  "M3 18.5 C3 14.5 5 13.2 9 12.6 L17 11.6 L23.5 5 C25.4 3.2 27.4 2.6 31 2.6 L43 2.6 C46.6 2.6 48.6 3.6 51.2 6.2 L56.4 11.4 C60.2 11.9 62 13.4 62 16.4 L62 19.4 C62 20.4 61.2 21.2 60.2 21.2 L4.6 21.2 C3.7 21.2 3 20.5 3 19.6 Z";

function SceneCar({ x, y, colour, flip = false }: { x: number; y: number; colour: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -2.2 : 2.2} 2.2)`}>
      <path d={CAR_SIDE} fill={colour} stroke="rgba(0,0,0,0.35)" strokeWidth="0.6" />
      <path d="M25 10.6 L29.6 5.4 L37.6 5.4 L37.6 10.6 Z M39.6 10.6 L39.6 5.4 L45 5.4 L50.4 10.6 Z" fill="#9ec3d9" />
      <circle cx="15" cy="21" r="5.2" fill="#18181a" />
      <circle cx="50" cy="21" r="5.2" fill="#18181a" />
      <circle cx="15" cy="21" r="2.2" fill="#c9ccd1" />
      <circle cx="50" cy="21" r="2.2" fill="#c9ccd1" />
    </g>
  );
}

function ScenePerson({ x, y, colour }: { x: number; y: number; colour: string }) {
  return (
    <g fill={colour}>
      <circle cx={x} cy={y} r="8" />
      <rect x={x - 8} y={y + 11} width="16" height="30" rx="7" />
      <rect x={x - 7} y={y + 38} width="5" height="16" rx="2" />
      <rect x={x + 2} y={y + 38} width="5" height="16" rx="2" />
    </g>
  );
}

/* the shared street: sky, city, footpaths and road */
function Street() {
  return (
    <>
      <rect width="1200" height="500" className="fp-cmp-sky" />
      <path
        className="fp-cmp-city"
        d="M0 330 V250 H60 V210 H120 V270 H170 V180 H240 V240 H300 V200 H360 V280 H430 V230 H500 V190 H560 V260 H640 V220 H700 V170 H770 V250 H830 V210 H900 V270 H960 V200 H1030 V240 H1100 V190 H1160 V260 H1200 V330 Z"
      />
      <rect y="330" width="1200" height="24" className="fp-cmp-path" />
      <rect y="354" width="1200" height="120" className="fp-cmp-road" />
      <line x1="0" y1="414" x2="1200" y2="414" className="fp-cmp-dash" />
      <rect y="474" width="1200" height="26" className="fp-cmp-path" />
    </>
  );
}

/* ======================================================================
   SAME ROAD – drag the handle to compare: without a bridge / with a bridge
   Traffic flows on the bridge side, and is stuck on the other side.
   ====================================================================== */
const FLOW_RIGHT = ["#f4f4f2", "#b3161c", "#1d4e9e"];
const FLOW_LEFT = ["#1f2024", "#b9bcc2", "#6e0a0e"];

function CompareRoad() {
  const [pos, setPos] = useState(50);

  return (
    <section className="fp-section fp-section--tint">
      <div className="fp-head">
        <span className="fp-kicker">Same road, two stories</span>
        <h2>
          See the difference <span>a bridge makes.</span>
        </h2>
        <p>Drag the handle across the street.</p>
      </div>

      <div className="fp-compare" style={{ "--pos": `${pos}%` } as CSSProperties}>
        {/* WITH a bridge (underneath) – cars keep moving */}
        <svg className="fp-cmp-scene" viewBox="0 0 1200 500" aria-hidden="true">
          <Street />
          {FLOW_RIGHT.map((c, i) => (
            <g key={c} className="fp-move fp-move--r" style={{ animationDelay: `${-i * 2.4}s` }}>
              <SceneCar x={0} y={364} colour={c} />
            </g>
          ))}
          {FLOW_LEFT.map((c, i) => (
            <g key={c} className="fp-move fp-move--l" style={{ animationDelay: `${-i * 2.8}s` }}>
              <SceneCar x={140} y={424} colour={c} flip />
            </g>
          ))}
          {/* bridge with stairs */}
          <path className="fp-cmp-stairs" d="M250 170 L150 330 L178 330 L268 186 Z M950 170 L1050 330 L1022 330 L932 186 Z" />
          <rect className="fp-cmp-col" x="320" y="230" width="18" height="124" />
          <rect className="fp-cmp-col" x="862" y="230" width="18" height="124" />
          <rect className="fp-cmp-deck" x="240" y="170" width="720" height="60" />
          <rect className="fp-cmp-panel" x="268" y="180" width="664" height="40" />
          <text className="fp-cmp-panel-text" x="600" y="207" textAnchor="middle">
            YOUR BRAND HERE
          </text>
          <path className="fp-cmp-roof" d="M230 120 Q600 92 970 120" />
          {[260, 340, 420, 500, 580, 660, 740, 820, 900].map((x) => (
            <line key={x} className="fp-cmp-post" x1={x} y1="114" x2={x} y2="170" />
          ))}
          <g className="fp-cmp-walk">
            <ScenePerson x={420} y={112} colour="#6e0a0e" />
          </g>
          <g className="fp-cmp-walk fp-cmp-walk--back">
            <ScenePerson x={720} y={112} colour="#8aac0b" />
          </g>
        </svg>

        {/* WITHOUT a bridge (on top, cut by the handle) – a traffic jam */}
        <svg className="fp-cmp-scene fp-cmp-top" viewBox="0 0 1200 500" aria-hidden="true">
          <Street />
          {[40, 190, 340].map((x, i) => (
            <g key={x} className="fp-inch" style={{ animationDelay: `${i * 0.3}s` }}>
              <SceneCar x={x} y={364} colour={FLOW_RIGHT[i]} />
            </g>
          ))}
          {[1020, 1170, 1320].map((x, i) => (
            <g key={x} className="fp-inch fp-inch--l" style={{ animationDelay: `${i * 0.3}s` }}>
              <SceneCar x={x - 140} y={424} colour={FLOW_LEFT[i]} flip />
            </g>
          ))}
          {/* people crossing through the traffic */}
          <ScenePerson x={520} y={350} colour="#6e0a0e" />
          <ScenePerson x={565} y={358} colour="#1d4e9e" />
          <ScenePerson x={640} y={346} colour="#8aac0b" />
          {/* warning sign */}
          <g className="fp-cmp-warn">
            <path d="M580 210 L630 296 H530 Z" />
            <rect x="576" y="236" width="8" height="34" rx="3" />
            <circle cx="580" cy="282" r="5" />
          </g>
          {/* horns */}
          <g className="fp-cmp-honk">
            <rect x="330" y="300" width="96" height="36" rx="18" />
            <text x="378" y="324" textAnchor="middle">HONK!</text>
          </g>
          <g className="fp-cmp-honk fp-cmp-honk--2">
            <rect x="830" y="300" width="96" height="36" rx="18" />
            <text x="878" y="324" textAnchor="middle">HONK!</text>
          </g>
        </svg>

        <span className="fp-cmp-tag fp-cmp-tag--bad">Without a bridge</span>
        <span className="fp-cmp-tag fp-cmp-tag--good">With a foot over bridge</span>

        {/* the handle */}
        <span className="fp-cmp-line" aria-hidden="true">
          <span className="fp-cmp-knob">
            <MoveHorizontal size={20} />
          </span>
        </span>
        <input
          className="fp-cmp-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare a road without and with a foot over bridge"
        />
      </div>
    </section>
  );
}

/* ======================================================================
   SECTIONS
   ====================================================================== */

/* HERO – your bridge photo full screen, like the Multilevel Parking page */
function Hero() {
  return (
    <section className="fh">
      <img className="fh-img" src={fobPhoto} alt="" />
      <div className="fh-shade" />
      <div className="fh-content">
        <nav className="fh-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>Foot Over Bridges</span>
        </nav>
        <span className="fp-kicker fp-kicker--light">Infrastructure</span>
        <h1>
          Our Foot Over Bridge <span>Capability</span>
        </h1>
        <p>Safer pedestrian crossings and smoother traffic on busy city roads.</p>
        <div className="fp-actions">
          <Link to="/contact" className="fp-btn fp-btn--green">
            Talk to our team <ArrowRight size={18} />
          </Link>
          <a href="#fp-parts" className="fp-btn fp-btn--ghost">
            See how it works
          </a>
        </div>
      </div>
      <span className="fh-badge">
        <MapPin size={15} /> Built &amp; maintained by Nava Nirman, Hyderabad
      </span>
    </section>
  );
}

/* SAFE PEDESTRIAN MOVEMENT – a real photo that zooms into each point */
function PhotoFocus() {
  const [active, setActive] = useAutoStep(POINTS.length, 5000);

  return (
    <section className="fp-section pf-section" id="fp-parts">
      <div className="pf-grid">
        <div className="pf-frame">
          {POINTS.map((p, i) => (
            <img
              key={p.title}
              src={p.img}
              alt=""
              className={i === active ? "is-active" : ""}
              style={{ "--focus": p.focus, "--zoom": p.zoom } as CSSProperties}
            />
          ))}
          <div className="pf-shade" />
          <span className="pf-caption" key={active}>
            {(() => {
              const Icon = POINTS[active].icon;
              return <Icon size={18} />;
            })()}
            {POINTS[active].title}
          </span>
        </div>

        <div className="pf-text">
          <span className="fp-kicker">Safe pedestrian movement</span>
          <h2>
            Why a foot over bridge <span>works.</span>
          </h2>
          <ul className="pf-list">
            {POINTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <li key={p.title} className={i === active ? "is-active" : ""}>
                  <button onClick={() => setActive(i)}>
                    <span className="pf-icon">
                      <Icon size={20} />
                    </span>
                    <span className="pf-body">
                      <strong>{p.title}</strong>
                      <small>{p.text}</small>
                    </span>
                    {i === active && <i className="pf-timer" key={active} />}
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

/* BUILT FOR EVERYONE – a photo grid, one real photo tile per feature */
function PhotoGrid() {
  return (
    <section className="fp-section pg-section">
      <div className="fp-head">
        <span className="fp-kicker">Built for everyone</span>
        <h2>
          Everything a safe crossing <span>needs.</span>
        </h2>
        <p>Features we can build into a foot over bridge, depending on the site.</p>
      </div>

      <div className="pg-grid">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <article key={f.title} className={`pg-tile pg-tile--${i}`}>
              <span
                className="pg-img"
                style={{ backgroundImage: `url("${f.img}")`, backgroundPosition: f.pos }}
              />
              <span className="pg-shade" />
              <div className="pg-body">
                <span className="pg-icon">
                  <Icon size={20} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* VALUE TO URBAN BODIES – a full-width photo band with the values on glass cards */
function PhotoValues() {
  return (
    <section className="pv-section" style={{ backgroundImage: `url("${hitechSkywalk}")` }}>
      <div className="pv-shade" />
      <div className="pv-in">
        <div className="fp-head fp-head--light">
          <span className="fp-kicker fp-kicker--light">Value to urban bodies</span>
          <h2>
            What a city <span>gains.</span>
          </h2>
        </div>
        <ul className="pv-grid">
          {VALUES.map((v) => (
            <li key={v}>
              <CheckCircle2 size={26} />
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* NEED A SAFE CROSSING – a pedestrian signal counts down, then says WALK */
function SignalCta() {
  const [count, setCount] = useState(9);
  const walk = count <= 0;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(0);
      return;
    }
    const id = setTimeout(() => setCount((n) => (n <= -4 ? 9 : n - 1)), 1000);
    return () => clearTimeout(id);
  }, [count]);

  return (
    <section className={`fp-signal-cta ${walk ? "is-walk" : ""}`}>
      <div className="fp-signal-cta-in">
        <div className="fp-bigsignal" aria-hidden="true">
          <span className="fp-big-lamp fp-big-lamp--red">
            <svg viewBox="0 0 24 40">
              <circle cx="12" cy="5" r="4" />
              <path d="M7 11 H17 V25 H15 V38 H13 V26 H11 V38 H9 V25 H7 Z" />
            </svg>
          </span>
          <span className="fp-big-lamp fp-big-lamp--green">
            <svg viewBox="0 0 24 40">
              <circle cx="13" cy="5" r="4" />
              <path d="M11 11 L16 12 L19 20 L17 21 L15 16 L14 24 L19 37 L16.5 38 L12 27 L9 38 L6.5 37 L10 24 L10 16 L8 21 L6 20 Z" />
            </svg>
          </span>
          <span className="fp-big-count">{walk ? "GO" : String(count).padStart(2, "0")}</span>
        </div>

        <div className="fp-signal-cta-text">
          <span className="fp-signal-cta-state">{walk ? "Walk – it's safe to cross" : "Wait – traffic is moving"}</span>
          <h2>Need a safe crossing on a busy road?</h2>
          <p>Tell us about the location – we'll help you plan the right foot over bridge.</p>
        </div>

        <Link to="/contact" className="fp-btn fp-btn--green fp-signal-cta-btn">
          Contact Us <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

/* HOW A BRIDGE COMES UP – one big picture that builds itself */
function BuildStory() {
  const [step, setStep] = useAutoStep(BUILD.length, 3500);
  return (
    <section className="fp-section">
      <div className="fp-head">
        <span className="fp-kicker">From plan to crossing</span>
        <h2>
          How a bridge <span>comes up.</span>
        </h2>
      </div>
      <div className="fp-story">
        <div className="fp-story-stage">
          <span className="fp-story-tag">{BUILD[step].title}</span>
          <div className="fp-story-pic" key={step}>
            <MiniBridge stage={step} />
          </div>
          <div className="fp-story-bar">
            <span style={{ width: `${((step + 1) / BUILD.length) * 100}%` }} />
          </div>
        </div>
        <ol className="fp-story-steps">
          {BUILD.map((b, i) => (
            <li key={b.title}>
              <button
                className={`${i === step ? "is-now" : ""} ${i < step ? "is-done" : ""}`}
                onClick={() => setStep(i)}
              >
                <strong>{b.title}</strong>
                <em>{b.text}</em>
                {i === step && <i className="fp-story-timer" key={step} />}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ======================================================================
   PAGE
   ====================================================================== */
export default function FootOverBridge() {
  // start at the top when the page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="fp-page">
      <Hero />
      <CompareRoad />
      <PhotoFocus />
      <PhotoGrid />
      <BuildStory />
      <PhotoValues />
      <SignalCta />
    </div>
  );
}