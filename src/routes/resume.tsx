import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Printer, Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Lubna AP | Full-Stack Software Engineer" },
      { name: "description", content: "Lubna AP’s resume: experience building production platforms with Django, Node.js, React and PostgreSQL, technical skills, projects and education." },
      { property: "og:title", content: "Resume — Lubna AP" },
      { property: "og:description", content: "Full-stack software engineering experience, selected projects, skills and education." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Resume,
});

const skills = [
  ["Languages", "Python, JavaScript, SQL, Golang"],
  ["Back end", "Django, Django ORM, Django REST Framework, Node.js, Flask, REST APIs, Celery"],
  ["Front end", "React, Next.js, HTML, CSS, Tailwind CSS, Bootstrap, jQuery, AJAX"],
  ["Databases", "PostgreSQL (JSONB, raw SQL), MySQL"],
  ["Integrations", "ShipStation API, NMI payment gateway, UPS, USPS, split payments"],
  ["Tools", "Git, GitHub, Postman, Linux (Ubuntu), VS Code, Claude, ChatGPT, Deepseek"],
];

const projects = [
  {
    name: "TeloYouth", category: "E-commerce & Membership", tech: "Python · Django · PostgreSQL · ShipStation · NMI · Bootstrap · JavaScript · jQuery · AJAX · Node.js · Golang",
    points: [
      "Built an international duty and tax estimation engine covering HS code mapping, de minimis thresholds, CIF/FOB valuation and VAT/GST layering.",
      "Integrated ShipStation for shipping rates, UPS/USPS service selection, customs items, signature requirements and order fulfilment; implemented US-to-Canada shipping with USMCA duty handling and province-specific GST/HST/PST.",
      "Developed split-payment checkout for Will Call orders combining wallet, card and cash, enforcing the gateway’s minimum card amount and crediting the wallet back on payment failure.",
      "Worked on LRP/LM orders and membership workflows with payment signals, atomic transactions and row-level locking, plus specialty accounts and role-based product visibility.",
      "Rebuilt an AJAX subscription editor with editable line items and product search; built Bootstrap/jQuery cart and checkout pages with item removal, confirmations and loading states.",
    ],
  },
  {
    name: "Glossily", category: "E-commerce & Premium Subscriptions", tech: "Python · Django · PostgreSQL · Celery · React",
    points: [
      "Implemented Premium and Premium Plus registration, customer types and customer-group pricing with discount eligibility rules.",
      "Built activation, expiry, three-day payment retries and automatic Premium Plus-to-Premium downgrades, processed in batches with Celery scheduled tasks.",
      "Identified a pricing case where a downgraded customer could retain the Premium Plus discount on reactivation.",
    ],
  },
  {
    name: "VCX", category: "Business Management", tech: "Python · Django · Node.js · Golang · PostgreSQL · JavaScript · jQuery · AJAX",
    points: [
      "Rewrote Node.js sales statistics with date caps, downline user filtering and separate commerce and enrollment order handling.",
      "Converted Django ORM queries to raw PostgreSQL and Node.js equivalents for sales and order reporting.",
      "Traced and fixed an eight-hour UTC/PST offset caused by different timestamp generation in Django and Node.js.",
      "Reconciled cross-system report mismatches caused by missing filters and built a monthly financial reporting view.",
    ],
  },
  {
    name: "Figma-to-Web Builds", category: "Independent · Nov 2026", tech: "React · Next.js · Tailwind CSS · TypeScript · JavaScript",
    points: [
      "Built web pages from Figma designs in Next.js and Tailwind CSS using reusable React components.",
      "Kept the work in a GitHub repository covering component structure, Tailwind styling and build setup.",
    ],
  },
];

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="resume-section border-t border-border pt-7"><h2 className="mb-5 font-mono text-sm font-semibold uppercase text-primary">{title}</h2>{children}</section>;
}

