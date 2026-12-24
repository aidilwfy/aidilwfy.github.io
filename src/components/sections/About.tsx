"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { education, journey, personal } from "@/data/personal";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "@/components/ui/Primitives";
import { TechLogo } from "@/components/ui/TechLogo";

export function About() {
  const { about } = personal;
  return (
    <Section id="about" labelledBy="about-title" className="border-t-0">
      <SectionHeading id="about-title" title={about.title} />

      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-4 leading-relaxed text-muted">
          {about.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lg text-fg" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.05} className="glass self-start rounded-2xl p-6">
          <h3 className="mb-4 text-sm font-medium text-fg">What I focus on</h3>
          <ul className="space-y-2.5">
            {about.interests.map((i) => (
              <li key={i} className="flex items-center gap-2.5 text-sm text-muted">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Education */}
      <Reveal className="mt-14">
        <h3 id="education" className="mb-4 text-sm font-medium text-fg">
          Education
        </h3>
        <div className="grid gap-5 md:grid-cols-2 md:items-start">
          {education.map((e) => (
            <article key={e.institution} className="glass flex flex-col overflow-hidden rounded-2xl">
              {e.image && (
                <div className="relative aspect-[16/8] bg-white/50">
                  <Image
                    src={e.image.src}
                    alt={e.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: e.image.position ?? "center" }}
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-fg shadow-sm">
                    {e.period}
                  </span>
                  {e.current && (
                    <span className="absolute top-3 right-3 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 shadow-sm ring-1 ring-emerald-600/15">
                      Current
                    </span>
                  )}
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                {!e.image && <p className="text-sm text-subtle">{e.period}</p>}
                <h4 className="text-lg font-semibold tracking-tight">{e.institution}</h4>
                <ul className="mt-2 space-y-1">
                  {e.items.map((it) => (
                    <li key={it.title} className="text-sm text-fg/85">
                      {it.title}
                      {it.note && <span className="ml-1.5 text-xs font-medium text-accent">{it.note}</span>}
                    </li>
                  ))}
                </ul>
                {e.description && <p className="mt-3 text-sm leading-relaxed text-muted">{e.description}</p>}
                {e.learned && e.learned.length > 0 && (
                  <div className="mt-4 border-t border-line pt-4">
                    <p className="mb-2.5 text-xs font-semibold tracking-wide text-subtle uppercase">What I learned</p>
                    <ul className="grid gap-y-2">
                      {e.learned.map((l) => (
                        <li key={l} className="flex gap-2 text-sm leading-snug text-muted">
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {e.highlights && e.highlights.length > 0 && (
                  <div className="mt-4 border-t border-line pt-4">
                    <p className="mb-2.5 text-xs font-semibold tracking-wide text-subtle uppercase">Projects</p>
                    <ul className="space-y-1.5">
                      {e.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-fg/85">
                          <TechLogo name={/python/i.test(h) ? "Python" : "web application"} size={16} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <div className="mt-14">
        <h3 id="journey" className="mb-4 text-sm font-medium text-fg">
          My Development Journey
        </h3>
        {/* Horizontal timeline: scrolls sideways on small screens, fits in one row on large ones */}
        <ol className="-mx-5 flex snap-x snap-mandatory scroll-px-5 items-stretch overflow-x-auto px-5 pb-3 md:scroll-px-0 md:mx-0 md:px-0 lg:overflow-visible">
          {journey.map((m, i) => {
            const dot =
              m.award === "gold"
                ? "bg-amber-500 ring-amber-200"
                : m.award === "silver"
                  ? "bg-slate-400 ring-slate-200"
                  : m.award === "bronze"
                    ? "bg-orange-600 ring-orange-200"
                    : "bg-accent ring-blue-200";
            const dateColor =
              m.award === "gold"
                ? "text-gold"
                : m.award === "silver"
                  ? "text-slate-600"
                  : m.award === "bronze"
                    ? "text-bronze"
                    : "text-accent";
            return (
              <li key={m.title} className="flex shrink-0 snap-start items-center lg:min-w-0 lg:flex-1 lg:shrink">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
                  className="glass flex h-full w-56 flex-col rounded-2xl p-4 lg:w-full"
                >
                  <span className="flex items-center gap-2">
                    <span className={cn("size-2.5 shrink-0 rounded-full ring-4", dot)} aria-hidden />
                    <span className={cn("text-xs font-semibold tabular-nums", dateColor)}>{m.date}</span>
                  </span>
                  <p className="mt-2.5 text-sm leading-snug font-semibold">{m.title}</p>
                  {m.description && <p className="mt-1 text-xs leading-relaxed text-muted">{m.description}</p>}
                </motion.div>
                {i < journey.length - 1 && (
                  <ArrowRight className="mx-1.5 size-4 shrink-0 text-accent/60" aria-hidden />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
