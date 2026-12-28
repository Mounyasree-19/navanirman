import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Briefcase,
  Landmark,
  HeartPulse,
  Home,
  ShoppingBag,
  Signal,
  Car,
  IndianRupee,
  UtensilsCrossed,
  GraduationCap,
  Cpu,
  Quote,
} from "lucide-react";
import "./Patners.css";

/* =====================================================================
   LOGOS
   Put each logo file in  public/partners/  with the file name shown below
   (for example public/partners/groupm.png). Until a logo is added, the
   partner's name is shown neatly in its place.
   ===================================================================== */

type Partner = { name: string; logo: string; type: "agency" | "brand"; industry?: string };

const PARTNERS: Partner[] = [
  /* agency partners */
  { name: "GroupM", logo: "groupm.png", type: "agency" },
  { name: "Mindshare", logo: "mindshare.png", type: "agency" },
  { name: "Mediacom", logo: "mediacom.png", type: "agency" },
  { name: "Kinetic", logo: "kinetic.png", type: "agency" },
  { name: "MOMS Outdoor Media Solutions", logo: "moms.png", type: "agency" },
  { name: "Posterscope India", logo: "posterscope.png", type: "agency" },
  { name: "OMI – Outdoor Media Integrated", logo: "omi.png", type: "agency" },
  { name: "Brandscope India", logo: "brandscope.png", type: "agency" },
  { name: "Madison Retail Paradigm", logo: "mrp.png", type: "agency" },
  { name: "Coral Media", logo: "coral-media.png", type: "agency" },
  { name: "Glo", logo: "glo.png", type: "agency" },
  { name: "Ignitemudra", logo: "ignitemudra.png", type: "agency" },
  { name: "Zirkon Media & Advertising", logo: "zirkon.png", type: "agency" },
  { name: "Rapport", logo: "rapport.png", type: "agency" },
  { name: "Pioneer Outdoor Advertising", logo: "pioneer.png", type: "agency" },
  { name: "Alakh", logo: "alakh.png", type: "agency" },

  /* brand clients */
  { name: "Airtel", logo: "airtel.png", type: "brand", industry: "Telecom" },
  { name: "BMW", logo: "bmw.png", type: "brand", industry: "Automobile" },
  { name: "IKEA", logo: "ikea.png", type: "brand", industry: "Retail" },
  { name: "Yashoda Hospitals", logo: "yashoda.png", type: "brand", industry: "Healthcare" },
  { name: "Apollo Hospitals", logo: "apollo.png", type: "brand", industry: "Healthcare" },
  { name: "Vasavi Group", logo: "vasavi.png", type: "brand", industry: "Real Estate" },
  { name: "Prestige Group", logo: "prestige.png", type: "brand", industry: "Real Estate" },
  { name: "Ramky Estates", logo: "ramky.png", type: "brand", industry: "Real Estate" },
  { name: "CMR Shopping Mall", logo: "cmr-mall.png", type: "brand", industry: "Retail" },
  { name: "The Chennai Shopping Mall", logo: "chennai-shopping-mall.png", type: "brand", industry: "Retail" },
  { name: "Kalamandir", logo: "kalamandir.png", type: "brand", industry: "Retail" },
  { name: "Taruni", logo: "taruni.png", type: "brand", industry: "Retail" },
  { name: "Unlimited", logo: "unlimited.png", type: "brand", industry: "Retail" },
  { name: "Muthoot Finance", logo: "muthoot.png", type: "brand", industry: "Finance" },
  { name: "Potful", logo: "potful.png", type: "brand", industry: "Food" },
  { name: "CMR Group of Institutions", logo: "cmr-institutions.png", type: "brand", industry: "Education" },
  { name: "Synechron", logo: "synechron.png", type: "brand", industry: "Technology" },
];

const INDUSTRY_ICON: Record<string, typeof HeartPulse> = {
  Healthcare: HeartPulse,
  "Real Estate": Home,
  Retail: ShoppingBag,
  Telecom: Signal,
  Automobile: Car,
  Finance: IndianRupee,
  Food: UtensilsCrossed,
  Education: GraduationCap,
  Technology: Cpu,
};

