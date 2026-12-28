import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Send,
  TrendingUp,
  Users,
} from "lucide-react";
import "./Careers.css";

type Team = "Sales" | "Operations" | "Engineering" | "Creative";
type TeamFilter = "All" | Team;

type Job = {
  title: string;
  team: Team;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: [string, string, string];
};

// Edit the roles here; filters, counts, and application options use this list.
const JOBS: Job[] = [
  {
    title: "Account Manager",
    team: "Sales",
    location: "Hyderabad",
    type: "Full time",
    experience: "2+ years",
    description: "Build strong working relationships and coordinate campaign requirements with clients and internal teams.",
    requirements: [
      "2+ years in sales, media, advertising, or account management",
      "Clear communication and follow-up skills",
      "Comfortable coordinating with clients and colleagues",
    ],
  },
  {
    title: "Business Development Executive",
    team: "Sales",
    location: "Bengaluru",
    type: "Full time",
    experience: "1+ years",
    description: "Develop new business opportunities and support conversations with prospective partners.",
    requirements: [
      "1+ years in sales or business development",
      "Confident communicating with new people",
      "Organised approach to follow-ups and field work",
    ],
  },
  {
    title: "Site Supervisor",
    team: "Operations",
    location: "Hyderabad",
    type: "Full time",
    experience: "3+ years",
    description: "Coordinate site teams and help keep project work safe, organised, and on schedule.",
    requirements: [
      "3+ years of site or project supervision experience",
      "Able to coordinate teams and day-to-day site work",
      "Safety-conscious with a practical approach",
    ],
  },
  {
    title: "Structural / Civil Engineer",
    team: "Engineering",
    location: "Hyderabad",
    type: "Full time",
    experience: "2+ years",
    description: "Support engineering design, review, and coordination for infrastructure projects.",
    requirements: [
      "2+ years in civil or structural engineering",
      "Able to prepare or review engineering drawings",
      "Available for project site visits when required",
    ],
  },
  {
    title: "Graphic Designer",
    team: "Creative",
    location: "Hyderabad",
    type: "Full time",
    experience: "1+ years",
    description: "Create clear, polished visual work for campaign and business requirements.",
    requirements: [
      "1+ years of graphic design experience",
      "Portfolio showing relevant design work",
      "Comfortable preparing artwork for different formats",
    ],
  },
  {
    title: "Marketing Intern",
    team: "Creative",
    location: "Hyderabad",
    type: "Internship",
    experience: "Freshers",
    description: "Support the marketing team while building practical communication and content skills.",
    requirements: [
      "Open to fresh graduates or students",
      "Good written communication",
      "Curiosity and willingness to learn",
    ],
  },
];

const TEAM_FILTERS: TeamFilter[] = ["All", "Sales", "Operations", "Engineering", "Creative"];
const TEAM_COUNT = new Set(JOBS.map((job) => job.team)).size;
const CITY_COUNT = new Set(JOBS.map((job) => job.location)).size;
const SHEET_URL = import.meta.env.VITE_SHEET_URL as string | undefined;
const CAREERS_EMAIL = "careers@navanirman.in";

type ApplicationForm = {
  name: string;
  phone: string;
  email: string;
  role: string;
  link: string;
  note: string;
};

type ApplicationField = keyof ApplicationForm;
type FormErrors = Partial<Record<ApplicationField, string>>;
type ApplicationStatus = "idle" | "sending" | "sent" | "email-fallback";

type ApplicationPayload = {
  type: "application";
  name: string;
  phone: string;
  email: string;
  role: string;
  link: string;
  note: string;
};

const EMPTY_FORM: ApplicationForm = {
  name: "",
  phone: "",
  email: "",
  role: "",
  link: "",
  note: "",
};

const BENEFITS = [
  {
    icon: Building2,
    title: "Real projects",
    text: "Contribute to practical work with visible outcomes.",
  },
  {
    icon: TrendingUp,
    title: "Fast growth",
    text: "Take ownership and build skills through experience.",
  },
  {
    icon: BookOpen,
    title: "Learn every day",
    text: "Learn from new challenges and the people around you.",
  },
  {
    icon: Users,
    title: "Supportive team",
    text: "Work with teammates who share knowledge and help each other.",
  },
];

const HIRING_STEPS = [
  {
    icon: FileText,
    title: "Apply",
    text: "Share your details and the role you are interested in.",
  },
  {
    icon: Phone,
    title: "Phone call",
    text: "Have an initial conversation about your experience and interests.",
  },
  {
    icon: MessageSquare,
    title: "Interview",
    text: "Meet the team and discuss the position in more detail.",
  },
  {
    icon: CheckCircle2,
    title: "Offer",
    text: "We’ll share the next steps if the role is a good fit.",
  },
];

