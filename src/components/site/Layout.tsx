import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, Instagram, Facebook, Linkedin } from "lucide-react";
import logo from "@/assets/nounaz-logo.png.asset.json";
import mark from "@/assets/nounaz-mark.png.asset.json";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

const groupWhatsApp = whatsappLink(
  site.whatsappNumber,
  "Hello NouNAZ Team, I would like to enquire about NouNAZ Group of Companies.",
);

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/companies", label: "Our Companies" },
  { to: "/leadership", label: "Leadership" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-40 border-b transition-colors ${scrolled ? "border-border bg-background/95 backdrop-blur" : "border-transparent bg-background"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="NouNAZ home">
          <img src={mark.url} alt="" className="h-11 w-auto" />
          <span className="leading-tight">
            <span className="block font-serif text-2xl text-primary">NouNAZ</span>
            <span className="block text-[0.6rem] tracking-[0.3em] text-muted-foreground">GROUP OF COMPANIES</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="text-sm text-foreground/80 transition hover:text-primary [&.active]:text-primary">
              {n.label}
            </Link>
          ))}
          {groupWhatsApp && (
            <a href={groupWhatsApp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-primary/40 px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          )}
          <Link to="/contact" className="bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-deep">Contact Us</Link>
        </nav>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-6 py-6 lg:hidden">
          {[...nav, { to: "/contact", label: "Contact" } as const].map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b border-border py-3 font-serif text-xl">{n.label}</Link>
          ))}
          {groupWhatsApp && (
            <a href={groupWhatsApp} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center gap-3 bg-whatsapp px-5 py-3 font-semibold text-background">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
          )}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const socials = [
    { href: site.social.instagram, icon: Instagram, label: "Instagram" },
    { href: site.social.facebook, icon: Facebook, label: "Facebook" },
    { href: site.social.linkedin, icon: Linkedin, label: "LinkedIn" },
  ].filter((s) => s.href);
  return (
    <footer className="bg-charcoal text-charcoal-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="NouNAZ Group of Companies" className="h-28 w-auto rounded-sm bg-background p-3" />
          <p className="mt-6 font-serif text-2xl">Distinct businesses.<br />One group.<br />NouNAZ</p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-4">
              {socials.map((s) => <a key={s.label} href={s.href} aria-label={s.label} className="opacity-70 hover:opacity-100"><s.icon className="h-5 w-5" /></a>)}
            </div>
          )}
        </div>
        <FooterCol title="Quick Links" links={[...nav, { to: "/contact", label: "Contact" }]} />
        <div>
          <p className="eyebrow text-accent">Operating Regions</p>
          <p className="mt-5 font-serif text-xl">India · UAE · Bahrain</p>
          {groupWhatsApp && (
            <a href={groupWhatsApp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm opacity-80 transition hover:opacity-100">
              <WhatsAppIcon className="h-4 w-4" /> Chat with NouNAZ on WhatsApp
            </a>
          )}
          {site.email && <a href={`mailto:${site.email}`} className="mt-4 block text-sm opacity-80">{site.email}</a>}
        </div>
      </div>
      <div className="border-t border-charcoal-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-6 text-xs opacity-70">
          <span>© {new Date().getFullYear()} NouNAZ Group of Companies. All rights reserved.</span>
          <span className="flex gap-6"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: readonly { to: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow text-accent">{title}</p>
      <ul className="mt-5 space-y-2.5 text-sm">
        {links.map((l) => <li key={l.label}><Link to={l.to} className="opacity-80 transition hover:opacity-100">{l.label}</Link></li>)}
      </ul>
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: ReactNode; intro?: string; image: string }) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden">
      <img src={image} alt="" className="animate-slowzoom absolute inset-0 h-full w-full object-cover" />
      <div className="bg-overlay absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-32 text-primary-foreground">
        <p className="eyebrow animate-rise opacity-90">{eyebrow}</p>
        <h1 className="animate-rise mt-4 max-w-3xl text-5xl leading-[1.02] md:text-7xl">{title}</h1>
        {intro && <p className="animate-rise mt-6 max-w-xl text-lg opacity-90">{intro}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h2 className="mt-4 text-4xl leading-tight md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function seo(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
