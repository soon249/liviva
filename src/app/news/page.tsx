"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { usePages } from "@/components/providers/language-provider";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export default function NewsPage() {
  const p = usePages();
  const [filter, setFilter] = useState<string>("all");

  const items = filter === "all" ? p.news.items : p.news.items.filter((i) => i.category === filter);
  const categoryLabel = (key: string) => p.news.categories.find((c) => c.key === key)?.label ?? key;

  return (
    <>
      <PageHero eyebrow="News & Events" title={p.news.title} subtitle={p.news.subtitle} />

      <Section>
        <div className="mb-10 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              filter === "all"
                ? "border-primary bg-primary text-primary-fg"
                : "border-border bg-surface text-muted hover:text-foreground",
            )}
          >
            {p.news.all}
          </button>
          {p.news.categories.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setFilter(c.key)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                filter === c.key
                  ? "border-primary bg-primary text-primary-fg"
                  : "border-border bg-surface text-muted hover:text-foreground",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-primary to-primary-hover">
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-[#0d1b34]">
                    {categoryLabel(item.category)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs text-muted">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {item.date}
                  </div>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-foreground">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Section>
    </>
  );
}
