import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
} from '../data/translations';

export function ContactPage() {
  const { lang, t } = useApp();

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const briefInputRef = useRef<HTMLTextAreaElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<{ name?: string; brief?: string }>({});
  const [launchedUrl, setLaunchedUrl] = useState<{
    href: string;
    channel: 'whatsapp' | 'email';
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy if clipboard API is restricted
      const input = document.createElement('input');
      input.value = CONTACT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const toggleService = (index: number) => {
    setSelectedServices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const formatSummaryText = () => {
    const chosenLabels = selectedServices.map(
      (idx) => t.contact.serviceOptions[idx]
    );
    const servicesLine =
      chosenLabels.length > 0
        ? chosenLabels.join(', ')
        : lang === 'fr'
        ? 'À définir'
        : 'To be discussed';

    if (lang === 'fr') {
      return [
        'Bonjour 15Designs,',
        '',
        `Nom : ${name.trim()}`,
        company.trim() ? `Entreprise / Marque : ${company.trim()}` : null,
        `Services souhaités : ${servicesLine}`,
        '',
        'Brief du projet :',
        brief.trim(),
      ]
        .filter((line) => line !== null)
        .join('\n');
    }

    return [
      'Hello 15Designs,',
      '',
      `Name: ${name.trim()}`,
      company.trim() ? `Company / Brand: ${company.trim()}` : null,
      `Services Needed: ${servicesLine}`,
      '',
      'Project Brief:',
      brief.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleDispatch = (channel: 'whatsapp' | 'email') => {
    const nextErrors: { name?: string; brief?: string } = {};
    if (!name.trim()) {
      nextErrors.name = t.contact.errorName;
    }
    if (!brief.trim()) {
      nextErrors.brief = t.contact.errorBrief;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setLaunchedUrl(null);
      if (nextErrors.name) {
        nameInputRef.current?.focus();
      } else if (nextErrors.brief) {
        briefInputRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const body = formatSummaryText();

    const href =
      channel === 'whatsapp'
        ? buildWhatsAppUrl(body)
        : `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
            lang === 'fr'
              ? `Nouveau Brief Projet — ${company.trim() || name.trim()}`
              : `New Project Brief — ${company.trim() || name.trim()}`
          )}&body=${encodeURIComponent(body)}`;

    setLaunchedUrl({ href, channel });

    // Launch via anchor element without using window.open
    const link = document.createElement('a');
    link.href = href;
    if (channel === 'whatsapp') {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(t.whatsappDefaultMessage);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-[#E4E4E7] dark:border-[#222227] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#52525B] dark:text-[#FFF000]">
            {t.contact.eyebrow}
          </p>
          <h1 className="display-headline mt-3 max-w-3xl text-[clamp(2.25rem,5vw,4rem)] font-extrabold text-[#0E0E11] dark:text-white">
            {t.contact.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {t.contact.intro}
          </p>
        </div>
      </section>

      {/* Direct Channels + Static Project Intake Form */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Smart Direct Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Smart Direct WhatsApp Card */}
            <div className="flex flex-col justify-between rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#FFF000] text-[#0B0B0D]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-bold tabular-nums text-[#52525B] dark:text-[#A1A1AA]">
                    {lang === 'fr' ? 'FR · Pré-rempli' : 'EN · Pre-filled'}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-[#0E0E11] dark:text-white">
                  {t.contact.whatsappCardTitle}
                </h2>
                <p className="mt-1 font-display text-lg font-extrabold tabular-nums text-[#0E0E11] dark:text-[#FFF000]">
                  {WHATSAPP_DISPLAY}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t.contact.whatsappCardDesc}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors"
                >
                  <span>{t.contact.whatsappCardCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Direct Email Card with 1-Click Copy */}
            <div className="flex flex-col justify-between rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] text-[#0E0E11] dark:text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-5 font-display text-xl font-bold text-[#0E0E11] dark:text-white">
                  {t.contact.emailCardTitle}
                </h2>
                <p className="mt-1 font-display text-lg font-extrabold text-[#0E0E11] dark:text-white break-all">
                  {CONTACT_EMAIL}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {t.contact.emailCardDesc}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] px-5 py-3 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-white/30 transition-colors"
                >
                  <span>{t.contact.emailCardCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] px-5 py-3 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-[#FFF000]/60 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-600 dark:text-[#FFF000]"
                        aria-hidden="true"
                      />
                      <span>{t.contact.emailCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Static Project Intake Form */}
          <div className="mt-12 rounded-[6px] border border-[#E4E4E7] dark:border-[#222227] bg-white dark:bg-[#141417] p-6 sm:p-10">
            <div className="max-w-2xl">
              <h2 className="display-headline text-2xl sm:text-3xl font-extrabold text-[#0E0E11] dark:text-white">
                {t.contact.formHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {t.contact.formSubheading}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleDispatch('whatsapp');
              }}
              noValidate
              className="mt-8 space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="intake-name"
                    className="block text-xs font-semibold text-[#0E0E11] dark:text-white"
                  >
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    ref={nameInputRef}
                    id="intake-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'intake-name-error' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder={t.contact.namePlaceholder}
                    className="mt-2 block min-h-[48px] w-full rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] px-4 py-3 text-sm text-[#0E0E11] dark:text-white placeholder:text-[#52525B] dark:placeholder:text-[#A1A1AA] focus:border-[#0E0E11] dark:focus:border-[#FFF000] focus:outline-none focus:ring-2 focus:ring-[#FFF000]/40"
                  />
                  {errors.name && (
                    <p
                      id="intake-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Company / Brand */}
                <div>
                  <label
                    htmlFor="intake-company"
                    className="block text-xs font-semibold text-[#0E0E11] dark:text-white"
                  >
                    {t.contact.companyLabel}
                  </label>
                  <input
                    id="intake-company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.contact.companyPlaceholder}
                    className="mt-2 block min-h-[48px] w-full rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] px-4 py-3 text-sm text-[#0E0E11] dark:text-white placeholder:text-[#52525B] dark:placeholder:text-[#A1A1AA] focus:border-[#0E0E11] dark:focus:border-[#FFF000] focus:outline-none focus:ring-2 focus:ring-[#FFF000]/40"
                  />
                </div>
              </div>

              {/* Service Needed (Multi-select Checkboxes, 44px+ touch targets) */}
              <fieldset>
                <legend className="text-xs font-semibold text-[#0E0E11] dark:text-white">
                  {t.contact.servicesLabel}
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {t.contact.serviceOptions.map((serviceLabel, idx) => {
                    const checked = selectedServices.includes(idx);
                    return (
                      <label
                        key={serviceLabel}
                        className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-sm font-medium transition-colors ${
                          checked
                            ? 'border-[#0E0E11] dark:border-[#FFF000] bg-[#FFF000]/15 dark:bg-[#FFF000]/10 text-[#0E0E11] dark:text-white'
                            : 'border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(idx)}
                          className="h-4 w-4 shrink-0 accent-[#0B0B0D] dark:accent-[#FFF000] cursor-pointer"
                        />
                        <span>{serviceLabel}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Project Brief */}
              <div>
                <label
                  htmlFor="intake-brief"
                  className="block text-xs font-semibold text-[#0E0E11] dark:text-white"
                >
                  {t.contact.briefLabel} *
                </label>
                <textarea
                  ref={briefInputRef}
                  id="intake-brief"
                  rows={4}
                  required
                  aria-invalid={Boolean(errors.brief)}
                  aria-describedby={errors.brief ? 'intake-brief-error' : undefined}
                  value={brief}
                  onChange={(e) => {
                    setBrief(e.target.value);
                    if (errors.brief) {
                      setErrors((prev) => ({ ...prev, brief: undefined }));
                    }
                  }}
                  placeholder={t.contact.briefPlaceholder}
                  className="mt-2 block w-full rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] px-4 py-3 text-sm text-[#0E0E11] dark:text-white placeholder:text-[#52525B] dark:placeholder:text-[#A1A1AA] focus:border-[#0E0E11] dark:focus:border-[#FFF000] focus:outline-none focus:ring-2 focus:ring-[#FFF000]/40"
                />
                {errors.brief && (
                  <p
                    id="intake-brief-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                  >
                    {errors.brief}
                  </p>
                )}
              </div>

              {/* Dual Dispatch Buttons */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#FFF000] px-6 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFF000] dark:focus-visible:ring-offset-[#141417]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.sendWhatsapp}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDispatch('email')}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D] px-6 py-3 text-sm font-semibold text-[#0E0E11] dark:text-white hover:border-[#0E0E11]/40 dark:hover:border-white/30 active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.sendEmail}</span>
                </button>
              </div>

              {/* Confirmation & Direct Link Fallback */}
              {launchedUrl && (
                <div
                  role="status"
                  className="rounded-[4px] border border-[#E4E4E7] dark:border-[#FFF000]/40 bg-[#F8F8F6] dark:bg-[#0B0B0D] p-4 text-sm text-[#0E0E11] dark:text-white"
                >
                  <p>{t.contact.launchedFeedback}</p>
                  <a
                    href={launchedUrl.href}
                    target={
                      launchedUrl.channel === 'whatsapp' ? '_blank' : undefined
                    }
                    rel={
                      launchedUrl.channel === 'whatsapp'
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 text-[#0E0E11] dark:text-[#FFF000]"
                  >
                    <span>
                      {launchedUrl.channel === 'whatsapp'
                        ? t.contact.sendWhatsapp
                        : t.contact.sendEmail}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
