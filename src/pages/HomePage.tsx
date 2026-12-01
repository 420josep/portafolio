import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Hero } from '@/components/sections/Hero';
import { PrimaryTechnologies } from '@/components/sections/PrimaryTechnologies';
import { useExperienceData } from '@/hooks/useExperienceData';

export default function HomePage() {
  const { technologies, summary } = useExperienceData();

  return (
    <>
      <Hero summary={summary} />
      <About />
      <FeaturedProjects />
      <PrimaryTechnologies technologies={technologies} />
      <ExperienceTimeline />
      <Contact />
    </>
  );
}