function Points({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">{items.map((point) => <li key={point}>{point}</li>)}</ul>;
}

function Resume() {
  return (
    <div className="resume-page min-h-screen bg-background text-foreground">
      <header className="resume-toolbar border-b border-border">
        <nav aria-label="Resume navigation" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link to="/" className="font-mono text-lg font-semibold text-gradient">lubna.dev</Link>
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" asChild><Link to="/"><ArrowLeft /> Portfolio</Link></Button>
            <Button onClick={() => window.print()} className="btn-shine"><Printer /> Print / Save PDF</Button>
          </div>
        </nav>
      </header>

      <main className="resume-document mx-auto max-w-5xl px-6 py-12 md:px-10 md:py-16">
        <header className="resume-heading mb-10">
          <p className="resume-eyebrow mb-4 font-mono text-xs uppercase text-primary">Curriculum vitae</p>
          <h1 className="text-4xl font-bold md:text-5xl">Lubna AP</h1>
          <p className="mt-3 text-xl text-primary">Full-Stack Software Engineer</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <a className="inline-flex items-center gap-2 hover:text-primary" href="mailto:ap.lubna@gmail.com"><Mail className="h-4 w-4 shrink-0" />ap.lubna@gmail.com</a>
            <a className="inline-flex items-center gap-2 hover:text-primary" href="tel:+919037617336"><Phone className="h-4 w-4 shrink-0" />+91-9037617336</a>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" />Palakkad, Kerala</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <a className="inline-flex items-center gap-2 break-all hover:text-primary" href="https://www.linkedin.com/in/lubnaap5854/" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4 shrink-0" />linkedin.com/in/lubnaap5854<ArrowUpRight className="h-3 w-3 shrink-0" /></a>
            <a className="inline-flex items-center gap-2 break-all hover:text-primary" href="https://github.com/aplubna92" target="_blank" rel="noreferrer"><Github className="h-4 w-4 shrink-0" />github.com/aplubna92<ArrowUpRight className="h-3 w-3 shrink-0" /></a>
          </div>
        </header>

        <div className="space-y-9">
          <ResumeSection title="Profile">
            <p className="text-base leading-relaxed text-muted-foreground">Full-stack software engineer with 2.7 years of experience building production e-commerce, subscription and MLM platforms with Python, Django, Node.js and React. Proficient in Python and Django on the back end, with working experience in React and JavaScript on the front end and PostgreSQL for data. Delivered checkout, payment, shipping and subscription features on live systems, including ShipStation and NMI payment gateway integrations. Uses AI assistants for debugging, code translation and technical documentation.</p>
          </ResumeSection>

          <ResumeSection title="Technical skills">
            <dl className="grid gap-x-8 gap-y-4 md:grid-cols-2">{skills.map(([label, value]) => <div key={label}><dt className="mb-1 text-sm font-semibold">{label}</dt><dd className="text-sm leading-relaxed text-muted-foreground">{value}</dd></div>)}</dl>
          </ResumeSection>

          <ResumeSection title="Professional experience">
            <div className="space-y-7">
              <article>
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">Python Django Developer</h3><p className="font-mono text-xs text-primary">Apr 2024 – Oct 2026</p></div>
                <p className="mb-4 mt-1 text-sm text-muted-foreground">Epixel Solutions · Palakkad, Kerala</p>
                <Points items={[
                  "Full-stack development on three production platforms: Django and Node.js back ends on PostgreSQL, with front ends in React, JavaScript, Bootstrap and jQuery.",
                  "Built and updated React and JavaScript screens connected to Django and Node.js APIs.",
                  "Built payment, shipping, subscription, user management and MLM business logic, and the REST API integrations behind them.",
                  "Debugged and reconciled data differences between systems; wrote raw PostgreSQL queries for reporting.",
                  "Wrote implementation knowledge-transfer reports covering problem statements, approach, key decisions, edge cases and risk assessment; used Git and GitHub for version control and code reviews.",
                ]} />
              </article>
              <article>
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">Python Developer Intern</h3><p className="font-mono text-xs text-primary">Mar 2023 – Jun 2023</p></div>
                <p className="mb-4 mt-1 text-sm text-muted-foreground">Inmakes Infotech Pvt Ltd · Kochi</p>
                <Points items={["Built full-stack Django apps — E-cart, To-Do App, Movie Database and Bank Authentication Page — using Python, Django, HTML, CSS, Bootstrap and JavaScript."]} />
              </article>
            </div>
          </ResumeSection>

          <ResumeSection title="Selected projects">
            <div className="space-y-7">{projects.map((project) => <article key={project.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">{project.name}</h3><p className="text-xs text-muted-foreground">{project.category}</p></div>
              <p className="mb-3 mt-2 font-mono text-xs leading-relaxed text-primary">{project.tech}</p>
              <Points items={project.points} />
            </article>)}</div>
          </ResumeSection>

          <ResumeSection title="Education">
            <div className="space-y-5">{[
              { degree: "Bachelor of Technology — Computer Science", school: "Calicut University" },
              { degree: "Diploma in Computer Technology", school: "Board of Technical Education, Kerala" },
            ].map(({ degree, school }) => <article key={degree}><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-base font-semibold">{degree}</h3><p className="font-mono text-xs text-primary">2010 – 2013</p></div><p className="mt-1 text-sm text-muted-foreground">{school}</p></article>)}</div>
          </ResumeSection>

          <ResumeSection title="Spoken languages"><p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground">English</span> · Fluent <span className="mx-3 text-border">/</span> <span className="font-semibold text-foreground">Malayalam</span> · Native</p></ResumeSection>
        </div>
      </main>
      <footer className="resume-toolbar border-t border-border px-6 py-7 text-center text-sm text-muted-foreground">Lubna AP · Full-Stack Software Engineer</footer>
    </div>
  );
}