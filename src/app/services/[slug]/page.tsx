"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ArrowLeft, Users } from "lucide-react";
import { useLanguage, usePages } from "@/components/providers/language-provider";
import { SERVICE_SLUGS } from "@/lib/dictionaries";
import { SERVICE_DETAILS } from "@/lib/pages";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { CtaBand } from "@/components/cta-band";

export default function ServiceDetailPage() {
  const params = useParams();
  const { locale } = useLanguage();
  const p = usePages();
  const slug = String(params.slug);
  const index = SERVICE_SLUGS.indexOf(slug as (typeof SERVICE_SLUGS)[number]);

  if (index === -1) {
    return (
      <Section className="pt-40 text-center">
        <h1 className="text-2xl font-bold">{p.common.notFound}</h1>
        <Link href="/services" className="mt-4 inline-block text-accent">
          {p.serviceLabels.all} →
        </Link>
      </Section>
    );
  }

  const detail = SERVICE_DETAILS[locale][index];

  return (
    <>
      <PageHero eyebrow={detail.code} title={detail.title} subtitle={detail.tagline} />

      <Section containerClassName="max-w-3xl">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            {p.serviceLabels.all}
          </Link>

          <p className="text-lg leading-relaxed text-foreground">{detail.intro}</p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                {p.serviceLabels.benefits}
              </h2>
              <ul className="space-y-3">
                {detail.benefits.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                {p.serviceLabels.audience}
              </h2>
              <ul className="space-y-3">
                {detail.audience.map((a, i) => (
                  <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
      </Section>

      <CtaBand title={p.serviceLabels.cta} sub={p.serviceLabels.ctaSub} />
    </>
  );
}
