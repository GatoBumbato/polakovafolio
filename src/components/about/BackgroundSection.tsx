import { InlineLinks } from '@/components/ui/InlineLinks';
import { Reveal } from '@/components/ui/Reveal';
import { background } from '@/content/about';
import { AboutSection } from './AboutSection';

export function BackgroundSection() {
  return (
    <AboutSection id="background-title" title="Background" compact>
      <Reveal className="phase">
        {background.map((paragraph) => (
          <p key={paragraph} className="about-text">
            <InlineLinks>{paragraph}</InlineLinks>
          </p>
        ))}
      </Reveal>
    </AboutSection>
  );
}
