import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Mail, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/portfolio/effects";
import photo from "@/assets/lubna.png.asset.json";

export function projectContactHead(name: string) {
  return {
    meta: [
      { title: `Discuss ${name} — Contact Lubna AP` },
      { name: "description", content: `Contact Lubna AP about her software engineering experience working on ${name}.` },
      { property: "og:title", content: `Discuss ${name} — Lubna AP` },
      { property: "og:description", content: `Get in touch about Lubna’s development experience on ${name}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

export function ProjectContact({ name, intro }: { name: string; intro: string }) {
  const subject = `${name} experience enquiry`;
  const [prepared, setPrepared] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5">
          <Link to="/" className="font-mono text-lg font-semibold text-gradient">lubna.dev</Link>
          <Button variant="ghost" asChild>
            <Link to="/" hash="projects"><ArrowLeft /> Back to projects</Link>
          </Button>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12 md:py-20">
        <Reveal>
          <p className="font-mono text-sm text-primary">{name} · Contact</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Let’s discuss <span className="text-gradient">{name}</span></h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal className="space-y-7">
            <div className="flex items-center gap-4">
              <img src={photo.url} alt="Lubna AP" className="h-20 w-20 shrink-0 rounded-full border-2 border-primary/40 object-cover" />
              <div>
                <h2 className="text-2xl font-semibold">Lubna AP</h2>
                <p className="mt-1 text-muted-foreground">Software Engineer</p>
              </div>
            </div>
            <div className="space-y-4 border-t border-border pt-6">
              <Button variant="link" asChild className="h-auto justify-start whitespace-normal p-0 text-base">
                <a href={`mailto:ap.lubna@gmail.com?subject=${encodeURIComponent(subject)}`}><Mail /> ap.lubna@gmail.com</a>
              </Button>
              <div>
                <Button variant="link" asChild className="h-auto justify-start p-0 text-base">
                  <a href="tel:+919037617336"><Phone /> +91-9037617336</a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">Palakkad, Kerala</p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form className="space-y-5" onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const body = `${String(data.get("message"))}\n\n— ${String(data.get("name"))} (${String(data.get("email"))})`;
              window.location.href = `mailto:ap.lubna@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              setPrepared(true);
            }}>
              <h2 className="text-xl font-semibold">Discuss my experience</h2>
              <label className="block text-sm">Your name<input name="name" autoComplete="name" required className="mt-2 w-full rounded-md border border-input bg-card px-4 py-3 outline-hidden transition-colors focus:border-primary" /></label>
              <label className="block text-sm">Email address<input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-md border border-input bg-card px-4 py-3 outline-hidden transition-colors focus:border-primary" /></label>
              <label className="block text-sm">Message<textarea name="message" rows={5} required defaultValue={`Hi Lubna, I’d like to discuss your experience working on ${name}.`} className="mt-2 w-full resize-y rounded-md border border-input bg-card px-4 py-3 outline-hidden transition-colors focus:border-primary" /></label>
              <Button type="submit" className="btn-shine h-auto w-full bg-gradient-primary py-3 text-primary-foreground shadow-glow">Continue in email <ArrowUpRight /></Button>
              {prepared && <p role="status" className="flex items-start gap-2 text-sm text-primary"><CheckCircle2 className="h-5 w-5 shrink-0" />Your message is ready to send in your email app.</p>}
            </form>
          </Reveal>
        </div>
      </main>
    </div>
  );
}