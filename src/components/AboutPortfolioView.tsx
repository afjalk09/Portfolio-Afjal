import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  FOCUS_PILLARS,
  PORTFOLIO_CASES,
  PORTFOLIO_HIGHLIGHTS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profile';
import { StackScene3D } from './StackScene3D';

interface AboutPortfolioViewProps {
  onBackToStudio: () => void;
  onOpenProjectInLaptop: (caseIndex: number) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const AboutPortfolioView: React.FC<AboutPortfolioViewProps> = ({
  onBackToStudio,
  onOpenProjectInLaptop,
  onOpenResume,
  onOpenContact,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [show3D, setShow3D] = useState(true);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="fixed inset-0 z-40 bg-[#faf4ee] text-[#171112] overflow-y-auto cream-scroll"
      role="region"
      aria-label="About Afjal Khan and Full Portfolio"
    >
      {/* Top sticky editorial masthead */}
      <header className="sticky top-0 z-20 bg-[#3a0a14] text-[#faf4ee] border-b border-[#f0d6c6]/20 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToStudio}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#f0d6c6] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to 3D Studio</span>
        </button>

        <nav
          className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-wide text-[#f0d6c6]/85"
          aria-label="Portfolio sections"
        >
          <button
            type="button"
            onClick={() => scrollToSection('about-summary')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about-stack')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Tech Stack
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about-experience')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about-projects')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about-education')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Education
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-3 py-1.5 bg-white/12 hover:bg-white/20 text-white text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer"
          >
            Resume PDF
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="px-3 py-1.5 bg-[#f0d6c6] hover:bg-white text-[#3a0a14] text-xs font-bold rounded transition-colors whitespace-nowrap cursor-pointer"
          >
            Contact
          </button>
        </div>
      </header>

      {/* Main editorial container */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14 space-y-16">
        {/* 01. About & Summary Hero Split */}
        <section
          id="about-summary"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#821f2d] tracking-wide">
                <span>About &amp; Summary</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span>2023 – 2027</span>
              </div>

              <h1 className="font-['Anton'] text-[clamp(3rem,6vw,5.25rem)] leading-[0.94] tracking-tight text-[#3a0a14] mt-3">
                {PROFILE.fullName.toUpperCase()}
              </h1>

              <p className="font-['Caveat_Brush'] text-2xl sm:text-3xl text-[#821f2d] mt-1">
                ai engineer &amp; full-stack developer
              </p>

              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.68] text-[#2a1d20] max-w-2xl">
                {ABOUT_PARAGRAPHS.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE.aiResumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#3a0a14] hover:bg-[#821f2d] text-white text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>AI Engineer PDF</span>
              </a>
              <a
                href={PROFILE.fullStackResumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#ead3c1] hover:bg-[#dfc1aa] text-[#3a0a14] text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Full Stack PDF</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#171112]/20 hover:border-[#821f2d] text-[#171112] text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#171112]/20 hover:border-[#821f2d] text-[#171112] text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Editorial punched profile card */}
          <div className="lg:col-span-4 bg-white border border-[#171112]/10 rounded-md p-6 relative flex flex-col justify-between shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#821f2d]">
                  Profile Card
                </div>
                <h2 className="font-['Anton'] text-3xl text-[#171112] mt-1 leading-none">
                  ENGINEER
                </h2>
              </div>
              <span className="text-xs font-bold text-[#3a0a14] tabular-nums">2026</span>
            </div>

            <div className="my-5 flex justify-center">
              <img
                src={PROFILE.photoUrl}
                alt="Afjal Khan portrait"
                className="w-40 h-44 rounded-md object-cover object-top border border-[#171112]/12 shadow-sm"
                draggable={false}
              />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between gap-2 pb-1.5 border-b border-dotted border-[#171112]/30">
                <span className="text-[#5d4649] font-semibold">Degree</span>
                <span className="font-bold text-[#171112]">B.Tech. Comp. Eng.</span>
              </div>
              <div className="flex justify-between gap-2 pb-1.5 border-b border-dotted border-[#171112]/30">
                <span className="text-[#5d4649] font-semibold">College</span>
                <span className="font-bold text-[#171112] text-right">SJCEM, Mumbai</span>
              </div>
              <div className="flex justify-between gap-2 pb-1.5 border-b border-dotted border-[#171112]/30">
                <span className="text-[#5d4649] font-semibold">CGPA</span>
                <span className="font-bold text-[#821f2d] tabular-nums">9.5 / 10</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5d4649] font-semibold">Email</span>
                <span className="font-bold text-[#171112] truncate">{PROFILE.email}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Full-width Highlights Row (strictly grounded resume facts) */}
        <section
          aria-label="Key highlights"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-[#171112]/15 py-6"
        >
          {PORTFOLIO_HIGHLIGHTS.map((h) => (
            <div key={h.label} className="text-center md:text-left">
              <div className="font-['Anton'] text-3xl sm:text-4xl text-[#3a0a14] tabular-nums leading-none">
                {h.value}
              </div>
              <div className="text-xs font-semibold text-[#5d4649] mt-1.5">{h.label}</div>
            </div>
          ))}
        </section>

        {/* What I Build — 3 Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FOCUS_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="pb-5 border-b border-dotted border-[#171112]/30 md:border-b-0 md:border-r md:pr-6 md:last:border-r-0 md:last:pr-0"
            >
              <div className="text-xs font-bold text-[#821f2d] tabular-nums">
                {pillar.index}.
              </div>
              <h3 className="text-lg font-bold text-[#171112] mt-1">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-[#3a282c] mt-2">{pillar.body}</p>
            </article>
          ))}
        </section>

        {/* 02. Tech Stack & Interactive 3D Topology */}
        <section id="about-stack" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#171112]/15 pb-4">
            <div>
              <p className="text-xs font-semibold text-[#821f2d]">01. Capabilities</p>
              <h2 className="font-['Anton'] text-4xl text-[#3a0a14] tracking-tight leading-none mt-1">
                TECH STACK
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShow3D((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#3a0a14] hover:bg-[#821f2d] text-white text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{show3D ? 'Hide 3D Topology' : 'Show 3D Topology'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className={`${show3D ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-5`}>
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="pb-4 border-b border-dotted border-[#171112]/25 last:border-b-0"
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#821f2d]">
                    {group.label}
                  </h3>
                  <p className="text-[15px] font-medium text-[#171112] mt-1.5 leading-relaxed">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>

            {show3D && (
              <div className="lg:col-span-6 h-[380px] rounded-md overflow-hidden border border-[#3a0a14]/20 shadow-sm">
                <StackScene3D compact />
              </div>
            )}
          </div>
        </section>

        {/* 03. Experience & Research */}
        <section id="about-experience" className="scroll-mt-24 space-y-6">
          <div className="border-b border-[#171112]/15 pb-4">
            <p className="text-xs font-semibold text-[#821f2d]">02. Background</p>
            <h2 className="font-['Anton'] text-4xl text-[#3a0a14] tracking-tight leading-none mt-1">
              EXPERIENCE &amp; RESEARCH
            </h2>
          </div>

          <div className="space-y-6">
            {EXPERIENCE.map((exp) => (
              <article
                key={exp.role + exp.org}
                className="pb-6 border-b border-dotted border-[#171112]/30 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="text-xl font-bold text-[#171112]">{exp.role}</h3>
                    <p className="text-sm font-semibold text-[#821f2d] mt-0.5">
                      {exp.org} · <span className="text-[#5d4649]">{exp.accent}</span>
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#3a0a14] tabular-nums whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 text-[15px] text-[#2e2022] list-disc pl-5 max-w-4xl">
                  {exp.bullets.map((b) => (
                    <li key={b} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 04. Complete Portfolio Projects Grid */}
        <section id="about-projects" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#171112]/15 pb-4">
            <div>
              <p className="text-xs font-semibold text-[#821f2d]">03. Selected Work</p>
              <h2 className="font-['Anton'] text-4xl text-[#3a0a14] tracking-tight leading-none mt-1">
                ALL PROJECTS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenProjectInLaptop(0)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3a0a14] hover:text-[#821f2d] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              <span>Launch 3D Laptop Showcase</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PORTFOLIO_CASES.map((proj, idx) => {
              const is3D = proj.id === 'stack-3d';
              return (
                <article
                  key={proj.id}
                  className={`rounded-md p-6 flex flex-col justify-between gap-4 border ${
                    is3D
                      ? 'bg-[#2a0b12] text-[#faf4ee] border-[#3a0a14]'
                      : 'bg-white text-[#171112] border-[#171112]/12'
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between gap-2 text-xs font-semibold tabular-nums ${
                        is3D ? 'text-[#e6b89c]' : 'text-[#821f2d]'
                      }`}
                    >
                      <span>
                        {String(idx + 1).padStart(2, '0')} · {proj.ticketRows[0]}
                      </span>
                      <span className={is3D ? 'text-[#f0d6c6]/70' : 'text-[#5d4649]'}>
                        {proj.ticketRows[2]}
                      </span>
                    </div>
                    <h3
                      className={`font-['Anton'] text-3xl mt-2 leading-none ${
                        is3D ? 'text-white' : 'text-[#171112]'
                      }`}
                    >
                      {proj.ticketTitle}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mt-3 ${
                        is3D ? 'text-[#f0d6c6]/90' : 'text-[#322326]'
                      }`}
                    >
                      {proj.description.replace(/^—\s*/, '')}
                    </p>
                    <p
                      className={`text-xs font-semibold mt-3 pt-3 border-t border-dotted ${
                        is3D
                          ? 'text-[#e6b89c]/85 border-[#f0d6c6]/20'
                          : 'text-[#5d4649] border-[#171112]/20'
                      }`}
                    >
                      {proj.tech.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenProjectInLaptop(idx)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        is3D
                          ? 'bg-[#f0d6c6] hover:bg-white text-[#3a0a14]'
                          : 'bg-[#3a0a14] hover:bg-[#821f2d] text-white'
                      }`}
                    >
                      <span>{is3D ? 'Launch 3D View' : 'Open in 3D Laptop'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={proj.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                        is3D
                          ? 'border-[#f0d6c6]/30 hover:border-white text-[#faf4ee]'
                          : 'border-[#171112]/20 hover:border-[#821f2d] text-[#171112]'
                      }`}
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 05. Education & Certifications */}
        <section
          id="about-education"
          className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div>
            <div className="flex items-center gap-2 border-b border-[#171112]/15 pb-3 mb-4">
              <GraduationCap className="w-5 h-5 text-[#821f2d]" />
              <h2 className="font-['Anton'] text-3xl text-[#3a0a14] leading-none">
                EDUCATION
              </h2>
            </div>
            <div className="bg-white border border-[#171112]/12 rounded-md p-6">
              <h3 className="font-bold text-lg text-[#171112] leading-snug">
                {EDUCATION.school}
              </h3>
              <p className="text-sm font-semibold text-[#821f2d] mt-1.5">
                {EDUCATION.degree} · CGPA {EDUCATION.cgpa}
              </p>
              <p className="text-xs font-bold text-[#5d4649] mt-1 tabular-nums">
                {EDUCATION.period}
              </p>
              <div className="mt-4 pt-3 border-t border-dotted border-[#171112]/25 text-xs sm:text-sm text-[#322326] leading-relaxed">
                <b className="text-[#171112]">Coursework:</b>{' '}
                {EDUCATION.coursework.join(' · ')}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 border-b border-[#171112]/15 pb-3 mb-4">
              <Award className="w-5 h-5 text-[#821f2d]" />
              <h2 className="font-['Anton'] text-3xl text-[#3a0a14] leading-none">
                CERTIFICATIONS &amp; COURSES
              </h2>
            </div>
            <div className="bg-white border border-[#171112]/12 rounded-md p-6 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-baseline justify-between gap-3 pb-3 border-b border-dotted border-[#171112]/20 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="font-bold text-sm sm:text-[15px] text-[#171112]">
                      {cert.title}
                    </div>
                    <div className="text-xs text-[#5d4649] mt-0.5">{cert.issuer}</div>
                  </div>
                  <span className="text-xs font-bold text-[#821f2d] tabular-nums shrink-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Footer Band */}
        <footer className="bg-[#3a0a14] text-[#faf4ee] rounded-md p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-['Anton'] text-3xl sm:text-4xl leading-none tracking-wide">
              LET&apos;S BUILD SOMETHING USEFUL
            </h2>
            <p className="text-sm text-[#f0d6c6]/85 mt-2 max-w-xl">
              Open to AI Engineering, Full-Stack Development internships, research collaborations, and product engineering roles.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[#f0d6c6] mt-4">
              <button
                type="button"
                onClick={() => void handleCopy('email', PROFILE.email)}
                className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PROFILE.email}</span>
                {copiedKey === 'email' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3 h-3 opacity-70" />
                )}
              </button>
              <button
                type="button"
                onClick={() => void handleCopy('phone', PROFILE.phone)}
                className="inline-flex items-center gap-1.5 hover:text-white cursor-pointer tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{PROFILE.phone}</span>
                {copiedKey === 'phone' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3 h-3 opacity-70" />
                )}
              </button>
              <span className="inline-flex items-center gap-1.5 text-[#f0d6c6]/85">
                <MapPin className="w-3.5 h-3.5" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackToStudio}
              className="px-4 py-2.5 bg-[#f0d6c6] hover:bg-white text-[#3a0a14] text-xs sm:text-sm font-bold rounded transition-colors cursor-pointer whitespace-nowrap"
            >
              Return to 3D Studio
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 bg-white/12 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap"
            >
              GitHub
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
};
