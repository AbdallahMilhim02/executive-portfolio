# Executive Portfolio

Next.js 15 (App Router, TypeScript) + Tailwind CSS portfolio with a data-driven case study engine.

- `npm run dev` / `npm run build` / `npm start`
- Case studies: add a JSON file in `content/case-studies/` (shape in `lib/types.ts`)
- Personal details: `lib/profile.ts` (replace the phone, WhatsApp, and LinkedIn placeholders)
- Timeline and capabilities: `lib/data.ts`
- Set `NEXT_PUBLIC_SITE_URL` for correct OpenGraph URLs

Metrics in the case studies are illustrative placeholders; replace with verified figures.

## Optional assets
Drop these into `public/`; the site shows them automatically and hides them when absent:
- `Abdalla-Milhim-CV.pdf` enables the Download CV button
- `headshot.jpg` (square, at least 440px) enables the hero photo
