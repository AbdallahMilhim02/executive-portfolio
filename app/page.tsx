import Link from "next/link";
import { Hero } from "@/components/Hero";
import { CapabilitiesMatrix } from "@/components/CapabilitiesMatrix";
import { Timeline } from "@/components/Timeline";
import { NowBuilding } from "@/components/NowBuilding";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { showNowSection } from "@/lib/data";
import { getAllCaseStudies } from "@/lib/case-studies";
import { getOptionalAssets } from "@/lib/assets";

export default function HomePage() {
  const studies = getAllCaseStudies();
  const { cvHref, photoSrc } = getOptionalAssets();
  return (
    <>
      <Hero cvHref={cvHref} photoSrc={photoSrc} />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading eyebrow="Selected work" title="Case Studies" intro="Representative engagements, structured as constraint, approach, and measurable impact." />
        <div className="grid gap-5 md:grid-cols-3">
          {studies.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08} className="flex">
              <div className="flex w-full flex-col"><CaseStudyCard study={s} index={i} /></div>
            </Reveal>
          ))}
        </div>
        <Link href="/case-studies" className="mt-8 inline-block text-sm font-medium text-accent hover:underline dark:text-accent-dark">
          View all case studies →
        </Link>
      </section>
      <CapabilitiesMatrix />
      {showNowSection && <NowBuilding />}
      <Timeline />
    </>
  );
}
