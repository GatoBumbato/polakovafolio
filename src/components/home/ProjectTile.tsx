import { linkTo } from '@/app/routes';
import { Device } from '@/components/media/Device';
import { LoopingVideo } from '@/components/media/LoopingVideo';
import { PixelImage } from '@/components/media/PixelImage';
import { VideoToggle } from '@/components/media/VideoToggle';
import type { Listing, Project } from '@/content/types';
import { useLoopingVideo } from '@/hooks/useLoopingVideo';
import './ProjectTile.scss';

interface ProjectTileProps {
  listing: Listing;
  project: Project;
  /** A full-width picture, or a phone in the middle of a screen; a listing without a phone clip stays wide. */
  layout: 'wide' | 'phone';
}

/** One project per screen on the home page. The picture is a second link to the case, hidden from assistive tech. */
export function ProjectTile({ listing, project, layout }: ProjectTileProps) {
  const { ref: videoRef, playing, toggle, restart } = useLoopingVideo();
  const href = linkTo(project.id);
  const { wideClip, phoneClip } = listing;
  const phone = layout === 'phone' ? phoneClip : undefined;
  const plays = !!phone || !!wideClip;

  return (
    <article className={`project-tile project-tile--${phone ? 'phone' : 'wide'}`} aria-label={project.title}>
      {!phone ? (
        <a
          className={wideClip ? 'project-tile__media project-tile__media--clip' : 'project-tile__media'}
          href={href}
          tabIndex={-1}
          aria-hidden="true"
        >
          {wideClip ? (
            <>
              <LoopingVideo
                videoRef={videoRef}
                src={wideClip.video}
                poster={wideClip.still}
                className="project-tile__video"
              />
              <PixelImage as="span" src={wideClip.still} ratio="16/10" decorative onReveal={restart} />
            </>
          ) : (
            <PixelImage as="span" src={listing.cover} ratio="16/10" />
          )}
        </a>
      ) : (
        <div className="project-tile__stage">
          <a className="project-tile__phone" href={href} tabIndex={-1} aria-hidden="true">
            <Device screen={<LoopingVideo videoRef={videoRef} src={phone.video} poster={phone.poster} />}>
              <PixelImage as="span" src={phone.still} decorative onReveal={restart} />
            </Device>
          </a>
        </div>
      )}
      <div className="project-tile__caption">
        <h2 className="project-tile__name">
          <a href={href}>
            {project.title}
            <span className="sr-only"> case study</span>
          </a>{' '}
          <span className="muted">{project.summary}</span>
        </h2>
        <p className="project-tile__status">
          {listing.status} · <b>{project.facts.metric}</b>
        </p>
        {plays && <VideoToggle playing={playing} onToggle={toggle} className="project-tile__toggle" />}
      </div>
    </article>
  );
}
