import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Moon,
  Sun,
  ChevronDown,
  CarFront,
  Footprints,
  MonitorPlay,
  Target,
  Users,
} from "lucide-react";
import logo from "../assets/logo.png";
import brandVideo from "../assets/nava-nirman-hero-night.mp4";
import "./Navbar.css";

// Change the "to" paths so they match the routes in your App.tsx
const DEVELOPMENTS = [
  {
    to: "/multilevel-parking",
    label: "Multilevel Car Parking",
    text: "More cars on less land",
    icon: CarFront,
  },
  {
    to: "/foot-over-bridges",
    label: "Foot Over Bridges",
    text: "Safe crossings for busy roads",
    icon: Footprints,
  },
  {
    to: "/ooh-dooh-media",
    label: "OOH & DOOH Media",
    text: "Static and digital outdoor media",
    icon: MonitorPlay,
  },
];

const SERVICES = [
  {
    to: "/advertisers",
    label: "Advertisers",
    text: "Campaign solutions for brands",
    icon: Target,
  },
  {
    to: "/agencies",
    label: "Agencies",
    text: "Planning and execution support",
    icon: Users,
  },
  {
    to: "/media-formats",
    label: "Media Formats",
    text: "Explore static and digital media",
    icon: MonitorPlay,
  },
];

