"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarClock, Phone } from "lucide-react";
import { useContact } from "./ContactProvider";
import { mailtoHref, profile } from "@/lib/profile";

export function Hero() {
  const { open } = useContact();
  const reduce = useReducedMotion();
  const btn = "inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition";
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-40 h-[480px] bg-[radial-gradient(ellipse_at_center,rgba(13,148,136,0.18),transparent_70%)]" />
      <motion.div
        className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 sm:pt-28"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="mb-5 inline-block rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          Biomedical Engineer · Business Development · {profile.location}
        </p>
        <h1 className="max-w-4xl font-serif text-4xl leading-[1.1] tracking-tight sm:text-6xl">
          Strategic business development at the intersection of <span className="text-accent dark:text-accent-dark">medical technology</span> and enterprise systems.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/case-studies" className={`${btn} bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200`}>
            View Case Studies <ArrowRight size={16} />
          </Link>
          <a href={mailtoHref("Schedule a discussion", "Hello Abdalla,\n\nI'd like to schedule a short call. Suggested times:\n")} className={`${btn} border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900`}>
            <CalendarClock size={16} /> Schedule Discussion
          </a>
          <button onClick={open} className={`${btn} border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900`}>
            <Phone size={16} /> Direct Contact
          </button>
        </div>
      </motion.div>
    </section>
  );
}
