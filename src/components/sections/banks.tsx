"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/language-provider";
import { Section, SectionHeading } from "@/components/ui/section";

export const BANK_LOGOS = [
  "maybank", "cimb-bank", "public-bank", "rhb-bank", "hong-leong-bank", "ambank-group",
  "ocbc-bank", "uob", "hsbc", "standard-chartered", "citi-bank", "bank-america",
  "bank-islam", "bank-rakyat", "bsn", "al-rajhi-bank", "kuwait-finance-house",
  "sme-bank", "agro-bank", "midf", "exim-bank", "bank-pembangunan", "mdv",
  "credit-guarantee-corporation", "sabah-development-bank", "alliance-bank",
  "affin-bank", "china-bank", "bangkok-bank", "tokyo-bank",
];

const ROW_A = BANK_LOGOS.slice(0, 15);
const ROW_B = BANK_LOGOS.slice(15);

function LogoChip({ name }: { name: string }) {
  return (
    <div className="mx-2 flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-4 shadow-sm">
      <span className="relative h-full w-full">
        <Image src={`/liviva/banks/${name}.jpg`} alt={name.replace(/-/g, " ")} fill sizes="160px" className="object-contain" />
      </span>
    </div>
  );
}

function MarqueeRow({ logos, reverse }: { logos: string[]; reverse?: boolean }) {
  const doubled = [...logos, ...logos];
  return (
    <div className="marquee-mask overflow-hidden py-1">
      <div className="flex w-max animate-marquee" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {doubled.map((b, i) => (
          <LogoChip key={`${b}-${i}`} name={b} />
        ))}
      </div>
    </div>
  );
}

export function Banks() {
  const { t } = useLanguage();

  return (
    <Section id="banks" containerClassName="max-w-none px-0">
      <div className="px-5 sm:px-8">
        <SectionHeading eyebrow="Partners" title={t.banks.title} subtitle={t.banks.sub} />
      </div>
      <div className="flex flex-col gap-3">
        <MarqueeRow logos={ROW_A} />
        <MarqueeRow logos={ROW_B} reverse />
      </div>
    </Section>
  );
}
