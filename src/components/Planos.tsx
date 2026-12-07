import { ArrowRight } from 'lucide-react';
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

          <p className="text-xs text-ink/68 max-w-[40ch] leading-relaxed">
            {plans.illustrativeNote}
          </p>
        </Reveal>

        <StaggerGroup
          staggerDelay={0.08}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
        >
          {plans.items.map((plan) => {
            const isSelected = selectedPlanId === plan.id;

            return (
              <StaggerItem key={plan.id} className="flex">
                <article
                  className={`w-full p-8 md:p-9 rounded-sm border flex flex-col justify-between transition-colors duration-200 bg-canvas ${
                    isSelected
                      ? 'border-forest ring-1 ring-forest'
                      : 'border-forest/16 hover:border-sand'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-sand mb-3">
                      {plan.purpose}
                    </p>

                    <h3 className="heading-h3 text-forest mb-4">
                      {plan.name}
                    </h3>

                    <p className="text-sm md:text-base text-ink/82 leading-relaxed mb-8">
                      {plan.description}
                    </p>
                  </div>

                  {hasPreContact ? (
                    <a
                      href="#pre-contato"
                      onClick={() => onSelectPlan(plan.name, plan.id)}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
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
