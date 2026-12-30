import { Reveal } from '@/components/ui/Reveal';
import { process } from '@/content/about';
import { AboutSection } from './AboutSection';
import { PhaseCard } from './PhaseCard';
import './ProcessSection.scss';

/** How I worked before and how I work now. */
export function ProcessSection() {
  return (
    <AboutSection
      id="process-title"
      title={process.lead}
      aside={
        <Reveal as="p" className="about-text">
          {process.intro}
        </Reveal>
      }
    >
      <PhaseCard label="Before" {...process.before} />
      <PhaseCard label="Now" {...process.now} current />
      <Reveal as="p" className="about-token">
        {process.token}
      </Reveal>
    </AboutSection>
  );
}
