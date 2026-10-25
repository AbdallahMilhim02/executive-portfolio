"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Boxes, Cpu, Stethoscope } from "lucide-react";
import { capabilities } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

const icons = { "market-entry": Boxes, "regulatory-clinical": Stethoscope, "enterprise-systems": Cpu } as const;

export function CapabilitiesMatrix() {
  const [active, setActive] = useState<string>(capabilities[0].id);
  const current = capabilities.find((c) => c.id === active) ?? capabilities[0];

  return (
    <section id="capabilities" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <SectionHeading eyebrow="Capabilities" title="Experience & Capabilities Matrix" intro="Three domains where technical credibility converts into commercial outcomes. Select a domain to inspect depth." />
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div role="tablist" aria-label="Capability domains" className="flex flex-col gap-2">
          {capabilities.map((c) => {
            const Icon = icons[c.id];
            const selected = c.id === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(c.id)}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  selected
                    ? "border-accent bg-accent/5 dark:border-accent-dark dark:bg-accent-dark/10"
                    : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
                }`}
              >
                <Icon size={20} className="mt-0.5 shrink-0 text-accent dark:text-accent-dark" />
                <span>
                  <span className="block font-medium">{c.title}</span>
                  <span className="mt-1 block text-sm text-zinc-500">{c.summary}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div role="tabpanel" className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
          <h3 className="mb-5 font-serif text-xl">{current.title}</h3>
          <ul className="space-y-5">
            {current.items.map((i) => (
              <li key={`${current.id}-${i.skill}`}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span>{i.skill}</span>
                  <span className="tabular-nums text-zinc-500">{i.level}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <motion.div
                    key={`${current.id}-${i.skill}`}
                    className="h-full rounded-full bg-accent dark:bg-accent-dark"
                    initial={{ width: 0 }}
                    animate={{ width: `${i.level}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
