import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Send,
  Check,
  RotateCcw,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Megaphone,
  Handshake,
  Car,
  Footprints,
  LandPlot,
  Sparkles,
} from "lucide-react";
import "./Contact.css";

/* =====================================================================
   SETTINGS – change these
   ===================================================================== */
const CONTACT = {
  phone: "+91 00000 00000",
  whatsapp: "910000000000", // country code + number, no + or spaces
  email: "info@navanirman.in",
  address: "Hyderabad, Telangana, India",
};

/* Enquiries are saved in your Google Sheet ("Enquiries" tab) and you get an email.
   The link comes from the .env file next to package.json:
     VITE_SHEET_URL=https://script.google.com/macros/s/....../exec
   If the link is missing, the visitor's email app opens instead. */
const SHEET_URL = import.meta.env.VITE_SHEET_URL as string | undefined;

const STATES = ["Telangana", "Andhra Pradesh", "Karnataka", "Tamil Nadu", "Kerala", "Other"];

const INTERESTS = [
  { label: "Advertising on your sites", icon: Megaphone },
  { label: "Agency partnership", icon: Handshake },
  { label: "Multi-level car parking", icon: Car },
  { label: "Foot over bridges", icon: Footprints },
  { label: "A hoarding on my property", icon: LandPlot },
  { label: "Something else", icon: Sparkles },
];

type Form = {
  name: string;
  company: string;
  state: string;
  pincode: string;
  interest: string;
  phone: string;
  email: string;
  message: string;
};
const EMPTY: Form = { name: "", company: "", state: "", pincode: "", interest: "", phone: "", email: "", message: "" };

const STEPS = ["Name", "Company", "Location", "Interest", "Contact", "Message"];

/* shows 9848012345 as "98480 12345" */
const showPhone = (digits: string) => (digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits);

/* =====================================================================
   PAGE
   ===================================================================== */
