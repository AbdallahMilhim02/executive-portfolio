import { projects } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const tone = {
  Live: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  "In progress": "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Planned: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300",
} as const;

export function NowBuilding() {
  return (
    <section id="now" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <SectionHeading eyebrow="Now" title="Currently Working On" intro="Active projects and what is next." />
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
              <div>
                <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${tone[p.status]}`}>{p.status}</span>
                <h3 className="mt-3 font-serif text-lg leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{p.detail}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => <span key={t} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs dark:bg-zinc-800">{t}</span>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
