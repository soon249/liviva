"use client";

import Link from "next/link";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { Brand } from "@/components/brand";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Brand />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
            {t.footer.quickLinks}
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm text-muted">
            {t.nav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
            {t.footer.contactTitle}
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-muted">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{t.footer.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{t.footer.hours}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href="tel:+6073869999" className="hover:text-accent">07-386 9999</a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <a href="mailto:enquiry@liviva.com" className="hover:text-accent">enquiry@liviva.com</a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-5 text-center text-xs text-muted">{t.footer.rights}</Container>
      </div>
    </footer>
  );
}
