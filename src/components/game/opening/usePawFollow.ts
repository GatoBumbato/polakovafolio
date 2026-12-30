import { useEffect, type RefObject } from 'react';
import { opening } from '@/content/game/opening';
import { prefersReducedMotion } from '@/lib/env';
import { restingLeg } from './openingStage';

const { shoulder, leg } = opening.cat;
const PICTURED = leg.first + restingLeg * leg.step;

/** After this long without the pointer moving, the cat goes back to watching the mouse. */
const ATTENTION_SPAN = 2600;
/** The share of the remaining way the paw covers each second. */
const PAW_EAGERNESS = 7;
/** This near to where it is going, in degrees, the paw has arrived. */
const ARRIVED = 0.1;
const MAX_FRAME = 0.05;

const degrees = (angle: number) => (angle * 180) / Math.PI;
/** An angle as a turn between -180 and 180 degrees. */
const shortTurn = (angle: number) => ((((angle + 180) % 360) + 360) % 360) - 180;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

interface PawFollowOptions {
  pointRef: RefObject<HTMLSpanElement | null>;
  legRef: RefObject<HTMLSpanElement | null>;
  swingRef: RefObject<number>;
  scale: number;
  unit: number;
  watchRef: RefObject<HTMLElement | null>;
  awake: boolean;
}

/** Turns the cat's leg towards the visitor's pointer, or towards the mouse while the pointer rests. */
export function usePawFollow({ pointRef, legRef, swingRef, scale, unit, watchRef, awake }: PawFollowOptions) {
  useEffect(() => {
    const point = pointRef.current;
    const picture = legRef.current?.querySelector('img');
    if (prefersReducedMotion || !awake || !point || !picture || unit <= 0) return;

    // Pixels per centimetre of cat.
    const k = scale * unit;
    let wanted: number = swingRef.current;
    let last = 0;
    let frame = 0;
    let back = 0;

    const turn = () => (picture.style.rotate = `${(swingRef.current - PICTURED).toFixed(2)}deg`);

    const run = (now: number) => {
      const seconds = last ? Math.min((now - last) / 1000, MAX_FRAME) : 0;
      last = now;
      swingRef.current += (wanted - swingRef.current) * Math.min(1, PAW_EAGERNESS * seconds);
      turn();
      if (Math.abs(wanted - swingRef.current) > ARRIVED) frame = requestAnimationFrame(run);
      else frame = last = 0;
    };

    const reach = (target: { x: number; y: number }) => {
      const at = point.getBoundingClientRect();
      // The way from the shoulder to the target; the camera looks straight down, so the screen shows the floor true.
      const aim = degrees(
        Math.atan2(target.y - (at.top + shoulder.y * k), target.x - (at.left + shoulder.x * k)),
      );
      wanted = clamp(shortTurn(aim - leg.heading), leg.swing.min, leg.swing.max);
      frame ||= requestAnimationFrame(run);
    };

    const watch = () => {
      const box = watchRef.current?.getBoundingClientRect();
      if (box) reach({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
    };

    const notice = (event: PointerEvent) => {
      reach({ x: event.clientX, y: event.clientY });
      clearTimeout(back);
      back = window.setTimeout(watch, ATTENTION_SPAN);
    };

    turn();
    watch();
    addEventListener('pointermove', notice, { passive: true });
    addEventListener('pointerdown', notice, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(back);
      removeEventListener('pointermove', notice);
      removeEventListener('pointerdown', notice);
    };
  }, [scale, unit, watchRef, awake, pointRef, legRef, swingRef]);
}
