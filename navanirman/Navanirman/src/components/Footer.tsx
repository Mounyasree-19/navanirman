import { Link } from "react-router-dom";
import { ArrowRight, ArrowUp, Mail, MapPin, Phone, Clock } from "lucide-react";
import "./Footer.css";

/*
  FOOTER – change your details here.
  Replace the phone, email and social links with your real ones.
*/
const CONTACT = {
  address: "Hyderabad, Telangana, India",
  phone: "+91 00000 00000", // ← your phone number
  email: "info@navanirman.in", // ← your email
  hours: "Open 24/7",
};

const SOCIAL = {
  facebook: "#", // ← paste your Facebook page link
  instagram: "#", // ← paste your Instagram link
  linkedin: "#", // ← paste your LinkedIn link
  youtube: "#", // ← paste your YouTube channel link
};

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "Our Work", to: "/our-work" },
  { label: "Media Formats", to: "/media-formats" },
  { label: "Advertisers", to: "/advertisers" },
  { label: "Agencies", to: "/agencies" },
  { label: "Partners", to: "/partners" },
  { label: "About Us", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "Contact Us", to: "/contact" },
];

const SERVICES = [
  "Multi-Level Car Parking",
  "Foot Over Bridges",
  "Sky Walk Branding",
  "Hoardings & Unipoles",
  "Bus Shelter Advertising",
  "Digital LED Screens",
];

const STATES = ["Telangana", "Andhra Pradesh", "Karnataka", "Tamil Nadu", "Kerala"];

/* small social icons (drawn here, so no extra package is needed) */
const Icon = {
  facebook: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M6.9 8.8H3.6V20h3.3V8.8zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-1.6-5-4.4-5-1.4 0-2.4.8-2.8 1.5V8.8H10V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V20h3.3v-6.4z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  ),
};

export default function Footer() {
  const year = new Date().getFullYear();
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="ft">
      {/* ===== Call-to-action band ===== */}
      <div className="ft-cta">
        <div className="ft-cta-text">
          <span className="ft-cta-kicker">Let's build your visibility</span>
          <h2>Ready to put your brand on the map?</h2>
        </div>
        <div className="ft-cta-actions">
          <Link to="/contact" className="ft-btn ft-btn--green">
            Get a Quote <ArrowRight size={18} />
          </Link>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="ft-btn ft-btn--outline">
            <Phone size={16} /> Call Us
          </a>
        </div>
      </div>

      {/* ===== Main footer ===== */}
      <div className="ft-main">
        {/* brand */}
        <div className="ft-brand">
          <Link to="/" className="ft-logo" aria-label="Nava Nirman Associates – Home">
            <span className="ft-logo-mark" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="ft-logo-text">
              NAVA NIRMAN
              <br />
              ASSOCIATES
            </span>
          </Link>
          <p className="ft-tagline">Building Tomorrow, Together</p>
          <p className="ft-about">
            South India's leading innovative OOH company – multi-level car parking, foot over
            bridges and outdoor advertising that turn public infrastructure into brand visibility.
          </p>
          <div className="ft-social">
            <a href={SOCIAL.facebook} aria-label="Facebook" target="_blank" rel="noreferrer">{Icon.facebook}</a>
            <a href={SOCIAL.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">{Icon.instagram}</a>
            <a href={SOCIAL.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">{Icon.linkedin}</a>
            <a href={SOCIAL.youtube} aria-label="YouTube" target="_blank" rel="noreferrer">{Icon.youtube}</a>
          </div>
        </div>

        {/* quick links */}
        <nav className="ft-col" aria-label="Quick links">
          <h3>Quick Links</h3>
          <ul>
            {QUICK_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* services */}
        <div className="ft-col">
          <h3>What We Do</h3>
          <ul>
            {SERVICES.map((s) => (
              <li key={s}>
                <Link to="/media-formats">{s}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* contact */}
        <div className="ft-col ft-contact">
          <h3>Get in Touch</h3>
          <ul>
            <li>
              <MapPin size={18} />
              <span>{CONTACT.address}</span>
            </li>
            <li>
              <Phone size={18} />
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
            </li>
            <li>
              <Mail size={18} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <Clock size={18} />
              <span>{CONTACT.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ===== States strip ===== */}
      <div className="ft-states">
        <span className="ft-states-label">Present in</span>
        {STATES.map((s) => (
          <span className="ft-state" key={s}>
            <MapPin size={14} /> {s}
          </span>
        ))}
      </div>

      {/* ===== Bottom bar ===== */}
      <div className="ft-bottom">
        <p>© {year} Nava Nirman Associates. All rights reserved.</p>
        <p className="ft-bottom-links">
          <Link to="/privacy">Privacy Policy</Link>
          <span aria-hidden="true">•</span>
          <Link to="/terms">Terms of Use</Link>
        </p>
        <button type="button" className="ft-top" onClick={toTop} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}