const formatPhone = (digits: string) =>
  digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;

const scrollToSection = (id: string) => {
  const section = document.getElementById(id);
  if (!section) return;

  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  section.scrollIntoView({ behavior, block: "start" });
};

const getErrors = (form: ApplicationForm): FormErrors => {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Enter your full name.";
  }

  if (form.phone.length !== 10) {
    errors.phone = "Enter a 10-digit mobile number.";
  }

  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address, or leave this field empty.";
  }

  if (!form.role) {
    errors.role = "Choose a position or select Open application.";
  }

  if (form.link.trim()) {
    try {
      const candidate = /^https?:\/\//i.test(form.link.trim())
        ? form.link.trim()
        : `https://${form.link.trim()}`;
      const url = new URL(candidate);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.link = "Enter a valid CV or portfolio link.";
      }
    } catch {
      errors.link = "Enter a valid CV or portfolio link.";
    }
  }

  return errors;
};

const makeMailtoUrl = (application: ApplicationPayload) => {
  const subject = `Application – ${application.role} – ${application.name}`;
  const body = [
    `Name: ${application.name}`,
    `Phone: ${application.phone}`,
    `Email: ${application.email || "Not provided"}`,
    `Position: ${application.role}`,
    `CV / portfolio: ${application.link || "Not provided"}`,
    "",
    `Message: ${application.note || "Not provided"}`,
  ].join("\n");

  return `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export default function Careers() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [search, setSearch] = useState("");
  const [teamFilter, setTeamFilter] = useState<TeamFilter>("All");
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [form, setForm] = useState<ApplicationForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<ApplicationStatus>("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || !("IntersectionObserver" in window)) return;

    page.classList.add("cr-reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("cr-is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    page.querySelectorAll<HTMLElement>(".cr-reveal").forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      page.classList.remove("cr-reveal-ready");
    };
  }, []);

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return JOBS.filter((job) => {
      const matchesTeam = teamFilter === "All" || job.team === teamFilter;
      const matchesSearch =
        !query ||
        [job.title, job.team, job.location, job.type, job.experience, job.description]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesTeam && matchesSearch;
    });
  }, [search, teamFilter]);

  const updateField = (field: ApplicationField, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setStatus("idle");
    setFeedback("");
  };

  const applyForPosition = (role: string) => {
    setForm((current) => ({ ...current, role }));
    setErrors((current) => {
      const next = { ...current };
      delete next.role;
      return next;
    });
    setStatus("idle");
    setFeedback("");
    scrollToSection("application");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = getErrors(form);
    setErrors(nextErrors);
    setFeedback("");

    const firstInvalidField = Object.keys(nextErrors)[0] as ApplicationField | undefined;
    if (firstInvalidField) {
      document.getElementById(`cr-${firstInvalidField}`)?.focus();
      return;
    }

    const application: ApplicationPayload = {
      type: "application",
      name: form.name.trim(),
      phone: `+91 ${formatPhone(form.phone)}`,
      email: form.email.trim(),
      role: form.role,
      link: form.link.trim(),
      note: form.note.trim(),
    };

    if (!SHEET_URL?.trim()) {
      setStatus("email-fallback");
      setFeedback("Your email app is opening with your application details. If it does not open, email careers@navanirman.in.");
      window.location.href = makeMailtoUrl(application);
      return;
    }

    setStatus("sending");
    try {
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          type: application.type,
          name: application.name,
          phone: application.phone,
          email: application.email,
          role: application.role,
          link: application.link,
          note: application.note,
        }),
      });
      setStatus("sent");
    } catch {
      setStatus("email-fallback");
      setFeedback("We could not send your application to the sheet. Your email app is opening with the details prefilled.");
      window.location.href = makeMailtoUrl(application);
    }
  };

  const openingName = form.name.trim().split(/\s+/)[0];

  return (
    <div className="cr-page" ref={pageRef}>
      {/* Hero */}
      <section className="cr-hero cr-reveal" aria-labelledby="cr-hero-title">
        <div className="cr-hero-copy">
          <span className="cr-eyebrow">Careers at Nava Nirman</span>
          <h1 id="cr-hero-title">
            Build a career
            <span> that moves forward.</span>
          </h1>
          <p>
            Bring care, skill, and fresh thinking to work that matters.
          </p>
          <div className="cr-hero-actions">
            <a
              className="cr-button cr-button-primary"
              href="#open-positions"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("open-positions");
              }}
            >
              View open positions <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              className="cr-button cr-button-secondary"
              href="#application"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("application");
              }}
            >
              Apply now
            </a>
          </div>
        </div>

        <aside className="cr-hero-panel" aria-label="Current openings overview">
          <div className="cr-hero-panel-top">
            <span>Opportunities</span>
            <span className="cr-open-indicator"><i /> Open now</span>
          </div>
          <div className="cr-hero-total">
            <strong>{JOBS.length.toString().padStart(2, "0")}</strong>
            <span>open positions<br />to explore</span>
          </div>
          <div className="cr-hero-rule" />
          <div className="cr-hero-stats">
            <div>
              <strong>{TEAM_COUNT}</strong>
              <span>teams</span>
            </div>
            <div>
              <strong>{CITY_COUNT}</strong>
              <span>cities</span>
            </div>
          </div>
          <span className="cr-hero-panel-mark" aria-hidden="true">NN</span>
        </aside>
      </section>

      {/* Open roles */}
      <section className="cr-section cr-jobs-section" id="open-positions" aria-labelledby="cr-jobs-title">
        <div className="cr-section-heading cr-reveal">
          <span className="cr-eyebrow">Open positions</span>
          <h2 id="cr-jobs-title">Find your next role.</h2>
          <p>Explore the current openings and choose the team that fits your experience.</p>
        </div>

        <div className="cr-job-tools cr-reveal">
          <label className="cr-search">
            <Search size={19} aria-hidden="true" />
            <span className="cr-visually-hidden">Search open positions</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search roles, teams, or locations"
            />
          </label>
          <div className="cr-filters" aria-label="Filter jobs by team">
            {TEAM_FILTERS.map((team) => {
              const count =
                team === "All" ? JOBS.length : JOBS.filter((job) => job.team === team).length;

              return (
                <button
                  key={team}
                  type="button"
                  className={`cr-filter${teamFilter === team ? " is-active" : ""}`}
                  aria-pressed={teamFilter === team}
                  onClick={() => {
                    setTeamFilter(team);
                    setExpandedJob(null);
                  }}
                >
                  {team} <span>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cr-job-list" aria-live="polite">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => {
              const jobId = `cr-job-${job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
              const isExpanded = expandedJob === job.title;

              return (
                <article
                  className={`cr-job-card${isExpanded ? " is-expanded" : ""}`}
                  key={job.title}
                >
                  <button
                    type="button"
                    className="cr-job-trigger"
                    aria-expanded={isExpanded}
                    aria-controls={`${jobId}-details`}
                    onClick={() => setExpandedJob(isExpanded ? null : job.title)}
                  >
                    <span className="cr-job-main">
                      <span className="cr-job-title">{job.title}</span>
                      <span className="cr-job-team">{job.team}</span>
                    </span>
                    <span className="cr-job-meta">
                      <span>
                        <MapPin size={16} aria-hidden="true" /> {job.location}
                      </span>
                      <span>
                        <Briefcase size={16} aria-hidden="true" /> {job.type}
                      </span>
                      <span>
                        <Clock3 size={16} aria-hidden="true" /> {job.experience}
                      </span>
                    </span>
                    <ChevronDown className="cr-job-chevron" size={20} aria-hidden="true" />
                  </button>
                  <div
                    className="cr-job-details"
                    id={`${jobId}-details`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="cr-job-details-inner">
                      <p>{job.description}</p>
                      <h3>What you’ll bring</h3>
                      <ul>
                        {job.requirements.map((requirement) => (
                          <li key={requirement}>
                            <Check size={16} aria-hidden="true" /> {requirement}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        className="cr-button cr-button-primary cr-job-apply"
                        onClick={() => applyForPosition(job.title)}
                      >
                        Apply for this position <ArrowRight size={17} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <p className="cr-no-results">
              No roles match that search. Try a different keyword or team.
            </p>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section className="cr-section cr-benefits-section" aria-labelledby="cr-benefits-title">
        <div className="cr-section-heading cr-reveal">
          <span className="cr-eyebrow">Why work with us</span>
          <h2 id="cr-benefits-title">Room to do your best work.</h2>
        </div>
        <div className="cr-benefit-grid">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <article className="cr-benefit-card cr-reveal" key={title}>
              <span className="cr-icon-tile">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Hiring steps */}
      <section className="cr-section cr-process-section" aria-labelledby="cr-process-title">
        <div className="cr-section-heading cr-reveal">
          <span className="cr-eyebrow">Hiring process</span>
          <h2 id="cr-process-title">A clear path forward.</h2>
        </div>
        <ol className="cr-process-list">
          {HIRING_STEPS.map(({ icon: Icon, title, text }, index) => (
            <li className="cr-process-step cr-reveal" key={title}>
              <span className="cr-process-icon">
                <Icon size={22} aria-hidden="true" />
                <span className="cr-process-number">{index + 1}</span>
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Application form */}
      <section
        className="cr-section cr-application-section"
        id="application"
        aria-labelledby="cr-application-title"
      >
        <div className="cr-application-card cr-reveal">
          <div className="cr-application-intro">
            <span className="cr-eyebrow">Application</span>
            <h2 id="cr-application-title">Tell us about yourself.</h2>
            <p>Share a few details and we’ll keep your application with the right role.</p>
            <span className="cr-application-note">
              <FileText size={18} aria-hidden="true" /> Fields marked * are required.
            </span>
          </div>

          <div className="cr-application-form-wrap">
            {status === "sent" ? (
              <div className="cr-success" role="status" aria-live="polite">
                <span className="cr-success-icon">
                  <CheckCircle2 size={28} aria-hidden="true" />
                </span>
                <h3>Application received</h3>
                <p>
                  Thank you, {openingName}. We’ve received your application for <strong>{form.role}</strong>.
                </p>
              </div>
            ) : (
              <>
                {status === "email-fallback" && (
                  <p className="cr-feedback" role="status" aria-live="polite">
                    {feedback}{" "}
                    <a href={`mailto:${CAREERS_EMAIL}`}>{CAREERS_EMAIL}</a>
                  </p>
                )}
                <form className="cr-form" onSubmit={handleSubmit} noValidate>
                  <div className="cr-form-grid">
                    <label className="cr-field" htmlFor="cr-name">
                      <span>Full name *</span>
                      <input
                        id="cr-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "cr-name-error" : undefined}
                        onChange={(event) => updateField("name", event.target.value)}
                      />
                      {errors.name && (
                        <span className="cr-field-error" id="cr-name-error">
                          {errors.name}
                        </span>
                      )}
                    </label>

                    <label className="cr-field" htmlFor="cr-phone">
                      <span>Mobile number *</span>
                      <span className="cr-phone-input">
                        <span className="cr-phone-prefix" aria-hidden="true">
                          +91
                        </span>
                        <input
                          id="cr-phone"
                          name="phone"
                          type="tel"
                          required
                          inputMode="numeric"
                          autoComplete="tel-national"
                          maxLength={11}
                          placeholder="98480 12345"
                          value={formatPhone(form.phone)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? "cr-phone-error" : undefined}
                          onChange={(event) =>
                            updateField("phone", event.target.value.replace(/\D/g, "").slice(0, 10))
                          }
                        />
                      </span>
                      {errors.phone && (
                        <span className="cr-field-error" id="cr-phone-error">
                          {errors.phone}
                        </span>
                      )}
                    </label>

                    <label className="cr-field" htmlFor="cr-email">
                      <span>Email <small>(optional)</small></span>
                      <input
                        id="cr-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "cr-email-error" : undefined}
                        onChange={(event) => updateField("email", event.target.value)}
                      />
                      {errors.email && (
                        <span className="cr-field-error" id="cr-email-error">
                          {errors.email}
                        </span>
                      )}
                    </label>

                    <label className="cr-field" htmlFor="cr-role">
                      <span>Position *</span>
                      <select
                        id="cr-role"
                        name="role"
                        value={form.role}
                        required
                        aria-invalid={Boolean(errors.role)}
                        aria-describedby={errors.role ? "cr-role-error" : undefined}
                        onChange={(event) => updateField("role", event.target.value)}
                      >
                        <option value="">Select a position</option>
                        {JOBS.map((job) => (
                          <option key={job.title} value={job.title}>
                            {job.title}
                          </option>
                        ))}
                        <option value="Open application">Open application</option>
                      </select>
                      {errors.role && (
                        <span className="cr-field-error" id="cr-role-error">
                          {errors.role}
                        </span>
                      )}
                    </label>

                    <label className="cr-field cr-field-wide" htmlFor="cr-link">
                      <span>CV / portfolio link <small>(optional)</small></span>
                      <input
                        id="cr-link"
                        name="link"
                        type="text"
                        inputMode="url"
                        autoComplete="url"
                        placeholder="LinkedIn or portfolio URL"
                        value={form.link}
                        aria-invalid={Boolean(errors.link)}
                        aria-describedby={errors.link ? "cr-link-error" : undefined}
                        onChange={(event) => updateField("link", event.target.value)}
                      />
                      {errors.link && (
                        <span className="cr-field-error" id="cr-link-error">
                          {errors.link}
                        </span>
                      )}
                    </label>

                    <label className="cr-field cr-field-wide" htmlFor="cr-note">
                      <span>Message <small>(optional)</small></span>
                      <textarea
                        id="cr-note"
                        name="note"
                        rows={4}
                        placeholder="Share anything else you’d like us to know."
                        value={form.note}
                        onChange={(event) => updateField("note", event.target.value)}
                      />
                    </label>
                  </div>

                  <button className="cr-button cr-button-primary cr-submit" type="submit" disabled={status === "sending"}>
                    {status === "sending" ? "Sending application…" : "Submit application"}
                    <Send size={17} aria-hidden="true" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
