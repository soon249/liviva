"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  ShieldAlert,
  Calculator,
  Users,
  Rocket,
  PiggyBank,
  BadgeCheck,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Section, SectionHeading } from "@/components/ui/section";
import { SERVICE_SLUGS } from "@/lib/dictionaries";

const ICONS = [TrendingUp, ShieldAlert, Calculator, Users, Rocket, PiggyBank, BadgeCheck];

const MotionLink = motion.create(Link);

export function Services() {
  const { t } = useLanguage();

  return (
    <Section id="services">
      <SectionHeading
        eyebrow="Services"
        title={t.services.sectionTitle}
        subtitle={t.services.sectionSub}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((item, i) => {
          const Icon = ICONS[i] ?? TrendingUp;
          return (
            <MotionLink
              key={item.title}
              href={`/services/${SERVICE_SLUGS[i]}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="group relative flex flex-col rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-fg">
                  <Icon className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="text-lg font-semibold leading-snug text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
            </MotionLink>
          );
        })}
      </div>
    </Section>
  );
}
