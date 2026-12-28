import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Car,
  ShieldCheck,
  Wrench,
  Play,
  Pause,
  ChevronRight,
  CreditCard,
  RotateCw,
  Lock,
  LogOut,
  Sparkles,
} from "lucide-react";
import "./MultilevelParking.css";

/* the same KBR Park video used on the Home page (in src/assets) */
import KBR_VIDEO from "../assets/Multilevel Rotary Parking by Nava Nirman in association with GHMC at KBR Park - Copy.mp4";

/* ======================================================================
   CONTENT – change text here
   ====================================================================== */

/* 1. Same land, more cars – 405 sq m at KBR Park holds 72 cars.
   FLAT_CARS is a rough, illustrative figure for a normal flat car park. */
const PLOT = "405 sq m";
const TOWER_CARS = 72;
const FLAT_CARS = 16;

/* 2. How a car gets parked (rotary system) */
const PARK_STEPS = [
  { icon: Car, title: "Drive onto the platform", text: "Pull straight onto the empty platform at ground level." },
  { icon: CreditCard, title: "Tap your RFID card", text: "Your smart card tells the system which platform is yours." },
  { icon: RotateCw, title: "The tower turns", text: "Platforms rotate like a Ferris wheel – every car stays level." },
  { icon: Lock, title: "Stored safely", text: "Your car waits up in the tower, watched by CCTV and sensors." },
  { icon: LogOut, title: "Tap again to leave", text: "The tower brings your car back down, ready to drive out." },
];
/* where the tower stands for each step (0 = your car at the bottom, 50 = at the top) */
const STEP_TURN = [0, 0, 50, 50, 100];

/* 3. Smart land utilization – problem on the front, answer on the back */
const PROBLEMS = [
  {
    icon: Building2,
    problem: "Not enough land",
    answer: "Vertical development can create substantial parking capacity within a compact footprint.",
  },
  {
    icon: Car,
    problem: "Cars on every roadside",
    answer: "Organised parking can reduce dependence on roadside and unauthorised parking.",
  },
  {
    icon: ShieldCheck,
    problem: "Unsafe, cluttered streets",
    answer: "Well-managed facilities improve convenience, safety and the overall urban environment.",
  },
  {
    icon: Wrench,
    problem: "Infrastructure that ages fast",
    answer: "Professional maintenance protects the value and appearance of the infrastructure.",
  },
];

/* 4. What we do – the five stages (edit text here) */
const WHAT_WE_DO = [
  { title: "Plan", text: "Understand the location, demand and urban requirement." },
  { title: "Develop", text: "Create a practical and efficient infrastructure solution." },
  { title: "Construct", text: "Deliver functional, quality-focused infrastructure." },
  { title: "Operate", text: "Support smooth and professional facility operations." },
  { title: "Maintain", text: "Keep the asset clean, safe, presentable and functional." },
];
const STEP_TIME = 3500; // ms each stage stays on screen

/* 5. KBR Park spec sheet */
const KBR_SPECS = [
  { label: "Capacity", value: "72 cars" },
  { label: "Footprint", value: "405 sq m" },
  { label: "Access", value: "RFID smart card" },
  { label: "Safety", value: "EV charging, CCTV & sensors" },
  { label: "Model", value: "PPP, with GHMC" },
  { label: "Location", value: "KBR Park, Jubilee Hills" },
];

/* ======================================================================
   CAR DRAWINGS – side view and top view
   ====================================================================== */
/* front view – the car faces you, like on the KBR Park rotary platforms */
const CAR_FRONT_BODY =
  "M3 17 C3 14 5 13 8 13 L9 13 L13 4 C13.6 2.8 14.6 2 16 2 L32 2 C33.4 2 34.4 2.8 35 4 L39 13 L40 13 C43 13 45 14 45 17 L45 28 C45 29.5 44 30 42.5 30 L5.5 30 C4 30 3 29.5 3 28 Z";
const CAR_FRONT_GLASS =
  "M12.5 12 L15.5 5 C15.8 4.4 16.3 4 17 4 L31 4 C31.7 4 32.2 4.4 32.5 5 L35.5 12 Z";

