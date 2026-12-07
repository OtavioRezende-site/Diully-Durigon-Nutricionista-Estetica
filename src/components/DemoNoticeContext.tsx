import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info, X } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface DemoNoticeContextValue {
  notifyDemo: (message: string) => void;
}

const DemoNoticeContext = createContext<DemoNoticeContextValue>({
  notifyDemo: () => {},
});

export function useDemoNotice() {
  return useContext(DemoNoticeContext);
}

export function DemoNoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const notifyDemo = useCallback((message: string) => {
    setNotice(message);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setNotice(null);
    }, 5200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <DemoNoticeContext.Provider value={{ notifyDemo }}>
      {children}

      <div
        aria-live="polite"
        className="fixed bottom-5 left-5 right-20 sm:right-auto z-50 pointer-events-none max-w-[440px]"
      >
        <AnimatePresence>
          {notice && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="pointer-events-auto bg-canvas text-ink border border-forest/25 shadow-md rounded-sm p-4 flex items-start gap-3"
            >
              <Info className="w-4 h-4 text-forest shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm leading-relaxed flex-1">
                {notice}
              </p>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Fechar aviso"
                className="p-1 text-ink/60 hover:text-forest transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DemoNoticeContext.Provider>
  );
}
