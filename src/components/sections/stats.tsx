"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";

export function Stats() {
  const { t } = useLanguage();

  return (
    <section className="relative -mt-6 pb-4">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
          {t.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center justify-center bg-surface px-4 py-8 text-center"
            >
              <span className="text-3xl font-bold text-primary sm:text-4xl">{s.value}</span>
              <span className="mt-1.5 text-sm text-muted">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
