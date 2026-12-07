import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { useDemoNotice } from './DemoNoticeContext';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQueryList = window.matchMedia(query);
    const updateMatch = () => setMatches(mediaQueryList.matches);
    updateMatch();

    if (typeof mediaQueryList.addEventListener === 'function') {
      mediaQueryList.addEventListener('change', updateMatch);
      return () => mediaQueryList.removeEventListener('change', updateMatch);
    }
    mediaQueryList.addListener(updateMatch);
    return () => mediaQueryList.removeListener(updateMatch);
  }, [query]);

  return matches;
}

export function Hero() {
  const { hero, professional, settings, contact } = siteConfig;
  const { notifyDemo } = useDemoNotice();
  const isTabletOrDesktop = useMediaQuery('(min-width: 768px)');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeVideo = isTabletOrDesktop ? hero.videos.desktop : hero.videos.mobile;
  const activeCoverSrc = isTabletOrDesktop
    ? hero.covers.desktopSrc
    : hero.covers.mobileSrc;
  const activeCoverAlt = isTabletOrDesktop
    ? hero.covers.desktopAlt
    : hero.covers.mobileAlt;
  const activeObjectPosition = isTabletOrDesktop
    ? hero.framing.desktopObjectPosition
    : hero.framing.mobileObjectPosition;

  const hasActiveVideoSource = Boolean(
    hero.videos.enabled && (activeVideo.mp4Url || activeVideo.webmUrl)
  );

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!hasActiveVideoSource || !videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [hasActiveVideoSource, isTabletOrDesktop]);

  const hasPreContact = settings.sections.preContact;
  const liveWhatsappUrl =
    !settings.demoMode && contact.whatsapp.number
      ? buildWhatsAppUrl(contact.whatsapp.number, contact.whatsapp.defaultMessage)
      : '';

  const secondaryHref =
    hero.secondaryCta.href === '#etapas' && !settings.sections.steps
      ? '#atuacao'
      : hero.secondaryCta.href;

  return (
    <section
      id="topo"
      className="relative w-full min-h-[100svh] flex flex-col justify-end md:justify-center bg-forest text-canvas"
    >
      <div className="absolute inset-0 overflow-hidden">
        {hasActiveVideoSource ? (
          <video
            ref={videoRef}
            key={isTabletOrDesktop ? 'desktop-hero-video' : 'mobile-hero-video'}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            style={{ objectPosition: activeObjectPosition }}
            className="w-full h-full object-cover"
          >
            {activeVideo.webmUrl && (
              <source src={activeVideo.webmUrl} type="video/webm" />
            )}
            {activeVideo.mp4Url && (
              <source src={activeVideo.mp4Url} type="video/mp4" />
            )}
          </video>
        ) : (
          <SafeImage
            src={activeCoverSrc}
            alt={activeCoverAlt}
            priority
            width={isTabletOrDesktop ? 1408 : 768}
            height={isTabletOrDesktop ? 768 : 1408}
            objectPosition={activeObjectPosition}
            fallbackTitle={professional.name}
            className="w-full h-full object-cover"
          />
        )}

        {/* Degradê localizado no desktop e tablet */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-forest/92 via-forest/68 via-50% to-forest/18"
        />

        {/* Degradê localizado no celular */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/72 via-44% to-transparent"
        />

        {/* Suavização na base da hero para transição contínua com a próxima seção */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 fade-hero-bottom"
        />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-10 pt-44 sm:pt-48 md:pt-28 pb-10 sm:pb-12 md:pb-16">
        <motion.div
          initial={{ opacity: 0.92, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
          className="max-w-[580px] lg:max-w-[620px]"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-sage mb-4 md:mb-5">
            {hero.identification}
          </p>

          <h1 className="heading-h1 text-canvas mb-5 md:mb-6">
            {hero.headline}
          </h1>

          <p className="body-editorial text-canvas/90 max-w-[48ch] mb-8 md:mb-9">
            {hero.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            {hasPreContact ? (
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-medium bg-canvas text-forest hover:bg-sage active:scale-[0.99] rounded-sm transition-[background-color,transform] duration-200 whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            ) : liveWhatsappUrl ? (
              <a
                href={liveWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-medium bg-canvas text-forest hover:bg-sage active:scale-[0.99] rounded-sm transition-[background-color,transform] duration-200 whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => notifyDemo(settings.demoActionNotices.whatsapp)}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-medium bg-canvas text-forest hover:bg-sage active:scale-[0.99] rounded-sm transition-[background-color,transform] duration-200 whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            <a
              href={secondaryHref}
              className="inline-flex items-center py-2 text-sm font-medium text-canvas border-b border-sand/70 hover:border-canvas transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
