"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { milestones } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Timeline() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="background" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <SectionHeading eyebrow="Background" title="Executive Background & Milestones" intro="A chronological view of the path from engineering foundation to commercial leadership." />
      <ol className="relative ml-2 border-l border-zinc-200 dark:border-zinc-800">
        {milestones.map((m, idx) => {
          const isOpen = open === idx;
          return (
            <li key={m.title} className="mb-4 ml-6">
              <span className={`absolute -left-[5px] mt-5 h-2.5 w-2.5 rounded-full ring-4 ring-white dark:ring-zinc-950 ${isOpen ? "bg-accent dark:bg-accent-dark" : "bg-zinc-400 dark:bg-zinc-600"}`} />
              <button
                onClick={() => setOpen(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 rounded-xl border border-zinc-200 p-4 text-left transition hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
              >
                <span>
                  <span className="block text-xs uppercase tracking-wider text-zinc-500">{m.period}</span>
                  <span className="block font-medium">{m.title}</span>
                  <span className="block text-sm text-zinc-500">{m.org}</span>
                </span>
                <ChevronDown size={18} className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-4 pt-3 text-zinc-600 dark:text-zinc-400">{m.detail}</p>
                    <div className="flex flex-wrap gap-2 px-4 pb-1 pt-3">
                      {m.tags.map((t) => (
                        <span key={t} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs dark:bg-zinc-800">{t}</span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
