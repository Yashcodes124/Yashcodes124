import React, { useMemo, useState } from 'react';
import { Check, Copy, FileCode2, ListTree } from 'lucide-react';
import rawReadme from '../../README.md?raw';
import { PROFILE_META } from '../data/profileData';
import { parseReadmeDocument } from '../utils/profile';

type ViewerMode = 'outline' | 'raw';

export const ReadmeViewerSection: React.FC = () => {
  const [mode, setMode] = useState<ViewerMode>('outline');
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => parseReadmeDocument(rawReadme), []);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(rawReadme);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="readme" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-16">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-[#4B5563]">
                Repository Source · Live File Inspection
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                Profile README.md
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                This portfolio is generated directly from the repository&apos;s root <code className="font-mono text-sm text-[#111318]">README.md</code>. Switch between the parsed structure and raw Markdown source.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="README view mode"
                className="flex items-center gap-1 p-1 bg-[#ECEEF2] rounded-xl"
              >
                <button
                  type="button"
                  aria-pressed={mode === 'outline'}
                  onClick={() => setMode('outline')}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    mode === 'outline'
                      ? 'bg-white text-[#111318] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111318]'
                  }`}
                >
                  <ListTree className="w-4 h-4" aria-hidden="true" />
                  Structured Outline
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'raw'}
                  onClick={() => setMode('raw')}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    mode === 'raw'
                      ? 'bg-white text-[#111318] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111318]'
                  }`}
                >
                  <FileCode2 className="w-4 h-4" aria-hidden="true" />
                  Raw Markdown
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-[#111318] bg-white border border-[#D1D5DB] hover:border-[#9CA3AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
                    Copy Markdown
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#4B5563] tabular-nums">
            <span>{summary.lineCount} lines</span>
            <span aria-hidden="true">·</span>
            <span>{summary.wordCount} words</span>
            <span aria-hidden="true">·</span>
            <span>{summary.sectionTitles.length} headings</span>
            <span aria-hidden="true">·</span>
            <span>{summary.badgeCount} profile badges</span>
          </div>

          {mode === 'outline' ? (
            <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#111318]">
                  Document Sections
                </h3>
                <ol className="divide-y divide-[#F3F4F6] border-t border-b border-[#F3F4F6]">
                  {summary.sectionTitles.map((title, index) => (
                    <li
                      key={`${title}-${index}`}
                      className="py-3 flex items-baseline gap-3 text-sm"
                    >
                      <span className="font-mono text-xs text-[#6B7280] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-medium text-[#111318]">{title}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-[var(--font-display)] text-base font-bold text-[#111318]">
                  Extracted Focus Items
                </h3>
                <ul className="divide-y divide-[#F3F4F6] border-t border-b border-[#F3F4F6]">
                  {summary.focusBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="py-3 text-sm leading-relaxed text-[#374151]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-[#6B7280] pt-1">
                  GitHub profile widgets (contribution stats, streak, top languages, and trophies) are linked for <span className="font-mono text-[#111318]">@{PROFILE_META.githubHandle}</span> inside the raw Markdown source.
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#1F2937] bg-[#111318] overflow-hidden">
              <div className="px-5 py-3 border-b border-[#1F2937] flex items-center justify-between text-xs font-mono text-[#9CA3AF]">
                <span>README.md</span>
                <span>Markdown · UTF-8</span>
              </div>
              <pre
                data-testid="readme-raw-content"
                className="p-6 text-xs sm:text-sm font-mono leading-relaxed text-[#E5E7EB] overflow-x-auto max-h-[460px] overflow-y-auto"
              >
                <code>{rawReadme}</code>
              </pre>
            </div>
          )}
        </div>

        <figure className="pt-12 border-t border-[#E5E7EB] max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#4B5563]">Favourite Quote</p>
          <blockquote className="font-[var(--font-display)] text-xl sm:text-2xl leading-[1.4] font-semibold text-[#111318] [text-wrap:balance]">
            &ldquo;{summary.quoteText ?? PROFILE_META.quote.text}&rdquo;
          </blockquote>
          <figcaption className="text-sm text-[#4B5563]">
            — {summary.quoteAuthor ?? PROFILE_META.quote.attribution}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
