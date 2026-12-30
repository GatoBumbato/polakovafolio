import type { ReactNode } from 'react';
import './Caption.scss';

interface CaptionProps {
  as?: 'figcaption' | 'div';
  children?: ReactNode;
  /** On the right: what can be done with the picture. */
  action?: ReactNode;
}

/** The line under a picture or a clip. */
export function Caption({ as: Tag = 'figcaption', children, action }: CaptionProps) {
  return (
    <Tag className="caption">
      <span>{children}</span> {action}
    </Tag>
  );
}