export default function Contact() {
  const [f, setF] = useState<Form>(EMPTY);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const firstField = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* focus the first box of each step */
  useEffect(() => {
    const t = window.setTimeout(() => firstField.current?.focus({ preventScroll: true }), 350);
    return () => window.clearTimeout(t);
  }, [step]);

  const put = (key: keyof Form, value: string) => {
    setF((cur) => ({ ...cur, [key]: value }));
    setError("");
  };

  /* check the current step */
  const check = (s: number): string => {
    if (s === 0 && !f.name.trim()) return "Please tell us your name.";
    if (s === 2 && !f.state) return "Pick the state you want to reach.";
    if (s === 2 && f.pincode.trim() && !/^\d{6}$/.test(f.pincode.trim())) return "Pincode should be 6 digits.";
    if (s === 3 && !f.interest) return "Choose what you're interested in.";
    if (s === 4 && !f.phone.trim() && !f.email.trim()) return "Give us a phone number or an email.";
    if (s === 4 && f.phone && f.phone.length !== 10) return "Phone number should be 10 digits.";
    if (s === 4 && f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) return "Please check the email address.";
    if (s === 5 && !f.message.trim()) return "Write a line about what you'd like to discuss.";
    return "";
  };

  const next = () => {
    const msg = check(step);
    if (msg) {
      setError(msg);
      return;
    }
    setError("");
    if (step < STEPS.length - 1) setStep(step + 1);
    else void submit();
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async () => {
    const phone = f.phone ? `+91 ${showPhone(f.phone)}` : "";
    const body =
      `Name: ${f.name}\nCompany: ${f.company || "-"}\nState: ${f.state}\nPincode: ${f.pincode || "-"}\n` +
      `Interested in: ${f.interest}\nPhone: ${phone || "-"}\nEmail: ${f.email || "-"}\n\nMessage:\n${f.message}`;

    /* no Google Sheet link yet → open the email app */
    if (!SHEET_URL) {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        `Website enquiry – ${f.name}`
      )}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }

    try {
      setStatus("sending");
      /* "no-cors" + plain text is how Google Apps Script accepts posts from a website */
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          type: "enquiry",
          name: f.name.trim(),
          company: f.company.trim(),
          state: f.state,
          pincode: f.pincode.trim(),
          interest: f.interest,
          phone,
          email: f.email.trim(),
          message: f.message.trim(),
        }),
      });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setF(EMPTY);
    setStep(0);
    setError("");
    setStatus("idle");
  };

  /* Enter = next (Shift+Enter makes a new line in the message box) */
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      next();
    }
  };

  const sent = status === "sent";
  const pasted = sent ? STEPS.length : step; // steps already finished
  const InterestIcon = INTERESTS.find((i) => i.label === f.interest)?.icon ?? Sparkles;

  /* what is on the board right now – updates with every key you type */
  const name = f.name.trim();
  const company = f.company.trim();
  const place = [f.state, f.pincode.trim()].filter(Boolean).join(" · ");
  const reach = [f.phone, f.email.trim()].filter(Boolean);
  const message = f.message.trim();
  const filled = [name, company, place, f.interest, reach.length ? "yes" : "", message].filter(Boolean).length;
  /* row class: empty / being typed now / filled */
  const row = (i: number, value: string) =>
    `ct-row ${value ? "is-filled" : "is-empty"} ${i === step && !sent ? "is-now" : ""}`;

  return (
    <div className="ct-page">
      <div className="ct-stage">
        {/* ================= LEFT: one question at a time ================= */}
        <section className="ct-ask">
          <span className="ct-kicker">Contact us</span>

          {/* step dots */}
          <ol className="ct-steps" aria-label="Steps">
            {STEPS.map((s, i) => (
              <li key={s} className={i < pasted ? "done" : i === step && !sent ? "now" : ""}>
                <span>{i < pasted ? <Check size={12} /> : i + 1}</span>
                <em>{s}</em>
              </li>
            ))}
          </ol>

          {sent ? (
            <div className="ct-q ct-done" key="done">
              <span className="ct-big-no">✓</span>
              <h1>
                Your board is <span>up!</span>
              </h1>
              <p className="ct-sub">
                Thank you, {f.name.split(" ")[0]}. Our team will reach out to you shortly
                {f.phone ? ` on +91 ${showPhone(f.phone)}` : f.email ? ` at ${f.email}` : ""}.
              </p>
              <button type="button" className="ct-ghost" onClick={reset}>
                <RotateCcw size={16} /> Start a new enquiry
              </button>
            </div>
          ) : (
            <div className="ct-q" key={step} onKeyDown={onKey}>
              <span className="ct-big-no">{String(step + 1).padStart(2, "0")}</span>

              {step === 0 && (
                <>
                  <h1>
                    Hello! What's your <span>name?</span>
                  </h1>
                  <input
                    ref={(el) => {
                      firstField.current = el;
                    }}
                    className="ct-line"
                    placeholder="Type your full name"
                    value={f.name}
                    onChange={(e) => put("name", e.target.value)}
                    autoComplete="name"
                    aria-label="Your name"
                  />
                </>
              )}

              {step === 1 && (
                <>
                  <h1>
                    Nice to meet you, {f.name.split(" ")[0]}. Where do you <span>work?</span>
                  </h1>
                  <input
                    ref={(el) => {
                      firstField.current = el;
                    }}
                    className="ct-line"
                    placeholder="Company or brand name"
                    value={f.company}
                    onChange={(e) => put("company", e.target.value)}
                    autoComplete="organization"
                    aria-label="Company"
                  />
                  <p className="ct-sub">Optional – press Next to skip.</p>
                </>
              )}

              {step === 2 && (
                <>
                  <h1>
                    Which state do you want to <span>reach?</span>
                  </h1>
                  <div className="ct-chips" role="radiogroup" aria-label="State">
                    {STATES.map((s) => (
                      <button
                        type="button"
                        key={s}
                        role="radio"
                        aria-checked={f.state === s}
                        className={`ct-chip ${f.state === s ? "on" : ""}`}
                        onClick={() => put("state", s)}
                      >
                        <MapPin size={16} /> {s}
                      </button>
                    ))}
                  </div>
                  <label className="ct-pin">
                    Pincode <small>(optional)</small>
                    <input
                      ref={(el) => {
                        firstField.current = el;
                      }}
                      className="ct-line ct-line--s"
                      placeholder="500 001"
                      inputMode="numeric"
                      maxLength={6}
                      value={f.pincode}
                      onChange={(e) => put("pincode", e.target.value.replace(/\D/g, ""))}
                    />
                  </label>
                </>
              )}

              {step === 3 && (
                <>
                  <h1>
                    What are you <span>interested in?</span>
                  </h1>
                  <div className="ct-tiles" role="radiogroup" aria-label="Interest">
                    {INTERESTS.map(({ label, icon: Icon }) => (
                      <button
                        type="button"
                        key={label}
                        role="radio"
                        aria-checked={f.interest === label}
                        className={`ct-tile ${f.interest === label ? "on" : ""}`}
                        onClick={() => {
                          put("interest", label);
                        }}
                      >
                        <Icon size={26} />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <h1>
                    How should we <span>reach you?</span>
                  </h1>
                  <div className="ct-two">
                    <label>
                      <Phone size={18} />
                      <span className="ct-code">+91</span>
                      <input
                        ref={(el) => {
                          firstField.current = el;
                        }}
                        className="ct-line"
                        placeholder="10-digit mobile number"
                        inputMode="numeric"
                        maxLength={11}
                        value={showPhone(f.phone)}
                        onChange={(e) => put("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                        autoComplete="tel"
                        aria-label="Phone number"
                      />
                    </label>
                    <span className="ct-or">or</span>
                    <label>
                      <Mail size={18} />
                      <input
                        className="ct-line"
                        placeholder="Email address"
                        type="email"
                        value={f.email}
                        onChange={(e) => put("email", e.target.value)}
                        autoComplete="email"
                        aria-label="Email address"
                      />
                    </label>
                  </div>
                </>
              )}

              {step === 5 && (
                <>
                  <h1>
                    Last one – what would you like to <span>discuss?</span>
                  </h1>
                  <textarea
                    ref={(el) => {
                      firstField.current = el;
                    }}
                    className="ct-line ct-area"
                    rows={3}
                    placeholder="A few lines about your campaign, site or project…"
                    value={f.message}
                    onChange={(e) => put("message", e.target.value)}
                    aria-label="Your message"
                  />
                  <p className="ct-sub">Shift + Enter for a new line.</p>
                </>
              )}

              {(error || status === "error") && (
                <p className="ct-err" role="alert">
                  {error || "Something went wrong while sending. Please call or WhatsApp us instead."}
                </p>
              )}

              <div className="ct-nav">
                {step > 0 && (
                  <button type="button" className="ct-ghost" onClick={back}>
                    <ArrowLeft size={18} /> Back
                  </button>
                )}
                <button type="button" className="ct-btn" onClick={next} disabled={status === "sending"}>
                  {step === STEPS.length - 1 ? (
                    <>
                      {status === "sending" ? "Sending…" : "Put it on the board"} <Send size={18} />
                    </>
                  ) : (
                    <>
                      Next <ArrowRight size={18} />
                    </>
                  )}
                </button>
                <span className="ct-enter">
                  or press <kbd>Enter ↵</kbd>
                </span>
              </div>
            </div>
          )}
        </section>

        {/* ================= RIGHT: the poster being pasted ================= */}
        <aside className="ct-wall" aria-hidden="true">
          <div className={`ct-board ${sent ? "is-live" : ""}`}>
            <div className="ct-poster">
              {/* state + pincode */}
              <span className={`${row(2, place)} ct-poster-tag`}>
                <MapPin size={14} /> {place ? `Coming soon to ${place}` : "Your location"}
              </span>

              {/* company (big) */}
              <strong className={`${row(1, company)} ct-poster-brand`}>{company || "Your company"}</strong>

              {/* name */}
              <span className={`${row(0, name)} ct-poster-name`}>
                {name || "Your name"}
              </span>

              {/* interest */}
              <span className={`${row(3, f.interest)} ct-poster-line`}>
                <InterestIcon size={18} /> {f.interest || "What you're interested in"}
              </span>

              {/* message */}
              <span className={`${row(5, message)} ct-poster-msg`}>
                {message ? `“${message}”` : "Your message"}
              </span>

              {/* phone / email */}
              <span className={`${row(4, reach.join(""))} ct-poster-reach`}>
                {reach.length ? (
                  <>
                    {f.phone && (
                      <span>
                        <Phone size={13} /> +91 {showPhone(f.phone)}
                      </span>
                    )}
                    {f.email.trim() && (
                      <span>
                        <Mail size={13} /> {f.email.trim()}
                      </span>
                    )}
                  </>
                ) : (
                  "Your phone or email"
                )}
              </span>

              <span className="ct-poster-foot">
                In association with <b>Nava Nirman</b>
              </span>
            </div>
          </div>
          <div className="ct-legs">
            <span />
            <span />
          </div>
          <p className="ct-wall-note">
            {sent
              ? "Lights on – see you soon!"
              : filled === STEPS.length
              ? "All details are on the board – press “Put it on the board” to send."
              : `${filled} of ${STEPS.length} details on the board – keep typing to finish your poster.`}
          </p>
        </aside>
      </div>

      {/* ================= QUICK CONTACT – one clean line ================= */}
      <section className="ct-strip">
        <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
          <Phone size={18} /> {CONTACT.phone}
        </a>
        <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> WhatsApp us
        </a>
        <a href={`mailto:${CONTACT.email}`}>
          <Mail size={18} /> {CONTACT.email}
        </a>
        <span>
          <MapPin size={18} /> {CONTACT.address}
        </span>
      </section>
    </div>
  );
}