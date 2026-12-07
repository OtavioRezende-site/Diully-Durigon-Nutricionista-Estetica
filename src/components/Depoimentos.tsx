import { siteConfig } from '../site.config';

export function Depoimentos() {
  const { testimonials } = siteConfig.content;

  if (!testimonials.items.length) {
    return null;
  }

  return (
    <section
      id="depoimentos"
      className="bg-gradient-to-b from-canvas via-sage/35 to-canvas text-ink py-20 md:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="max-w-[640px] mb-12">
          <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
            {testimonials.eyebrow}
          </p>
          <h2 className="heading-h2 text-forest mb-4">
            {testimonials.title}
          </h2>
          <p className="body-editorial text-ink/80">
            {testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.items.map((item) => (
            <article
              key={item.id}
              className="p-8 bg-sage/42 border border-forest/12 rounded-sm flex flex-col justify-between"
            >
              <blockquote className="font-serif text-[1.35rem] leading-[1.42] text-forest mb-8">
                {item.quote}
              </blockquote>

              <div className="pt-5 border-t border-forest/12">
                <p className="text-sm font-medium text-ink">
                  {item.author}
                </p>
                <p className="text-xs text-ink/68 mt-1">
                  {item.context}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
