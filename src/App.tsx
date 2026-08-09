import { useState } from 'react';
import type { Project } from '@/data/portfolio';
import { useTheme } from '@/hooks/useTheme';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CapabilityCards from '@/components/CapabilityCards';
import About from '@/components/About';
import Skills from '@/components/Skills';
import FeaturedProjects from '@/components/FeaturedProjects';
import CaseStudy from '@/components/CaseStudy';
import HowIBuild from '@/components/HowIBuild';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import CareerTimeline from '@/components/CareerTimeline';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import TechStack from '@/components/TechStack';
import GitHubProjects from '@/components/GitHubProjects';
import Languages from '@/components/Languages';
import { BrandPillars, PersonalApproach, CareerDirection } from '@/components/Approach';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  const { theme, toggle } = useTheme();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const openCaseStudy = (project: Project) => setActiveProject(project);
  const closeCaseStudy = () => setActiveProject(null);
  const navigateCaseStudy = (project: Project) => {
    setActiveProject(null);
    // Small delay to let the modal close before reopening with the new project
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setActiveProject(project);
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar theme={theme} onToggleTheme={toggle} />

      <main>
        <Hero />
        <CapabilityCards />
        <About />
        <Skills />
        <FeaturedProjects onOpenCaseStudy={openCaseStudy} />
        <HowIBuild />
        <ExperienceTimeline />
        <CareerTimeline />
        <Education />
        <Certifications />
        <TechStack />
        <GitHubProjects />
        <Languages />
        <BrandPillars />
        <PersonalApproach />
        <CareerDirection />
        <Contact />
      </main>

      <Footer />

      <CaseStudy
        project={activeProject}
        onClose={closeCaseStudy}
        onNavigate={navigateCaseStudy}
      />
    </div>
  );
}
