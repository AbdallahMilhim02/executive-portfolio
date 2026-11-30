import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { CaseStudy } from "./types";

const DIR = path.join(process.cwd(), "content", "case-studies");

export function getAllCaseStudies(): CaseStudy[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as CaseStudy);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getAllCaseStudies().find((c) => c.slug === slug);
}
