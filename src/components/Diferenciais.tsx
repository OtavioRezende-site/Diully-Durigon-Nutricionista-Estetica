import { siteConfig } from '../site.config';
import { ImageReveal, Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

export function Diferenciais() {
  const { differentials } = siteConfig.content;

  return (
    <section
      id="diferenciais"
      className="relative bg-gradient-to-b from-sage via-canvas/75 via-45% to-canvas text-ink pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 fade-seam-to-sage"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <ImageReveal className="lg:col-span-6 flex">
            <div className="w-full min-h-[360px] lg:min-h-[500px] bg-sage rounded-sm overflow-hidden">
              <SafeImage
                src={differentials.image.src}
                alt={differentials.image.alt}
                width={1200}
                height={900}
                objectPosition={differentials.image.objectPosition}
                fallbackTitle={differentials.title}
                className="w-full h-full object-cover"
              />
            </div>
          </ImageReveal>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <Reveal className="mb-9">
              <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
                {differentials.eyebrow}
              </p>
              <h2 className="heading-h2 text-forest mb-4">
                {differentials.title}
              </h2>
              <p className="body-editorial text-ink/80 max-w-[50ch]">
                {differentials.subtitle}
              </p>
            </Reveal>

            <StaggerGroup
              staggerDelay={0.08}
              className="divide-y divide-forest/14 border-t border-b border-forest/14"
            >
              {differentials.items.map((item) => (
                <StaggerItem
                  key={item.number}
                  direction="left"
                  className="py-6 flex gap-5 items-start"
                >
                  <span className="font-serif text-xl font-medium text-sand tabular-nums shrink-0 pt-0.5">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.35rem] font-medium text-forest mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-ink/78 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
