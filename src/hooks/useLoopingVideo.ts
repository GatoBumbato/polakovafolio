import { useCallback, useEffect, useRef, useState } from 'react';
import { useBooted } from '@/app/boot';
import { prefersReducedMotion } from '@/lib/env';
import { observe } from '@/lib/observe';

/** Starts buffering about a screen and a half before the clip arrives, so it is ready when it is seen. */
const BUFFER = { rootMargin: '150% 0px 150% 0px' };
/** Plays from its first visible pixels (a little earlier on the way down) and pauses once it has fully left. */
const PLAY = { rootMargin: '0px 0px 8% 0px', threshold: 0 };

/**
 * A muted clip that loops while it is in view. A pause by the reader sticks until they press play again;
 * with reduced motion it waits for that press. While the loader or the game still covers the page nothing
 * plays: a clip that is in view then starts from its first frame the moment the page is uncovered.
 */
export function useLoopingVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByReader = useRef(false);
  const inView = useRef(false);
  const [playing, setPlaying] = useState(false);
  const booted = useBooted();
  const uncovered = useRef(booted);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const sync = () => setPlaying(!video.paused);
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);

    const stopBuffer = observe(video, BUFFER, (entry) => {
      if (!entry.isIntersecting) return;
      stopBuffer();
      if (video.preload === 'auto') return;
      video.preload = 'auto';
      // load() would abort a play() that has just started, so only an idle element is told to load.
      if (video.paused && video.readyState === 0 && video.networkState !== HTMLMediaElement.NETWORK_LOADING) {
        video.load();
      }
    });
    const stopPlay = observe(video, PLAY, (entry) => {
      inView.current = entry.isIntersecting;
      if (!entry.isIntersecting) video.pause();
      else if (uncovered.current && !pausedByReader.current && !prefersReducedMotion)
        video.play().catch(() => {});
    });

    return () => {
      stopBuffer();
      stopPlay();
      video.removeEventListener('play', sync);
      video.removeEventListener('pause', sync);
    };
  }, []);

  useEffect(() => {
    uncovered.current = booted;
    const video = ref.current;
    if (!booted || !video || !inView.current || pausedByReader.current || prefersReducedMotion) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  }, [booted]);

  const toggle = useCallback(() => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      pausedByReader.current = false;
      video.play().catch(() => {});
    } else {
      pausedByReader.current = true;
      video.pause();
    }
  }, []);

  /** The still in front of the clip has given way: show the clip from its first frame. */
  const restart = useCallback(() => {
    if (ref.current) ref.current.currentTime = 0;
  }, []);

  return { ref, playing, toggle, restart };
}
