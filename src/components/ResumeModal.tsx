import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, Download, FileText, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  PROFILE_META,
  PROJECTS,
  RESUME_ASSET,
  SKILL_GROUPS,
} from '../data/profileData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PdfCheckStatus = 'checking' | 'available' | 'missing';

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [pdfStatus, setPdfStatus] = useState<PdfCheckStatus>('checking');

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    let cancelled = false;
    setPdfStatus('checking');

    async function verifyPdfAsset() {
      try {
        const response = await fetch(RESUME_ASSET.publicPath, {
          method: 'HEAD',
          cache: 'no-store',
        });
        const contentType = response.headers.get('content-type') ?? '';
        const isRealPdf = response.ok && contentType.toLowerCase().includes('application/pdf');
        if (!cancelled) {
          setPdfStatus(isRealPdf ? 'available' : 'missing');
        }
      } catch {
        if (!cancelled) {
          setPdfStatus('missing');
        }
      }
    }

    void verifyPdfAsset();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const { education } = PROFILE_META;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-dialog-title"
        data-testid="resume-modal"
        className="animate-modal-panel w-full max-w-2xl max-h-[88vh] bg-white border border-[#E5E7EB] rounded-2xl shadow-xl flex flex-col overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-6 sm:px-7 py-5 border-b border-[#E5E7EB] flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#4B5563]">
              ATS Resume Summary · {PROFILE_META.location}
            </p>
            <h2
              id="resume-dialog-title"
              className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-tight text-[#111318]"
            >
              {PROFILE_META.name} — {PROFILE_META.roleTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#4B5563] hover:text-[#111318] hover:bg-[#F3F4F6] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 sm:px-7 py-5 overflow-y-auto space-y-6 text-sm">
          {pdfStatus === 'available' ? (
            <div className="p-4 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <FileText className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#111318]">One-Page ATS Resume PDF Ready</p>
                  <p className="text-xs text-[#374151] font-mono">
                    {RESUME_ASSET.downloadFilename}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={RESUME_ASSET.publicPath}
                  download={RESUME_ASSET.downloadFilename}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download PDF
                </a>
                <a
                  href={RESUME_ASSET.publicPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-2 text-xs font-medium text-[#111318] bg-white border border-[#D1D5DB] hover:border-[#9CA3AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Open
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : pdfStatus === 'missing' ? (
            <div
              data-testid="resume-pdf-missing-notice"
              className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] flex items-start gap-3"
            >
              <AlertCircle className="w-4 h-4 text-[#4B5563] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#111318]">
                  PDF file not yet added to the repository
                </p>
                <p className="text-xs text-[#4B5563] leading-relaxed">
                  Add your one-page ATS PDF at{' '}
                  <code className="font-mono text-[#111318]">{RESUME_ASSET.expectedRepoPath}</code>{' '}
                  to activate direct PDF downloads automatically on desktop and mobile.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] text-xs text-[#4B5563]">
              Checking for downloadable PDF resume...
            </div>
          )}

          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold text-[#6B7280]">Education</h3>
            <p className="font-semibold text-[#111318]">
              {education.degree} — {education.college}
            </p>
            <p className="text-xs text-[#4B5563]">
              {education.affiliation} · {education.period} · {education.semester} · CGPA:{' '}
              <span className="font-mono font-medium text-[#111318] tabular-nums">
                {education.cgpa}
              </span>
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-[#F3F4F6]">
            <h3 className="text-xs font-semibold text-[#6B7280]">Featured Projects</h3>
            <ul className="space-y-2.5">
              {PROJECTS.map((project) => (
                <li key={project.slug} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-[#111318]">{project.name}</span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                    >
                      GitHub &rarr;
                    </a>
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">{project.tagline}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-4 border-t border-[#F3F4F6]">
            <h3 className="text-xs font-semibold text-[#6B7280]">Technical Skills</h3>
            <dl className="space-y-2 text-xs">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-[#111318] shrink-0">{group.title}:</dt>
                  <dd className="text-[#4B5563]">
                    {group.items
                      .map((item) =>
                        item.provenance ? `${item.name} (${item.provenance})` : item.name
                      )
                      .join(', ')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-2 pt-4 border-t border-[#F3F4F6]">
            <h3 className="text-xs font-semibold text-[#6B7280]">Certifications</h3>
            <ul className="space-y-1.5 text-xs text-[#374151]">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id}>
                  <span className="font-medium text-[#111318]">{cert.title}</span> — {cert.issuer}
                  {cert.year ? ` (${cert.year})` : ''}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 sm:px-7 py-4 border-t border-[#E5E7EB] bg-[#F8F9FA] flex flex-wrap items-center justify-between gap-3 text-xs text-[#4B5563]">
          <span className="font-mono">{PROFILE_META.email}</span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-4 py-1.5 text-xs font-medium text-[#111318] bg-white border border-[#D1D5DB] hover:border-[#9CA3AF] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
