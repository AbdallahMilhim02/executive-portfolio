export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  year: string;
  role: string;
  headline: string;
  executiveSummary: string;
  challenge: string[];
  approach: { title: string; detail: string }[];
  impact: { value: string; label: string }[];
  impactNarrative: string;
  takeaways: string[];
}
