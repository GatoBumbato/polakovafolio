import type { ReactNode } from 'react';
import frame from '@/assets/device-frame.webp';
import { isPrerender } from '@/lib/env';
import './Device.scss';

/** Width / height of the phone frame, and of the phone screenshots that are taken in it. */
export const DEVICE_RATIO = '1236 / 2598';

interface DeviceProps {
  /** What plays in the screen. */
  screen: ReactNode;
  /** What lies over the whole device until the screen takes over (a pixel-revealed still). */
  children?: ReactNode;
}

/** A phone: the screen content under a real device bezel. */
export function Device({ screen, children }: DeviceProps) {
  return (
    <span className="device" style={{ aspectRatio: DEVICE_RATIO }}>
      <span className="device__screen">{screen}</span>
      <img className="device__frame" src={frame} alt="" loading={isPrerender ? 'lazy' : undefined} />
      {children}
    </span>
  );
}
