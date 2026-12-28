import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  Home,
  Users,
  CarFront,
  Footprints,
  MonitorPlay,
  Wrench,
  Mail,
  Briefcase,
} from "lucide-react";
import logo from "../assets/logo.png";
import "./PoleMenu.css";

/* =====================================================================
   MENU ITEMS – they circle around the pole.
   Change the "to" paths so they match the routes in your App.tsx
   ===================================================================== */
const ITEMS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "Who We Are", icon: Users },
  { to: "/careers", label: "Careers", icon: Briefcase },
  { to: "/multilevel-parking", label: "Multilevel Parking", icon: CarFront },
  { to: "/foot-over-bridges", label: "Foot Over Bridges", icon: Footprints },
  { to: "/ooh-dooh-media", label: "OOH & DOOH Media", icon: MonitorPlay },
  { to: "/services", label: "Services", icon: Wrench },
  { to: "/contact", label: "Contact", icon: Mail },
];

const TURN_SECONDS = 40; // one full turn of the menu (bigger = slower)

export default function PoleMenu() {
  const [open, setOpen] = useState(false);
  const spots = useRef<(HTMLDivElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const [hello, setHello] = useState(true); // small greeting next to the button

  // hide the greeting after a few seconds
  useEffect(() => {
    const t = window.setTimeout(() => setHello(false), 6000);
    return () => window.clearTimeout(t);
  }, []);

  // move the items round the circle. Words always stay upright
  useEffect(() => {
    if (!open) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const place = (now: number) => {
      const turn = still ? 0 : ((now - start) / 1000 / TURN_SECONDS) * Math.PI * 2;
      spots.current.forEach((el, i) => {
        if (!el) return;
        const a = turn + (i / ITEMS.length) * Math.PI * 2 - Math.PI / 2; // first item starts at the top
        el.style.left = `${50 + 50 * Math.cos(a)}%`;
        el.style.top = `${50 + 50 * Math.sin(a)}%`;
      });
      if (!still) raf = requestAnimationFrame(place);
    };
    raf = requestAnimationFrame(place);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  // Esc or a click anywhere else closes it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <>
      {/* ---------- floating button (bottom right) ---------- */}
      {!open && (
        <div className="pm-launch">
          {hello && (
            <span className="pm-hello">
              Hi! Where would you like to go? <b>👋</b>
            </span>
          )}
          <button
            type="button"
            className="pm-launch-btn"
            onClick={() => {
              setOpen(true);
              setHello(false);
            }}
            aria-label="Open quick menu"
          >
            <span className="pm-mini-board">
              <img src={logo} alt="" />
            </span>
            <span className="pm-mini-pole" />
            <span className="pm-launch-ring" />
          </button>
        </div>
      )}

      {/* ---------- small round menu, opens right where the button is ---------- */}
      {open && (
        <div className="pm-widget" ref={box} role="dialog" aria-label="Quick menu">
          <span className="pm-disc" aria-hidden="true" />
          <span className="pm-orbit" aria-hidden="true" />

          <button type="button" className="pm-close" onClick={() => setOpen(false)}>
            <X size={14} /> CLOSE
          </button>

          {/* the unipole in the middle – the board turns round and round */}
          <div className="pm-pole" aria-hidden="true">
            <div className="pm-board">
              <div className="pm-face pm-face--front">
                <img src={logo} alt="" />
              </div>
              <div className="pm-face pm-face--back">
                <img src={logo} alt="" />
                <span>Where to?</span>
              </div>
            </div>
            <span className="pm-column" />
            <span className="pm-base" />
            <span className="pm-glow" />
          </div>

          {/* menu items circling the pole */}
          <nav className="pm-ring" aria-label="Pages">
            {ITEMS.map((it, i) => {
              const Icon = it.icon;
              return (
                <div
                  key={it.to}
                  className="pm-spot"
                  ref={(el) => {
                    spots.current[i] = el;
                  }}
                >
                  <Link to={it.to} className="pm-item" onClick={() => setOpen(false)}>
                    <span className="pm-icon">
                      <Icon size={18} />
                    </span>
                    <span className="pm-label">{it.label}</span>
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}