/* names shown on the split-flap board in the hero */
const BOARD_NAMES = ["AIRTEL", "IKEA", "BMW", "APOLLO", "PRESTIGE", "GROUPM", "MINDSHARE", "MUTHOOT", "POTFUL", "KALAMANDIR"];
const BOARD_LEN = 10;
const FLAP_CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/* ways to partner */
const WAYS = [
  {
    icon: Briefcase,
    title: "Media & creative agencies",
    text: "Plan outdoor for your clients on sites we own – with fast plans, execution and reports.",
    cta: "For agencies",
    to: "/agencies",
  },
  {
    icon: Building2,
    title: "Brands & businesses",
    text: "Put your brand on sky walks, foot over bridges, unipoles and more across South India.",
    cta: "For advertisers",
    to: "/advertisers",
  },
  {
    icon: Landmark,
    title: "Landowners & property owners",
    text: "Have a rooftop, wall or plot facing a busy road? Talk to us about hosting a hoarding.",
    cta: "Talk to us",
    to: "/contact",
  },
];

/* =====================================================================
   SPLIT-FLAP BOARD
   ===================================================================== */
function SplitFlap() {
  const [word, setWord] = useState(0);
  const [shown, setShown] = useState<string[]>(() => BOARD_NAMES[0].padEnd(BOARD_LEN).split(""));

  // move to the next name every 3 seconds
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setWord((w) => (w + 1) % BOARD_NAMES.length), 3000);
    return () => window.clearInterval(id);
  }, []);

  // each letter flips through the alphabet until it reaches its target
  useEffect(() => {
    const target = BOARD_NAMES[word].padEnd(BOARD_LEN).split("");
    const id = window.setInterval(() => {
      setShown((cur) => {
        let done = true;
        const next = cur.map((ch, i) => {
          if (ch === target[i]) return ch;
          done = false;
          const pos = FLAP_CHARS.indexOf(ch);
          return FLAP_CHARS[(pos + 1) % FLAP_CHARS.length];
        });
        if (done) window.clearInterval(id);
        return next;
      });
    }, 45);
    return () => window.clearInterval(id);
  }, [word]);

  return (
    <div className="pt-board" aria-label={`Now showing: ${BOARD_NAMES[word]}`}>
      <div className="pt-board-top">
        <span className="pt-board-dot" aria-hidden="true" />
        Now showing on our sites
      </div>
      <div className="pt-flaps" aria-hidden="true">
        {shown.map((ch, i) => (
          <span className="pt-flap" key={i + ch}>
            {ch}
          </span>
        ))}
      </div>
      <div className="pt-board-foot">
        <span>Hyderabad · South India</span>
        <span>Platform OOH</span>
      </div>
    </div>
  );
}

/* =====================================================================
   LOGO TILE – shows the logo, or the name if the file is missing
   ===================================================================== */
