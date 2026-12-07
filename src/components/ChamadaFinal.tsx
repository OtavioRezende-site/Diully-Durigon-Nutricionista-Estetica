import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { useDemoNotice } from './DemoNoticeContext';
import { Reveal } from './MotionPrimitives';

export function ChamadaFinal() {
  const { finalCta } = siteConfig.content;
  const { settings, contact } = siteConfig;
  const { notifyDemo } = useDemoNotice();

  const hasPreContact = settings.sections.preContact;
  const liveWhatsappUrl =
    !settings.demoMode && contact.whatsapp.number
      ? buildWhatsAppUrl(contact.whatsapp.number, contact.whatsapp.defaultMessage)
      : '';

  return (
    <section className="relative bg-gradient-to-b from-canvas via-sage/70 via-55% to-sage text-ink pt-20 pb-28 md:pt-24 md:pb-32">
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-[760px] mx-auto text-center">
          <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
            {finalCta.eyebrow}
          </p>

          <h2 className="heading-h2 text-forest mb-5">
            {finalCta.title}
          </h2>

          <p className="body-editorial text-ink/82 max-w-[54ch] mx-auto mb-9">
            {finalCta.subtitle}
          </p>

          {hasPreContact ? (
            <a
              href={finalCta.href}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
            >
              <span>{finalCta.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          ) : liveWhatsappUrl ? (
            <a
              href={liveWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
            >
              <span>{finalCta.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => notifyDemo(settings.demoActionNotices.whatsapp)}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
            >
              <span>{finalCta.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </Reveal>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 fade-sage-to-seam"
      />
    </section>
  );
}
