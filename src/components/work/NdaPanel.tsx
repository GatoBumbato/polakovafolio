import { linkTo } from '@/app/routes';
import { Arrow } from '@/components/ui/Arrow';
import { ScrambleText } from '@/components/ui/ScrambleText';
import { projects } from '@/content/projects';
import { ndaProject } from '@/content/site';
import './NdaPanel.scss';

const metric = projects[ndaProject.id]?.facts.metric;

/** The project under NDA at the end of the work list: the one filled panel of the page. */
export function NdaPanel() {
  return (
    <section className="nda-panel" aria-labelledby="nda-panel-title">
      <ScrambleText className="nda-panel__label">{`${ndaProject.label} · ${metric}`}</ScrambleText>
      <h2 id="nda-panel-title" className="nda-panel__title">
        {ndaProject.title}
      </h2>
      <div className="nda-panel__body">
        <p>{ndaProject.description}</p>
        <ul className="nda-panel__roles" aria-label="My role">
          {ndaProject.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <a className="nda-panel__link" href={linkTo(ndaProject.id)}>
          <span>
            <span className="sr-only">{ndaProject.title}: </span>
            {ndaProject.cta}
          </span>
          <Arrow />
        </a>
      </div>
    </section>
  );
}
