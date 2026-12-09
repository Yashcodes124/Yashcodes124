import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/profileData';
import { getProjectPath } from '../utils/router';
import { Reveal } from './Reveal';

interface SelectedWorkSectionProps {
  onOpenProject: (slug: ProjectCaseStudy['slug']) => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onOpenProject,
}) => {
  return (
    <section id="work" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-[#4B5563]">
                Selected Work · Full-Stack Systems
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                Engineering projects built end to end.
              </h2>
            </div>
            <p className="text-sm text-[#4B5563] max-w-md">
              Open either case study to inspect system architecture, data modeling, and key engineering decisions.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {PROJECTS.map((project, idx) => {
            const isPrimary = project.featuredTier === 'primary';
            const caseStudyHref = getProjectPath(project.slug);

            return (
              <Reveal key={project.slug} delayMs={idx * 90}>
                <article
                  className={`group rounded-2xl border transition-[border-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 ${
                    isPrimary
                      ? 'bg-white border-[#CBD5E1] shadow-xs hover:border-[#93C5FD] hover:shadow-md p-7 sm:p-9 lg:p-10'
                      : 'bg-white border-[#E5E7EB] hover:border-[#CBD5E1] hover:shadow-xs p-6 sm:p-8'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4B5563]">
                        <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#111318]">
                          {isPrimary ? 'Primary Featured Case Study' : 'Featured Case Study'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                      </div>

                      <div className="space-y-2.5">
                        <h3
                          className={`font-[var(--font-display)] font-bold tracking-tight text-[#111318] group-hover:text-[#1D4ED8] transition-colors ${
                            isPrimary ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                          }`}
                        >
                          <a
                            href={caseStudyHref}
                            onClick={(event) => {
                              event.preventDefault();
                              onOpenProject(project.slug);
                            }}
                            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
                          >
                            {project.name}
                          </a>
                        </h3>
                        <p className="text-sm sm:text-[15px] font-medium text-[#374151]">
                          {project.tagline}
                        </p>
                      </div>

                      <p className="text-[15px] leading-[1.65] text-[#4B5563] max-w-[64ch]">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {project.stack.slice(0, 7).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-mono text-[#374151] bg-[#F8F9FA] border border-[#E5E7EB] rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:pl-6 lg:border-l lg:border-[#F3F4F6]">
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-[#111318]">
                          Core Implementation Highlights
                        </p>
                        <ul className="space-y-2.5 text-sm leading-relaxed text-[#4B5563]">
                          {project.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#F3F4F6]">
                        <a
                          href={caseStudyHref}
                          onClick={(event) => {
                            event.preventDefault();
                            onOpenProject(project.slug);
                          }}
                          className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold rounded-lg transition-[background-color,border-color,color,transform] duration-150 whitespace-nowrap shrink-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                            isPrimary
                              ? 'text-white bg-[#1D4ED8] hover:bg-[#1E40AF]'
                              : 'text-[#111318] bg-[#F8F9FA] border border-[#D1D5DB] hover:border-[#9CA3AF] hover:bg-[#F3F4F6]'
                          }`}
                        >
                          Read Case Study
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>

                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[42px] py-2 text-sm font-medium text-[#4B5563] hover:text-[#111318] underline underline-offset-4 decoration-[#D1D5DB] hover:decoration-[#111318] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
                        >
                          GitHub Repo
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
