import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../site.config';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

export function AreasAtuacao() {
  const { areas } = siteConfig.content;
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);

  const activeArea = areas.items[activeIndex] ?? areas.items[0];

  if (!activeArea) return null;

  return (
    <section
      id="atuacao"
      className="relative bg-gradient-to-b from-canvas via-sage/55 via-60% to-sage text-ink pt-20 pb-28 md:pt-28 md:pb-36"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-[660px] mb-12 md:mb-14">
          <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
            {areas.eyebrow}
          </p>
          <h2 className="heading-h2 text-forest mb-4">
            {areas.title}
          </h2>
          <p className="body-editorial text-ink/80">
            {areas.subtitle}
          </p>
        </Reveal>

        {/* Desktop: Lista interativa à esquerda + painel com transição suave à direita */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-stretch">
          <div
            role="tablist"
            aria-label={areas.eyebrow}
            className="lg:col-span-5 flex flex-col justify-between divide-y divide-forest/14 border-t border-b border-forest/14"
          >
            {areas.items.map((area, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={area.id}
                  id={`area-tab-${area.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`area-panel-${area.id}`}
                  onClick={() => setActiveIndex(index)}
                  className={`py-7 px-5 text-left transition-colors duration-200 flex items-start gap-5 ${
                    isActive
                      ? 'bg-canvas text-forest'
                      : 'hover:bg-canvas/60 text-ink/78'
                  }`}
                >
                  <span
                    className={`font-serif text-2xl font-medium tabular-nums shrink-0 pt-0.5 transition-colors duration-200 ${
                      isActive ? 'text-sand' : 'text-forest/45'
                    }`}
                  >
                    {area.number}
                  </span>

                  <div>
                    <span className="block font-serif text-[1.6rem] leading-tight font-medium text-forest mb-2">
                      {area.title}
                    </span>
                    <span className="block text-sm text-ink/78 leading-relaxed">
                      {area.shortDescription}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-canvas border border-forest/14 rounded-sm overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArea.id}
                id={`area-panel-${activeArea.id}`}
                role="tabpanel"
                aria-labelledby={`area-tab-${activeArea.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="flex flex-col flex-1 justify-between"
              >
                <div className="aspect-[16/10] w-full bg-sage overflow-hidden">
                  <SafeImage
                    src={activeArea.image.src}
                    alt={activeArea.image.alt}
                    width={1200}
                    height={900}
                    objectPosition={activeArea.image.objectPosition}
                    fallbackTitle={activeArea.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-8 md:p-10">
                  <p className="text-xs font-medium tracking-[0.05em] text-sand mb-2">
                    {activeArea.number} · {activeArea.title}
                  </p>
                  <h3 className="heading-h3 text-forest mb-3">
                    {activeArea.shortDescription}
                  </h3>
                  <p className="text-base text-ink/82 leading-relaxed mb-6">
                    {activeArea.details}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-forest/12 text-xs md:text-sm text-ink/80">
                    {activeArea.focusPoints.map((point) => (
                      <li key={point} className="leading-relaxed">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Celular e tablet: Acordeão acessível com abertura suave */}
        <div className="lg:hidden divide-y divide-forest/14 border-t border-b border-forest/14">
          {areas.items.map((area, index) => {
            const isOpen = mobileOpenIndex === index;
            const panelId = `area-mobile-panel-${area.id}`;
            const buttonId = `area-mobile-btn-${area.id}`;

            return (
              <div key={area.id} className="bg-canvas/82 px-4 sm:px-6">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setMobileOpenIndex((current) => (current === index ? null : index))
                    }
                    className="w-full py-6 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-xl font-medium text-sand tabular-nums">
                        {area.number}
                      </span>
                      <span className="font-serif text-[1.45rem] font-medium text-forest">
                        {area.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-forest shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                      className="pb-7 space-y-5"
                    >
                      <div className="aspect-[4/3] w-full rounded-sm overflow-hidden bg-sage">
                        <SafeImage
                          src={area.image.src}
                          alt={area.image.alt}
                          width={1200}
                          height={900}
                          objectPosition={area.image.objectPosition}
                          fallbackTitle={area.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <p className="text-sm sm:text-base font-medium text-forest">
                        {area.shortDescription}
                      </p>
                      <p className="text-sm text-ink/82 leading-relaxed">
                        {area.details}
                      </p>
                      <ul className="space-y-2 pt-3 border-t border-forest/12 text-xs sm:text-sm text-ink/80">
                        {area.focusPoints.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sand shrink-0"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 fade-sage-to-seam"
      />
    </section>
  );
}
