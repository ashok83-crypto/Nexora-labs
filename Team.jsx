import { Linkedin, Github, Mail } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/ui/Reveal';
import GlowCard from '@/components/ui/GlowCard';
import CTA from '@/components/home/CTA';
import { team } from '@/lib/data';

export default function Team() {
  return (
    <>
      <PageHeader label="The team" title="Senior engineers who ship." subtitle="No outsourced work, no junior placeholders. Every project is led by engineers with a decade of production experience." />

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.06}>
                <GlowCard className="group h-full p-6">
                  {/* Avatar */}
                  <div className="relative mx-auto h-28 w-28">
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${member.gradient} blur-md transition-opacity group-hover:opacity-100 opacity-50`} />
                    <div className={`relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br ${member.gradient} border border-white/10`}>
                      <span className="text-3xl font-bold">{member.name[0]}</span>
                    </div>
                  </div>

                  <div className="mt-5 text-center">
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">{member.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                    {member.skills.map((skill) => (
                      <span key={skill} className="rounded-full border border-border/60 px-2.5 py-0.5 text-xs text-muted-foreground">{skill}</span>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-center gap-3 border-t border-border/40 pt-5">
                    {[Linkedin, Github, Mail].map((Icon, j) => (
                      <a key={j} href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-all hover:border-accent/50 hover:text-accent" aria-label={`${member.name} social link`}>
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}