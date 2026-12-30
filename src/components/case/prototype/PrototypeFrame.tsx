import { useEffect, useRef, type ReactNode, type Ref } from 'react';
import { cx } from '@/lib/cx';
import { observe, onceInView } from '@/lib/observe';
import './PrototypeFrame.scss';

/** It loads once it is nearly in view; scrolled mostly out of view, it gives the pointer back to the page. */
const LOAD = { rootMargin: '0px 0px -10% 0px' };
const LEAVE = { threshold: 0.35 };

interface PrototypeFrameProps {
  title: string;
  src: string | null;
  loaded: boolean;
  active: boolean;
  onNearView: () => void;
  onLoad: () => void;
  onLeave: () => void;
  onEscape: () => void;
  frameRef?: Ref<HTMLIFrameElement>;
  /** The buttons that lie on the picture until the prototype is in use. */
  children: ReactNode;
}

/**
 * The live prototype, lying on its picture. It takes the pointer only once it is in use, so until then the page
 * scrolls past it as usual.
 */
export function PrototypeFrame(props: PrototypeFrameProps) {
  const { title, src, loaded, active, onNearView, onLoad, onLeave, onEscape, frameRef, children } = props;
  const ref = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onNearView, onLeave });
  useEffect(() => {
    callbacks.current = { onNearView, onLeave };
  });

  useEffect(() => {
    const el = ref.current;
    return el ? onceInView(el, LOAD, () => callbacks.current.onNearView()) : undefined;
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    return observe(el, LEAVE, (entry) => {
      if (!entry.isIntersecting) callbacks.current.onLeave();
    });
  }, [active]);

  return (
    <div
      ref={ref}
      className={cx('prototype-frame', loaded && 'is-loaded', active && 'is-active')}
      onKeyDown={(e) => e.key === 'Escape' && onEscape()}
    >
      <iframe
        ref={frameRef}
        title={`${title}: live prototype`}
        src={src ?? undefined}
        tabIndex={active ? 0 : -1}
        referrerPolicy="no-referrer"
        onLoad={() => src && onLoad()}
      />
      {children}
    </div>
  );
}
