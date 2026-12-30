import { useEffect } from 'react';
import { projects } from '@/content/projects';
import { orderedProjects } from '@/lib/focus';
import { mediaUrl } from '@/lib/media';

const WARM_UP_DELAY = 900;

/** Once the home page stands, every listed case's opening picture is fetched, so a case opens with its picture. */
export function useWarmUpPictures(booted: boolean) {
  useEffect(() => {
    if (!booted) return;
    const timer = setTimeout(() => {
      for (const id of orderedProjects) {
        const project = projects[id];
        if (project && !project.locked) new Image().src = mediaUrl(project.hero.src);
      }
    }, WARM_UP_DELAY);
    return () => clearTimeout(timer);
  }, [booted]);
}