function LogoTile({ p }: { p: Partner }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="pt-tile">
      {failed ? (
        <span className="pt-tile-name">{p.name}</span>
      ) : (
        <img src={`/partners/${p.logo}`} alt={p.name} loading="lazy" onError={() => setFailed(true)} />
      )}
      <figcaption>{p.type === "agency" ? "Agency partner" : p.industry}</figcaption>
    </figure>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */
export default function Partners() {
  const [type, setType] = useState<"all" | "agency" | "brand">("all");
  const [industry, setIndustry] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const agencies = PARTNERS.filter((p) => p.type === "agency").length;
  const brands = PARTNERS.filter((p) => p.type === "brand").length;

  const industries = useMemo(() => {
    const map: Record<string, number> = {};
    PARTNERS.forEach((p) => {
      if (p.industry) map[p.industry] = (map[p.industry] ?? 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, []);

  const list = PARTNERS.filter((p) => {
    if (industry) return p.industry === industry;
    if (type === "all") return true;
    return p.type === type;
  });

  const pickType = (t: "all" | "agency" | "brand") => {
    setType(t);
    setIndustry(null);
  };
  const pickIndustry = (name: string) => {
    setIndustry((cur) => (cur === name ? null : name));
    setType("brand");
    document.getElementById("pt-wall")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pt-page">
      {/* ===== 1. HERO ===== */}
      <section className="pt-hero">
        <div className="pt-hero-text">
          <span className="pt-kicker">Our partners</span>
          <h1>
            The names you see <span>on our sites.</span>
          </h1>
          <p>
            Leading media agencies and well-known brands trust Nava Nirman to carry their message across
            Hyderabad and South India.
          </p>
          <div className="pt-counts">
            <div>
              <strong>{brands}+</strong>
              <span>Brand clients</span>
            </div>
            <div>
              <strong>{agencies}+</strong>
              <span>Agency partners</span>
            </div>
            <div>
              <strong>{industries.length}</strong>
              <span>Industries</span>
            </div>
          </div>
        </div>
        <SplitFlap />
      </section>

      {/* ===== 2. INDUSTRIES ===== */}
      <section className="pt-section">
        <div className="pt-head">
          <span className="pt-kicker">Industries we serve</span>
          <h2>Brands from every part of the market</h2>
          <p>Tap an industry to see the brands.</p>
        </div>
        <div className="pt-industries">
          {industries.map(([name, count]) => {
            const Icon = INDUSTRY_ICON[name] ?? Building2;
            return (
              <button
                type="button"
                key={name}
                className={`pt-ind ${industry === name ? "is-on" : ""}`}
                onClick={() => pickIndustry(name)}
                aria-pressed={industry === name}
              >
                <span className="pt-ind-icon">
                  <Icon size={22} />
                </span>
                <strong>{name}</strong>
                <em>
                  {count} {count === 1 ? "brand" : "brands"}
                </em>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===== 3. LOGO WALL ===== */}
      <section className="pt-section pt-section--tint" id="pt-wall">
        <div className="pt-wall-head">
          <div>
            <span className="pt-kicker">Partner wall</span>
            <h2>{industry ? `${industry} brands` : "Who we work with"}</h2>
          </div>
          <div className="pt-tabs" role="tablist" aria-label="Filter partners">
            {(
              [
                ["all", `All (${PARTNERS.length})`],
                ["agency", `Agencies (${agencies})`],
                ["brand", `Brands (${brands})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={!industry && type === key}
                className={`pt-tab ${!industry && type === key ? "is-on" : ""}`}
                onClick={() => pickType(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-wall" key={type + (industry ?? "")}>
          {list.map((p, i) => (
            <div className="pt-wall-cell" key={p.name} style={{ animationDelay: `${Math.min(i, 16) * 0.03}s` }}>
              <LogoTile p={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ===== 4. SPOTLIGHT ===== */}
      <section className="pt-section">
        <figure className="pt-spot">
          <div className="pt-spot-mark" aria-hidden="true">
            <Quote size={36} />
          </div>
          <blockquote>
            I am deeply impressed with the cross-platform campaigns delivered by Nava Nirman, and I
            continue to be impressed with the detail and level of reporting they do on a day-to-day
            basis.
          </blockquote>
          <figcaption>
            <strong>POTFUL Biryani</strong>
            <span>Brand client · Food</span>
          </figcaption>
        </figure>
      </section>

      {/* ===== 5. WAYS TO PARTNER ===== */}
      <section className="pt-section pt-section--tint">
        <div className="pt-head">
          <span className="pt-kicker">Join them</span>
          <h2>Three ways to partner with us</h2>
        </div>
        <div className="pt-ways">
          {WAYS.map((w, i) => {
            const Icon = w.icon;
            return (
              <Link to={w.to} className="pt-way" key={w.title}>
                <span className="pt-way-num">0{i + 1}</span>
                <span className="pt-way-icon">
                  <Icon size={26} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                <em>
                  {w.cta} <ArrowRight size={16} />
                </em>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ===== 6. CTA ===== */}
      <section className="pt-cta">
        <div className="pt-cta-slot" aria-hidden="true">
          <span>YOUR LOGO</span>
        </div>
        <div className="pt-cta-text">
          <h2>There's a space on this wall for you.</h2>
          <p>Let's put your brand where Hyderabad looks every day.</p>
        </div>
        <Link to="/contact" className="pt-btn">
          Become a Partner <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}