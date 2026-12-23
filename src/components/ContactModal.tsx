import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, MapPin, Phone, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#24060c]/88"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Afjal Khan"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-[#faf4ee] text-[#171112] rounded-md shadow-2xl overflow-hidden border border-[#f0d6c6]/40">
        <div className="px-6 py-5 bg-[#3a0a14] text-[#faf4ee] flex items-center justify-between">
          <div>
            <h2 className="font-['Anton'] text-3xl tracking-wide leading-none">GET IN TOUCH</h2>
            <p className="text-xs text-[#f0d6c6]/85 mt-1">
              AI Engineering · Full Stack Development · Internships &amp; Collaborations
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded bg-white/12 hover:bg-[#821f2d] text-white cursor-pointer transition-colors"
            aria-label="Close contact dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 py-3 border-b border-dotted border-[#171112]/25">
            <div className="flex items-center gap-3 min-w-0">
              <Mail className="w-4 h-4 text-[#821f2d] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5d4649]">
                  Email
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm font-bold text-[#171112] hover:underline truncate block"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyValue('email', PROFILE.email)}
              className="px-3 py-1.5 bg-[#ead3c1] hover:bg-[#dfbfa8] text-[#3a0a14] text-xs font-semibold rounded inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              aria-label="Copy email address"
            >
              {copiedKey === 'email' ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 py-3 border-b border-dotted border-[#171112]/25">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#821f2d] shrink-0" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5d4649]">
                  Phone
                </div>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-bold text-[#171112] hover:underline tabular-nums"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyValue('phone', PROFILE.phone)}
              className="px-3 py-1.5 bg-[#ead3c1] hover:bg-[#dfbfa8] text-[#3a0a14] text-xs font-semibold rounded inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              aria-label="Copy phone number"
            >
              {copiedKey === 'phone' ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 py-3 border-b border-dotted border-[#171112]/25">
            <MapPin className="w-4 h-4 text-[#821f2d] shrink-0" />
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#5d4649]">
                Location
              </div>
              <div className="text-sm font-bold text-[#171112]">{PROFILE.location}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3 bg-[#171112] hover:bg-[#3a0a14] text-white rounded text-sm font-semibold transition-colors"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3 bg-[#3a0a14] hover:bg-[#821f2d] text-white rounded text-sm font-semibold transition-colors"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#171112]/12">
            <a
              href={PROFILE.aiResumePdf}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-[#171112]/15 hover:border-[#821f2d] text-xs font-bold text-[#171112] rounded transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              AI Engineer Resume
            </a>
            <a
              href={PROFILE.fullStackResumePdf}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-[#171112]/15 hover:border-[#821f2d] text-xs font-bold text-[#171112] rounded transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Full Stack Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
