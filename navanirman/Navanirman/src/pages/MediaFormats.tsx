import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Ruler, Eye, Target, Check } from "lucide-react";
import "./MediaFormats.css";

/* =====================================================================
   DATA – edit freely
   ===================================================================== */

type State = {
  id: string;
  name: string;
  short: string;
  cities: string[];
  note: string;
  x: number; // hex position on the map (%)
  y: number;
};

const STATES: State[] = [
  {
    id: "tg",
    name: "Telangana",
    short: "TG",
    cities: ["Hyderabad", "Secunderabad", "Warangal", "Karimnagar", "Nizamabad"],
    note: "Our home market – IT corridors, airport road, flyovers and busy junctions.",
    x: 50,
    y: 4,
  },
  {
    id: "ka",
    name: "Karnataka",
    short: "KA",
    cities: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
    note: "Tech parks, ring roads and high-footfall retail streets.",
    x: 34,
    y: 32,
  },
  {
    id: "ap",
    name: "Andhra Pradesh",
    short: "AP",
    cities: ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore"],
    note: "Port city arterials, highways and pilgrimage routes.",
    x: 66,
    y: 32,
  },
  {
    id: "kl",
    name: "Kerala",
    short: "KL",
    cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
    note: "Dense town centres, coastal highways and metro stretches.",
    x: 18,
    y: 60,
  },
  {
    id: "tn",
    name: "Tamil Nadu",
    short: "TN",
    cities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
    note: "Metro city arterials, IT expressways and industrial belts.",
    x: 50,
    y: 60,
  },
];

/* sizes in feet (typical – actual sites vary) */
type Format = {
  id: string;
  name: string;
  w: number;
  h: number;
  lift: number; // height of board bottom from the ground
  span?: boolean; // board spans across the road (gantry / FOB)
  where: string;
  best: string;
  view: string;
  scores: [number, number, number, number]; // reach, dwell time, impact, budget-friendly (1–5)
};

const FORMATS: Format[] = [
  {
    id: "hoarding",
    name: "Hoarding",
    w: 40,
    h: 20,
    lift: 8,
    where: "Main roads & junctions",
    best: "Big launches and city-wide awareness",
    view: "Seen from 150+ m",
    scores: [5, 2, 5, 3],
  },
  {
    id: "unipole",
    name: "Unipole",
    w: 40,
    h: 20,
    lift: 25,
    where: "Highways & flyovers",
    best: "Long-distance visibility above traffic",
    view: "Seen from 250+ m",
    scores: [5, 1, 5, 2],
  },
  {
    id: "gantry",
    name: "Gantry",
    w: 60,
    h: 10,
    lift: 18,
    span: true,
    where: "Across the full road",
    best: "Owning a stretch – every lane sees it",
    view: "Head-on to all traffic",
    scores: [5, 2, 4, 2],
  },
  {
    id: "fob",
    name: "Foot over bridge",
    w: 60,
    h: 8,
    lift: 20,
    span: true,
    where: "Pedestrian bridges",
    best: "Commuters on foot and in vehicles",
    view: "Head-on, both directions",
    scores: [4, 3, 4, 3],
  },
  {
    id: "led",
    name: "Digital LED",
    w: 20,
    h: 10,
    lift: 12,
    where: "Prime junctions",
    best: "Moving creatives and time-of-day messages",
    view: "Bright day and night",
    scores: [4, 3, 5, 2],
  },
  {
    id: "shelter",
    name: "Bus shelter",
    w: 6,
    h: 4,
    lift: 1.5,
    where: "Bus stops",
    best: "Eye-level reach to people who wait",
    view: "Close-up, long dwell",
    scores: [3, 5, 3, 4],
  },
  {
    id: "kiosk",
    name: "Pole kiosk",
    w: 3,
    h: 5,
    lift: 9,
    where: "Medians & long roads",
    best: "Repeat reminders along a route",
    view: "Seen in series",
    scores: [3, 2, 2, 5],
  },
  {
    id: "parking",
    name: "Car parking branding",
    w: 25,
    h: 12,
    lift: 3,
    where: "Multi-level car parks",
    best: "Drivers on entry, exit and every level",
    view: "Close-up, every visit",
    scores: [3, 5, 4, 4],
  },
];

