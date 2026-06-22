"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function CtaBand({ title, sub }: { title: string; sub: string }) {
  const { t } = useLanguage();
  return (
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="my-16 overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-primary to-primary-hover px-6 py-12 text-center text-primary-fg sm:px-12 sm:py-16"
      >
        <h2 className="mx-auto max-w-2xl text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-primary-fg/80">{sub}</p>
        <div className="mt-7">
          <Button href="/contact" variant="accent" size="lg">
            {t.cta.assess}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>
    </Container>
  );
}
