"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Section, SectionHeading } from "@/components/ui/section";

export function News() {
  const { t } = useLanguage();

  return (
    <Section id="news" className="bg-surface">
      <SectionHeading eyebrow="News & Events" title={t.news.sectionTitle} subtitle={t.news.sectionSub} />
      <div className="grid gap-5 md:grid-cols-3">
        {t.news.items.map((item, i) => (
          <motion.a
            key={item.title}
            href="#contact"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-background transition-all hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-primary to-primary-hover">
              <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-[#0d1b34]">
                {item.tag}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <CalendarDays className="h-3.5 w-3.5" />
                {item.date}
              </div>
              <h3 className="mt-2 flex-1 text-base font-semibold leading-snug text-foreground">{item.title}</h3>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                {t.cta.readMore}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