const SCORE_LABELS = ["Reach", "Dwell time", "Impact", "Budget-friendly"];

/* stage size in feet */
const STAGE_W = 90;
const STAGE_H = 50;
const PERSON_H = 5.8;

/* =====================================================================
   PAGE
   ===================================================================== */
export default function MediaFormats() {
  const [stateId, setStateId] = useState("tg");
  const [formatId, setFormatId] = useState("hoarding");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const st = STATES.find((s) => s.id === stateId) ?? STATES[0];
  const fm = FORMATS.find((f) => f.id === formatId) ?? FORMATS[0];

  /* board position on the stage (%) */
  const boardW = (fm.w / STAGE_W) * 100;
  const boardH = (fm.h / STAGE_H) * 100;
  const boardB = (fm.lift / STAGE_H) * 100;
  const boardL = fm.span ? 50 - boardW / 2 : 58 - boardW / 2;
  const personH = (PERSON_H / STAGE_H) * 100;
  const peopleTall = ((fm.lift + fm.h) / PERSON_H).toFixed(0);

  return (
    <div className="mf-page">
      {/* ================= HERO: find your market ================= */}
      <section className="mf-hero">
        <div className="mf-hero-text">
          <span className="mf-kicker">Media formats</span>
          <h1>
            Find your <span>market.</span>
          </h1>
          <p>
            5 states. One team. Our account managers represent every format in every market we cover and
            work one-on-one with you, so your campaign runs smoothly from plan to proof.
          </p>

          {/* selected state */}
          <div className="mf-state-card" key={st.id}>
            <div className="mf-state-head">
              <MapPin size={20} />
              <strong>{st.name}</strong>
            </div>
            <p>{st.note}</p>
            <div className="mf-cities">
              {st.cities.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <Link to="/contact" className="mf-link">
              Plan a campaign in {st.name} <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* hexagon map */}
        <div className="mf-map" role="tablist" aria-label="Choose a state">
          {STATES.map((s) => (
            <button
              type="button"
              key={s.id}
              role="tab"
              aria-selected={s.id === stateId}
              className={`mf-hex ${s.id === stateId ? "on" : ""}`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              onClick={() => setStateId(s.id)}
            >
              <b>{s.short}</b>
              <small>{s.name}</small>
            </button>
          ))}
          <span className="mf-map-hint">Tap a state</span>
        </div>
      </section>

      {/* ================= TO SCALE ================= */}
      <section className="mf-scale">
        <div className="mf-head">
          <span className="mf-kicker">Every format, to scale</span>
          <h2>How big is big?</h2>
          <p>Pick a format and see its typical size next to a person standing on the road.</p>
        </div>

        <div className="mf-tabs" role="tablist" aria-label="Choose a format">
          {FORMATS.map((f) => (
            <button
              type="button"
              key={f.id}
              role="tab"
              aria-selected={f.id === formatId}
              className={f.id === formatId ? "on" : ""}
              onClick={() => setFormatId(f.id)}
            >
              {f.name}
            </button>
          ))}
        </div>

        <div className="mf-scale-grid">
          {/* the stage */}
          <div className="mf-stage" style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
            {/* height ruler */}
            <div className="mf-ruler" aria-hidden="true">
              {[0, 10, 20, 30, 40, 50].map((ft) => (
                <span key={ft} style={{ bottom: `${(ft / STAGE_H) * 100}%` }}>
                  {ft} ft
                </span>
              ))}
            </div>

            {/* posts / structure */}
            {fm.span ? (
              <>
                <i className="mf-post" style={{ left: `${boardL}%`, height: `${boardB}%` }} />
                <i className="mf-post" style={{ left: `calc(${boardL + boardW}% - 10px)`, height: `${boardB}%` }} />
              </>
            ) : fm.lift > 2 ? (
              <i
                className={`mf-post ${fm.id === "unipole" || fm.id === "kiosk" ? "mf-post--one" : ""}`}
                style={{ left: `calc(${boardL + boardW / 2}% - 7px)`, height: `${boardB}%` }}
              />
            ) : null}

            {/* the board */}
            <div
              className={`mf-board ${fm.id === "led" ? "mf-board--led" : ""}`}
              style={{ left: `${boardL}%`, bottom: `${boardB}%`, width: `${boardW}%`, height: `${boardH}%` }}
            >
              <span>
                {fm.w} × {fm.h} ft
              </span>
            </div>

            {/* height marker */}
            <div
              className="mf-mark"
              style={{ left: `calc(${boardL + boardW}% + 12px)`, height: `${boardB + boardH}%` }}
            >
              <em>{fm.lift + fm.h} ft</em>
            </div>

            {/* person */}
            <svg
              className="mf-person"
              style={{ height: `${personH}%` }}
              viewBox="0 0 20 58"
              aria-hidden="true"
            >
              <circle cx="10" cy="6" r="5" />
              <path d="M4 14h12l2 20h-4l-1 24h-4l-1-16-1 16H3L2 34h-.1L4 14z" />
            </svg>

            <div className="mf-ground" />
          </div>

          {/* details */}
          <div className="mf-info" key={fm.id}>
            <h3>{fm.name}</h3>
            <p className="mf-tall">
              About <b>{peopleTall}×</b> the height of a person at the top.
            </p>
            <ul className="mf-facts">
              <li>
                <Ruler size={18} /> <span>Typical size</span> {fm.w} × {fm.h} ft
              </li>
              <li>
                <MapPin size={18} /> <span>Where</span> {fm.where}
              </li>
              <li>
                <Eye size={18} /> <span>Visibility</span> {fm.view}
              </li>
              <li>
                <Target size={18} /> <span>Best for</span> {fm.best}
              </li>
            </ul>
            <p className="mf-small">Sizes are typical. Exact dimensions vary by site.</p>
          </div>
        </div>
      </section>

      {/* ================= COMPARE ================= */}
      <section className="mf-compare">
        <div className="mf-head">
          <span className="mf-kicker">Compare at a glance</span>
          <h2>Which format fits your goal?</h2>
        </div>

        <div className="mf-table" role="table">
          <div className="mf-row mf-row--head" role="row">
            <span role="columnheader">Format</span>
            {SCORE_LABELS.map((l) => (
              <span key={l} role="columnheader">
                {l}
              </span>
            ))}
          </div>
          {FORMATS.map((f) => (
            <button
              type="button"
              key={f.id}
              role="row"
              className={`mf-row ${f.id === formatId ? "on" : ""}`}
              onClick={() => {
                setFormatId(f.id);
                document.querySelector(".mf-scale")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span role="cell" className="mf-name">
                {f.name}
              </span>
              {f.scores.map((v, i) => (
                <span role="cell" key={i} className="mf-dots" aria-label={`${SCORE_LABELS[i]} ${v} of 5`}>
                  {[1, 2, 3, 4, 5].map((d) => (
                    <i key={d} className={d <= v ? "on" : ""} />
                  ))}
                </span>
              ))}
            </button>
          ))}
        </div>
        <p className="mf-small mf-center">Click a row to see it to scale.</p>
      </section>

      {/* ================= CTA ================= */}
      <section className="mf-cta">
        <div>
          <h2>Not sure which mix to pick?</h2>
          <ul>
            <li>
              <Check size={16} /> Free site list for your area
            </li>
            <li>
              <Check size={16} /> One account manager, all formats
            </li>
            <li>
              <Check size={16} /> Photo proof once you're live
            </li>
          </ul>
        </div>
        <Link to="/contact" className="mf-btn">
          Talk to our team <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}