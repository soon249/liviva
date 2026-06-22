"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useLanguage, usePages } from "@/components/providers/language-provider";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { CtaBand } from "@/components/cta-band";

const CLIENT_LOGOS = [
  { file: "agricode.jpg", name: "Agricode Green" },
  { file: "shanghao.jpg", name: "Shang Hao Group" },
  { file: "sunsing.jpg", name: "Sunsing" },
  { file: "dmp.jpg", name: "DMP" },
  { file: "client-logo1.jpg", name: "Client" },
  { file: "client-logo2.jpg", name: "Client" },
];

export default function SuccessPage() {
  const { t } = useLanguage();
  const p = usePages();

  return (
    <>
      <PageHero eyebrow="Success & Stories" title={p.success.title} subtitle={p.success.subtitle} />

      <Section id="clients">
        <SectionHeading eyebrow="Clients" title={p.success.clientsTitle} subtitle={p.success.clientsSub} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENT_LOGOS.map((c, i) => (
            <div
              key={i}
              className="flex h-24 items-center justify-center rounded-xl border border-border bg-white p-4 transition-shadow hover:shadow-md"
            >
              <span className="relative h-full w-full">
                <Image src={`/liviva/clients/${c.file}`} alt={c.name} fill sizes="160px" className="object-contain" />
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2.5">
          {p.success.industries.map((ind) => (
            <span
              key={ind}
              className="rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted"
            >
              {ind}
            </span>
          ))}
        </div>
      </Section>

      <Section id="testimonials" className="bg-surface scroll-mt-20">
        <div id="stories" className="scroll-mt-20" />
        <SectionHeading eyebrow="Testimonials" title={p.success.storiesTitle} subtitle={p.success.storiesSub} />
        <div className="grid gap-5 md:grid-cols-2">
          {t.testimonials.items.map((item, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              className="flex flex-col rounded-[var(--radius-card)] border border-border bg-background p-7"
            >
              <Quote className="h-8 w-8 text-accent/40" />
              <blockquote className="mt-3 flex-1 text-base leading-relaxed text-foreground">{item.quote}</blockquote>
              <figcaption className="mt-5">
                <div className="font-semibold text-foreground">{item.name}</div>
                <div className="text-sm text-muted">{item.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Section>

      <CtaBand title={p.serviceLabels.cta} sub={p.serviceLabels.ctaSub} />
    </>
  );
}
