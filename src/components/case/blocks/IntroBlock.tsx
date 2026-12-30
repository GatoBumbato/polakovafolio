import { InlineLinks } from '@/components/ui/InlineLinks';
import type { TextBlock } from '@/content/types';
import './IntroBlock.scss';

/** The case's opening text: one statement in two tones, at heading size. */
export function IntroBlock({ label, paragraphs }: TextBlock) {
  return (
    <section className="case-intro">
      <h2 className="sr-only">{label}</h2>
      <div className="case-intro__text">
        {paragraphs.map((text) => (
          <p key={text}>
            <InlineLinks>{text}</InlineLinks>
          </p>
        ))}
      </div>
    </section>
  );
}
