import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { siteConfig } from './site.config';
import { DemoNoticeProvider } from './components/DemoNoticeContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Apresentacao } from './components/Apresentacao';
import { AreasAtuacao } from './components/AreasAtuacao';
import { Etapas } from './components/Etapas';
import { Diferenciais } from './components/Diferenciais';
import { Modalidades } from './components/Modalidades';
import { Planos } from './components/Planos';
import { Depoimentos } from './components/Depoimentos';
import { PreContato } from './components/PreContato';
import { FAQ } from './components/FAQ';
import { Localizacao } from './components/Localizacao';
import { ChamadaFinal } from './components/ChamadaFinal';
import { Rodape } from './components/Rodape';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const { sections } = siteConfig.settings;
  const [selectedPlan, setSelectedPlan] = useState<{ id: string; name: string }>({
    id: '',
    name: '',
  });
  const [selectedModality, setSelectedModality] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleSelectPlan = (planName: string, planId: string) => {
    setSelectedPlan({ id: planId, name: planName });
  };

  return (
    <MotionConfig reducedMotion="user">
      <DemoNoticeProvider>
        <div className="min-h-screen flex flex-col bg-canvas text-ink">
          {mapsQuotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-[60] shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}
          <Header />

          <main className="flex-1">
            <Hero />
            {sections.presentation && <Apresentacao />}
            {sections.areas && <AreasAtuacao />}
            {sections.steps && <Etapas />}
            {sections.differentials && <Diferenciais />}
            {sections.modalities && (
              <Modalidades onSelectModality={setSelectedModality} />
            )}
            {sections.plans && (
              <Planos
                selectedPlanId={selectedPlan.id}
                onSelectPlan={handleSelectPlan}
              />
            )}
            {sections.testimonials && <Depoimentos />}
            {sections.preContact && (
              <PreContato
                preselectedPlanName={selectedPlan.name}
                preselectedModality={selectedModality}
              />
            )}
            {sections.faq && <FAQ />}
            {sections.location && <Localizacao />}
            {sections.finalCta && <ChamadaFinal />}
          </main>

          <Rodape />
          <WhatsAppFloat />
        </div>
      </DemoNoticeProvider>
    </MotionConfig>
  );
}
