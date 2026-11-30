import "server-only";
import fs from "node:fs";
import path from "node:path";

// Optional files dropped into /public. The UI shows them only when present.
export const CV_FILE = "Abdalla-Milhim-CV.pdf";
export const PHOTO_FILE = "headshot.jpg";

const exists = (name: string) => fs.existsSync(path.join(process.cwd(), "public", name));

export function getOptionalAssets() {
  return {
    cvHref: exists(CV_FILE) ? `/${CV_FILE}` : null,
    photoSrc: exists(PHOTO_FILE) ? `/${PHOTO_FILE}` : null,
  };
}
