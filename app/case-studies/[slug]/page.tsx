import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllCaseStudies, getCaseStudy } from "@/lib/case-studies";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllCaseStudies().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.executiveSummary.slice(0, 160),
    openGraph: { title: study.title, description: study.headline, type: "article", url: `/case-studies/${study.slug}` },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-zinc-200 py-10 dark:border-zinc-800">
      <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent dark:text-accent-dark">{label}</h2>
      {children}
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const all = getAllCaseStudies();
  const idx = all.findIndex((s) => s.slug === slug);
  const next = all[(idx + 1) % all.length];

  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <Link href="/case-studies" className="mb-8 inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
        <ArrowLeft size={14} /> All case studies
      </Link>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent dark:text-accent-dark">{study.category}</p>
      <h1 className="font-serif text-3xl leading-tight tracking-tight sm:text-5xl">{study.title}</h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{study.headline}</p>
      <p className="mt-4 text-sm text-zinc-500">Role: {study.role}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {study.tags.map((t) => <span key={t} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs dark:bg-zinc-800">{t}</span>)}
      </div>

      <div className="mt-12">
        <Block label="Executive Summary"><p className="text-lg leading-relaxed">{study.executiveSummary}</p></Block>
        <Block label="The Constraint / Challenge">
          <ul className="list-disc space-y-3 pl-5 text-zinc-700 marker:text-accent dark:text-zinc-300">
            {study.challenge.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Block>
        <Block label="Strategic Approach">
          <ol className="space-y-6">
            {study.approach.map((a, i) => (
              <li key={a.title} className="flex gap-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold tabular-nums dark:bg-zinc-800">{i + 1}</span>
                <div>
                  <h3 className="font-medium">{a.title}</h3>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">{a.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>
        <Block label="Quantifiable Impact">
          <div className="grid gap-4 sm:grid-cols-2">
            {study.impact.map((m) => (
              <div key={m.label} className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
                <p className="font-serif text-4xl text-accent dark:text-accent-dark">{m.value}</p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{m.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm italic text-zinc-500">{study.impactNarrative}</p>
        </Block>
        <Block label="Key Takeaways">
          <ul className="space-y-3">
            {study.takeaways.map((t) => <li key={t} className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900">{t}</li>)}
          </ul>
        </Block>
      </div>

      <Link href={`/case-studies/${next.slug}`} className="mt-6 block rounded-xl border border-zinc-200 p-5 transition hover:border-accent dark:border-zinc-800 dark:hover:border-accent-dark">
        <span className="text-xs uppercase tracking-wider text-zinc-500">Next case study</span>
        <span className="mt-1 block font-serif text-lg">{next.title} →</span>
      </Link>
    </article>
  );
}
