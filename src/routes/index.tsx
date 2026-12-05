import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUp, Briefcase, ChevronDown, Code2, Database, Download, GraduationCap, Github, Languages,
  Linkedin, Mail, MapPin, Phone, Plug, Send, Server, Wrench, X, Layout, CheckCircle2, ArrowUpRight,
} from "lucide-react";
// import photo from "@/assets/lubna.png.asset.json";
import photo from "../assets/lubna.jpg";

import { Counter, Reveal, TiltCard, Typing } from "@/components/portfolio/effects";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lubna AP — Full-Stack Software Engineer | Django, Node.js, React" },
      { name: "description", content: "Lubna AP builds production e-commerce, subscription and MLM platforms that handle real orders, payouts and shipping with Django, Node.js and React." },
      { property: "og:title", content: "Lubna AP — Full-Stack Software Engineer" },
      { property: "og:description", content: "Production e-commerce, subscription and MLM platforms built with Django, Node.js and React." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

export const NAV = ["about", "skills", "projects", "experience", "education", "contact"];
export const ROLES = ["Full-Stack Software Engineer", "Backend Engineer", "Django & Node.js", "React"];
const LINKEDIN = "https://www.linkedin.com/in/lubnaap5854/";
const GITHUB = "https://github.com/aplubna92";

const SKILLS = [
  { icon: Code2, title: "Languages", items: ["Python", "JavaScript", "SQL", "Golang"] },
  { icon: Server, title: "Back End", items: ["Django", "Django ORM", "DRF", "Node.js", "Flask", "REST APIs", "Celery"] },
  { icon: Layout, title: "Front End", items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "jQuery", "AJAX"] },
  { icon: Database, title: "Databases", items: ["PostgreSQL (JSONB, raw SQL)", "MySQL"] },
  { icon: Plug, title: "Integrations", items: ["ShipStation API", "NMI", "UPS / USPS", "Split Payments"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "Postman", "Linux (Ubuntu)", "VS Code", "Claude", "ChatGPT", "Deepseek"] },
];

const JOBS = [
  {
    role: "Python Django Developer", company: "Epixel Solutions — Palakkad, Kerala", period: "Apr 2024 – Oct 2026",
    points: [
      "Full stack development on three production platforms: Django and Node.js on PostgreSQL, front ends in React, JavaScript, Bootstrap and jQuery",
      "Built payment, shipping, subscription, user management and MLM business logic with the REST integrations behind them",
      "Debugged and reconciled data between systems; wrote raw PostgreSQL queries for reporting",
      "Wrote knowledge-transfer reports covering approach, key decisions, edge cases and risk",
    ],
  },
  {
    role: "Python Developer Intern", company: "Inmakes Infotech Pvt Ltd — Kochi", period: "Mar 2023 – Jun 2023",
    points: ["Built full-stack Django apps — E-cart, To-Do App, Movie Database and Bank Authentication Page"],
  },
];

