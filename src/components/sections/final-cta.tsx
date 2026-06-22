"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-primary to-primary-hover px-6 py-14 text-center text-primary-fg sm:px-12 sm:py-20"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            {t.finalCta.title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-primary-fg/80">{t.finalCta.sub}</p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href="https://api.whatsapp.com/send?phone=6073869999"
              variant="accent"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              {t.cta.assess}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="tel:+6073869999"
              size="lg"
              className="border border-white/30 bg-white/10 text-primary-fg hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              07-386 9999
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
