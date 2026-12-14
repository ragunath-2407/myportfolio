import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import {
  buildMailtoUri,
  type ContactFormErrors,
  type ContactFormInput,
  validateContactForm,
} from '../utils/portfolioLogic';

export function ContactPage() {
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<ContactFormInput | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleFieldChange = (field: keyof ContactFormInput, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setPreparedMailto(null);
      setSubmittedSummary(null);
      return;
    }

    setErrors({});
    const mailtoHref = buildMailtoUri(PROFILE_DATA.email, validation.sanitized);
    setPreparedMailto(mailtoHref);
    setSubmittedSummary(validation.sanitized);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPreparedMessage = async () => {
    if (!submittedSummary) return;
    const text = `To: ${PROFILE_DATA.email}\nSubject: ${submittedSummary.subject}\nFrom: ${submittedSummary.name} (${submittedSummary.email})\n\n${submittedSummary.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  };

  return (
    <section aria-labelledby="contact-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">Get in Touch</p>
        <h1
          id="contact-heading"
          className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Contact Me
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Open to Embedded Systems &amp; IoT internships, hardware engineering collaborations, and
          technical discussions.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Send a Message</h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            All fields are validated before preparing an email draft addressed to{' '}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {PROFILE_DATA.email}
            </span>
            .
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Name <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={formState.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your full name"
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Email <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={formState.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Subject <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formState.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Internship opportunity or project inquiry"
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
              />
              {errors.subject && (
                <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-800 dark:text-slate-200"
              >
                Message <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formState.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Write your message here..."
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
              />
              {errors.message && (
                <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0F2447] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Validate &amp; Prepare Email
            </button>
          </form>

          {preparedMailto && submittedSummary && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100"
            >
              <p className="text-sm font-bold">Message validated and ready to send</p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-900 dark:text-emerald-200">
                This portfolio does not run a live mail relay server, so your message has not been
                auto-transmitted. Open it in your email application or copy the formatted details
                below to send directly to {PROFILE_DATA.email}.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={preparedMailto}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPreparedMessage}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-100 dark:hover:bg-slate-800"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Formatted Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <address className="not-italic rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Direct Channels</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Connect via email or professional profiles.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Mail className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                    <span>Email</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="mt-2 block break-all text-sm font-semibold text-slate-900 hover:text-blue-700 dark:text-white dark:hover:text-blue-400"
                >
                  {PROFILE_DATA.email}
                </a>
              </div>

              <a
                href={PROFILE_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-blue-600 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-blue-500"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">LinkedIn</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      linkedin.com/in/ragunath-m-601a0b3aa
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-blue-600 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-blue-500"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-slate-800 dark:text-slate-200" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">GitHub</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      github.com/ragunath-2407
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </address>

          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
              aria-hidden="true"
            />
            <p>
              For privacy, a personal phone number is intentionally omitted. Please reach out using
              this validated contact form, email, or LinkedIn.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
