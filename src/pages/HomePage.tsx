import { ExperienceAndStack } from '../components/ExperienceAndStack';
import { Hero } from '../components/Hero';
import { ProjectsGrid } from '../components/ProjectsGrid';

export function HomePage() {
  return (
    <>
      <Hero />
      <ProjectsGrid />
      <ExperienceAndStack />
    </>
  );
}
