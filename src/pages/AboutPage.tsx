import { BackgroundSection } from '@/components/about/BackgroundSection';
import { FeedbackSection } from '@/components/about/FeedbackSection';
import { ProcessSection } from '@/components/about/ProcessSection';
import { PageHead } from '@/components/layout/PageHead';
import { View } from '@/components/layout/View';
import { profile } from '@/content/site';

export function AboutPage({ active, visit }: { active: boolean; visit: number }) {
  return (
    <View id="about" active={active} visit={visit}>
      <PageHead
        title="About"
        line={`Designing for clients since 2017, building my own front end since ${profile.frontEndSince}.`}
      />
      <BackgroundSection />
      <FeedbackSection />
      <ProcessSection />
    </View>
  );
}
