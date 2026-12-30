import { Arrow } from '@/components/ui/Arrow';
import { Reveal } from '@/components/ui/Reveal';
import { cx } from '@/lib/cx';
import './PhaseCard.scss';

interface PhaseCardProps {
  label: string;
  title: string;
  points: string[];
  /** The way of working today: marked with arrows. */
  current?: boolean;
}

export function PhaseCard({ label, title, points, current = false }: PhaseCardProps) {
  return (
    <Reveal className={cx('phase', current && 'phase--now')}>
      <p className="phase__label">{label}</p>
      <h3 className="phase__title">{title}</h3>
      <ul className="phase__list">
        {points.map((point) => (
          <li key={point}>
            {current && <Arrow className="phase__arrow" />}
            {point}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
