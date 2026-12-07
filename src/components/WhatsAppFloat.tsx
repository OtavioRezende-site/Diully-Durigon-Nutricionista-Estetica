import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, siteConfig } from '../site.config';
import { BrandIcon } from './BrandIcon';
import { useDemoNotice } from './DemoNoticeContext';
import { EDITORIAL_EASE } from './MotionPrimitives';

export function WhatsAppFloat() {
  const { contact, settings } = siteConfig;
  const { notifyDemo } = useDemoNotice();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const liveUrl =
    !settings.demoMode && contact.whatsapp.number
      ? buildWhatsAppUrl(contact.whatsapp.number, contact.whatsapp.defaultMessage)
      : '';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="fixed bottom-5 right-5 z-40"
        >
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar pelo WhatsApp"
              className="w-12 h-12 rounded-sm bg-forest text-canvas border border-canvas/22 shadow-md hover:bg-ink transition-colors duration-200 flex items-center justify-center"
            >
              <BrandIcon name="whatsapp" className="w-5 h-5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => notifyDemo(settings.demoActionNotices.whatsapp)}
              aria-label="Atendimento via WhatsApp (demonstração)"
              className="w-12 h-12 rounded-sm bg-forest text-canvas border border-canvas/22 shadow-md hover:bg-ink transition-colors duration-200 flex items-center justify-center"
            >
              <BrandIcon name="whatsapp" className="w-5 h-5" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
