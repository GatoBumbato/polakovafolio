import type { ReactNode } from 'react';
import { Arrow } from '@/components/ui/Arrow';
import { cvIntro } from '@/content/cv';
import { cvFiles, profile } from '@/content/site';
import { fileUrl } from '@/lib/address';
import './CvContact.scss';

const website = new URL(profile.url).host;

function ContactItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/** How to reach me, and the same CV as a file. */
export function CvContact() {
  return (
    <>
      <dl className="cv-contact">
        <ContactItem label="Email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </ContactItem>
        <ContactItem label="Phone">
          <a href={`tel:${cvIntro.phone.replace(/\s/g, '')}`}>{cvIntro.phone}</a>
        </ContactItem>
        <ContactItem label="Portfolio">
          <a href={profile.url}>{website}</a>
        </ContactItem>
        <ContactItem label="LinkedIn">
          <a href={profile.linkedIn} target="_blank" rel="noopener">
            {profile.linkedInName}
          </a>
        </ContactItem>
        <ContactItem label="Code">{profile.codeNote}</ContactItem>
      </dl>
      <a className="cv-download" href={fileUrl(cvFiles.pdf)} download>
        Download the PDF <Arrow />
      </a>
    </>
  );
}
