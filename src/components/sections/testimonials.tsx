"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const { t } = useLanguage();
  const items = t.testimonials.items;
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length]);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  useEffect(() => {
    setIndex(0);
  }, [t]);

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const active = items[index];

  return (
    <Section id="testimonials" className="bg-surface">
      <SectionHeading
        eyebrow="Testimonials"
        title={t.testimonials.sectionTitle}
        subtitle={t.testimonials.sectionSub}
      />

      <div className="mx-auto max-w-3xl">
        <div className="relative min-h-[260px] rounded-[var(--radius-card)] border border-border bg-background p-8 shadow-sm sm:p-12">
          <Quote className="h-10 w-10 text-accent/40" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="mt-4"
            >
              <p className="text-lg leading-relaxed text-foreground sm:text-xl">{active.quote}</p>
              <footer className="mt-6">
                <div className="font-semibold text-foreground">{active.name}</div>
                <div className="text-sm text-muted">{active.role}</div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            onClick={prev}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-surface-2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index ? "w-6 bg-accent" : "w-2 bg-border hover:bg-muted",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={next}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-surface-2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </Section>
  );
}
