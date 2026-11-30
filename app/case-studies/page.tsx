import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getAllCaseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Strategic case studies in regional commercialization, brand and digital migration, and operational automation.",
};

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <SectionHeading eyebrow="Portfolio" title="Case Studies" intro="Each study follows the same structure: summary, constraint, approach, impact, and takeaways." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {studies.map((s, i) => <CaseStudyCard key={s.slug} study={s} index={i} />)}
      </div>
    </div>
  );
}
