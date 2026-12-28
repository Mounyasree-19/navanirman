import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sun,
  Moon,
  MapPin,
  Plus,
  Users,
  Clapperboard,
  Ruler,
  Printer,
  Camera,
  Sparkles,
  Check,
} from "lucide-react";
import "./advertiser.css";

/* photos from src/assets */
import hitechSkywalk from "../assets/hitech-skywalk.png";
import gachibowliSkywalk from "../assets/gachibowli-skywalk.png";
import airportUnipole from "../assets/unipole-gachibowli.png";
import footOverBridge from "../assets/foot-over-bridge.jpg";
import busShelter from "../assets/bus-shelter.jpg";
import digitalScreen from "../assets/digital-screen.jpg";

/* =========================================================
   CONTENT – change text here
   ========================================================= */

/* 1. Billboard try-on colours */
const THEMES = [
  { name: "Maroon", bg: "#6e0a0e", fg: "#ffffff" },
  { name: "Lime", bg: "#8aac0b", fg: "#1d1d1f" },
  { name: "Night", bg: "#1d1d1f", fg: "#ffffff" },
  { name: "Ocean", bg: "#0b4f8a", fg: "#ffffff" },
  { name: "Sunset", bg: "#f2a516", fg: "#1d1d1f" },
];

/* 2. The outdoor effect – flip cards */
const EFFECT = [
  { value: "76%", front: "recall seeing an OOH ad", back: "Outdoor is hard to skip. Three out of four people remember the ads they pass." },
  { value: "70%", front: "of active time is spent outside home", back: "Most of your customer's waking day happens on the road – that's where you should be." },
  { value: "36%", front: "are more alert outdoors", back: "People pay more attention outside their home, so your message sticks longer." },
  { value: "49%", front: "search online after seeing OOH", back: "Half of Indians who see an outdoor ad go online to find out more." },
  { value: "25%", front: "share it on social media", back: "One in four tell friends and family about what they saw – free reach for your brand." },
];

/* 3. A day in Hyderabad – who is on the road at each hour */
const DAY = [
  { from: 6, to: 9, title: "Morning rush", who: "IT commuters, school runs and office cabs", formats: ["Sky Walks", "Foot Over Bridges"], img: hitechSkywalk, tip: "Catch people at slow-moving signals on the way to work." },
  { from: 10, to: 13, title: "Midday", who: "Shoppers, delivery riders and people running errands", formats: ["Bus Shelters", "Foot Over Bridges"], img: busShelter, tip: "Eye-level ads near markets turn passers-by into walk-ins." },
  { from: 14, to: 17, title: "Afternoon", who: "Business travellers and airport traffic", formats: ["Unipoles", "Sky Walks"], img: airportUnipole, tip: "Big formats on fast roads are seen from far away." },
  { from: 18, to: 21, title: "Evening peak", who: "The heaviest traffic of the day, heading home or out", formats: ["Digital LED Screens", "Lit Unipoles"], img: digitalScreen, tip: "Lit and digital sites shine brightest after sunset." },
  { from: 22, to: 23, title: "Late night", who: "Diners, cab users and late flights", formats: ["Digital LED Screens", "Lit Hoardings"], img: gachibowliSkywalk, tip: "Fewer ads compete for attention at night." },
];

/* 4. Media locator – pins on the city map (x / y in % of the map) */
const SPOTS = [
  { id: "kukatpally", name: "Kukatpally", x: 40, y: 20, img: footOverBridge, formats: "Foot Over Bridges · Bus Shelters", who: "Busy residential and shopping crowds, all day long", best: "Retail, education, healthcare" },
  { id: "hitech", name: "Hitech City", x: 26, y: 40, img: hitechSkywalk, formats: "Sky Walks · Digital LED", who: "IT professionals and daily office commuters", best: "Tech, banking, real estate" },
  { id: "gachibowli", name: "Gachibowli", x: 18, y: 56, img: gachibowliSkywalk, formats: "Sky Walks · Unipoles", who: "Tech parks, students and new apartments", best: "Education, real estate, food delivery" },
  { id: "jubilee", name: "Jubilee & Banjara Hills", x: 54, y: 44, img: busShelter, formats: "Bus Shelters · Digital LED", who: "Premium shoppers, diners and high-income families", best: "Lifestyle, cars, restaurants" },
  { id: "airport", name: "Shamshabad Airport Road", x: 46, y: 86, img: airportUnipole, formats: "Unipoles · Large Hoardings", who: "Air travellers and business visitors entering the city", best: "Hotels, travel, premium brands" },
];

