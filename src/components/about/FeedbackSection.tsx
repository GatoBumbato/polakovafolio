import { Reveal } from '@/components/ui/Reveal';
import { feedback } from '@/content/about';
import { AboutSection } from './AboutSection';

export function FeedbackSection() {
  return (
    <AboutSection id="feedback-title" title="Feedback" compact>
      <Reveal className="phase">
        {[...feedback.quotes, feedback.source].map((line) => (
          <p key={line} className="about-text">
            {line}
          </p>
        ))}
      </Reveal>
    </AboutSection>
  );
}
