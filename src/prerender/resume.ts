import { cvIntro, cvSkills, education, jobs, spokenLanguages } from '@/content/cv';
import { cvFiles, profile } from '@/content/site';
import { outcomeOf } from '@/lib/keyFacts';
import { absolute, cases, urlOf } from './facts';

/** A sentence without its links: JSON Resume holds plain text. */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** /resume.json: the CV in the JSON Resume format (jsonresume.org), with the case studies as its projects. */
export function resume() {
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: profile.name,
      label: profile.jobTitle,
      email: profile.email,
      phone: cvIntro.phone,
      url: profile.url,
      summary: cvIntro.summary,
      location: { city: profile.city, countryCode: profile.countryCode },
      profiles: [{ network: 'LinkedIn', username: profile.linkedInName, url: profile.linkedIn }],
    },
    work: jobs.map(({ company, position, url, start, end, about, points }) => ({
      // Commissions have no one company: the name of the entry stands in its place.
      name: company ?? position,
      ...(company && { position }),
      ...(url && { url }),
      startDate: start,
      ...(end && { endDate: end }),
      description: about,
      highlights: points.map(plain),
    })),
    education: education.map(({ subject, school, start, end, note }) => ({
      ...(school && { institution: school }),
      area: note ? `${subject} (${note})` : subject,
      ...(start && { startDate: start }),
      endDate: end,
    })),
    skills: cvSkills.map(([name, keywords]) => ({ name, keywords })),
    languages: spokenLanguages.map(([language, fluency]) => ({ language, fluency })),
    projects: cases.map(({ id, title, summary, role, facts }) => ({
      name: title,
      description: summary,
      highlights: [outcomeOf(facts)],
      url: urlOf(id),
      roles: role,
    })),
    meta: { canonical: absolute(cvFiles.json), version: 'v1.0.0' },
  };
}
