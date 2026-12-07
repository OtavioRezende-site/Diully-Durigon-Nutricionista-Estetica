import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { useDemoNotice } from './DemoNoticeContext';
import { EDITORIAL_EASE } from './MotionPrimitives';

const SECTION_TO_NAV_HREF: Array<{ id: string; navHref: string }> = [
  { id: 'apresentacao', navHref: '#apresentacao' },
  { id: 'atuacao', navHref: '#apresentacao' },
  { id: 'etapas', navHref: '#etapas' },
  { id: 'diferenciais', navHref: '#etapas' },
  { id: 'modalidades', navHref: '#modalidades' },
  { id: 'planos', navHref: '#modalidades' },
  { id: 'depoimentos', navHref: '#modalidades' },
  { id: 'pre-contato', navHref: '#pre-contato' },
  { id: 'faq', navHref: '#pre-contato' },
  { id: 'localizacao', navHref: '#pre-contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const { notifyDemo } = useDemoNotice();

  const enabledNavItems = useMemo(
    () =>
      siteConfig.settings.navigation.filter((item) => {
        if (!item.sectionKey) return true;
        return siteConfig.settings.sections[item.sectionKey];
      }),
    []
  );

  useEffect(() => {
    const enabledHrefs = new Set(enabledNavItems.map((item) => item.href));
    let rafId = 0;

    const updateHeaderState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      const triggerLine = scrollY + 140;
      const reachedBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;

      if (reachedBottom && enabledNavItems.length > 0) {
        setActiveHref(enabledNavItems[enabledNavItems.length - 1].href);
        return;
      }

      let currentHref: string | null = null;
      for (const entry of SECTION_TO_NAV_HREF) {
        if (!enabledHrefs.has(entry.navHref)) continue;
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= triggerLine) {
          currentHref = entry.navHref;
        }
      }

      setActiveHref(currentHref);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateHeaderState);
    };

    updateHeaderState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [enabledNavItems]);

  const hasPreContact = siteConfig.settings.sections.preContact;
  const liveWhatsappUrl =
    !siteConfig.settings.demoMode && siteConfig.contact.whatsapp.number
      ? buildWhatsAppUrl(
          siteConfig.contact.whatsapp.number,
          siteConfig.contact.whatsapp.defaultMessage
        )
      : '';

  const isSolidSurface = scrolled || mobileOpen;

  const renderPrimaryCta = (isMobile = false) => {
    const classes = isMobile
      ? 'mt-3 inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-forest text-canvas rounded-sm whitespace-nowrap'
      : `hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors duration-200 ${
          isSolidSurface
            ? 'bg-forest text-canvas hover:bg-ink'
            : 'bg-canvas text-forest hover:bg-sage'
        }`;

    if (hasPreContact) {
      return (
        <a
          href="#pre-contato"
          onClick={isMobile ? () => setMobileOpen(false) : undefined}
          className={classes}
        >
          {siteConfig.settings.headerCtaLabel}
        </a>
      );
    }

    if (liveWhatsappUrl) {
      return (
        <a
          href={liveWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={isMobile ? () => setMobileOpen(false) : undefined}
          className={classes}
        >
          {siteConfig.settings.headerCtaLabel}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          if (isMobile) setMobileOpen(false);
          notifyDemo(siteConfig.settings.demoActionNotices.whatsapp);
        }}
        className={classes}
      >
        {siteConfig.settings.headerCtaLabel}
      </button>
    );
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,color,box-shadow] duration-300 ${
        isSolidSurface
          ? 'bg-canvas/96 backdrop-blur-md border-b border-forest/12 text-ink shadow-[0_1px_12px_rgba(24,61,50,0.05)]'
          : 'bg-gradient-to-b from-forest/65 via-forest/28 to-transparent border-b border-transparent text-canvas'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between gap-8">
        <a
          href="#topo"
          className={`font-serif text-[1.45rem] md:text-[1.6rem] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
            isSolidSurface ? 'text-forest' : 'text-canvas'
          }`}
        >
          {siteConfig.brand.logo.wordmark}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {enabledNavItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-200 ${
                  isActive
                    ? isSolidSurface
                      ? 'text-forest border-sand'
                      : 'text-canvas border-sand'
                    : isSolidSurface
                      ? 'text-ink/78 border-transparent hover:text-forest hover:border-sand/60'
                      : 'text-canvas/85 border-transparent hover:text-canvas hover:border-sand/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {renderPrimaryCta(false)}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors duration-200 ${
              isSolidSurface
                ? 'text-forest hover:bg-sage'
                : 'text-canvas hover:bg-canvas/12'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="md:hidden bg-canvas border-t border-forest/12 px-6 py-5 shadow-sm"
          >
            <nav aria-label="Menu mobile" className="flex flex-col gap-2">
              {enabledNavItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2.5 text-base font-medium border-b transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-forest border-sand'
                        : 'text-ink border-forest/10 hover:text-forest'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-sand"
                      />
                    )}
                  </a>
                );
              })}
              {renderPrimaryCta(true)}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