const PROJECTS = [
  {
    name: "TeloYouth", tag: "E-commerce & Membership Platform", contactPath: "/contact/teloyouth" as const,
    summary: "Duty & tax engine, ShipStation shipping and split-payment checkout.",
    tech: ["Django", "PostgreSQL", "ShipStation", "NMI", "jQuery", "Node.js", "Golang"],
    details: [
      {
        title: "The product and my role",
        paragraphs: ["TeloYouth is an e-commerce and membership platform with international shipping, subscriptions and split-payment checkout.", "As a Python Django Developer at Epixel Solutions, I contributed to its full-stack development, working on business logic, integrations and customer-facing cart, checkout and subscription pages."],
      },
      {
        title: "What I worked on",
        points: [
          "Built an import duty and tax estimation engine using HS code mapping, de minimis thresholds, CIF/FOB valuation and VAT/GST layering.",
          "Integrated ShipStation for shipping rates, UPS/USPS service selection, customs items and fulfilment, including US-to-Canada shipping calculations.",
          "Worked on split-payment checkout combining wallet, card and cash, with automatic wallet credit-back on failure.",
          "Implemented order and membership workflows with atomic transactions and row-level locking.",
          "Built an AJAX subscription editor and Bootstrap/jQuery cart and checkout pages.",
        ],
      },
      {
        title: "Design considerations",
        points: [
          "Payment consistency: handling partial failures across wallet, card and cash so wallet deductions could be credited back when checkout failed.",
          "Data integrity: using atomic transactions and row-level locking to keep order and membership updates consistent during concurrent requests.",
          "Cross-border accuracy: accounting for customs valuation, de minimis thresholds, USMCA eligibility and province-specific GST/HST/PST rather than applying one flat tax rule.",
          "Connected checkout flows: keeping shipping rates, customs details and subscription changes aligned with the cart and checkout experience.",
        ],
      },
      {
        title: "Where the work stands",
        paragraphs: ["This work was part of a production platform at Epixel Solutions. My contributions covered checkout, shipping, duty and tax calculations, and membership workflows on a live system."],
      },
    ],
    points: [
      "Import duty and tax estimation engine: HS code mapping, de minimis thresholds, CIF/FOB valuation and VAT/GST layering",
      "ShipStation API integration for rates, UPS/USPS service selection, customs items and fulfilment",
      "US-to-Canada shipping with USMCA 0% duty and province-specific GST/HST/PST",
      "Split-payment checkout combining wallet, card and cash with automatic wallet credit-back on failure",
      "Order and membership workflows with atomic transactions and row-level locking",
      "AJAX subscription editor and Bootstrap/jQuery cart and checkout pages",
    ],
  },
  {
    name: "Glossily", tag: "E-commerce & Premium Subscriptions", contactPath: "/contact/glossily" as const,
    summary: "Premium tiers, group pricing and an automated subscription lifecycle.",
    tech: ["Django", "PostgreSQL", "Celery", "React"],
    details: [
      { title: "The product and my role", paragraphs: ["Glossily is an e-commerce platform with premium subscription tiers and customer-group pricing.", "As a Python Django Developer at Epixel Solutions, I worked on registration, customer types, pricing and subscription lifecycle logic across Django and React."] },
      { title: "What I worked on", points: ["Implemented Premium and Premium Plus registration, customer types and customer-group pricing.", "Worked on subscription activation, expiry, three-day payment retries and automatic downgrades using Celery scheduled tasks.", "Identified and flagged a pricing loophole when downgraded customers reactivated their subscriptions."] },
      { title: "Design considerations", points: ["Subscription state: keeping activation, expiry, retry and downgrade behaviour aligned with a customer’s membership status.", "Pricing consistency: checking how customer-group pricing behaves when members move between tiers or reactivate after a downgrade.", "Scheduled processing: using Celery tasks for time-based subscription changes rather than relying on customers to open the site."] },
      { title: "Where the work stands", paragraphs: ["My work formed part of a production platform at Epixel Solutions, covering premium registration, pricing and automated subscription lifecycle handling.", "The reactivation pricing loophole was identified and flagged; I do not claim a final resolution here."] },
    ],
    points: [
      "Premium and Premium Plus registration, customer types and customer-group pricing",
      "Subscription lifecycle: activation, expiry, three-day payment retries and auto-downgrade via Celery scheduled tasks",
      "Found and flagged a pricing loophole on downgraded-customer reactivation",
    ],
  },
  {
    name: "VCX", tag: "Business Management Platform", contactPath: "/contact/vcx" as const,
    summary: "Sales statistics, raw SQL reporting and cross-system reconciliation.",
    tech: ["Django", "Node.js", "Golang", "PostgreSQL", "jQuery"],
    details: [
      { title: "The product and my role", paragraphs: ["VCX is a business management platform with sales statistics and financial reporting.", "At Epixel Solutions, I worked on reporting logic across Django, Node.js and PostgreSQL, investigating inconsistencies and reconciling results between systems."] },
      { title: "What I worked on", points: ["Rewrote Node.js sales statistics with date caps and downline filtering.", "Converted Django ORM queries into raw PostgreSQL and equivalent Node.js logic.", "Traced and fixed an eight-hour UTC/PST offset between Django and Node.js.", "Reconciled report mismatches and built a monthly financial reporting view."] },
      { title: "Design considerations", points: ["Time-zone consistency: aligning date boundaries across Django and Node.js so the same reporting period returns comparable results.", "Equivalent queries: preserving filters and calculations when translating ORM queries into raw SQL and Node.js.", "Reporting scope: applying date caps and downline filters consistently when calculating sales statistics.", "Reconciliation: tracing mismatched figures back to source data and query behaviour rather than changing totals in isolation."] },
      { title: "Where the work stands", paragraphs: ["This work was part of a production platform at Epixel Solutions. My contributions included revised sales statistics, report reconciliation and a monthly financial reporting view.", "The eight-hour UTC/PST discrepancy was traced and fixed between the Django and Node.js implementations."] },
    ],
    points: [
      "Rewrote Node.js sales statistics with date caps and downline filtering",
      "Converted Django ORM queries into raw PostgreSQL and Node.js equivalents",
      "Traced and fixed an 8-hour UTC/PST offset between Django and Node.js",
      "Reconciled report mismatches and built a monthly financial reporting view",
    ],
  },
  {
    name: "Figma-to-Web Builds", tag: "Independent · 2026", contactPath: "/contact/figma-to-web" as const,
    summary: "Pixel-faithful pages from Figma designs with reusable components.",
    tech: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    details: [
      { title: "The product and my role", paragraphs: ["An independent collection of web pages translated from Figma designs into React and Next.js.", "I implemented the pages using Tailwind CSS, with reusable React components rather than treating every screen as a separate one-off build."] },
      { title: "What I worked on", points: ["Built web pages from Figma designs using Next.js and Tailwind CSS.", "Created reusable React components for repeated interface elements.", "Kept the work in a GitHub repository."] },
      { title: "Design considerations", points: ["Design fidelity: matching the source layouts, typography and spacing when translating Figma screens into web pages.", "Component reuse: keeping repeated elements consistent without duplicating their implementation.", "Maintainability: organising React components so changes to shared elements can be carried across pages."] },
      { title: "Where the work stands", paragraphs: ["The implemented pages and reusable components are kept in a GitHub repository as independent work from 2026.", "This entry presents the implementation work; it does not claim a client launch or production deployment."] },
    ],
    points: ["Web pages built from Figma designs in Next.js and Tailwind CSS", "Reusable React components, kept in a GitHub repository"],
  },
];

