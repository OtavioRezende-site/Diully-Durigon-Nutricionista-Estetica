import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { BrandIcon } from './BrandIcon';
import { useDemoNotice } from './DemoNoticeContext';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

interface PreContatoProps {
  preselectedPlanName?: string;
  preselectedModality?: string;
}

export function PreContato({
  preselectedPlanName,
  preselectedModality,
}: PreContatoProps) {
  const { preContact } = siteConfig.content;
  const { contact, settings } = siteConfig;
  const { notifyDemo } = useDemoNotice();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [objective, setObjective] = useState(preContact.objectives[0] ?? '');
  const [modality, setModality] = useState(preContact.modalityOptions[0] ?? '');
  const [period, setPeriod] = useState(preContact.periodOptions[0] ?? '');
  const [planInterest, setPlanInterest] = useState(preselectedPlanName || '');
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedPlanName) {
      setPlanInterest(preselectedPlanName);
    }
  }, [preselectedPlanName]);

  useEffect(() => {
    if (preselectedModality) {
      const matched = preContact.modalityOptions.find(
        (opt) => opt.toLowerCase() === preselectedModality.toLowerCase()
      );
      if (matched) {
        setModality(matched);
      }
    }
  }, [preselectedModality, preContact.modalityOptions]);

  const organizedMessage = [
    `Olá, ${siteConfig.professional.shortName}! Gostaria de consultar disponibilidade para agendamento.`,
    name.trim() ? `Nome: ${name.trim()}` : '',
    objective ? `Objetivo do contato: ${objective}` : '',
    modality ? `Preferência de atendimento: ${modality}` : '',
    period ? `Melhor período para contato: ${period}` : '',
    planInterest ? `${preContact.labels.planPrefix}: ${planInterest}` : '',
    notes.trim() ? `Observações: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const liveWhatsappHref =
    !settings.demoMode && contact.whatsapp.number
      ? buildWhatsAppUrl(contact.whatsapp.number, organizedMessage)
      : '';

  const handleCopyPreview = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(organizedMessage);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      setCopied(false);
    }
  };

  const progressPercent = step <= 3 ? (step / 3) * 100 : 100;

  return (
    <section
      id="pre-contato"
      className="relative bg-forest text-canvas py-32 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 fade-seam-to-forest"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium tracking-[0.05em] text-sand mb-3">
              {preContact.eyebrow}
            </p>
            <h2 className="heading-h2 text-canvas mb-5">
              {preContact.title}
            </h2>
            <p className="body-editorial text-sage/85 mb-8 max-w-[44ch]">
              {preContact.subtitle}
            </p>

            <div className="pt-7 border-t border-canvas/15 space-y-3 text-sm text-sage/82">
              <p>
                <span className="text-sand">Atendimento:</span>{' '}
                {contact.hours}
              </p>
              <p>
                <span className="text-sand">WhatsApp:</span>{' '}
                {contact.whatsapp.display}
              </p>
              <p>
                <span className="text-sand">E-mail:</span>{' '}
                <a
                  href={contact.email.mailto}
                  className="underline decoration-sand/50 underline-offset-4 hover:text-canvas transition-colors"
                >
                  {contact.email.address}
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 bg-canvas text-ink p-7 sm:p-9 md:p-10 rounded-sm">
            <div className="mb-8">
              <div className="flex items-center justify-between gap-4 text-xs font-medium text-forest mb-2.5">
                <span className="tabular-nums">
                  {step <= 3 ? `Etapa ${step} de 3` : 'Mensagem organizada'}
                </span>
                {planInterest && (
                  <span className="text-ink/70 truncate max-w-[240px]">
                    {preContact.labels.planPrefix}: {planInterest}
                  </span>
                )}
              </div>
              <div className="h-1 w-full bg-forest/12 rounded-full overflow-hidden">
                <div
                  className="h-full bg-forest transition-[width] duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="pre-step-1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                >
                  <h3 className="heading-h3 text-forest mb-5">
                    {preContact.stepTitles[0]}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {preContact.objectives.map((item) => {
                      const active = objective === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setObjective(item)}
                          className={`p-4 text-left text-sm font-medium rounded-sm border transition-colors duration-200 flex items-center justify-between gap-3 ${
                            active
                              ? 'bg-forest text-canvas border-forest'
                              : 'bg-transparent text-ink border-forest/20 hover:border-forest'
                          }`}
                        >
                          <span>{item}</span>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{preContact.labels.next}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="pre-step-2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                >
                  <h3 className="heading-h3 text-forest mb-5">
                    {preContact.stepTitles[1]}
                  </h3>

                  <div className="space-y-3 mb-8">
                    {preContact.modalityOptions.map((option) => {
                      const active = modality === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setModality(option)}
                          className={`w-full p-4 text-left text-sm font-medium rounded-sm border transition-colors duration-200 flex items-center justify-between gap-3 ${
                            active
                              ? 'bg-forest text-canvas border-forest'
                              : 'bg-transparent text-ink border-forest/20 hover:border-forest'
                          }`}
                        >
                          <span>{option}</span>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-forest border border-forest/25 hover:bg-sage rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{preContact.labels.back}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{preContact.labels.next}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="pre-step-3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                >
                  <h3 className="heading-h3 text-forest mb-5">
                    {preContact.stepTitles[2]}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {preContact.periodOptions.map((option) => {
                      const active = period === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPeriod(option)}
                          className={`p-3.5 text-center text-sm font-medium rounded-sm border transition-colors duration-200 ${
                            active
                              ? 'bg-forest text-canvas border-forest'
                              : 'bg-transparent text-ink border-forest/20 hover:border-forest'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-4 mb-8">
                    <div>
                      <label
                        htmlFor="pre-contact-name"
                        className="block text-sm font-medium text-forest mb-1.5"
                      >
                        {preContact.labels.nameLabel}
                      </label>
                      <input
                        id="pre-contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={preContact.labels.namePlaceholder}
                        className="w-full px-4 py-3 text-sm bg-canvas border border-forest/25 rounded-sm text-ink placeholder:text-ink/45 focus:border-forest focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pre-contact-notes"
                        className="block text-sm font-medium text-forest mb-1.5"
                      >
                        {preContact.labels.notesLabel}
                      </label>
                      <textarea
                        id="pre-contact-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={preContact.labels.notesPlaceholder}
                        className="w-full px-4 py-3 text-sm bg-canvas border border-forest/25 rounded-sm text-ink placeholder:text-ink/45 focus:border-forest focus:outline-none resize-y"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-forest border border-forest/25 hover:bg-sage rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{preContact.labels.back}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{preContact.labels.finish}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="pre-step-4"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                >
                  <h3 className="heading-h3 text-forest mb-4">
                    Prévia da mensagem para agendamento
                  </h3>

                  <div className="p-5 bg-sage/65 border border-forest/18 rounded-sm mb-5">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-ink leading-relaxed">
                      {organizedMessage}
                    </pre>
                  </div>

                  {settings.demoMode && (
                    <p className="text-xs text-ink/75 mb-6 leading-relaxed">
                      {preContact.demoNotice}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-forest border border-forest/25 hover:bg-sage rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{preContact.labels.edit}</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyPreview}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-forest/25 text-forest hover:bg-sage rounded-sm transition-colors duration-200 whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>{preContact.labels.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>{preContact.labels.copy}</span>
                          </>
                        )}
                      </button>

                      {liveWhatsappHref ? (
                        <a
                          href={liveWhatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                        >
                          <BrandIcon name="whatsapp" className="w-4 h-4" />
                          <span>{preContact.labels.whatsapp}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => notifyDemo(settings.demoActionNotices.whatsapp)}
                          className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                        >
                          <BrandIcon name="whatsapp" className="w-4 h-4" />
                          <span>{preContact.labels.whatsapp}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 fade-forest-to-seam"
      />
    </section>
  );
}