// Menu order: Home, Who We Are, Our Services, What We Do, Careers, Contact
const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Who We Are" },
  { to: "#developments", label: "Our Services" },
  { to: "#services", label: "What We Do" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

// Replace these with your real contact details
const PHONE = "+91 00000 00000";
const EMAIL = "info@navanirman.com";

// Scrolling anti-drug awareness quotes in the top strip (edit freely)
const UPDATES = [
  "Say No to Drugs, Say Yes to Life",
  "Drugs don't make you strong – saying NO does",
  "Your future is too bright to waste on drugs",
  "One choice can change your whole life. Choose wisely",
  "Real friends never offer drugs",
  "Stay sober. Stay strong. Stay alive",
  "Drug-free youth, stronger nation",
  "Together, let's build a drug-free society",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [devOpen, setDevOpen] = useState(false); // drop-down on desktop
  const [devMobile, setDevMobile] = useState(false); // sub-menu in the mobile drawer
  const [servicesOpen, setServicesOpen] = useState(false);
  const [servicesMobile, setServicesMobile] = useState(false);
  const { pathname } = useLocation();
  const onDevPage = DEVELOPMENTS.some((d) => pathname.startsWith(d.to));
  const onServicesPage = SERVICES.some((s) => pathname.startsWith(s.to));

  // close the drop-down when the page changes
  useEffect(() => {
    setDevOpen(false);
    setServicesOpen(false);
  }, [pathname]);
  const [logoVideoOpen, setLogoVideoOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const getTimeTheme = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 9) return { period: "morning", label: "Early Morning", dark: false };
    if (hour >= 9 && hour < 17) return { period: "afternoon", label: "Afternoon", dark: false };
    if (hour >= 17 && hour < 20) return { period: "evening", label: "Evening", dark: false };
    return { period: "night", label: "Night", dark: true };
  };
  const [timeTheme, setTimeTheme] = useState(getTimeTheme);
  const [automaticTheme, setAutomaticTheme] = useState(
    () => localStorage.getItem("nn-theme-mode") !== "manual"
  );
  const [darkMode, setDarkMode] = useState(() => {
    if (localStorage.getItem("nn-theme-mode") !== "manual") {
      return getTimeTheme().dark;
    }
    const saved = localStorage.getItem("nn-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [themeNotice, setThemeNotice] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    document.documentElement.dataset.timePeriod = timeTheme.period;
    localStorage.setItem("nn-theme", darkMode ? "dark" : "light");
  }, [darkMode, timeTheme]);

  useEffect(() => {
    if (!automaticTheme) return;
    const updateForTime = () => {
      const nextTheme = getTimeTheme();
      setTimeTheme((current) => {
        if (current.period !== nextTheme.period) setThemeNotice(true);
        return nextTheme;
      });
      setDarkMode(nextTheme.dark);
    };
    updateForTime();
    const timer = window.setInterval(updateForTime, 60 * 1000);
    return () => window.clearInterval(timer);
  }, [automaticTheme]);

  useEffect(() => {
    if (!themeNotice) return;
    const timer = window.setTimeout(() => setThemeNotice(false), 4500);
    return () => window.clearTimeout(timer);
  }, [themeNotice, timeTheme.period]);

  // Add a shadow while the sticky header stays fixed in place
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Stop the page scrolling behind the mobile menu
  useEffect(() => {
    document.body.style.overflow = open || logoVideoOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, logoVideoOpen]);

  useEffect(() => {
    if (!logoVideoOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLogoVideoOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [logoVideoOpen]);

  const close = () => setOpen(false);

  return (
    <header className={`nn-header ${scrolled ? "is-scrolled" : ""}`}>
      {/* Top strip: awareness quotes ticker */}
      <div className="nn-topbar">
        <div className="nn-container nn-topbar-inner">
          <div className="nn-ticker">
            <span className="nn-ticker-label">#Updates</span>
            <div className="nn-ticker-window">
              <div className="nn-ticker-track">
                {[...UPDATES, ...UPDATES].map((text, i) => (
                  <span className="nn-ticker-item" key={i}>
                    {text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <nav className="nn-nav">
        <div className="nn-container nn-nav-inner">
          <Link
            to="/"
            className="nn-logo"
            onClick={() => {
              close();
              setLogoVideoOpen(true);
            }}
          >
            <img src={logo} alt="Nava Nirman Associates" />
          </Link>

          <div className="nn-nav-menu">
            <ul className="nn-links">
              {links.map((l) =>
                l.to === "#developments" ? (
                <li
                  key={l.to}
                  className={`nn-dev ${devOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setDevOpen(true)}
                  onMouseLeave={() => setDevOpen(false)}
                  onKeyDown={(e) => e.key === "Escape" && setDevOpen(false)}
                >
                  <button
                    type="button"
                    className={"nn-link nn-dev-btn" + (onDevPage ? " active" : "")}
                    aria-expanded={devOpen}
                    aria-haspopup="true"
                    onClick={() => setDevOpen((v) => !v)}
                  >
                    {l.label}
                    <ChevronDown size={16} className="nn-dev-arrow" />
                  </button>

                  {/* drop-down panel */}
                  <div className="nn-dev-panel" role="menu">
                    <span className="nn-dev-tip" aria-hidden="true" />
                    {DEVELOPMENTS.map((d) => {
                      const Icon = d.icon;
                      return (
                        <NavLink
                          key={d.to}
                          to={d.to}
                          role="menuitem"
                          className={({ isActive }) => "nn-dev-item" + (isActive ? " active" : "")}
                          onClick={() => setDevOpen(false)}
                        >
                          <span className="nn-dev-icon">
                            <Icon size={22} />
                          </span>
                          <span className="nn-dev-text">
                            <strong>{d.label}</strong>
                            <small>{d.text}</small>
                          </span>
                          <ArrowRight size={16} className="nn-dev-go" />
                        </NavLink>
                      );
                    })}
                  </div>
                </li>
                ) : l.to === "#services" ? (
                <li
                  key={l.to}
                  className={`nn-dev nn-services ${servicesOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className={"nn-link nn-dev-btn" + (onServicesPage ? " active" : "")}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    {l.label}
                    <ChevronDown size={16} className="nn-dev-arrow" />
                  </button>
                  <div className="nn-dev-panel" role="menu">
                    <span className="nn-dev-tip" aria-hidden="true" />
                    {SERVICES.map((s) => {
                      const Icon = s.icon;
                      return (
                        <NavLink
                          key={s.to}
                          to={s.to}
                          role="menuitem"
                          className={({ isActive }) => "nn-dev-item" + (isActive ? " active" : "")}
                          onClick={() => setServicesOpen(false)}
                        >
                          <span className="nn-dev-icon">
                            <Icon size={22} />
                          </span>
                          <span className="nn-dev-text">
                            <strong>{s.label}</strong>
            <small>{s.text}</small>
                          </span>
                          <ArrowRight size={16} className="nn-dev-go" />
                        </NavLink>
                      );
                    })}
                  </div>
                </li>
                ) : (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.to === "/"}
                      className={({ isActive }) => "nn-link" + (isActive ? " active" : "")}
                    >
                      {l.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>

            <Link to="/contact" className="nn-cta">
              Get Quote <ArrowRight size={16} />
            </Link>

            <button
              type="button"
              className="nn-theme-toggle"
              onClick={() => {
                localStorage.setItem("nn-theme-mode", "manual");
                setAutomaticTheme(false);
                setDarkMode((current) => !current);
              }}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Light mode" : "Dark mode"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <button
            className="nn-toggle"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`nn-overlay ${open ? "show" : ""}`} onClick={close} />
      <aside className={`nn-drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="nn-drawer-head">
          <span className="nn-drawer-title">Menu</span>
          <button className="nn-drawer-close" onClick={close} aria-label="Close menu">
            <X size={26} />
          </button>
        </div>

        <nav className="nn-drawer-links">
          {links.map((l, i) =>
            l.to === "#developments" ? (
              <div key={l.to} className={`nn-drawer-dev ${devMobile ? "is-open" : ""}`}>
                <button
                  type="button"
                  className={"nn-drawer-link nn-drawer-dev-btn" + (onDevPage ? " active" : "")}
                  aria-expanded={devMobile}
                  onClick={() => setDevMobile((v) => !v)}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                  <ChevronDown size={20} className="nn-dev-arrow" />
                </button>
                <div className="nn-drawer-sub">
                  {DEVELOPMENTS.map((d) => {
                    const Icon = d.icon;
                    return (
                      <NavLink
                        key={d.to}
                        to={d.to}
                        onClick={close}
                        className={({ isActive }) => "nn-drawer-sublink" + (isActive ? " active" : "")}
                      >
                        <Icon size={18} /> {d.label}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ) : l.to === "#services" ? (
              <div key={l.to} className={`nn-drawer-dev ${servicesMobile ? "is-open" : ""}`}>
                <button
                  type="button"
                  className={"nn-drawer-link nn-drawer-dev-btn" + (onServicesPage ? " active" : "")}
                  aria-expanded={servicesMobile}
                  onClick={() => setServicesMobile((v) => !v)}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                  <ChevronDown size={20} className="nn-dev-arrow" />
                </button>
                <div className="nn-drawer-sub">
                  {SERVICES.map((s) => {
                    const Icon = s.icon;
                    return (
                      <NavLink
                        key={s.to}
                        to={s.to}
                        onClick={close}
                        className={({ isActive }) => "nn-drawer-sublink" + (isActive ? " active" : "")}
                      >
                        <Icon size={18} /> {s.label} <ArrowRight size={16} />
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={close}
                className={({ isActive }) => "nn-drawer-link" + (isActive ? " active" : "")}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </NavLink>
            )
          )}
        </nav>

        <Link to="/contact" className="nn-drawer-cta" onClick={close}>
          Get Quote <ArrowRight size={18} />
        </Link>

        <div className="nn-drawer-contact">
          <a href={`tel:${PHONE.replace(/\s/g, "")}`}>
            <Phone size={15} /> {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`}>
            <Mail size={15} /> {EMAIL}
          </a>
          <span>
            <MapPin size={15} /> Hyderabad
          </span>
        </div>
      </aside>

      {logoVideoOpen && (
        <div
          className="nn-logo-video"
          role="dialog"
          aria-modal="true"
          aria-label="Nava Nirman brand video"
          onClick={() => setLogoVideoOpen(false)}
        >
          <div className="nn-logo-video-frame" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="nn-logo-video-close"
              onClick={() => setLogoVideoOpen(false)}
              aria-label="Close brand video"
            >
              <X size={24} />
            </button>
            <video
              className="nn-logo-video-player"
              src={brandVideo}
              autoPlay
              muted
              playsInline
              controls
              onEnded={() => setLogoVideoOpen(false)}
            />
            <img className="nn-logo-video-mark" src={logo} alt="" />
          </div>
        </div>
      )}
    </header>
  );
}