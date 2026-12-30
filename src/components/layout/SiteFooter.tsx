import { useContext, type MouseEvent } from 'react';
import { GAME_URL, GameContext } from '@/app/game';
import { linkTo } from '@/app/routes';
import { cvFiles, profile, skills } from '@/content/site';
import { fileUrl } from '@/lib/address';
import './SiteFooter.scss';

interface SiteFooterProps {
  /** The CV lists its skills itself. */
  withSkills?: boolean;
}

/** Contact and skills at the foot of every page but a case study, and the way into the game. */
export function SiteFooter({ withSkills = true }: SiteFooterProps) {
  const { play: openGame } = useContext(GameContext);
  const email = <a href={`mailto:${profile.email}`}>{profile.email}</a>;
  const play = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    openGame(e.currentTarget);
  };

  return (
    <footer className="site-footer gutter" id="contact">
      <div className="site-footer__columns">
        <div className="site-footer__column">
          <h2 className="text-heading">Contact</h2>
          <p className="text-heading muted">{email}</p>
          <p className="muted">{profile.codeNote}</p>
          <p className="text-heading muted">
            <a href={fileUrl(cvFiles.pdf)} download>
              Download CV (PDF)
            </a>
          </p>
          <p className="text-heading muted">
            {profile.city}, {profile.country} ({profile.timeZone})
          </p>
          <p className="text-heading muted">
            {profile.jobTitle}&nbsp;· front end since {profile.frontEndSince}&nbsp;· remote since 2022
          </p>
          <p className="text-heading muted">
            {profile.workplace}&nbsp;· {profile.contract}&nbsp;· {profile.notice}
          </p>
        </div>
        {withSkills && (
          <div className="site-footer__column">
            <h2 className="text-heading">Skills</h2>
            <ul className="muted site-footer__skills">
              {skills.map(([skill, covers]) => (
                <li key={skill}>
                  {skill}
                  {covers && ` (${covers})`}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="site-footer__bar">
        <span>© 2026 {profile.name}</span> <span>Designed and built in code</span>{' '}
        <nav aria-label="Footer">
          <a href={linkTo('work')}>Work</a>, <a href={linkTo('about')}>About</a>, {email}
        </nav>{' '}
        <a className="site-footer__game" href={GAME_URL} onClick={play}>
          Play hide-and-seek
        </a>
      </div>
    </footer>
  );
}
