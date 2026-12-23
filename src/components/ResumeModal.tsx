import React, { useEffect, useState } from 'react';
import { Award, Download, ExternalLink, GraduationCap, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PORTFOLIO_CASES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profile';
import { StackScene3D } from './StackScene3D';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<'dossier' | 'topology'>('dossier');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#24060c]/88"
      role="dialog"
      aria-modal="true"
      aria-label="Afjal Khan Resume Dossier"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl h-[92vh] bg-[#faf4ee] text-[#171112] rounded-md shadow-2xl flex flex-col overflow-hidden border border-[#f0d6c6]/40">
        {/* Top bar */}
        <div className="px-5 sm:px-8 py-4 bg-[#3a0a14] text-[#faf4ee] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 className="font-['Anton'] text-2xl sm:text-3xl tracking-wide leading-none">
              {PROFILE.fullName.toUpperCase()}
            </h2>
            <p className="text-xs sm:text-sm text-[#f0d6c6]/85 mt-1">
              {PROFILE.roleLine} · {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-2 no-print">
            <div className="flex bg-[#24060c] p-0.5 rounded">
              <button
                type="button"
                onClick={() => setTab('dossier')}
                className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer transition-colors whitespace-nowrap ${
                  tab === 'dossier'
                    ? 'bg-[#f0d6c6] text-[#3a0a14]'
                    : 'text-[#f0d6c6]/80 hover:text-white'
                }`}
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => setTab('topology')}
                className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer transition-colors whitespace-nowrap ${
                  tab === 'topology'
                    ? 'bg-[#f0d6c6] text-[#3a0a14]'
                    : 'text-[#f0d6c6]/80 hover:text-white'
                }`}
              >
                3D Stack Map
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/12 hover:bg-white/20 text-white text-xs font-semibold rounded cursor-pointer transition-colors whitespace-nowrap"
              aria-label="Print resume"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 inline-flex items-center justify-center rounded bg-white/12 hover:bg-[#821f2d] text-white cursor-pointer transition-colors"
              aria-label="Close resume dialog"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {tab === 'topology' ? (
          <div className="flex-1 min-h-0">
            <StackScene3D />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto cream-scroll p-5 sm:p-8 space-y-8">
            {/* Summary + PDF downloads */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#171112]/15">
              <div className="max-w-2xl">
                <p className="text-[15px] leading-relaxed text-[#2e2022] font-medium">
                  {PROFILE.summary}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#6e2430] mt-3">
                  <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                    {PROFILE.email}
                  </a>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.phone}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    github.com/afjalk09 <ExternalLink className="w-3 h-3" />
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    linkedin.com/in/afjalkhan1704 <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                <a
                  href={PROFILE.aiResumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#3a0a14] hover:bg-[#821f2d] text-white text-xs font-semibold rounded transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  AI Engineer PDF
                </a>
                <a
                  href={PROFILE.fullStackResumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#ead3c1] hover:bg-[#dfbfa8] text-[#3a0a14] text-xs font-semibold rounded transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Full Stack PDF
                </a>
              </div>
            </div>

            {/* Experience */}
            <section>
              <h3 className="font-['Anton'] text-2xl tracking-tight text-[#3a0a14] mb-4">
                EXPERIENCE
              </h3>
              <div className="space-y-5">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={exp.role + exp.org}
                    className="pb-5 border-b border-dotted border-[#171112]/25 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <div>
                        <h4 className="font-bold text-base text-[#171112]">{exp.role}</h4>
                        <p className="text-sm font-semibold text-[#821f2d]">{exp.org}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#5d4649] tabular-nums whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#2e2022] list-disc pl-5">
                      {exp.bullets.map((b) => (
                        <li key={b} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Selected Projects */}
            <section>
              <h3 className="font-['Anton'] text-2xl tracking-tight text-[#3a0a14] mb-4">
                PROJECTS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PORTFOLIO_CASES.filter((c) => c.id !== 'stack-3d').map((proj) => (
                  <article
                    key={proj.id}
                    className="bg-white border border-[#171112]/10 rounded-md p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="font-bold text-[15px] text-[#171112]">
                          {proj.ticketTitle}
                        </h4>
                        <span className="text-[11px] font-semibold text-[#821f2d] whitespace-nowrap">
                          {proj.ticketRows[2]}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#3b282c] mt-1.5 leading-relaxed">
                        {proj.description.replace(/^—\s*/, '')}
                      </p>
                    </div>
                    <div className="text-[11px] font-semibold text-[#5d4649] pt-2 border-t border-dotted border-[#171112]/20">
                      {proj.tech.join(' · ')}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section>
              <h3 className="font-['Anton'] text-2xl tracking-tight text-[#3a0a14] mb-4">
                TECHNICAL SKILLS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label}
                    className="pb-3 border-b border-dotted border-[#171112]/25"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[#821f2d]">
                      {group.label}
                    </div>
                    <p className="text-sm text-[#171112] font-medium mt-1 leading-relaxed">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <section>
                <h3 className="font-['Anton'] text-2xl tracking-tight text-[#3a0a14] mb-3 inline-flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#821f2d]" />
                  EDUCATION
                </h3>
                <div className="bg-white border border-[#171112]/10 rounded-md p-4">
                  <h4 className="font-bold text-sm text-[#171112]">{EDUCATION.school}</h4>
                  <p className="text-sm font-semibold text-[#821f2d] mt-1">
                    {EDUCATION.degree} · CGPA {EDUCATION.cgpa}
                  </p>
                  <p className="text-xs font-semibold text-[#5d4649] mt-0.5 tabular-nums">
                    {EDUCATION.period}
                  </p>
                  <p className="text-xs text-[#3b282c] mt-2.5 leading-relaxed">
                    <b>Coursework:</b> {EDUCATION.coursework.join(', ')}
                  </p>
                </div>
              </section>

              <section>
                <h3 className="font-['Anton'] text-2xl tracking-tight text-[#3a0a14] mb-3 inline-flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#821f2d]" />
                  CERTIFICATIONS
                </h3>
                <div className="bg-white border border-[#171112]/10 rounded-md p-4 space-y-2.5">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex items-baseline justify-between gap-2 text-sm border-b border-dotted border-[#171112]/20 pb-2 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <span className="font-bold text-[#171112]">{cert.title}</span>
                        <span className="text-xs text-[#5d4649] block">{cert.issuer}</span>
                      </div>
                      <span className="text-xs font-semibold text-[#821f2d] tabular-nums">
                        {cert.year}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
