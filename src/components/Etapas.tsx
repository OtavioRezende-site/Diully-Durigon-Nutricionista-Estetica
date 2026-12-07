import { siteConfig } from '../site.config';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

export function Etapas() {
  const { steps } = siteConfig.content;

  return (
    <section
      id="etapas"
      className="relative bg-forest text-canvas py-32 md:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 fade-seam-to-forest"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 pb-10 border-b border-canvas/16">
          <div className="max-w-[620px]">
            <p className="text-sm font-medium tracking-[0.05em] text-sand mb-3">
              {steps.eyebrow}
            </p>
            <h2 className="heading-h2 text-canvas">
              {steps.title}
            </h2>
          </div>

          <p className="body-editorial text-sage/85 max-w-[44ch]">
            {steps.subtitle}
          </p>
        </Reveal>

        <StaggerGroup
          staggerDelay={0.09}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {steps.items.map((item) => (
            <StaggerItem
              key={item.step}
              className="flex flex-col pt-6 border-t border-sand/45"
            >
              <span className="font-serif text-[2.25rem] leading-none font-medium text-sand tabular-nums mb-5">
                {item.step}
              </span>

              <h3 className="heading-h3 text-canvas mb-3">
                {item.title}
              </h3>

              <p className="text-sm md:text-[0.95rem] text-sage/82 leading-relaxed">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 fade-forest-to-seam"
      />
    </section>
  );
}
