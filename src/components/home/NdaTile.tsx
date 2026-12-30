import { linkTo } from '@/app/routes';
import { Arrow } from '@/components/ui/Arrow';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { projects } from '@/content/projects';
import { ndaProject } from '@/content/site';
import './NdaTile.scss';

const metric = projects[ndaProject.id]?.facts.metric;

/** The project under NDA, as the last tile: a red panel that shows nothing of the product and leads to its locked page. */
export function NdaTile() {
  return (
    <article className="project-tile project-tile--panel" aria-labelledby="nda-tile-title">
      <div className="project-tile__stage project-tile__stage--panel">
        <div className="nda-tile">
          <ScrambleText>{`${ndaProject.label} · ${metric}`}</ScrambleText>
          <div>
            <h2 id="nda-tile-title" className="nda-tile__title">
              {ndaProject.title}
            </h2>
            <p className="nda-tile__text">{ndaProject.description}</p>
            <ul className="nda-tile__roles" aria-label="My role">
              {ndaProject.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
          <a className="nda-tile__link" href={linkTo(ndaProject.id)}>
            <span>
              <span className="sr-only">{ndaProject.title}: </span>
              {ndaProject.cta}
            </span>
            <Arrow className="nda-tile__arrow" />
          </a>
        </div>
      </div>
    </article>
  );
}