function Section({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-primary">{kicker}</p>
        <h2 className="mt-2 text-4xl font-bold md:text-5xl">{title}</h2>
        <div className="mt-4 h-1 w-20 rounded-full bg-gradient-primary" />
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Photo({ size, eager = false }: { size: string; eager?: boolean }) {
  return (
    <div className={`relative ${size}`}>
      <div className="animate-spin-slow absolute -inset-1.5 rounded-full bg-gradient-primary blur-[2px]" />
      <img src={photo} alt="Lubna AP" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} className="relative h-full w-full rounded-full border-4 border-background bg-secondary object-cover" />
    </div>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const [lineH, setLineH] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setScrolled(h.scrollTop > 30);
      setProgress((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100);
      let cur = "";
      for (const id of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      }
      setActive(cur);
      const tl = document.getElementById("timeline");
      if (tl) {
        const r = tl.getBoundingClientRect();
        setLineH(Math.max(0, Math.min(1, (window.innerHeight * 0.7 - r.top) / r.height)) * 100);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const project = open !== null ? PROJECTS[open] : undefined;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="fixed left-0 top-0 z-50 h-1 bg-gradient-primary shadow-glow transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="animate-blob absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="animate-blob absolute -right-32 top-1/2 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" style={{ animationDelay: "-6s" }} />
      </div>

      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? "border-b border-border bg-background/70 backdrop-blur-lg" : ""}`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-lg font-semibold"><span className="text-gradient">lubna.dev</span></a>
          <ul className="hidden gap-1 md:flex">
            {NAV.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={`rounded-full px-4 py-2 text-sm capitalize transition-colors ${active === id ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}>{id}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section id="top" className="relative mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-12 px-6 pt-24 md:flex-row md:justify-between">
        <Reveal className="max-w-xl text-center md:text-left">
          {/* <p className="font-mono text-primary">Hi, I'm Lubna AP</p> */}
          <h1 className="mt-2 text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">Hi, I'm <span className="text-gradient">Lubna A P</span></h1>
          <p className="mt-4 h-8 text-xl md:text-2xl"><Typing words={ROLES} /></p>
          <p className="mt-6 text-lg text-muted-foreground">I build e-commerce, subscription and MLM platforms that handle real orders, payouts and international shipping — three production platforms built with Django, Node.js and React.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#projects" className="btn-shine rounded-full bg-gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">View Projects</a>
            <a href="#contact" className="btn-shine rounded-full border border-primary/50 px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary/10">Contact Me</a>
            <Button variant="outline" asChild className="h-auto rounded-full px-6 py-3 font-semibold"><Link to="/resume"><Download className="h-4 w-4" />Resume</Link></Button>
          </div>
          <div className="mt-8 flex justify-center gap-4 md:justify-start">
            {[{ h: LINKEDIN, I: Linkedin, l: "LinkedIn" }, { h: GITHUB, I: Github, l: "GitHub" }, { h: "mailto:ap.lubna@gmail.com", I: Mail, l: "Email" }].map(({ h, I, l }) => (
              <a key={l} href={h} aria-label={l} target="_blank" rel="noreferrer" className="rounded-full border border-border p-3 text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"><I className="h-5 w-5" /></a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={200}><div className="animate-float"><Photo eager size="h-64 w-64 md:h-80 md:w-80" /></div></Reveal>
        <a href="#about" aria-label="Scroll down" className="animate-bounce-down absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"><ChevronDown className="h-7 w-7" /></a>
      </section>

      <Section id="about" kicker="01 · About" title="About Me">
        <div className="grid items-center gap-12">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Python full stack developer with <span className="text-foreground">2.7 years</span> of experience building production e-commerce, subscription and MLM platforms with Python, Django, Node.js and React. I've delivered checkout, payment, shipping and subscription features on live systems, including integrations with <span className="text-foreground">ShipStation</span> and the <span className="text-foreground">NMI payment gateway</span>.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[{ n: 2.7, d: 1, s: "+", l: "Years Experience" }, { n: 3, d: 0, s: "", l: "Production Platforms" }, { n: 10, d: 0, s: "+", l: "Integrations" }].map((c) => (
                <div key={c.l} className="rounded-2xl border border-border bg-card/60 p-4 text-center">
                  <div className="text-gradient text-3xl font-bold md:text-4xl"><Counter to={c.n} decimals={c.d} suffix={c.s} /></div>
                  <div className="mt-1 text-xs text-muted-foreground md:text-sm">{c.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="skills" kicker="02 · Skills" title="Tech Stack">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map(({ icon: I, title, items }, i) => (
            <Reveal key={title} delay={i * 90}>
              <TiltCard className="h-full">
                <div className="mb-4 inline-flex rounded-xl bg-gradient-primary p-3 text-primary-foreground"><I className="h-5 w-5" /></div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((s) => <span key={s} className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs">{s}</span>)}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="projects" kicker="03 · Projects" title="Featured Work">
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <button type="button" onClick={() => setOpen(i)} className="block h-full w-full text-left">
                <TiltCard className="group h-full">
                  <p className="font-mono text-xs text-primary">{p.tag}</p>
                  <h3 className="mt-2 text-2xl font-bold transition-colors group-hover:text-primary">{p.name}</h3>
                  <p className="mt-3 text-muted-foreground">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="rounded-md bg-primary/10 px-2 py-1 font-mono text-xs text-primary">{t}</span>)}</div>
                  <p className="mt-5 text-sm font-semibold text-accent">View details →</p>
                </TiltCard>
              </button>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experience" kicker="04 · Experience" title="Where I've Worked">
        <div id="timeline" className="relative pl-10">
          <div className="absolute left-3 top-0 h-full w-0.5 bg-border" />
          <div className="absolute left-3 top-0 w-0.5 bg-gradient-primary transition-[height] duration-200" style={{ height: `${lineH}%` }} />
          {JOBS.map((j, i) => (
            <Reveal key={j.role} delay={i * 120} className="relative mb-12 last:mb-0">
              <div className="absolute -left-[2.15rem] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-primary shadow-glow"><Briefcase className="h-3 w-3 text-primary-foreground" /></div>
              <TiltCard>
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <h3 className="text-xl font-semibold">{j.role}</h3>
                  <span className="font-mono text-sm text-primary">{j.period}</span>
                </div>
                <p className="text-muted-foreground">{j.company}</p>
                <ul className="mt-4 space-y-2">
                  {j.points.map((p) => <li key={p} className="flex gap-2 text-sm text-muted-foreground"><span className="text-primary">▹</span>{p}</li>)}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="education" kicker="05 · Education" title="Education & Languages">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { I: GraduationCap, t: "B.Tech — Computer Science", s: "Calicut University" },
            { I: GraduationCap, t: "Diploma in Computer Technology", s: "Board of Technical Education, Kerala" },
            { I: Languages, t: "Languages", s: "English — Fluent · Malayalam — Native" },
          ].map(({ I, t, s }, i) => (
            <Reveal key={t} delay={i * 100}>
              <TiltCard className="h-full">
                <I className="h-8 w-8 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-1 text-muted-foreground">{s}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="contact" kicker="06 · Contact" title="Let's Work Together">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal className="space-y-4">
            <p className="text-lg text-muted-foreground">Open to full stack and Django roles. Drop a message and I'll get back to you.</p>
            {[
              { I: Mail, t: "ap.lubna@gmail.com", h: "mailto:ap.lubna@gmail.com" },
              { I: Phone, t: "+91-9037617336", h: "tel:+919037617336" },
              { I: MapPin, t: "Palakkad, Kerala", h: undefined },
              { I: Linkedin, t: "linkedin.com/in/lubnaap5854", h: LINKEDIN },
              { I: Github, t: "github.com/aplubna92", h: GITHUB },
            ].map(({ I, t, h }) => (
              <a key={t} href={h} className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-4 transition-all hover:translate-x-1 hover:border-primary/50">
                <span className="rounded-xl bg-gradient-primary p-3 text-primary-foreground"><I className="h-5 w-5" /></span>{t}
              </a>
            ))}
          </Reveal>
          <Reveal delay={150}>
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-primary/40 bg-card/60 p-10 text-center">
                <CheckCircle2 className="h-16 w-16 animate-bounce text-primary" />
                <h3 className="mt-4 text-2xl font-semibold">Message ready!</h3>
                <p className="mt-2 text-muted-foreground">Your email app opened with the message. Thank you!</p>
              </div>
            ) : (
              <form
                className="space-y-4 rounded-2xl border border-border bg-card/60 p-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const body = `${String(f.get("message"))}\n\n— ${String(f.get("name"))} (${String(f.get("email"))})`;
                  window.location.href = `mailto:ap.lubna@gmail.com?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
                  setSent(true);
                }}
              >
                <label className="block text-sm">Name<input name="name" required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden transition-colors focus:border-primary" /></label>
                <label className="block text-sm">Email<input name="email" type="email" required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden transition-colors focus:border-primary" /></label>
                <label className="block text-sm">Message<textarea name="message" rows={4} required className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 outline-hidden transition-colors focus:border-primary" /></label>
                <button type="submit" className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow">Send Message <Send className="h-4 w-4" /></button>
              </form>
            )}
          </Reveal>
        </div>
      </Section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 text-sm text-muted-foreground">
          <span>© {2026} Lubna AP</span>
          <a href="#top" aria-label="Back to top" className="rounded-full border border-border p-2 transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"><ArrowUp className="h-4 w-4" /></a>
        </div>
      </footer>

      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-6 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="project-title" className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-primary/40 bg-card p-6 sm:p-8 shadow-glow animate-in fade-in zoom-in-95" onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon" type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-3 top-3 rounded-full text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></Button>
            <p className="font-mono text-xs text-primary">{project.tag}</p>
            <h3 id="project-title" className="mt-2 text-3xl font-bold">{project.name}</h3>
            {"details" in project && project.details ? (
              <div className="mt-6 space-y-7">
                {project.details.map((section, i) => (
                  <section key={section.title} className="border-t border-border pt-5">
                    <h4 className="flex items-start gap-3 text-lg font-semibold"><span className="font-mono text-sm leading-7 text-primary">0{i + 1}</span>{section.title}</h4>
                    {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-3 leading-relaxed text-muted-foreground">{paragraph}</p>)}
                    {section.points && <ul className="mt-3 space-y-3">{section.points.map((point) => <li key={point} className="flex gap-2 leading-relaxed text-muted-foreground"><span className="shrink-0 text-primary">▹</span>{point}</li>)}</ul>}
                  </section>
                ))}
              </div>
            ) : (
              <ul className="mt-6 space-y-3">{project.points.map((p) => <li key={p} className="flex gap-2 text-muted-foreground"><span className="text-primary">▹</span>{p}</li>)}</ul>
            )}
            <div className="mt-6 flex flex-wrap gap-2">{project.tech.map((t) => <span key={t} className="rounded-md bg-primary/10 px-2 py-1 font-mono text-xs text-primary">{t}</span>)}</div>
            {(
              <div className="mt-7 border-t border-border pt-6">
                <Button asChild className="btn-shine h-auto max-w-full whitespace-normal bg-gradient-primary px-5 py-3 text-primary-foreground shadow-glow">
                  <Link to={project.contactPath} onClick={() => setOpen(null)}>Discuss my experience <ArrowUpRight /></Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
