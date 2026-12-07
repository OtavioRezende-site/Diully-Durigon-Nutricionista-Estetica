import { siteConfig } from '../site.config';
import { ImageReveal, Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

export function Apresentacao() {
  const { professional } = siteConfig;
  const { bio, portrait } = professional;

  return (
    <section
      id="apresentacao"
      className="relative bg-canvas text-ink pt-40 pb-20 md:pt-44 md:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 fade-forest-to-canvas"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <ImageReveal className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 aspect-[3/4] lg:aspect-auto lg:min-h-[560px] bg-sage rounded-sm overflow-hidden">
              <SafeImage
                src={portrait.src}
                alt={portrait.alt}
                width={900}
                height={1200}
                objectPosition={portrait.objectPosition}
                fallbackTitle={professional.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-ink/68 leading-relaxed">
              {portrait.caption}
            </p>
          </ImageReveal>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal>
              <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
                {bio.eyebrow}
              </p>

              <h2 className="heading-h2 text-forest mb-5">
                {bio.heading}
              </h2>

              <p className="font-serif text-[1.35rem] md:text-[1.55rem] leading-[1.38] text-ink mb-6 max-w-[46ch]">
                {bio.lead}
              </p>

              <div className="space-y-4 body-editorial text-ink/82 max-w-[60ch]">
                {bio.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {professional.registration && (
                <p className="mt-5 text-sm font-medium text-forest">
                  {professional.registration}
                </p>
              )}
            </Reveal>

            <StaggerGroup className="mt-10 pt-8 border-t border-forest/14 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {bio.pillars.map((pillar) => (
                <StaggerItem key={pillar.label}>
                  <h3 className="font-serif text-[1.22rem] font-medium text-forest mb-1.5">
                    {pillar.label}
                  </h3>
                  <p className="text-sm text-ink/76 leading-relaxed">
                    {pillar.description}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
