import { LineMask } from '@/components/ui/LineMask';
import './PageHead.scss';

/** The page name and a grey line, at heading size 1. */
export function PageHead({ title, line }: { title: string; line: string }) {
  return (
    <div className="page-head gutter">
      <h1 className="text-display">
        <LineMask>{title}</LineMask> <LineMask className="muted">{line}</LineMask>
      </h1>
    </div>
  );
}
