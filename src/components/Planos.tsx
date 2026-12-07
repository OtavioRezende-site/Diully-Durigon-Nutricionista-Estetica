import { ArrowRight, Check, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { useDemoNotice } from './DemoNoticeContext';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface PlanosProps {
  selectedPlanId: string;
  onSelectPlan: (planName: string, planId: string) => void;
}

export function Planos({ selectedPlanId, onSelectPlan }: PlanosProps) {
  const { plans } = siteConfig.content;
  const { settings, contact } = siteConfig;
  const { notifyDemo } = useDemoNotice();

  const hasPreContact = settings.sections.preContact;
  const liveWhatsappUrl =
    !settings.demoMode && contact.whatsapp.number
      ? buildWhatsAppUrl(contact.whatsapp.number, contact.whatsapp.defaultMessage)
      : '';

  return (
    <section
      id="planos"
      className="relative bg-gradient-to-b from-sage via-canvas/75 via-48% to-canvas text-ink pt-20 pb-28 md:pt-28 md:pb-36"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-[640px]">
            <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
              {plans.eyebrow}
            </p>
            <h2 className="heading-h2 text-forest mb-4">
              {plans.title}
            </h2>
            <p className="body-editorial text-ink/80">
              {plans.subtitle}
            </p>
          </div>

          <p className="text-xs text-ink/68 max-w-[42ch] leading-relaxed">
            {plans.illustrativeNote}
          </p>
        </Reveal>

        <StaggerGroup
          staggerDelay={0.08}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch"
        >
          {plans.items.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            const includedSet = new Set(plan.includedFeatureIds);

            return (
              <StaggerItem key={plan.id} className="flex">
                <article
                  className={`w-full p-7 sm:p-8 rounded-sm border flex flex-col justify-between transition-[border-color,box-shadow] duration-200 ${
                    isSelected
                      ? 'bg-canvas border-forest ring-1 ring-forest shadow-[0_12px_32px_rgba(24,61,50,0.08)]'
                      : plan.highlight
                        ? 'bg-canvas border-forest/35 shadow-[0_10px_28px_rgba(24,61,50,0.06)] hover:border-forest/60'
                        : 'bg-canvas border-forest/16 hover:border-sand'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <p className="text-xs font-medium tracking-[0.04em] text-sand">
                        {plan.purpose}
                      </p>
                      <span className="text-[11px] font-medium text-forest/70 tabular-nums">
                        {plan.includedFeatureIds.length} de {plans.featureCatalog.length} itens
                      </span>
                    </div>

                    <h3 className="heading-h3 text-forest mb-2.5">
                      {plan.name}
                    </h3>

                    <p className="text-sm text-ink/78 leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="my-6 py-5 border-y border-forest/12">
                      <p className="font-serif text-[2.35rem] sm:text-[2.6rem] leading-none font-medium text-forest tabular-nums">
                        {plan.price}
                      </p>
                      <p className="text-xs text-ink/68 mt-2">
                        {plan.priceNote}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8" aria-label={`Benefícios — ${plan.name}`}>
                      {plans.featureCatalog.map((feature) => {
                        const isIncluded = includedSet.has(feature.id);

                        return (
                          <li
                            key={feature.id}
                            className="flex items-start gap-3 text-sm leading-snug"
                          >
                            {isIncluded ? (
                              <span
                                aria-hidden="true"
                                className="mt-0.5 w-5 h-5 rounded-full bg-emerald-700/12 text-emerald-700 flex items-center justify-center shrink-0"
                              >
                                <Check className="w-3.5 h-3.5 stroke-[2.4]" />
                              </span>
                            ) : (
                              <span
                                aria-hidden="true"
                                className="mt-0.5 w-5 h-5 rounded-full bg-ink/6 text-ink/38 flex items-center justify-center shrink-0"
                              >
                                <X className="w-3.5 h-3.5 stroke-[2.1]" />
                              </span>
                            )}

                            <span
                              className={
                                isIncluded
                                  ? 'text-emerald-900 font-medium'
                                  : 'text-ink/42'
                              }
                            >
                              <span className="sr-only">
                                {isIncluded ? 'Incluído: ' : 'Não incluído: '}
                              </span>
                              {feature.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {hasPreContact ? (
                    <a
                      href="#pre-contato"
                      onClick={() => onSelectPlan(plan.name, plan.id)}
                      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap ${
                        plan.highlight || isSelected
                          ? 'bg-forest text-canvas hover:bg-ink'
                          : 'bg-forest/92 text-canvas hover:bg-forest'
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : liveWhatsappUrl ? (
                    <a
                      href={liveWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => notifyDemo(settings.demoActionNotices.whatsapp)}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 fade-canvas-to-seam"
      />
    </section>
  );
}
