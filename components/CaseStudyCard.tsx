import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/types";

export function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-zinc-200 p-6 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-lg dark:border-zinc-800 dark:hover:border-accent-dark"
    >
      <div>
        <div className="mb-4 flex items-center justify-between text-xs text-zinc-500">
          <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
          <ArrowUpRight size={18} className="transition group-hover:text-accent dark:group-hover:text-accent-dark" />
        </div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent dark:text-accent-dark">{study.category}</p>
        <h3 className="font-serif text-xl leading-snug">{study.title}</h3>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{study.headline}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {study.tags.map((t) => (
          <span key={t} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs dark:bg-zinc-800">{t}</span>
        ))}
      </div>
    </Link>
  );
}
