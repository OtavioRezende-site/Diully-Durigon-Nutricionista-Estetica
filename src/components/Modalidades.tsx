import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { useDemoNotice } from './DemoNoticeContext';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ModalidadesProps {
  onSelectModality: (modalityLabel: string) => void;
}

export function Modalidades({ onSelectModality }: ModalidadesProps) {
  const { modalities } = siteConfig.content;
  const { settings, contact } = siteConfig;
  const { notifyDemo } = useDemoNotice();
  const activeModalities = modalities.items.filter((item) => item.enabled);

  if (activeModalities.length === 0) {
    return null;
  }

  const hasPreContact = settings.sections.preContact;
  const liveWhatsappUrl =
    !settings.demoMode && contact.whatsapp.number
      ? buildWhatsAppUrl(contact.whatsapp.number, contact.whatsapp.defaultMessage)
      : '';

  return (
    <section
      id="modalidades"
      className="bg-gradient-to-b from-canvas via-sage/55 via-65% to-sage text-ink py-20 md:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-[660px] mb-12 md:mb-14">
          <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
            {modalities.eyebrow}
          </p>
          <h2 className="heading-h2 text-forest mb-4">
            {modalities.title}
          </h2>
          <p className="body-editorial text-ink/82">
            {modalities.subtitle}
          </p>
        </Reveal>

        <StaggerGroup
          staggerDelay={0.09}
          className={`grid grid-cols-1 ${
            activeModalities.length > 1 ? 'md:grid-cols-2' : 'max-w-[760px]'
          } gap-8 items-stretch`}
        >
          {activeModalities.map((item) => (
            <StaggerItem key={item.id} className="flex">
              <article className="w-full bg-canvas border border-forest/14 rounded-sm overflow-hidden flex flex-col justify-between transition-[border-color] duration-200 hover:border-sand">
                <div>
                  <div className="aspect-[16/10] w-full bg-sage overflow-hidden">
                    <SafeImage
                      src={item.image.src}
                      alt={item.image.alt}
                      width={1200}
                      height={900}
                      objectPosition={item.image.objectPosition}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-8 md:p-10 pb-6">
                    <p className="text-xs font-medium text-forest/72 mb-2">
                      {item.label}
                    </p>
                    <h3 className="heading-h3 text-forest mb-3">
                      {item.title}
                    </h3>
                    <p className="text-base text-ink/82 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-8 md:px-10 pb-8 pt-2">
                  {hasPreContact ? (
                    <a
                      href="#pre-contato"
                      onClick={() => onSelectModality(item.title)}
                      className="inline-flex items-center gap-2.5 text-sm font-medium text-forest border-b border-sand pb-1 hover:border-forest transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : liveWhatsappUrl ? (
                    <a
                      href={liveWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-sm font-medium text-forest border-b border-sand pb-1 hover:border-forest transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => notifyDemo(settings.demoActionNotices.whatsapp)}
                      className="inline-flex items-center gap-2.5 text-sm font-medium text-forest border-b border-sand pb-1 hover:border-forest transition-colors duration-200 whitespace-nowrap"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
