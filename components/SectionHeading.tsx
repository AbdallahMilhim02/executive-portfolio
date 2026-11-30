export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent dark:text-accent-dark">{eyebrow}</p>
      <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-zinc-600 dark:text-zinc-400">{intro}</p>}
    </div>
  );
}
