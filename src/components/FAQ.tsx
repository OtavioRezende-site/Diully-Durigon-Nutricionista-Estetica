import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../site.config';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

export function FAQ() {
  const { faq } = siteConfig.content;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative bg-gradient-to-b from-canvas via-canvas via-55% to-sage/45 text-ink pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 fade-seam-to-canvas"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4">
            <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
              {faq.eyebrow}
            </p>
            <h2 className="heading-h2 text-forest mb-4">
              {faq.title}
            </h2>
            <p className="body-editorial text-ink/80">
              {faq.subtitle}
            </p>
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-forest/14 border-t border-b border-forest/14">
            {faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                    >
                      <span className="font-serif text-[1.3rem] md:text-[1.45rem] font-medium text-forest group-hover:text-ink transition-colors duration-200">
                        {item.question}
                      </span>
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
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="pb-6 pr-8 text-sm md:text-base text-ink/82 leading-relaxed"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
