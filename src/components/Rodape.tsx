import { Mail } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { BrandIcon } from './BrandIcon';
import { useDemoNotice } from './DemoNoticeContext';

export function Rodape() {
  const { professional, brand, contact, settings } = siteConfig;
  const { notifyDemo } = useDemoNotice();

  const enabledNavItems = settings.navigation.filter((item) => {
    if (!item.sectionKey) return true;
    return settings.sections[item.sectionKey];
  });

  const liveWhatsappUrl =
    !settings.demoMode && contact.whatsapp.number
      ? buildWhatsAppUrl(contact.whatsapp.number, contact.whatsapp.defaultMessage)
      : '';

  const liveInstagramUrl = !settings.demoMode ? contact.instagram.url : '';

  return (
    <footer id="rodape" className="relative bg-forest text-canvas pt-32 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 fade-seam-to-forest"
      />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-canvas/15">
          <div className="md:col-span-5">
            <p className="font-serif text-[1.75rem] font-medium text-canvas mb-2">
              {brand.logo.wordmark}
            </p>
            <p className="text-sm text-sage/85 mb-3">
              {professional.title}
              {professional.registration ? ` · ${professional.registration}` : ''}
            </p>
            <p className="text-sm text-sage/70 max-w-[38ch] leading-relaxed">
              {professional.cityTag}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.06em] text-sand mb-4">
              Navegação
            </p>
            <ul className="space-y-2.5 text-sm text-sage/85">
              {enabledNavItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-canvas transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.06em] text-sand mb-4">
              Contato
            </p>
            <ul className="space-y-3 text-sm text-sage/85">
              <li>
                {liveWhatsappUrl ? (
                  <a
                    href={liveWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-canvas transition-colors"
                  >
                    <BrandIcon name="whatsapp" className="w-4 h-4 shrink-0" />
                    <span>{contact.whatsapp.display}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => notifyDemo(settings.demoActionNotices.whatsapp)}
                    className="inline-flex items-center gap-2.5 text-left hover:text-canvas transition-colors"
                  >
                    <BrandIcon name="whatsapp" className="w-4 h-4 shrink-0" />
                    <span>{contact.whatsapp.display}</span>
                  </button>
                )}
              </li>

              <li>
                <a
                  href={contact.email.mailto}
                  className="inline-flex items-center gap-2.5 hover:text-canvas transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{contact.email.address}</span>
                </a>
              </li>

              <li>
                {liveInstagramUrl ? (
                  <a
                    href={liveInstagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-canvas transition-colors"
                  >
                    <BrandIcon name="instagram" className="w-4 h-4 shrink-0" />
                    <span>{contact.instagram.handle}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => notifyDemo(settings.demoActionNotices.instagram)}
                    className="inline-flex items-center gap-2.5 text-left hover:text-canvas transition-colors"
                  >
                    <BrandIcon name="instagram" className="w-4 h-4 shrink-0" />
                    <span>{contact.instagram.handle}</span>
                  </button>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-sage/70">
          <p>
            {professional.name} · {professional.title}
          </p>
          {settings.demoMode && <p>{settings.demoNotice}</p>}
        </div>
      </div>
    </footer>
  );
}
