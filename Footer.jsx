import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { company, navLinks, services, logoImage } from '@/lib/data';
import Reveal from '@/components/ui/Reveal';

function FooterLink({ to, children }) {
  return (
    <Link to={to} className="text-sm text-muted-foreground transition-all hover:translate-x-0.5 hover:text-foreground">
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-card/20">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <Reveal>
            <div>
              <div className="flex items-center gap-2.5">
                <img src={logoImage} alt={company.name} className="h-10 w-10 rounded-lg object-cover" />
                <span className="text-lg font-bold">{company.name}</span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{company.description}</p>
              <div className="mt-6 flex gap-3">
                {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                  <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-all hover:border-accent/50 hover:text-accent" aria-label="Social link">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</h4>
              <div className="mt-4 flex flex-col gap-3">
                {navLinks.map((l) => <FooterLink key={l.to} to={l.to}>{l.label}</FooterLink>)}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div>