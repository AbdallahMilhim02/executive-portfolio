"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarClock, FileDown, Phone } from "lucide-react";
import { useContact } from "./ContactProvider";
import { mailtoHref, profile } from "@/lib/profile";

// Every figure comes from Resume V2.4.
const stats = [
  { value: "100%", label: "Kuwait AI-MRI software market captured" },
  { value: "15+", label: "Complex CMF surgeries supported" },
  { value: "50+", label: "Hospital staff trained" },
  { value: "30%", label: "Faster MRI scan times" },
];

export function Hero({ cvHref, photoSrc }: { cvHref: string | null; photoSrc: string | null }) {
  const { open } = useContact();
  const reduce = useReducedMotion();
  const btn = "inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition";
  const outline = `${btn} border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900`;
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-40 h-[480px] bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.18),transparent_70%)]" />
      <motion.div
        className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:pt-24"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-5 inline-block rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
              Biomedical Engineer · Business Development · {profile.location}
            </p>
            <h1 className="font-serif text-4xl leading-[1.1] tracking-tight sm:text-6xl">
              Strategic business development at the intersection of <span className="text-accent dark:text-accent-dark">medical technology</span> and enterprise systems.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>
          </div>
          {photoSrc && (
            <Image
              src={photoSrc}
              alt={`Portrait of ${profile.name}`}
              width={220}
              height={220}
              priority
              className="h-40 w-40 shrink-0 rounded-2xl object-cover md:h-56 md:w-56"
            />
          )}
        </div>

        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/case-studies" className={`${btn} bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200`}>
            View Case Studies <ArrowRight size={16} />
          </Link>
          <a href={mailtoHref("Schedule a discussion", "Hello Abdalla,\n\nI'd like to schedule a short call. Suggested times:\n")} className={outline}>
            <CalendarClock size={16} /> Schedule Discussion
          </a>
          <button onClick={open} className={outline}>
            <Phone size={16} /> Direct Contact
          </button>
          {cvHref && (
            <a href={cvHref} download className={outline}>
              <FileDown size={16} /> Download CV
            </a>
          )}
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 dark:border-zinc-800 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="font-serif text-4xl text-accent dark:text-accent-dark">{s.value}</dt>
              <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
