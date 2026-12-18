import React, { useRef, useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import {
  Language,
  PageRoute,
  SectionAnchor,
  TranslationContent,
} from '../i18n/translations';
import { PrecisionButton } from '../components/PrecisionButton';
import { KinematicMarquee } from '../components/KinematicMarquee';
import { ProductDofBento } from '../components/ProductDofBento';
import { HardwareLoupeShowcase } from '../components/HardwareLoupeShowcase';
import { CognitiveFeatureTabs } from '../components/CognitiveFeatureTabs';
import { ProductSpecMatrix } from '../components/ProductSpecMatrix';
import { WebsiteSystemArchitecture } from '../components/WebsiteSystemArchitecture';
import { ProductReleaseDossierCard } from '../components/ProductReleaseDossierCard';
import productHeroCameraUrl from '../assets/images/camera_above_curved_monitor_1797095705748.jpg';

interface ProductPageProps {
  copy: TranslationContent['product'];
  marqueeItems: string[];
  language: Language;
  onNavigate: (page: PageRoute, targetSection?: SectionAnchor) => void;
}

const PRODUCT_HERO_IMAGE = productHeroCameraUrl;
const PRODUCT_DETAIL_IMAGE = '/assets/aistudio/image_bc0b9034.webp';

export const ProductPage: React.FC<ProductPageProps> = ({
  copy,
  marqueeItems,
  language,
  onNavigate,
}) => {
  const detailsRef = useRef<HTMLElement | null>(null);
  const [heroCursor, setHeroCursor] = useState({ x: 60, y: 40, active: false });

  const handleScrollToSpecs = () => {
    detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="overflow-x-clip">
      {/* Section 1: Full-Viewport 100svh Product Hero + Four Hero Spec Badges */}
      <section
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setHeroCursor({
            x: ((e.clientX - r.left) / Math.max(r.width, 1)) * 100,
            y: ((e.clientY - r.top) / Math.max(r.height, 1)) * 100,
            active: true,
          });
        }}
        onPointerLeave={() => setHeroCursor((p) => ({ ...p, active: false }))}
        className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#071320]"
      >
        <img
          src={PRODUCT_HERO_IMAGE}
          alt={copy.heroImageAlt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[66%_42%] sm:object-center select-none transition-transform duration-500 ease-out"
          style={{
            transform: heroCursor.active
              ? `scale(1.025) translate3d(${(50 - heroCursor.x) * 0.14}px, ${(50 - heroCursor.y) * 0.14}px, 0)`
              : 'scale(1.01) translate3d(0, 0, 0)',
          }}
        />

        {/* Directional dark scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/78 via-[#06121e]/25 to-[#06121e]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/90 via-[#06121e]/45 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: heroCursor.active ? 0.9 : 0.25,
            background: `radial-gradient(520px circle at ${heroCursor.x}% ${heroCursor.y}%, rgba(91, 176, 240, 0.14), transparent 65%)`,
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-4 sm:px-8 pt-24 pb-8 sm:pt-28 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8">
            <div className="lg:col-span-7 max-w-2xl space-y-4 sm:space-y-5">
              <p className="text-xs font-medium text-wave-200 tracking-wide">
                {copy.statusMeta}
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-white headline-balance leading-[1.06]"
                style={{ fontSize: 'clamp(1.95rem, 4vw, 3.55rem)' }}
              >
                {copy.title}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-white/85 max-w-xl">
                {copy.lead}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-5">
                <PrecisionButton
                  variant="primary"
                  onClick={() => onNavigate('home', 'scene-3d')}
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.backToDemoCta}</span>
                </PrecisionButton>

                <button
                  type="button"
                  onClick={() => onNavigate('about', 'about-contact')}
                  className="min-h-[40px] py-2 text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-white/40 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                >
                  {copy.contactStudioCta}
                </button>
              </div>
            </div>

            {/* Right Architectural Four Hero Spec Badges (untruncated) + Scroll Trigger */}
            <div className="lg:col-span-5 flex flex-col items-stretch sm:items-end justify-end gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full lg:max-w-md">
                {copy.heroSpecs.map((sp) => (
                  <div
                    key={sp.label}
                    className="rounded-xl border border-white/15 bg-[#081624]/88 px-3.5 py-3 min-w-0"
                  >
                    <span className="block text-[11px] text-wave-200 leading-tight">
                      {sp.label}
                    </span>
                    <span className="block font-display text-sm font-semibold text-white mt-1 tabular-nums leading-snug break-words">
                      {sp.value}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleScrollToSpecs}
                aria-label={copy.scrollToArchitectureAriaLabel}
                className="self-start sm:self-end inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <KinematicMarquee items={marqueeItems} />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section 2: Cognitive & Kinematic Architecture Cards */}
        <section ref={detailsRef} className="scroll-mt-16 py-14 md:py-20">
          <ProductDofBento
            kinematicsEyebrow={copy.kinematicsEyebrow}
            kinematicsTitle={copy.kinematicsTitle}
            kinematicsBody={copy.kinematicsBody}
            ergonomicSpanLabel={copy.ergonomicSpanLabel}
            dofCards={copy.dofCards}
            language={language}
          />
        </section>

        {/* Section 3: Hardware Pin Inspector (preserved) */}
        <section className="py-12 md:py-16 border-t border-dawn-300">
          <HardwareLoupeShowcase
            imageSrc={PRODUCT_DETAIL_IMAGE}
            imageAlt={copy.heroImageAlt}
            language={language}
          />
        </section>

        {/* Section 4: Feature Strip / Interactive Tab Bar */}
        <section className="py-12 md:py-16 border-t border-dawn-300">
          <CognitiveFeatureTabs
            eyebrow={copy.featureStrip.eyebrow}
            heading={copy.featureStrip.heading}
            body={copy.featureStrip.body}
            tabs={copy.featureStrip.tabs}
          />
        </section>

        {/* Section 5: System Capabilities Matrix */}
        <section className="py-12 md:py-16 border-t border-dawn-300">
          <ProductSpecMatrix
            eyebrow={copy.capabilitiesMatrix.eyebrow}
            heading={copy.capabilitiesMatrix.heading}
            topRightHint={copy.capabilitiesMatrix.topRightHint}
            interfaceNote={copy.capabilitiesMatrix.interfaceNote}
            capabilities={copy.capabilitiesMatrix.items}
          />
        </section>

        {/* Section 6: Verified Website Software Architecture */}
        <section className="py-12 md:py-16 border-t border-dawn-300">
          <WebsiteSystemArchitecture
            eyebrow={copy.systemArchitecture.eyebrow}
            heading={copy.systemArchitecture.heading}
            lead={copy.systemArchitecture.lead}
            layers={copy.systemArchitecture.layers}
            transparencyHeading={copy.systemArchitecture.transparencyHeading}
            transparencyLead={copy.systemArchitecture.transparencyLead}
            notImplementedItems={copy.systemArchitecture.notImplementedItems}
            connectsToLayerPrefix={copy.systemArchitecture.connectsToLayerPrefix}
          />
        </section>

        {/* Section 7: Enterprise Pilots CTA Banner */}
        <section className="py-12 md:py-16 border-t border-dawn-300">
          <ProductReleaseDossierCard
            eyebrow={copy.notifyEyebrow}
            title={copy.notifyTitle}
            body={copy.notifyBody}
            badge={copy.notifyBadge}
            emailLabel={copy.notifyEmailLabel}
            placeholder={copy.notifyPlaceholder}
            submitLabel={copy.notifySubmit}
            errorText={copy.notifyError}
            unavailableTitle={copy.notifyUnavailableTitle}
            unavailableBody={copy.notifyUnavailableBody}
          />
        </section>
      </div>
    </div>
  );
};