/* 5. Plan builder */
const GOALS = [
  { id: "launch", label: "Launch something new", mix: ["Unipoles", "Digital LED Screens", "Sky Walks"], why: "Big, bright formats make a launch impossible to miss." },
  { id: "aware", label: "Build brand awareness", mix: ["Sky Walks", "Foot Over Bridges", "Unipoles"], why: "Long-running sites on busy routes build recall day after day." },
  { id: "footfall", label: "Bring people to my store", mix: ["Bus Shelters", "Digital LED Screens"], why: "Eye-level sites close to your store nudge people to walk in." },
];
const DURATIONS = [
  { id: "2w", label: "2 weeks", note: "A short, sharp burst" },
  { id: "1m", label: "1 month", note: "The most popular choice" },
  { id: "3m", label: "3 months", note: "Best for lasting recall" },
];

/* 6. Process – film strip */
const STEPS = [
  { icon: Clapperboard, title: "Share your brief", text: "Audience, areas, budget and dates." },
  { icon: Ruler, title: "We plan the sites", text: "A shortlist with photos and locations." },
  { icon: Printer, title: "Print & install", text: "Our own team prints, mounts and lights it." },
  { icon: Camera, title: "Photo proof", text: "Dated launch photos and regular site reports." },
];

const FAQS = [
  { q: "How much does outdoor advertising cost?", a: "It depends on the site, its size and how long you book it. Share your budget and dates and we'll send options that fit – from one site to a full city plan." },
  { q: "How do I book a site?", a: "Send us your brief through the Get a Quote form or call us. We share a shortlist with photos and locations, you confirm, and we take care of the rest." },
  { q: "What is a unipole?", a: "A large hoarding on a single tall pole, usually on highways and main roads, seen by heavy traffic from far away." },
  { q: "Do you print and install the creative?", a: "Yes. Our team prints the flex, mounts it, checks the lighting and maintains the site for the whole campaign." },
  { q: "How will I know my ad is live?", a: "You receive dated photos on launch day and regular site reports while your campaign runs." },
  { q: "Can I advertise outside Hyderabad?", a: "Yes – we plan campaigns across Telangana, Andhra Pradesh, Karnataka, Tamil Nadu and Kerala." },
];

/* =========================================================
   helpers
   ========================================================= */
