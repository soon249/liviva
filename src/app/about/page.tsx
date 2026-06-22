"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Target, Gem, Trophy } from "lucide-react";
import { usePages } from "@/components/providers/language-provider";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/cta-band";

const VMV_ICONS = [Eye, Target, Gem];
const AWARD_IMAGES = ["/liviva/brand/scbea.png", "/liviva/brand/golden-eagle-2017.png", null, null];

export default function AboutPage() {
  const p = usePages();

  return (
    <>
      <PageHero eyebrow="About" title={p.about.title} subtitle={p.about.subtitle} />

      <Section>
        <div className="mx-auto max-w-3xl space-y-5">
          {p.about.paragraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="text-base leading-relaxed text-muted"
            >
              {para}
            </motion.p>
          ))}
        </div>
      </Section>

      <Section id="vmv" className="bg-surface">
        <SectionHeading eyebrow="V · M · V" title={p.about.vmvTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {p.about.vmv.map((item, i) => {
            const Icon = VMV_ICONS[i] ?? Eye;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-[var(--radius-card)] border border-border bg-background p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-4 block text-sm font-semibold uppercase tracking-wider text-accent">
                  {item.label}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </Section>

      <Section id="awards">
        <SectionHeading eyebrow="Awards" title={p.about.awardsTitle} subtitle={p.about.awardsSub} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.about.awards.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex flex-col items-center rounded-[var(--radius-card)] border border-border bg-surface p-6 text-center transition-shadow hover:shadow-md"
            >
              {AWARD_IMAGES[i] ? (
                <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
                  <span className="relative h-full w-full">
                    <Image src={AWARD_IMAGES[i]!} alt={a.title} fill sizes="64px" className="object-contain" />
                  </span>
                </span>
              ) : (
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Trophy className="h-7 w-7" />
                </span>
              )}
              <span className="mt-3 text-sm font-bold text-primary">{a.year}</span>
              <p className="mt-1 text-sm font-medium text-foreground">{a.title}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <CtaBand title={p.serviceLabels.cta} sub={p.serviceLabels.ctaSub} />
    </>
  );
}
