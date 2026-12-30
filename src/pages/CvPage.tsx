import { CvContact } from '@/components/cv/CvContact';
import { CvSection } from '@/components/cv/CvSection';
import { EducationList } from '@/components/cv/EducationList';
import { JobEntry } from '@/components/cv/JobEntry';
import { SkillsList } from '@/components/cv/SkillsList';
import { PageHead } from '@/components/layout/PageHead';
import { View } from '@/components/layout/View';
import { cvIntro, jobs } from '@/content/cv';
import { profile } from '@/content/site';

/** The CV: the same words as in the PDF. */
export function CvPage({ active, visit }: { active: boolean; visit: number }) {
  return (
    <View id="cv" active={active} visit={visit}>
      <PageHead
        title="CV"
        line={`${profile.name}, ${profile.jobTitle}, ${profile.city}, ${profile.country}.`}
      />
      <CvSection title={cvIntro.lead}>
        <p>{cvIntro.summary}</p>
        <CvContact />
      </CvSection>
      <CvSection title="Experience">
        {jobs.map((job) => (
          <JobEntry key={job.when} job={job} />
        ))}
      </CvSection>
      <CvSection title="Education">
        <EducationList />
      </CvSection>
      <CvSection title="Skills">
        <SkillsList />
      </CvSection>
    </View>
  );
}
