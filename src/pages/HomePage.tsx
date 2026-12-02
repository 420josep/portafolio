import { StructuredData } from '@/components/seo/StructuredData';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Hero } from '@/components/sections/Hero';
import { PrimaryTechnologies } from '@/components/sections/PrimaryTechnologies';
import { PAGE_META } from '@/constants/seo';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useExperienceData } from '@/hooks/useExperienceData';

export default function HomePage() {
  const { technologies, summary } = useExperienceData();

  useDocumentMeta(PAGE_META.home);

  return (
    <>
      <StructuredData technologies={technologies} />
      <Hero summary={summary} />
      <About />
      <FeaturedProjects />
      <PrimaryTechnologies technologies={technologies} />
      <ExperienceTimeline />
      <Contact />
    </>
  );
}
