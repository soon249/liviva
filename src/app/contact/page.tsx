"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, Printer, Mail, Headphones, Clock, Check, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useLanguage, usePages } from "@/components/providers/language-provider";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui/section";
import { OFFICES } from "@/lib/pages";
import { cn } from "@/lib/utils";

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40";

export default function ContactPage() {
  const { locale } = useLanguage();
  const p = usePages();
  const c = p.contact;
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({ ctos: "no" });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const step1Valid = form.name && form.contact && form.email;
  const step2Valid = form.company && form.regType && form.nature;

  const Label = ({ children, required }: { children: React.ReactNode; required?: boolean }) => (
    <label className="mb-1.5 block text-sm font-medium text-foreground">
      {children} {required && <span className="text-accent">*</span>}
    </label>
  );

  return (
    <>
      <PageHero eyebrow="Contact" title={c.title} subtitle={c.subtitle} />

      <Section containerClassName="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        {/* Info column */}
          <div className="space-y-5">
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <h2 className="mb-4 text-lg font-semibold text-foreground">{c.infoTitle}</h2>
              <ul className="space-y-3 text-sm text-muted">
                <li className="flex gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{c.hours}</li>
                <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href="tel:+6073869999" className="hover:text-accent">{c.hunting}</a></li>
                <li className="flex gap-2.5"><Printer className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{c.fax}</li>
                <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href="mailto:enquiry@liviva.com" className="hover:text-accent">{c.email}</a></li>
                <li className="flex gap-2.5"><Headphones className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{c.callCentre}</li>
              </ul>
            </div>

            {OFFICES.map((o) => (
              <div key={o.city[locale]} className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" />
                  <h3 className="font-semibold text-foreground">{o.city[locale]}</h3>
                </div>
                <address className="mt-2 not-italic text-sm leading-relaxed text-muted">
                  {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </div>
            ))}
          </div>

          {/* Form column */}
          <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle2 className="h-16 w-16 text-accent" />
                <h2 className="mt-4 text-2xl font-bold text-foreground">{c.successTitle}</h2>
                <p className="mt-2 max-w-sm text-muted">{c.successText}</p>
              </motion.div>
            ) : (
              <>
                <h2 className="text-lg font-semibold text-foreground">{c.formTitle}</h2>
                <p className="mt-1 text-sm text-muted">{c.formSub}</p>

                {/* stepper */}
                <div className="mt-6 flex items-center gap-2">
                  {c.steps.map((s, i) => (
                    <div key={s} className="flex flex-1 items-center gap-2">
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                          i < step ? "bg-accent text-[#0d1b34]" : i === step ? "bg-primary text-primary-fg" : "bg-surface-2 text-muted",
                        )}
                      >
                        {i < step ? <Check className="h-4 w-4" /> : i + 1}
                      </span>
                      <span className={cn("hidden text-xs sm:block", i === step ? "text-foreground" : "text-muted")}>{s}</span>
                      {i < c.steps.length - 1 && <span className="h-px flex-1 bg-border" />}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-7"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                      className="grid gap-4 sm:grid-cols-2"
                    >
                      {step === 0 && (
                        <>
                          <div><Label required>{c.fields.name}</Label><input className={inputCls} value={form.name ?? ""} onChange={(e) => set("name", e.target.value)} /></div>
                          <div><Label required>{c.fields.contact}</Label><input className={inputCls} value={form.contact ?? ""} onChange={(e) => set("contact", e.target.value)} /></div>
                          <div><Label required>{c.fields.email}</Label><input type="email" className={inputCls} value={form.email ?? ""} onChange={(e) => set("email", e.target.value)} /></div>
                          <div><Label>{c.fields.address}</Label><input className={inputCls} value={form.address ?? ""} onChange={(e) => set("address", e.target.value)} /></div>
                        </>
                      )}
                      {step === 1 && (
                        <>
                          <div><Label required>{c.fields.company}</Label><input className={inputCls} value={form.company ?? ""} onChange={(e) => set("company", e.target.value)} /></div>
                          <div>
                            <Label required>{c.fields.regType}</Label>
                            <select className={inputCls} value={form.regType ?? ""} onChange={(e) => set("regType", e.target.value)}>
                              <option value="">—</option>
                              {c.regTypes.map((r) => <option key={r} value={r}>{r}</option>)}
                            </select>
                          </div>
                          <div><Label required>{c.fields.nature}</Label><input className={inputCls} value={form.nature ?? ""} onChange={(e) => set("nature", e.target.value)} /></div>
                          <div><Label>{c.fields.products}</Label><input className={inputCls} value={form.products ?? ""} onChange={(e) => set("products", e.target.value)} /></div>
                          <div><Label>{c.fields.years}</Label><input className={inputCls} value={form.years ?? ""} onChange={(e) => set("years", e.target.value)} /></div>
                          <div><Label>{c.fields.sales}</Label><input className={inputCls} value={form.sales ?? ""} onChange={(e) => set("sales", e.target.value)} /></div>
                        </>
                      )}
                      {step === 2 && (
                        <>
                          <div><Label>{c.fields.purpose}</Label><input className={inputCls} value={form.purpose ?? ""} onChange={(e) => set("purpose", e.target.value)} /></div>
                          <div><Label>{c.fields.amount}</Label><input className={inputCls} value={form.amount ?? ""} onChange={(e) => set("amount", e.target.value)} /></div>
                          <div className="sm:col-span-2">
                            <Label>{c.fields.ctos}</Label>
                            <div className="flex gap-3">
                              {[["yes", c.yes], ["no", c.no]].map(([val, lbl]) => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => set("ctos", val)}
                                  className={cn(
                                    "flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors",
                                    form.ctos === val ? "border-primary bg-primary text-primary-fg" : "border-border bg-background text-muted hover:text-foreground",
                                  )}
                                >
                                  {lbl}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="sm:col-span-2"><Label>{c.fields.message}</Label><textarea rows={3} className={inputCls} value={form.message ?? ""} onChange={(e) => set("message", e.target.value)} /></div>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-7 flex items-center justify-between">
                    {step > 0 ? (
                      <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-surface-2">
                        <ArrowLeft className="h-4 w-4" />{c.back}
                      </button>
                    ) : <span />}

                    {step < 2 ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => s + 1)}
                        disabled={(step === 0 && !step1Valid) || (step === 1 && !step2Valid)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#0d1b34] transition-opacity hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {c.next}<ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button type="submit" className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-[#0d1b34] hover:bg-accent-hover">
                        {c.submit}<Check className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <p className="mt-3 text-xs text-muted">* {c.required}</p>
                </form>
              </>
            )}
          </div>
      </Section>
    </>
  );
}
