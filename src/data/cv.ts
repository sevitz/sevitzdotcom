// CV data for the CV page (src/pages/cv/index.astro). The "Download PDF" button
// just prints the rendered page.
//
// Do not edit cv.json by hand. It is generated from Adrian's private CV Library
// (an Obsidian vault) by `npm run cv` there, and lands here through a pull request
// opened by `npm run cv:publish`. Change the copy in the vault and republish.
//
// `cv` is the header block (name, headline, contact) shared by both versions.
// `standardCv` is the 2-page condensed version and `detailedCv` the 4-page long
// form; the toggle on the page swaps between them.
import data from "./cv.json";

// Phone and email are obscured on screen (click-to-reveal, mirroring
// Contact.astro) and only shown in the clear when the page is printed
// (see the beforeprint/afterprint handling in cv/index.astro).
export const cv: {
  name: string;
  headline: string;
  updated: string;
  contact: {
    email: { label: string; address: string; subject: string };
    phone: { label: string };
    location: string;
    linkedin: { label: string; href: string };
  };
} = data.cv;

interface StandardJob {
  company: string;
  roles: { title: string; dates: string }[];
  note?: string;
  context: string;
  intro: string;
  bullets: string[];
}

export const standardCv: {
  summary: string[];
  experience: StandardJob[];
  earlierCareer: string[];
  education: string[];
} = data.standardCv;

export type Bullet = string | { text: string; subBullets: string[] };

interface Achievements {
  heading: string;
  items: Bullet[];
}

interface DetailedRole {
  title: string;
  dates: string;
  context?: string;
  paragraphs?: string[];
  bullets?: Bullet[];
  achievements?: Achievements;
}

interface DetailedJob {
  company: string;
  context?: string;
  roles: DetailedRole[];
}

interface EarlierCareerJob {
  company: string;
  role: string;
  dates: string;
  bullets: string[];
}

interface EducationEntry {
  dates: string;
  institution: string;
  detail: string;
}

export const detailedCv: {
  summary: string[];
  highlights: string[];
  coreSkills: string[];
  experience: DetailedJob[];
  earlierCareer: EarlierCareerJob[];
  education: EducationEntry[];
} = data.detailedCv;
