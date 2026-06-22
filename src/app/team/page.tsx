"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { useLanguage, usePages } from "@/components/providers/language-provider";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { TEAM } from "@/lib/team-data";
import { CtaBand } from "@/components/cta-band";

export default function TeamPage() {
  const { locale } = useLanguage();
  const p = usePages();
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  const member = active !== null ? TEAM[active] : null;

  return (
    <>
      <PageHero eyebrow="Our Team" title={p.team.title} subtitle={p.team.subtitle} />

      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, i) => (
            <motion.button
              key={m.name}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.07 }}
              className="group flex items-center gap-4 rounded-[var(--radius-card)] border border-border bg-surface p-5 text-left transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-surface-2 ring-2 ring-border">
                <Image src={m.photo} alt={m.name} fill sizes="64px" className="object-cover object-top" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-foreground">{m.name}</span>
                <span className="mt-0.5 block text-sm text-muted">{m.role[locale]}</span>
                <span className="mt-2 block text-xs font-medium text-accent">{p.team.viewProfile} →</span>
              </span>
            </motion.button>
          ))}
        </div>
      </Section>

      <AnimatePresence>
        {member && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.98 }}
              transition={{ type: "spring", damping: 26, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border bg-background p-7 shadow-2xl sm:rounded-3xl"
            >
              <button
                type="button"
                aria-label={p.team.close}
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover:bg-surface-2"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-4">
                <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-surface-2 ring-1 ring-border">
                  <Image src={member.photoFull} alt={member.name} fill sizes="80px" className="object-cover object-top" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
                  <p className="text-sm text-accent">{member.role[locale]}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {member.credentials.map((c, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand title={p.serviceLabels.cta} sub={p.serviceLabels.ctaSub} />
    </>
  );
}
