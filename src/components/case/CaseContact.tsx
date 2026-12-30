import { linkTo } from '@/app/routes';
import { profile } from '@/content/site';
import { CaseSection } from './blocks/CaseSection';
import './CaseContact.scss';

/** Whose work this is and how to write to me, on every case study: a reader may never see another page. */
export function CaseContact() {
  return (
    <CaseSection as="footer" id="contact" className="case-contact" label="Contact">
      <p>
        {profile.name}, {profile.jobTitle} in {profile.city}, {profile.country} ({profile.timeZone}).{' '}
        {profile.workplace}, {profile.contract}, {profile.notice}.
      </p>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={linkTo('cv')}>CV</a>
      </p>
    </CaseSection>
  );
}
