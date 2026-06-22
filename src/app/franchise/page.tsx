"use client";

import { motion } from "framer-motion";
import { Rocket, Wrench, GraduationCap, HeartHandshake, MapPin, Briefcase } from "lucide-react";
import { usePages } from "@/components/providers/language-provider";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { CtaBand } from "@/components/cta-band";

const WHY_ICONS = [Rocket, Wrench, GraduationCap, HeartHandshake];

export default function FranchisePage() {
  const p = usePages();
  const f = p.franchise;

  return (
    <>
      <PageHero eyebrow="Franchise" title={f.title} subtitle={f.subtitle} />

      <Section id="recruit">
        <SectionHeading eyebrow="Why Join" title={f.whyTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {f.why.map((w, i) => {
            const Icon = WHY_ICONS[i] ?? Rocket;
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-[var(--radius-card)] border border-border bg-surface p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-semibold text-foreground">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.text}</p>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <section id="blueprints" className="scroll-mt-20 py-20 sm:py-28">
        <Container>
          <div className="overflow-hidden rounded-[2rem] border border-border bg-primary p-8 text-primary-fg sm:p-12 lg:p-16">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">7B</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">{f.blueprintsTitle}</h2>
            <p className="mt-4 max-w-2xl text-primary-fg/80">{f.blueprintsSub}</p>
            <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-7">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="flex aspect-square items-center justify-center rounded-2xl bg-white/5 text-2xl font-bold ring-1 ring-white/10"
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Section className="bg-surface">
        <SectionHeading eyebrow="Process" title={f.stepsTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {f.steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-[var(--radius-card)] border border-border bg-background p-6"
            >
              <h3 className="font-semibold text-primary">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="franchisees">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-center rounded-[var(--radius-card)] border border-border bg-surface p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <MapPin className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-xl font-semibold text-foreground">{f.franchiseesTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.franchiseesSub}</p>
          </div>
          <div id="career" className="flex flex-col justify-center rounded-[var(--radius-card)] border border-border bg-surface p-8 scroll-mt-20">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Briefcase className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-xl font-semibold text-foreground">{f.careerTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{f.careerSub}</p>
          </div>
        </div>
      </Section>

      <CtaBand title={f.title} sub={f.subtitle} />
    </>
  );
}
