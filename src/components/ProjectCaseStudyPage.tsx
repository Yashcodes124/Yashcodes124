import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Database, Layers } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/profileData';
import { getProjectPath } from '../utils/router';
import { Reveal } from './Reveal';

interface ProjectCaseStudyPageProps {
  project: ProjectCaseStudy;
  onBackHome: () => void;
  onSelectProject: (slug: ProjectCaseStudy['slug']) => void;
}

export const ProjectCaseStudyPage: React.FC<ProjectCaseStudyPageProps> = ({
  project,
  onBackHome,
  onSelectProject,
}) => {
  const otherProject = PROJECTS.find((item) => item.slug !== project.slug) ?? PROJECTS[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug]);

  return (
    <article
      key={project.slug}
      className="animate-route-enter pb-20"
      data-testid={`case-study-${project.slug}`}
    >
      <div className="border-b border-[#E5E7EB] bg-white">
        <div className="max-w-[1040px] mx-auto px-6 lg:px-8 py-12 lg:py-16 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                onBackHome();
              }}
              className="group inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#4B5563] hover:text-[#111318] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
            >
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Back to Portfolio
            </a>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-lg transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              View Repository on GitHub
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4B5563]">
              <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                Case Study {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
            </div>

            <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-bold tracking-tight text-[#111318] [text-wrap:balance]">
              {project.name}
            </h1>

            <p className="text-base sm:text-lg font-medium text-[#374151] leading-relaxed">
              {project.tagline}
            </p>

            <p className="text-[15px] leading-[1.7] text-[#4B5563]">
              {project.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono text-[#374151] bg-[#F8F9FA] border border-[#E5E7EB] rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1040px] mx-auto px-6 lg:px-8 pt-14 space-y-16">
        <Reveal>
          <section aria-labelledby="problem-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-medium text-[#4B5563]">01 · Context</p>
              <h2
                id="problem-heading"
                className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#111318]"
              >
                Problem Statement
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <p className="text-[15px] leading-[1.7] text-[#374151]">
                {project.problemStatement}
              </p>
              <p className="text-[15px] leading-[1.7] text-[#4B5563]">
                {project.architectureSummary}
              </p>
            </div>
          </section>
        </Reveal>

        <Reveal delayMs={60}>
          <section
            aria-labelledby="architecture-heading"
            className="pt-14 border-t border-[#E5E7EB] space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#4B5563]">
                  02 · System Architecture Flow
                </p>
                <h2
                  id="architecture-heading"
                  className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#111318]"
                >
                  End-to-End Request &amp; Data Pipeline
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-[#4B5563]">
                <Layers className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>{project.architectureFlow.length} architectural stages</span>
              </div>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.architectureFlow.map((stage, idx) => (
                <li
                  key={stage.step}
                  className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-2.5 transition-[border-color,transform] duration-150 hover:border-[#CBD5E1] hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#6B7280] tabular-nums">
                    <span className="font-semibold text-[#1D4ED8]">Stage {stage.step}</span>
                    {idx < project.architectureFlow.length - 1 && (
                      <span aria-hidden="true">&rarr;</span>
                    )}
                  </div>
                  <h3 className="font-[var(--font-display)] text-base font-bold text-[#111318]">
                    {stage.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {stage.detail}
                  </p>
                </li>
              ))}
            </ol>

            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 sm:p-6 flex items-start gap-3.5">
              <Database className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#111318]">
                  Persistence &amp; Verification Layer
                </p>
                <p className="text-sm leading-relaxed text-[#4B5563]">
                  {project.dataLayerNote}
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal delayMs={80}>
          <section
            aria-labelledby="capabilities-heading"
            className="pt-14 border-t border-[#E5E7EB] space-y-8"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#4B5563]">
                03 · Implemented Functionality
              </p>
              <h2
                id="capabilities-heading"
                className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#111318]"
              >
                Core Product Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.capabilities.map((cap) => (
                <div
                  key={cap.area}
                  className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-2.5"
                >
                  <h3 className="font-[var(--font-display)] text-base font-bold text-[#111318]">
                    {cap.area}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delayMs={100}>
          <section
            aria-labelledby="decisions-heading"
            className="pt-14 border-t border-[#E5E7EB] space-y-8"
          >
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#4B5563]">
                04 · Trade-Offs &amp; Design Choices
              </p>
              <h2
                id="decisions-heading"
                className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#111318]"
              >
                Key Engineering Decisions
              </h2>
            </div>

            <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {project.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
                >
                  <h3 className="lg:col-span-4 font-[var(--font-display)] text-base font-bold text-[#111318]">
                    {decision.title}
                  </h3>
                  <div className="lg:col-span-8 space-y-2 text-sm leading-relaxed">
                    <p className="text-[#4B5563]">
                      <span className="font-semibold text-[#111318]">Why: </span>
                      {decision.rationale}
                    </p>
                    <p className="text-[#4B5563]">
                      <span className="font-semibold text-[#111318]">Result: </span>
                      {decision.outcome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <div className="pt-10 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 min-h-[42px] text-sm font-medium text-[#4B5563] hover:text-[#111318] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Return to Homepage
          </a>

          <a
            href={getProjectPath(otherProject.slug)}
            onClick={(event) => {
              event.preventDefault();
              onSelectProject(otherProject.slug);
            }}
            className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#111318] bg-white border border-[#D1D5DB] hover:border-[#93C5FD] hover:text-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Next Case Study: {otherProject.name}
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
};