const hourLabel = (h: number) => {
  const suffix = h >= 12 ? "PM" : "AM";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}:00 ${suffix}`;
};

/* sky colour for each hour of the slider */
const skyFor = (h: number) => {
  if (h < 8) return "linear-gradient(180deg, #f6c36b 0%, #fbe7c6 100%)";
  if (h < 16) return "linear-gradient(180deg, #8ec5e8 0%, #e6f3fb 100%)";
  if (h < 19) return "linear-gradient(180deg, #f08a4b 0%, #fbd3a9 100%)";
  return "linear-gradient(180deg, #1b1035 0%, #4a1a3a 100%)";
};

/* =========================================================
   page
   ========================================================= */
export default function Advertisers() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* billboard try-on */
  const [brand, setBrand] = useState("");
  const [theme, setTheme] = useState(THEMES[0]);
  const shown = brand.trim() || "YOUR BRAND";
  const fontSize = Math.max(26, 76 - shown.length * 2.4);

  /* flip cards */
  const [flipped, setFlipped] = useState<number | null>(null);

  /* day slider */
  const [hour, setHour] = useState(8);
  const slot = DAY.find((d) => hour >= d.from && hour <= d.to) ?? DAY[0];
  const isNight = hour >= 19 || hour < 6;
  const sunPos = ((hour - 6) / 17) * 100; // 0..100 across the sky

  /* map */
  const [spotId, setSpotId] = useState(SPOTS[1].id);
  const spot = SPOTS.find((s) => s.id === spotId)!;

  /* plan builder */
  const [goal, setGoal] = useState(GOALS[0]);
  const [areas, setAreas] = useState<string[]>(["Hitech City"]);
  const [duration, setDuration] = useState(DURATIONS[1]);
  const toggleArea = (name: string) =>
    setAreas((a) => (a.includes(name) ? a.filter((x) => x !== name) : [...a, name]));

  const planSummary = useMemo(
    () =>
      `Goal: ${goal.label} | Areas: ${areas.join(", ") || "Not chosen"} | Duration: ${duration.label} | Formats: ${goal.mix.join(", ")}`,
    [goal, areas, duration]
  );

  return (
    <div className="adv-page">
      {/* ===== 1. HERO – TRY YOUR BRAND ON A BILLBOARD ===== */}
      <section className="adv-hero">
        <div className="adv-hero-text">
          <span className="adv-kicker">For advertisers</span>
          <h1>
            See your brand on <span>Hyderabad's skyline.</span>
          </h1>
          <p>
            Type your brand name and watch it go up on our Hitech City sky walk. No mock-ups, no waiting –
            this is how big you can look.
          </p>

          <label className="adv-try">
            <span>Your brand name</span>
            <input
              type="text"
              maxLength={22}
              placeholder="e.g. Potful Biryani"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />
          </label>

          <div className="adv-swatches" role="group" aria-label="Billboard colour">
            {THEMES.map((t) => (
              <button
                key={t.name}
                className={t.name === theme.name ? "is-active" : ""}
                style={{ background: t.bg }}
                onClick={() => setTheme(t)}
                aria-label={t.name}
                title={t.name}
              />
            ))}
          </div>

          <div className="adv-actions">
            <Link
              to={`/contact?brand=${encodeURIComponent(shown)}`}
              className="adv-btn adv-btn--maroon"
            >
              Book this spot <ArrowRight size={18} />
            </Link>
            <a href="#plan" className="adv-link">
              Build a full plan <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="adv-scene" style={{ backgroundImage: `url("${hitechSkywalk}")` }}>
          <span className="adv-live">
            <i /> Live preview
          </span>
          <div className="adv-billboard">
            <div className="adv-lamps">
              <span />
              <span />
              <span />
            </div>
            <div className="adv-board" style={{ background: theme.bg, color: theme.fg }}>
              <strong key={shown} style={{ fontSize }}>
                {shown}
              </strong>
              <small>Now showing at Hitech City</small>
            </div>
            <div className="adv-legs">
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. THE OUTDOOR EFFECT – FLIP CARDS ===== */}
      <section className="adv-section adv-section--dark">
        <div className="adv-head adv-head--center">
          <span className="adv-kicker adv-kicker--light">The outdoor effect</span>
          <h2>Five numbers every marketer should know</h2>
          <p>Tap a card to see what it means for your brand.</p>
        </div>
        <div className="adv-flips">
          {EFFECT.map((e, i) => (
            <button
              key={e.value}
              className={`adv-flip ${flipped === i ? "is-flipped" : ""}`}
              onClick={() => setFlipped(flipped === i ? null : i)}
              aria-label={`${e.value} ${e.front}`}
            >
              <span className="adv-flip-inner">
                <span className="adv-flip-front">
                  <strong>{e.value}</strong>
                  <em>{e.front}</em>
                  <Plus size={18} />
                </span>
                <span className="adv-flip-back">
                  <Sparkles size={20} />
                  {e.back}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== 3. A DAY IN HYDERABAD – TIME SLIDER ===== */}
      <section className="adv-section">
        <div className="adv-head">
          <span className="adv-kicker">A day in Hyderabad</span>
          <h2>Drag the sun. See who's on the road.</h2>
          <p>Different hours bring different crowds. Pick a time and we'll show you the format that works.</p>
        </div>

        <div className="adv-day">
          <div className="adv-sky" style={{ background: skyFor(hour) }}>
            <span
              className={`adv-sun ${isNight ? "is-moon" : ""}`}
              style={{
                left: `${8 + sunPos * 0.84}%`,
                bottom: `${20 + Math.sin((sunPos / 100) * Math.PI) * 55}%`,
              }}
            >
              {isNight ? <Moon size={30} /> : <Sun size={30} />}
            </span>
            <div className="adv-skyline" aria-hidden="true">
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  style={{ height: `${30 + ((i * 37) % 60)}%`, opacity: isNight ? 1 : 0.85 }}
                  className={isNight ? "is-lit" : ""}
                />
              ))}
            </div>
            <div className="adv-clock">{hourLabel(hour)}</div>
          </div>

          <input
            className="adv-range"
            type="range"
            min={6}
            max={23}
            step={1}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
            aria-label="Time of day"
          />
          <div className="adv-range-labels">
            <span>6 AM</span>
            <span>12 PM</span>
            <span>6 PM</span>
            <span>11 PM</span>
          </div>

          <div className="adv-slot" key={slot.title}>
            <div className="adv-slot-photo" style={{ backgroundImage: `url("${slot.img}")` }} />
            <div className="adv-slot-text">
              <span className="adv-slot-time">{slot.title}</span>
              <h3>
                <Users size={20} /> {slot.who}
              </h3>
              <div className="adv-slot-formats">
                {slot.formats.map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
              <p>{slot.tip}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. MEDIA LOCATOR – CITY MAP ===== */}
      <section className="adv-section adv-section--tint">
        <div className="adv-locator">
          <div className="adv-map">
            <svg className="adv-roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="44" cy="50" rx="38" ry="40" className="adv-orr" />
              <path d="M40 20 Q30 32 26 40 Q22 48 18 56" />
              <path d="M26 40 Q40 42 54 44" />
              <path d="M54 44 Q52 66 46 86" />
              <path d="M40 20 Q50 30 54 44" />
            </svg>
            <span className="adv-map-label">Hyderabad</span>
            <span className="adv-map-orr">Outer Ring Road</span>
            {SPOTS.map((s) => (
              <button
                key={s.id}
                className={`adv-pin ${s.id === spotId ? "is-active" : ""}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                onClick={() => setSpotId(s.id)}
              >
                <i />
                <em>{s.name}</em>
              </button>
            ))}
          </div>

          <div className="adv-spot" key={spot.id}>
            <span className="adv-kicker">Media locator</span>
            <div className="adv-spot-photo" style={{ backgroundImage: `url("${spot.img}")` }}>
              <span>
                <MapPin size={16} /> {spot.name}
              </span>
            </div>
            <dl>
              <dt>Formats here</dt>
              <dd>{spot.formats}</dd>
              <dt>Who you reach</dt>
              <dd>{spot.who}</dd>
              <dt>Great for</dt>
              <dd>{spot.best}</dd>
            </dl>
            <Link
              to={`/contact?area=${encodeURIComponent(spot.name)}`}
              className="adv-btn adv-btn--maroon"
            >
              Check availability <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 5. PLAN BUILDER ===== */}
      <section className="adv-section" id="plan">
        <div className="adv-head adv-head--center">
          <span className="adv-kicker">Plan builder</span>
          <h2>Build your campaign in 30 seconds</h2>
          <p>Three quick choices. We'll suggest the right mix and send it to our team.</p>
        </div>

        <div className="adv-builder">
          <div className="adv-builder-steps">
            <div className="adv-q">
              <span className="adv-q-num">1</span>
              <h3>What's your goal?</h3>
              <div className="adv-chips">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    className={`adv-chip ${g.id === goal.id ? "is-active" : ""}`}
                    onClick={() => setGoal(g)}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="adv-q">
              <span className="adv-q-num">2</span>
              <h3>Where are your customers?</h3>
              <div className="adv-chips">
                {SPOTS.map((s) => (
                  <button
                    key={s.id}
                    className={`adv-chip ${areas.includes(s.name) ? "is-active" : ""}`}
                    onClick={() => toggleArea(s.name)}
                  >
                    {areas.includes(s.name) && <Check size={14} />} {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="adv-q">
              <span className="adv-q-num">3</span>
              <h3>How long?</h3>
              <div className="adv-chips">
                {DURATIONS.map((d) => (
                  <button
                    key={d.id}
                    className={`adv-chip ${d.id === duration.id ? "is-active" : ""}`}
                    onClick={() => setDuration(d)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* the plan "ticket" */}
          <aside className="adv-ticket" key={planSummary}>
            <div className="adv-ticket-top">
              <span>Your starter plan</span>
              <strong>{duration.label}</strong>
            </div>
            <div className="adv-ticket-body">
              <h4>Suggested formats</h4>
              <ul>
                {goal.mix.map((m) => (
                  <li key={m}>
                    <Check size={16} /> {m}
                  </li>
                ))}
              </ul>
              <h4>Areas</h4>
              <p>{areas.length ? areas.join(" · ") : "Pick at least one area"}</p>
              <h4>Why this mix</h4>
              <p>{goal.why} {duration.note}.</p>
            </div>
            <div className="adv-ticket-cut" aria-hidden="true" />
            <Link
              to={`/contact?plan=${encodeURIComponent(planSummary)}`}
              className="adv-ticket-btn"
            >
              Send this plan to our team <ArrowRight size={18} />
            </Link>
          </aside>
        </div>
      </section>

      {/* ===== 6. PROCESS – FILM STRIP ===== */}
      <section className="adv-section adv-section--dark adv-film-wrap">
        <div className="adv-head adv-head--center">
          <span className="adv-kicker adv-kicker--light">How it works</span>
          <h2>From brief to billboard</h2>
        </div>
        <div className="adv-film">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div className="adv-frame" key={s.title}>
                <span className="adv-frame-num">0{i + 1}</span>
                <Icon size={34} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== 7. TESTIMONIAL ON A BILLBOARD ===== */}
      <section className="adv-section">
        <figure className="adv-quote-board">
          <div className="adv-lamps adv-lamps--dark">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="adv-quote-panel">
            <blockquote>
              “I am deeply impressed with the cross-platform campaigns delivered by Nava Nirman, and I
              continue to be impressed with the detail and level of reporting they do on a day-to-day
              basis.”
            </blockquote>
            <figcaption>— POTFUL Biryani</figcaption>
          </div>
          <div className="adv-legs adv-legs--dark">
            <span />
            <span />
          </div>
        </figure>
      </section>

      {/* ===== 8. FAQ ===== */}
      <section className="adv-section adv-section--tint">
        <div className="adv-faq-wrap">
          <div className="adv-head">
            <span className="adv-kicker">FAQs</span>
            <h2>Questions advertisers ask us</h2>
            <p>Can't find your answer? Call us or send a message – we reply the same day.</p>
            <Link to="/contact" className="adv-link">
              Ask us anything <ArrowRight size={16} />
            </Link>
          </div>
          <div className="adv-faq">
            {FAQS.map((f, i) => (
              <details className="adv-faq-item" key={f.q} open={i === 0}>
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

      {/* ===== 9. CALL TO ACTION ===== */}
      <section className="adv-cta">
        <p className="adv-cta-ghost" aria-hidden="true">
          YOUR BRAND · OUR SKYLINE · YOUR BRAND · OUR SKYLINE ·
        </p>
        <div className="adv-cta-inner">
          <h2>
            Your brand. <span>Our skyline.</span>
          </h2>
          <Link to="/contact" className="adv-btn adv-btn--green">
            Get a Quote <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}