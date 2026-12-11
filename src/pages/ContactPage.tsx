import React, { useRef, useState } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageMeta } from '../components/PageMeta';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'ce283680-1628-4802-90e5-e3658bbdbcbb';
const WEB3FORMS_SUBJECT = 'New High-Ticket Project Brief — 15Designs.pro';
const DIRECT_EMAIL = 'info@15designs.pro';

/** Strip HTML angle brackets from inputs before transmission to prevent XSS injection. */
function sanitizeInput(value: string): string {
  return value.replace(/[<>]/g, '').trim();
}

export function ContactPage() {
  const { t, lang } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('');
  const [investment, setInvestment] = useState('');
  const [objectives, setObjectives] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const lastSubmitAtRef = useRef<number>(0);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!sanitizeInput(fullName)) {
      nextErrors.fullName = t.contact.validation.requiredName;
    }
    if (!sanitizeInput(organisation)) {
      nextErrors.organisation = t.contact.validation.requiredOrg;
    }
    const cleanEmail = sanitizeInput(email);
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = t.contact.validation.invalidEmail;
    }
    if (!sanitizeInput(objectives)) {
      nextErrors.objectives = t.contact.validation.requiredObjectives;
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const now = Date.now();
    if (isSubmitting || now - lastSubmitAtRef.current < 10000) {
      return;
    }

    if (botcheck) {
      setIsSubmitted(true);
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    lastSubmitAtRef.current = now;

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: WEB3FORMS_SUBJECT,
      botcheck: false,
      from_name: sanitizeInput(fullName),
      name: sanitizeInput(fullName),
      organisation: sanitizeInput(organisation),
      email: sanitizeInput(email),
      primary_scope: sanitizeInput(
        scope || t.contact.fields.scopeOptions[0]
      ),
      investment_tier: sanitizeInput(
        investment || t.contact.fields.investmentOptions[0]
      ),
      message: sanitizeInput(objectives),
      language: lang.toUpperCase(),
    };

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result?.success) {
        setIsSubmitted(true);
        setFullName('');
        setOrganisation('');
        setEmail('');
        setScope('');
        setInvestment('');
        setObjectives('');
      } else {
        setSubmitError(t.contact.validation.genericError);
        lastSubmitAtRef.current = 0;
      }
    } catch {
      setSubmitError(t.contact.validation.genericError);
      lastSubmitAtRef.current = 0;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageMeta
        title={t.meta.contact.title}
        description={t.meta.contact.description}
        path="/contact"
      />

      <section className="bg-[#FFFFFF] py-14 text-[#0A0A0A] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
          {/* Clean 2-Column Editorial Split */}
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Consultation Details */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2px] w-6 shrink-0 bg-[#FFF000]"
                  />
                  <p className="editorial-kicker text-[#525252]">
                    {t.contact.kicker}
                  </p>
                </div>

                <h1 className="editorial-display mt-5 text-[clamp(2.25rem,4.6vw,3.85rem)] text-[#0A0A0A]">
                  {t.contact.headline}
                </h1>

                <p className="mt-5 max-w-md text-base leading-[1.7] text-[#3F3F46]">
                  {t.contact.subtext}
                </p>

                {/* Structured Direct Desk Table */}
                <dl className="mt-10 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                  <div className="py-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                      {t.contact.directDetails.emailLabel}
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${DIRECT_EMAIL}`}
                        className="text-base font-extrabold text-[#0A0A0A] underline decoration-[#FFF000] decoration-2 underline-offset-4 transition-colors hover:text-[#404040]"
                      >
                        {DIRECT_EMAIL}
                      </a>
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                      {t.contact.directDetails.webLabel}
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href="https://www.15designs.pro"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#0A0A0A] hover:underline"
                      >
                        www.15designs.pro
                      </a>
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                      {t.contact.directDetails.languagesLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#0A0A0A]">
                      {t.contact.directDetails.languagesValue}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                      {t.contact.directDetails.responseLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#0A0A0A]">
                      {t.contact.directDetails.responseValue}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Column: Web3Forms Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              {isSubmitted ? (
                <div
                  role="status"
                  className="border border-[#0A0A0A] bg-[#0A0A0A] p-7 text-[#FFFFFF] sm:p-10"
                >
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FFF000]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.success.kicker}</span>
                  </div>

                  <h2 className="mt-4 text-2xl sm:text-[1.75rem] font-extrabold leading-snug tracking-[-0.025em] text-[#FFFFFF]">
                    {t.contact.success.headline}
                  </h2>

                  <p className="mt-4 text-[0.9375rem] leading-[1.65] text-[#A3A3A3]">
                    {t.contact.success.body}
                  </p>

                  <div className="mt-7 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm">
                      <span className="text-[#8A8A8A]">
                        {t.contact.success.fallbackPrompt}{' '}
                      </span>
                      <a
                        href={`mailto:${DIRECT_EMAIL}`}
                        className="font-bold text-[#FFF000] underline underline-offset-4 hover:text-[#FFFFFF]"
                      >
                        {DIRECT_EMAIL}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        lastSubmitAtRef.current = 0;
                      }}
                      className="inline-flex min-h-[42px] items-center justify-center border border-white/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:border-[#FFF000] hover:text-[#FFF000] cursor-pointer whitespace-nowrap"
                    >
                      {t.contact.success.submitAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-[#E5E5E5] bg-[#F5F5F3] p-6 sm:p-10 space-y-6"
                >
                  {/* Hidden Anti-Spam Honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    className="hidden"
                    style={{ display: 'none' }}
                  />

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* 1. Full Name */}
                    <div>
                      <label
                        htmlFor="contact-fullname"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]"
                      >
                        {t.contact.fields.fullName} *
                      </label>
                      <input
                        id="contact-fullname"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: '' }));
                          }
                        }}
                        placeholder={t.contact.fields.fullNamePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-2 block min-h-[48px] w-full border border-[#D4D4D4] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-700"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* 3. Work Email Address */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]"
                      >
                        {t.contact.fields.email} *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: '' }));
                          }
                        }}
                        placeholder={t.contact.fields.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 block min-h-[48px] w-full border border-[#D4D4D4] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-red-700"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 2. Organisation & Current Website URL */}
                  <div>
                    <label
                      htmlFor="contact-organisation"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]"
                    >
                      {t.contact.fields.organisation} *
                    </label>
                    <input
                      id="contact-organisation"
                      name="organisation"
                      type="text"
                      required
                      autoComplete="organization"
                      value={organisation}
                      onChange={(e) => {
                        setOrganisation(e.target.value);
                        if (errors.organisation) {
                          setErrors((prev) => ({ ...prev, organisation: '' }));
                        }
                      }}
                      placeholder={t.contact.fields.organisationPlaceholder}
                      aria-invalid={Boolean(errors.organisation)}
                      className="mt-2 block min-h-[48px] w-full border border-[#D4D4D4] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                    />
                    {errors.organisation && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-red-700"
                      >
                        {errors.organisation}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* 4. Primary Scope */}
                    <div>
                      <label
                        htmlFor="contact-scope"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]"
                      >
                        {t.contact.fields.scope}
                      </label>
                      <select
                        id="contact-scope"
                        name="primary_scope"
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        className="mt-2 block min-h-[48px] w-full border border-[#D4D4D4] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      >
                        <option value="">
                          {t.contact.fields.scopePlaceholder}
                        </option>
                        {t.contact.fields.scopeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* 5. Estimated Investment Tier */}
                    <div>
                      <label
                        htmlFor="contact-investment"
                        className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]"
                      >
                        {t.contact.fields.investment}
                      </label>
                      <select
                        id="contact-investment"
                        name="investment_tier"
                        value={investment}
                        onChange={(e) => setInvestment(e.target.value)}
                        className="mt-2 block min-h-[48px] w-full border border-[#D4D4D4] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                      >
                        <option value="">
                          {t.contact.fields.investmentPlaceholder}
                        </option>
                        {t.contact.fields.investmentOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* 6. Commercial Objectives & Timeline */}
                  <div>
                    <label
                      htmlFor="contact-objectives"
                      className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]"
                    >
                      {t.contact.fields.objectives} *
                    </label>
                    <textarea
                      id="contact-objectives"
                      name="message"
                      rows={5}
                      required
                      value={objectives}
                      onChange={(e) => {
                        setObjectives(e.target.value);
                        if (errors.objectives) {
                          setErrors((prev) => ({ ...prev, objectives: '' }));
                        }
                      }}
                      placeholder={t.contact.fields.objectivesPlaceholder}
                      aria-invalid={Boolean(errors.objectives)}
                      className="mt-2 block w-full border border-[#D4D4D4] bg-[#FFFFFF] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#8A8A8A] transition-colors focus:border-[#0A0A0A] focus:outline-none"
                    />
                    {errors.objectives && (
                      <p
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-red-700"
                      >
                        {errors.objectives}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="border border-red-600 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-900"
                    >
                      {submitError}{' '}
                      <a
                        href={`mailto:${DIRECT_EMAIL}`}
                        className="font-bold underline underline-offset-4"
                      >
                        {DIRECT_EMAIL}
                      </a>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#0A0A0A] px-8 py-3.5 text-xs font-black uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFF000] hover:text-[#0A0A0A] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{t.contact.submittingLabel}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.contact.submitLabel}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
