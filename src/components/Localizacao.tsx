import { useCallback, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { siteConfig } from '../site.config';
import { BrandIcon } from './BrandIcon';
import { useDemoNotice } from './DemoNoticeContext';
import { ImageReveal, Reveal } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface ConfirmedClinicMarkerProps {
  position: { lat: number; lng: number };
  clinicName: string;
  addressText: string;
}

function ConfirmedClinicMarker({
  position,
  clinicName,
  addressText,
}: ConfirmedClinicMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  const handleOpen = useCallback(() => setInfoOpen(true), []);
  const handleClose = useCallback(() => setInfoOpen(false), []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={clinicName}
        onClick={handleOpen}
      >
        <Pin
          background={siteConfig.brand.colors.deepGreen}
          borderColor={siteConfig.brand.colors.supportSand}
          glyphColor={siteConfig.brand.colors.warmWhite}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={240}>
          <div className="p-1 text-ink">
            <p className="font-serif text-sm font-medium text-forest">
              {clinicName}
            </p>
            {addressText && (
              <p className="text-xs text-ink/80 mt-1 leading-relaxed">
                {addressText}
              </p>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function InteractiveGoogleMap({
  showRealLocation,
  label,
}: {
  showRealLocation: boolean;
  label: string;
}) {
  const { location, professional, brand } = siteConfig;
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const hasConfirmedPin = Boolean(showRealLocation && location.map.center);

  const center =
    hasConfirmedPin && location.map.center
      ? location.map.center
      : location.map.demoCenter;
  const zoom = hasConfirmedPin ? location.map.zoom : location.map.demoZoom;

  const addressSummary = [
    location.address.street,
    location.address.complement,
    location.address.cityState,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div className="flex flex-col border border-forest/14 rounded-sm overflow-hidden bg-sage/35">
      <div className="w-full h-[300px] sm:h-[330px] relative">
        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            language="pt-BR"
            region="BR"
            libraries={hasConfirmedPin ? ['marker'] : undefined}
          >
            <GoogleMap
              style={{ width: '100%', height: '100%' }}
              defaultCenter={center}
              defaultZoom={zoom}
              mapId={
                hasConfirmedPin
                  ? location.map.mapId || 'DEMO_MAP_ID'
                  : undefined
              }
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              streetViewControl={false}
              mapTypeControl={false}
            >
              {hasConfirmedPin && location.map.center && (
                <ConfirmedClinicMarker
                  position={location.map.center}
                  clinicName={location.clinicName || professional.name}
                  addressText={addressSummary}
                />
              )}
            </GoogleMap>
          </APIProvider>
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-sage/45"
            style={{ color: brand.colors.deepGreen }}
          >
            <MapPin className="w-6 h-6 mb-2 text-forest" />
            <p className="text-sm font-medium text-forest">
              Mapa interativo indisponível no momento
            </p>
            <p className="text-xs text-ink/75 mt-1 max-w-[40ch]">
              Verifique a configuração da chave do Google Maps Platform para exibir o mapa neste ambiente.
            </p>
          </div>
        )}
      </div>

      <div className="px-5 py-3.5 bg-canvas/90 border-t border-forest/12 flex items-center gap-2.5 text-xs text-forest/85">
        <MapPin className="w-4 h-4 shrink-0 text-forest" />
        <span>{label}</span>
      </div>
    </div>
  );
}

export function Localizacao() {
  const { location, contact, settings } = siteConfig;
  const { notifyDemo } = useDemoNotice();
  const showRealLocation = !settings.demoMode && location.addressConfirmed;

  const mapFooterLabel = showRealLocation
    ? [location.clinicName, location.address.cityState].filter(Boolean).join(' · ') ||
      location.title
    : location.demoMapLabel;

  return (
    <section
      id="localizacao"
      className="bg-gradient-to-b from-sage/45 via-canvas via-40% to-canvas text-ink py-20 md:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal className="max-w-[640px] mb-12">
          <p className="text-sm font-medium tracking-[0.05em] text-forest mb-3">
            {location.eyebrow}
          </p>
          <h2 className="heading-h2 text-forest mb-4">
            {location.title}
          </h2>
          <p className="body-editorial text-ink/80">
            {location.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <ImageReveal className="lg:col-span-5 flex flex-col">
            <div className="aspect-[4/3] w-full bg-sage rounded-sm overflow-hidden flex-1">
              <SafeImage
                src={location.image.src}
                alt={location.image.alt}
                width={1200}
                height={900}
                fallbackTitle={location.title}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-ink/68">
              {location.image.caption}
            </p>
          </ImageReveal>

          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="p-6 md:p-8 bg-canvas border border-forest/14 rounded-sm">
              {showRealLocation ? (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-[1.35rem] font-medium text-forest">
                        {location.clinicName}
                      </h3>
                      <p className="text-sm text-ink/85 mt-1 leading-relaxed">
                        {location.address.street}
                        {location.address.complement ? ` · ${location.address.complement}` : ''}
                        <br />
                        {location.address.cityState}
                        {location.address.zipCode ? ` · ${location.address.zipCode}` : ''}
                      </p>
                    </div>
                  </div>
                  {location.reference && (
                    <p className="text-xs text-ink/75 pt-3 border-t border-forest/12">
                      {location.reference}
                    </p>
                  )}
                  <p className="text-xs font-medium text-forest">{contact.hours}</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <h3 className="font-serif text-[1.35rem] font-medium text-forest">
                    {location.demoTitle}
                  </h3>
                  <p className="text-sm text-ink/80 leading-relaxed">
                    {location.demoSubtitle}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {location.routeLinks.map((route) => {
                  const hasRealUrl = showRealLocation && Boolean(route.url);
                  if (hasRealUrl) {
                    return (
                      <a
                        key={route.id}
                        href={route.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium bg-forest text-canvas hover:bg-ink rounded-sm transition-colors duration-200 whitespace-nowrap"
                      >
                        <BrandIcon name={route.id} className="w-4 h-4" />
                        <span>{route.label}</span>
                      </a>
                    );
                  }

                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => notifyDemo(settings.demoActionNotices.maps)}
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium bg-sage/55 text-forest border border-forest/20 hover:border-forest rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <BrandIcon name={route.id} className="w-4 h-4" />
                      <span>{route.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <InteractiveGoogleMap
              showRealLocation={showRealLocation}
              label={mapFooterLabel}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