function CarFront() {
  return (
    <svg className="car-front" viewBox="0 0 48 36" aria-hidden="true">
      <rect className="car-tyre" x="5" y="26" width="8" height="9" rx="2" />
      <rect className="car-tyre" x="35" y="26" width="8" height="9" rx="2" />
      <rect className="car-mirror" x="0.5" y="10" width="5" height="3.6" rx="1.2" />
      <rect className="car-mirror" x="42.5" y="10" width="5" height="3.6" rx="1.2" />
      <path className="car-body" d={CAR_FRONT_BODY} />
      <path className="car-glass" d={CAR_FRONT_GLASS} />
      <rect className="car-light" x="5.5" y="16.5" width="8" height="4" rx="1.6" />
      <rect className="car-light" x="34.5" y="16.5" width="8" height="4" rx="1.6" />
      <rect className="car-grille" x="16" y="17" width="16" height="5" rx="1.5" />
      <rect className="car-bumper" x="4" y="24.5" width="40" height="4" rx="1.6" />
      <rect className="car-plate" x="19.5" y="25" width="9" height="3" rx="0.6" />
    </svg>
  );
}

/* top view – used in the flat car park */
function CarTop() {
  return (
    <svg className="car-top" viewBox="0 0 26 48" aria-hidden="true">
      <rect className="car-body" x="2" y="1" width="22" height="46" rx="8" />
      <rect className="car-mirror" x="0" y="15" width="3" height="4" rx="1" />
      <rect className="car-mirror" x="23" y="15" width="3" height="4" rx="1" />
      <path className="car-glass" d="M5 14 Q13 9.5 21 14 L20 19.5 Q13 17.5 6 19.5 Z" />
      <rect className="car-roof" x="6.5" y="20.5" width="13" height="13" rx="3" />
      <path className="car-glass" d="M6 35 Q13 37 20 35 L21 39.5 Q13 42.5 5 39.5 Z" />
      <rect className="car-light" x="5" y="2" width="4" height="2.2" rx="1" />
      <rect className="car-light" x="17" y="2" width="4" height="2.2" rx="1" />
    </svg>
  );
}

/* real car colours, used in turn */
const CAR_COLOURS = ["#f4f4f2", "#b9bcc2", "#1f2024", "#b3161c", "#1d4e9e", "#6e0a0e", "#8aac0b", "#5b5f66"];

/* the other cars in the tower – no green, so only "your car" is green */
const OTHER_COLOURS = CAR_COLOURS.filter((c) => c !== "#8aac0b");

/* ======================================================================
   helpers
   ====================================================================== */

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

/* a number that counts smoothly to a new value */
function useCount(target: number) {
  const [n, setN] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 900, 1);
      const v = Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3)));
      setN(v);
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return n;
}

