import React from 'react';
import { Award, FileText, GraduationCap } from 'lucide-react';
import { ABOUT_COPY, CERTIFICATIONS, PROFILE_META } from '../data/profileData';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  const { education } = PROFILE_META;

  return (
    <section id="about" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-7 space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#4B5563]">
                About · Background &amp; Internship Goals
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                {ABOUT_COPY.heading}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.7] text-[#4B5563] max-w-[64ch]">
              {ABOUT_COPY.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-5 border-t border-[#E5E7EB] space-y-3">
              <p className="text-xs font-semibold text-[#111318]">
                Target 8th-Semester Internship Roles
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm text-[#374151]">
                {PROFILE_META.targetRoles.map((role, index) => (
                  <React.Fragment key={role}>
                    <span>{role}</span>
                    {index < PROFILE_META.targetRoles.length - 1 && (
                      <span className="text-[#9CA3AF]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] bg-white border border-[#D1D5DB] hover:border-[#93C5FD] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                Inspect Resume &amp; Credentials
              </button>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#111318]">
                  Education
                </h3>
              </div>

              <div className="space-y-2">
                <p className="text-[15px] font-semibold text-[#111318]">
                  {education.degree}
                </p>
                <p className="text-sm text-[#374151]">{education.college}</p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4B5563]">
                  <span>Affiliated with {education.affiliation}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{education.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE_META.location}</span>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[#F3F4F6]">
                <div>
                  <dt className="text-xs text-[#6B7280]">Current Standing</dt>
                  <dd className="text-sm font-semibold text-[#111318] mt-0.5">
                    7th Semester
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6B7280]">CGPA (up to 6th sem)</dt>
                  <dd className="text-sm font-semibold text-[#111318] font-mono tabular-nums mt-0.5">
                    8.3 / 10
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#111318]">
                  Certifications
                </h3>
              </div>

              <ul className="divide-y divide-[#F3F4F6]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <p className="text-sm font-medium text-[#111318] leading-snug">
                      {cert.title}
                    </p>
                    <p className="text-xs text-[#4B5563]">
                      {cert.issuer}
                      {cert.year ? (
                        <>
                          {' '}
                          <span aria-hidden="true">·</span>{' '}
                          <span className="font-mono tabular-nums">{cert.year}</span>
                        </>
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
