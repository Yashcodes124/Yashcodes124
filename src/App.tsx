import React, { useCallback, useEffect, useState } from 'react';
import { Header, type NavSectionId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { AboutSection } from './components/AboutSection';
import { TechStackSection } from './components/TechStackSection';
import { EngineeringApproachSection } from './components/EngineeringApproachSection';
import { GitHubActivitySection } from './components/GitHubActivitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectCaseStudyPage } from './components/ProjectCaseStudyPage';
import { ResumeModal } from './components/ResumeModal';
import {
  getProjectBySlug,
  type ProjectCaseStudy,
  type SkillGroupId,
} from './data/profileData';
import { getProjectPath, parseRoute, type AppRoute } from './utils/router';

const TRACKED_SECTIONS: readonly NavSectionId[] = [
  'work',
  'about',
  'skills',
  'activity',
  'contact',
];

export const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { type: 'home' }
  );
  const [activeSection, setActiveSection] = useState<NavSectionId | null>('work');
  const [activeSkillGroup, setActiveSkillGroup] = useState<'all' | SkillGroupId>('all');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.type !== 'home') {
      return;
    }

    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0 || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [route.type]);

  const scrollToSection = useCallback((sectionId?: NavSectionId) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('work');
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: NavSectionId) => {
      const targetUrl = sectionId ? `/#${sectionId}` : '/';
      if (route.type !== 'home') {
        window.history.pushState({}, '', targetUrl);
        setRoute({ type: 'home' });
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            scrollToSection(sectionId);
          });
        });
      } else {
        if (window.location.hash !== (sectionId ? `#${sectionId}` : '')) {
          window.history.replaceState({}, '', targetUrl);
        }
        scrollToSection(sectionId);
      }
    },
    [route.type, scrollToSection]
  );

  const handleOpenProject = useCallback((slug: ProjectCaseStudy['slug']) => {
    const nextPath = getProjectPath(slug);
    window.history.pushState({}, '', nextPath);
    setRoute({ type: 'project', slug });
  }, []);

  const activeProject =
    route.type === 'project' ? getProjectBySlug(route.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111318]">
      <Header
        activeSection={activeSection}
        isHome={route.type === 'home'}
        onNavigateHome={handleNavigateHome}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main className="flex-1">
        {route.type === 'project' && activeProject ? (
          <ProjectCaseStudyPage
            project={activeProject}
            onBackHome={() => handleNavigateHome('work')}
            onSelectProject={handleOpenProject}
          />
        ) : (
          <div className="animate-route-enter">
            <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
            <SelectedWorkSection onOpenProject={handleOpenProject} />
            <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
            <TechStackSection
              activeGroup={activeSkillGroup}
              onGroupChange={setActiveSkillGroup}
            />
            <EngineeringApproachSection />
            <GitHubActivitySection />
            <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
          </div>
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