/* ---------- 1. Same land, more cars ---------- */
function SameLand() {
  const [mode, setMode] = useAutoStep(2, 4200); // 0 = flat, 1 = tower
  const tower = mode === 1;
  const count = useCount(tower ? TOWER_CARS : FLAT_CARS);

  // where each little car sits in each layout (in % of the plot)
  const cars = Array.from({ length: TOWER_CARS }).map((_, i) => {
    // flat: 2 rows of 8 cars, seen from above, with a driveway between
    const fx = 8 + (i % 8) * 11.2;
    const fy = i < 8 ? 18 : 62;
    // tower: 6 towers, 12 cars high, seen from the side
    const col = i % 6;
    const row = Math.floor(i / 6);
    const tx = 9.6 + col * 14.6; // centred in each tower frame
    const ty = 88 - row * 6.6;
    return { fx, fy, tx, ty, inFlat: i < FLAT_CARS };
  });

  return (
    <section className="mp-section">
      <div className="mp-head">
        <span className="mp-kicker">Smart land utilization</span>
        <h2>
          Same land. <span>Far more cars.</span>
        </h2>
        <p>Watch what the same {PLOT} plot holds when parking goes vertical.</p>
      </div>

      <div className="mp-land">
        <div className={`mp-plot ${tower ? "is-tower" : ""}`} aria-hidden="true">
          {/* painted parking bays and a real road (flat car park only) */}
          <span className="mp-plot-bays mp-plot-bays--top" />
          <span className="mp-plot-bays mp-plot-bays--bottom" />
          <span className="mp-plot-road">
            <span className="mp-road-car" style={{ color: "#1d4e9e" }}>
              <CarTop />
            </span>
          </span>
          {Array.from({ length: 6 }).map((_, c) => (
            <span key={c} className="mp-plot-frame" style={{ left: `${6.5 + c * 14.6}%` }} />
          ))}
          {cars.map((c, i) => (
            <span
              key={i}
              className={`mp-pcar ${!tower && !c.inFlat ? "is-hidden" : ""}`}
              style={
                {
                  left: `${tower ? c.tx : c.fx}%`,
                  top: `${tower ? c.ty : c.fy}%`,
                  color: CAR_COLOURS[(i * 3) % CAR_COLOURS.length],
                  transitionDelay: `${(tower ? i : TOWER_CARS - i) * 8}ms`,
                } as CSSProperties
              }
            >
              <CarTop />
              <CarFront />
            </span>
          ))}
          <span className="mp-plot-size">{PLOT}</span>
        </div>

        <div className="mp-land-side">
          <div className="mp-toggle" role="tablist" aria-label="Parking type">
            <button className={!tower ? "is-active" : ""} onClick={() => setMode(0)} role="tab" aria-selected={!tower}>
              Flat parking
            </button>
            <button className={tower ? "is-active" : ""} onClick={() => setMode(1)} role="tab" aria-selected={tower}>
              Rotary tower
            </button>
          </div>

          <div className="mp-count">
            <strong>{count}</strong>
            <span>cars on {PLOT}</span>
          </div>

          <div className="mp-bars">
            <div className="mp-bar">
              <span>Flat parking</span>
              <i style={{ width: `${(FLAT_CARS / TOWER_CARS) * 100}%` }} />
              <b>≈ {FLAT_CARS}</b>
            </div>
            <div className="mp-bar mp-bar--tower">
              <span>Rotary tower</span>
              <i style={{ width: "100%" }} />
              <b>{TOWER_CARS}</b>
            </div>
          </div>
          <p className="mp-note">
            Flat-parking figure is a rough, illustrative estimate. 72 cars on 405 sq m is our KBR Park
            installation.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. How a car gets parked ---------- */
const PLATFORMS = 12;

function HowItParks() {
  const [step, setStep] = useAutoStep(PARK_STEPS.length, 3600);
  const turn = STEP_TURN[step];

  return (
    <section className="mp-section mp-section--dark">
      <div className="mp-how">
        {/* the tower */}
        <div className="mp-rig" aria-hidden="true">
          <div className="mp-rig-tower" style={{ "--turn": `${turn}%` } as CSSProperties}>
            {Array.from({ length: PLATFORMS }).map((_, i) => (
              <span
                key={i}
                className={`mp-plat ${i === 0 ? "is-yours" : ""} ${i % 3 === 1 ? "is-empty" : ""}`}
                style={
                  {
                    "--base": `${42.7 + (i * 100) / PLATFORMS}%`,
                    color: i === 0 ? "#8aac0b" : OTHER_COLOURS[(i * 5) % OTHER_COLOURS.length],
                  } as CSSProperties
                }
              >
                <CarFront />
              </span>
            ))}
          </div>
          <span className="mp-rig-ground" />
          <span className={`mp-rfid ${step === 1 || step === 4 ? "is-on" : ""}`}>
            <CreditCard size={20} />
          </span>
          <span className="mp-rig-label">
            <span className="mp-rig-car" style={{ color: "#8aac0b" }}>
              <CarFront />
            </span>
            Your car
          </span>
        </div>

        {/* the steps */}
        <div className="mp-how-text">
          <span className="mp-kicker mp-kicker--light">How it works</span>
          <h2>
            Park in seconds. <span>No ramps, no hunting.</span>
          </h2>
          <ol className="mp-steps">
            {PARK_STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.title} className={i === step ? "is-active" : i < step ? "is-done" : ""}>
                  <button onClick={() => setStep(i)}>
                    <span className="mp-step-icon">
                      <Icon size={20} />
                    </span>
                    <span className="mp-step-text">
                      <strong>{s.title}</strong>
                      <small>{s.text}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Problem → answer flip cards ---------- */
function ProblemCards() {
  const [flipped, setFlipped] = useAutoStep(PROBLEMS.length + 1, 2600); // flips them one by one

  return (
    <section className="mp-section mp-section--tint">
      <div className="mp-head">
        <span className="mp-kicker">The city problem</span>
        <h2>
          Four city problems. <span>One smart answer.</span>
        </h2>
        <p>Hover or tap a card to see how multilevel parking answers it.</p>
      </div>
      <div className="mp-flips">
        {PROBLEMS.map((p, i) => {
          const Icon = p.icon;
          return (
            <button
              key={p.problem}
              className={`mp-flip ${i < flipped ? "is-flipped" : ""}`}
              onClick={() => setFlipped(i < flipped ? i : i + 1)}
            >
              <span className="mp-flip-inner">
                <span className="mp-flip-front">
                  <em>Problem</em>
                  <Icon size={40} />
                  <strong>{p.problem}</strong>
                </span>
                <span className="mp-flip-back">
                  <em>Our answer</em>
                  <Sparkles size={22} />
                  <span>{p.answer}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- 4. What we do – a drawing that builds itself stage by stage ---------- */
function WhatWeDo() {
  const [step, setStep] = useAutoStep(WHAT_WE_DO.length, STEP_TIME);

  const at = (n: number) => (step >= n ? "on" : "");
  const only = (n: number) => (step === n ? "on" : "");

  return (
    <section className="mp-section wd-section">
      <div className="mp-head">
        <span className="mp-kicker">What we do</span>
        <h2>
          From an empty site <span>to a landmark.</span>
        </h2>
        <p>End-to-end capability – from project concept to long-term maintenance.</p>
      </div>

      <div className="wd-grid">
        {/* ---------- the drawing ---------- */}
        <div className="wd-stage" aria-hidden="true">
          <span className="wd-stage-tag">{WHAT_WE_DO[step].title}</span>
          <svg viewBox="0 0 400 260">
            {/* ground */}
            <line x1="20" y1="230" x2="380" y2="230" className="wd-ground" />

            {/* PLAN: location pin + dashed outline */}
            <g className={`wd-l wd-pin ${only(0)}`}>
              <path d="M200 120 c-14 0 -24 10 -24 24 c0 18 24 40 24 40 s24 -22 24 -40 c0 -14 -10 -24 -24 -24z" />
              <circle cx="200" cy="144" r="8" className="wd-pin-dot" />
              <ellipse cx="200" cy="230" rx="40" ry="6" className="wd-pin-ring" />
            </g>
            <g className={`wd-l wd-dash ${step <= 1 ? "on" : ""}`}>
              <rect x="80" y="40" width="240" height="110" />
              <line x1="185" y1="150" x2="185" y2="230" />
              <line x1="215" y1="150" x2="215" y2="230" />
            </g>

            {/* DEVELOP: dimensions */}
            <g className={`wd-l wd-dim ${only(1)}`}>
              <line x1="80" y1="24" x2="320" y2="24" />
              <line x1="80" y1="18" x2="80" y2="30" />
              <line x1="320" y1="18" x2="320" y2="30" />
              <text x="200" y="18">40 ft</text>
              <line x1="340" y1="40" x2="340" y2="150" />
              <line x1="334" y1="40" x2="346" y2="40" />
              <line x1="334" y1="150" x2="346" y2="150" />
              <text x="360" y="99">20 ft</text>
            </g>

            {/* CONSTRUCT: posts, frame, scaffold */}
            <g className={`wd-l wd-build ${at(2)}`}>
              <rect x="182" y="150" width="10" height="80" className="wd-post" />
              <rect x="208" y="150" width="10" height="80" className="wd-post" />
              <rect x="80" y="40" width="240" height="110" className="wd-frame" />
              <path d="M80 95 H320 M140 40 V150 M200 40 V150 M260 40 V150" className="wd-truss" />
            </g>
            <g className={`wd-l wd-scaffold ${only(2)}`}>
              <path d="M60 230 V60 M74 230 V60 M60 200 H74 M60 160 H74 M60 120 H74 M60 80 H74 M60 200 L74 160 M60 160 L74 120 M60 120 L74 80" />
              <path d="M330 230 V30 H250 M330 30 L300 30" />
              <line x1="270" y1="30" x2="270" y2="60" className="wd-hook" />
            </g>

            {/* OPERATE: finished board + lights */}
            <g className={`wd-l wd-live ${at(3)}`}>
              <rect x="80" y="40" width="240" height="110" className="wd-board" />
              <rect x="80" y="138" width="240" height="12" className="wd-board-band" />
              <text x="200" y="92" className="wd-board-big">YOUR BRAND</text>
              <text x="200" y="116" className="wd-board-small">IN THE RIGHT PLACE</text>
              {[120, 200, 280].map((x) => (
                <g key={x}>
                  <path d={`M${x} 40 V28 H${x - 10}`} className="wd-lamp-arm" />
                  <rect x={x - 22} y="24" width="16" height="6" rx="2" className="wd-lamp" />
                  <path d={`M${x - 22} 30 L${x - 40} 70 H${x + 8} L${x - 6} 30Z`} className="wd-beam" />
                </g>
              ))}
            </g>

            {/* MAINTAIN: ladder, worker, check badge */}
            <g className={`wd-l wd-care ${only(4)}`}>
              <path d="M330 230 L300 60 M350 230 L320 60 M326 206 H346 M321 176 H341 M316 146 H336 M311 116 H331 M306 86 H326" />
              <circle cx="322" cy="66" r="7" className="wd-head" />
              <path d="M322 73 V100 M322 82 L306 70 M322 100 L314 118 M322 100 L330 118" />
              <circle cx="110" cy="190" r="18" className="wd-badge" />
              <path d="M101 190 L108 197 L120 184" className="wd-tick" />
            </g>
          </svg>

          {/* progress along the bottom */}
          <div className="wd-bar">
            <span style={{ width: `${((step + 1) / WHAT_WE_DO.length) * 100}%` }} />
          </div>
        </div>

        {/* ---------- the five stages ---------- */}
        <ol className="wd-steps">
          {WHAT_WE_DO.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className={`wd-step ${i === step ? "is-now" : ""} ${i < step ? "is-done" : ""}`}
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
              >
                <span className="wd-body">
                  <strong>{s.title}</strong>
                  <em>{s.text}</em>
                </span>
                {i === step && <i className="wd-timer" key={step} />}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 5. KBR Park as an engineering blueprint (no video) ---------- */
function KbrBlueprint() {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  // draw the blueprint lines when the section scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const towers = Array.from({ length: 6 }).map((_, i) => 40 + i * 88);

  return (
    <section className="mp-section mp-bp-section" id="kbr-park">
      <div className={`mp-bp ${drawn ? "is-drawn" : ""}`} ref={ref}>
        {/* ---------- the drawing ---------- */}
        <div className="mp-bp-sheet">
          <span className="mp-bp-stamp">
            Drawing · KBR-MLCP-01
            <br />
            <b>Built &amp; operating</b>
          </span>
          <svg viewBox="0 0 600 440" role="img" aria-label="Blueprint drawing of the KBR Park rotary parking towers">
            {/* ground */}
            <line className="bp-line bp-ground" x1="10" y1="360" x2="590" y2="360" />
            {/* six rotary towers */}
            {towers.map((x, i) => (
              <g key={i} className="bp-tower" style={{ "--d": `${0.15 + i * 0.12}s` } as CSSProperties}>
                <path
                  className="bp-line"
                  d={`M ${x} 360 L ${x} 70 A 34 34 0 0 1 ${x + 68} 70 L ${x + 68} 360`}
                />
                {/* platforms with cars */}
                {Array.from({ length: 6 }).map((_, r) => (
                  <g key={r}>
                    <line className="bp-thin" x1={x + 8} y1={110 + r * 42} x2={x + 60} y2={110 + r * 42} />
                    <svg className="bp-car" x={x + 19} y={83 + r * 42} width="30" height="23" viewBox="0 0 48 36">
                      <rect x="5" y="26" width="8" height="8" rx="2" />
                      <rect x="35" y="26" width="8" height="8" rx="2" />
                      <path d={CAR_FRONT_BODY} />
                      <path d={CAR_FRONT_GLASS} />
                      <rect x="6" y="17" width="7" height="3.5" rx="1.5" />
                      <rect x="35" y="17" width="7" height="3.5" rx="1.5" />
                    </svg>
                  </g>
                ))}
              </g>
            ))}

            {/* footprint dimension */}
            <g className="bp-dim">
              <line className="bp-thin" x1="40" y1="392" x2="568" y2="392" />
              <line className="bp-thin" x1="40" y1="382" x2="40" y2="402" />
              <line className="bp-thin" x1="568" y1="382" x2="568" y2="402" />
              <text x="304" y="420" textAnchor="middle">FOOTPRINT · 405 SQ M</text>
            </g>
            {/* height dimension */}
            <g className="bp-dim">
              <line className="bp-thin" x1="22" y1="36" x2="22" y2="360" />
              <line className="bp-thin" x1="14" y1="36" x2="30" y2="36" />
              <text x="16" y="200" transform="rotate(-90 16 200)" textAnchor="middle">
                VERTICAL ROTARY
              </text>
            </g>
          </svg>

          {/* callouts */}
          <span className="mp-bp-call mp-bp-call--a">
            <b>72</b> cars
          </span>
          <span className="mp-bp-call mp-bp-call--b">RFID smart-card gate</span>
          <span className="mp-bp-call mp-bp-call--c">EV charging</span>
          <span className="mp-bp-call mp-bp-call--d">CCTV &amp; sensors</span>
        </div>

        {/* ---------- the title block ---------- */}
        <div className="mp-bp-info">
          <span className="mp-kicker mp-kicker--light">Our landmark project</span>
          <h2>
            KBR Park, <span>Jubilee Hills</span>
          </h2>
          <p>
            Hyderabad's first automated smart rotary car parking, built by Nava Nirman Associates under the
            PPP model with the support of GHMC.
          </p>
          <table className="mp-bp-table">
            <tbody>
              {KBR_SPECS.map((s) => (
                <tr key={s.label}>
                  <th>{s.label}</th>
                  <td>{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   PAGE
   ====================================================================== */
export default function MultilevelParking() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  // start at the top when the page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="mp-page">
      {/* ===== 1. HERO with the KBR Park video behind ===== */}
      <section className="mp-hero">
        <video
          ref={videoRef}
          className="mp-hero-video"
          src={KBR_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div className="mp-hero-shade" />

        <div className="mp-hero-content">
          <nav className="mp-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>Multilevel Car Parking</span>
          </nav>
          <span className="mp-kicker">Infrastructure</span>
          <h1>
            Our Multilevel <span>Parking Capability</span>
          </h1>
          <p>A smart response to high parking demand and limited urban land.</p>
          <div className="mp-actions">
            <Link to="/contact" className="mp-btn mp-btn--green">
              Talk to our team <ArrowRight size={18} />
            </Link>
            <a href="#kbr-park" className="mp-btn mp-btn--ghost">
              See KBR Park project
            </a>
          </div>
        </div>

        <button
          className="mp-hero-play"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Pause" : "Play"}
        </button>
      </section>

      {/* ===== 2. SAME LAND, MORE CARS ===== */}
      <SameLand />

      {/* ===== 3. HOW A CAR GETS PARKED ===== */}
      <HowItParks />

      {/* ===== 4. CITY PROBLEMS → ANSWERS ===== */}
      <ProblemCards />

      {/* ===== 5. WHAT WE DO ===== */}
      <WhatWeDo />

      {/* ===== 6. KBR PARK ===== */}
      <KbrBlueprint />

      {/* ===== 7. CALL TO ACTION ===== */}
      <section className="mp-cta">
        <div>
          <h2>Planning parking for your city, campus or building?</h2>
          <p>Tell us about your site – we'll help you work out what fits.</p>
        </div>
        <Link to="/contact" className="mp-btn mp-btn--green">
          Contact Us <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}