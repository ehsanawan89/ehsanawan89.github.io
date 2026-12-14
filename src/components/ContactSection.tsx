import { AlertCircle, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import { FormEvent, useRef, useState } from 'react';
import { PROFILE } from '../data/projects';
import {
  buildFormspreePayload,
  FORMSPREE_ENDPOINT,
  InquiryValidationErrors,
  parseFormspreeError,
  validateInquiryForm,
} from '../utils/portfolio';

const ENGAGEMENT_OPTIONS = [
  'WordPress Engineering Team Lead Role',
  'Senior WordPress & WooCommerce Contract',
  'Agency Delivery Partner / Technical Audit',
  'Custom Theme, Plugin, or API Integration',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [engagementType, setEngagementType] = useState(ENGAGEMENT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [gotcha, setGotcha] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    engagementType: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submittingRef.current || isSubmitting) {
      return;
    }

    const validation = validateInquiryForm({
      name,
      email,
      engagementType,
      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitError(null);
      return;
    }

    // Honeypot check: silently ignore automated bot submissions without calling Formspree.
    if (gotcha.trim().length > 0) {
      return;
    }

    setErrors({});
    setSubmitError(null);
    submittingRef.current = true;
    setIsSubmitting(true);

    const payload = buildFormspreePayload({
      name,
      email,
      engagementType,
      message,
      gotcha,
    });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const responseBody: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        setSubmitError(parseFormspreeError(response.status, responseBody));
        return;
      }

      setSubmittedSummary({
        name: payload.name,
        email: payload.email,
        engagementType: payload.engagementType,
      });

      // Clear all form fields only after Formspree confirms successful submission.
      setName('');
      setEmail('');
      setEngagementType(ENGAGEMENT_OPTIONS[0]);
      setMessage('');
      setGotcha('');
    } catch {
      setSubmitError(
        'Network error while sending your inquiry. Please check your connection and try again.'
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setEngagementType(ENGAGEMENT_OPTIONS[0]);
    setMessage('');
    setGotcha('');
    setErrors({});
    setSubmitError(null);
    setSubmittedSummary(null);
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F7F8F7] py-16 md:py-20 print:hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.04em] text-[#1E6B52]">
              Hiring &amp; Consulting Inquiries
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#111F1B] sm:text-4xl">
              Start a conversation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5A54] sm:text-base">
              Available for WordPress Engineering Team Lead positions, senior WooCommerce architecture engagements, and agency technical leadership across European, UK, and North American time zones.
            </p>

            <dl className="mt-8 space-y-5 border-t border-[#DCE2DE] pt-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#64736D]">Base Location</dt>
                <dd className="mt-1 flex items-center gap-2 font-medium text-[#111F1B]">
                  <MapPin className="h-4 w-4 text-[#1E6B52]" aria-hidden="true" />
                  <span>{PROFILE.location} (GMT+3 · EU/UK/US overlap)</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64736D]">Track Record</dt>
                <dd className="mt-1 font-medium text-[#111F1B]">
                  100+ WordPress &amp; WooCommerce builds · 6-developer team leadership
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64736D]">Documents</dt>
                <dd className="mt-1">
                  <a
                    href="#cover-letter"
                    className="font-semibold text-[#1E6B52] underline underline-offset-4 hover:text-[#111F1B]"
                  >
                    View &amp; download Cover Letter
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#DCE2DE] bg-white p-6 shadow-[0_1px_2px_rgba(17,31,27,0.04)] sm:p-8">
              {submittedSummary ? (
                <div className="py-6" role="status" aria-live="polite">
                  <div className="flex items-center gap-2.5 text-[#1E6B52]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <span className="text-sm font-semibold">Inquiry Sent</span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-medium text-[#111F1B]">
                    Thank you, {submittedSummary.name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5A54]">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#111F1B]">
                      {submittedSummary.engagementType}
                    </span>{' '}
                    has been delivered, and replies will be sent to{' '}
                    <span className="font-mono text-xs text-[#111F1B]">
                      {submittedSummary.email}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-lg border border-[#DCE2DE] px-4 py-2 text-xs font-semibold text-[#111F1B] transition-colors hover:bg-[#F2F5F3]"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form
                  action={FORMSPREE_ENDPOINT}
                  method="POST"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="inquiry-gotcha">Leave this field empty</label>
                    <input
                      id="inquiry-gotcha"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={gotcha}
                      onChange={(e) => setGotcha(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#111F1B]"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        disabled={isSubmitting}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                        placeholder="Jane Doe"
                        className="mt-1.5 w-full rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#111F1B] placeholder:text-[#64736D] transition-colors focus:border-[#1E6B52] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                      />
                      {errors.name && (
                        <p
                          id="inquiry-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#B42318]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-[#111F1B]"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        disabled={isSubmitting}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                        placeholder="jane@company.com"
                        className="mt-1.5 w-full rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#111F1B] placeholder:text-[#64736D] transition-colors focus:border-[#1E6B52] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                      />
                      {errors.email && (
                        <p
                          id="inquiry-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[#B42318]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-xs font-semibold text-[#111F1B]"
                    >
                      Engagement Focus
                    </label>
                    <select
                      id="inquiry-type"
                      name="engagementType"
                      disabled={isSubmitting}
                      value={engagementType}
                      onChange={(e) => setEngagementType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#111F1B] transition-colors focus:border-[#1E6B52] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {ENGAGEMENT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-[#111F1B]"
                    >
                      Role or Project Brief
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      disabled={isSubmitting}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                      placeholder="Share details on your WordPress stack, team size, or delivery timeline..."
                      className="mt-1.5 w-full rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] px-3.5 py-2.5 text-sm text-[#111F1B] placeholder:text-[#64736D] transition-colors focus:border-[#1E6B52] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-70"
                    />
                    {errors.message && (
                      <p
                        id="inquiry-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[#FECDCA] bg-[#FEF3F2] px-3.5 py-2.5 text-xs font-medium text-[#B42318]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#111F1B] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1E6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting && (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      )}
                      <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
