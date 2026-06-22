"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";

export function Methodology() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-primary text-primary-fg">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Methodology
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.method.title}</h2>
              <p className="mt-4 max-w-md text-primary-fg/80">{t.method.sub}</p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {t.method.points.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"
                >
                  <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent text-[#0d1b34]">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-primary-fg/75">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
