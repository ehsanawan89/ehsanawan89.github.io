import { Check, Copy, Printer } from 'lucide-react';
import { useState } from 'react';
import { COVER_LETTERS, CoverLetterVariant } from '../data/projects';
import { formatCoverLetterText } from '../utils/portfolio';

const LETTER_DATE = 'December 2026';

export function CoverLetterSection() {
  const [variantId, setVariantId] = useState<CoverLetterVariant['id']>('team-lead');
  const [copied, setCopied] = useState(false);

  const activeLetter = COVER_LETTERS[variantId];

  const handleCopy = async () => {
    const formatted = formatCoverLetterText(activeLetter, LETTER_DATE);
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="cover-letter"
      className="scroll-mt-20 border-b border-[#DCE2DE] bg-[#F7F8F7] py-16 md:py-20 print:border-0 print:bg-white print:py-0"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl print:hidden">
          <p className="text-xs font-medium tracking-[0.04em] text-[#1E6B52]">
            Executive Introduction
          </p>
          <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#111F1B] sm:text-4xl">
            Cover Letter
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5A54] sm:text-base">
            Tailored summary of Ehsan Bashir’s WordPress engineering depth, WooCommerce delivery, and six-developer team leadership.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div
            role="group"
            aria-label="Cover letter focus"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#DCE2DE] bg-[#EEF2EF] p-1"
          >
            {(Object.keys(COVER_LETTERS) as Array<CoverLetterVariant['id']>).map((id) => {
              const item = COVER_LETTERS[id];
              const isSelected = variantId === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setVariantId(id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52] ${
                    isSelected
                      ? 'bg-white text-[#111F1B] shadow-xs'
                      : 'text-[#4B5A54] hover:text-[#111F1B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-[#DCE2DE] bg-white px-4 py-2 text-xs font-semibold text-[#111F1B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1E6B52] hover:text-[#1E6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1E6B52]" aria-hidden="true" />
                  Copied to clipboard
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy letter
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-[#111F1B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
          </div>
        </div>

        {/* Letter Sheet */}
        <article
          aria-label="Cover letter document"
          className="mt-8 rounded-xl border border-[#DCE2DE] bg-white p-8 shadow-[0_1px_2px_rgba(17,31,27,0.04)] sm:p-12 print:mt-0 print:border-0 print:p-0 print:shadow-none"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8ECEA] pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-medium tracking-tight text-[#111F1B]">
                {activeLetter.signatureName}
              </h3>
              <p className="mt-1 text-sm text-[#4B5A54]">
                {activeLetter.signatureTitle} · {activeLetter.signatureLocation}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-mono text-xs text-[#4B5A54]">{LETTER_DATE}</p>
              <p className="mt-1 text-xs font-medium text-[#1E6B52]">
                14+ Years Experience · 100+ Sites Delivered
              </p>
            </div>
          </div>

          <div className="mt-8 max-w-[70ch]">
            <p className="text-sm font-semibold text-[#111F1B]">{activeLetter.subjectLine}</p>
            <p className="mt-6 text-[15.5px] leading-[1.7] text-[#111F1B]">
              {activeLetter.salutation}
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#283631]">
              {activeLetter.opening}
            </p>
            {activeLetter.bodyParagraphs.map((paragraph, idx) => (
              <p key={idx} className="mt-4 text-[15.5px] leading-[1.7] text-[#283631]">
                {paragraph}
              </p>
            ))}
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#283631]">
              {activeLetter.closing}
            </p>

            <div className="mt-8 border-t border-[#E8ECEA] pt-6">
              <p className="text-sm text-[#4B5A54]">Sincerely,</p>
              <p className="font-display mt-2 text-xl font-medium text-[#111F1B]">
                {activeLetter.signatureName}
              </p>
              <p className="mt-0.5 text-xs text-[#4B5A54]">
                {activeLetter.signatureTitle} · {activeLetter.signatureLocation}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
