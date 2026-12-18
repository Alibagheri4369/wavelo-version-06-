import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import {
  SectionAnchor,
  TranslationContent,
  WAVEIOT_OFFICE_IMAGE,
} from '../i18n/translations';
import { ResilientImage } from '../components/ResilientImage';
import { PrecisionButton } from '../components/PrecisionButton';
import { SpotlightCard } from '../components/SpotlightCard';
import { TeamScrollGallery } from '../components/TeamScrollGallery';
import { InteractiveLocationCard } from '../components/InteractiveLocationCard';

interface AboutPageProps {
  copy: TranslationContent['about'];
  language?: 'en' | 'nl';
  pendingSection?: SectionAnchor | null;
  onAnchorHandled?: () => void;
}

const ABOUT_HERO_IMAGE = '/src/assets/images/hero_about_tilburg.webp';
const STUDIO_IMAGE = '/src/assets/images/about_studio_atelier.webp';

export const AboutPage: React.FC<AboutPageProps> = ({
  copy,
  language = 'en',
  pendingSection,
  onAnchorHandled,
}) => {
  const factsRef = useRef<HTMLElement | null>(null);
  const contactAnchorRef = useRef<HTMLElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [unavailableNotice, setUnavailableNotice] = useState(false);

  useEffect(() => {
    if (pendingSection !== 'about-contact') return;
    let cancelled = false;
    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        if (cancelled) return;
        const el =
          contactAnchorRef.current ?? document.getElementById('about-contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          onAnchorHandled?.();
        }
      });
      return () => window.cancelAnimationFrame(raf2);
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
    };
  }, [pendingSection, onAnchorHandled]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !validEmail || !message.trim()) {
      setError(copy.validationError);
      setUnavailableNotice(false);
      return;
    }
    setError('');
    setUnavailableNotice(true);
  };

  const handleScrollToFacts = () => {
    factsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Full-Viewport 100svh Studio Hero */}
      <section className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#071320]">
        <img
          src={ABOUT_HERO_IMAGE}
          alt={copy.studioImageAlt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-[58%_35%] sm:object-center select-none"
        />

        {/* Calibrated dark atmospheric scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06121e]/78 via-[#06121e]/28 to-[#06121e]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06121e]/86 via-[#06121e]/42 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-8 pt-28 pb-10 sm:pb-16 flex items-end justify-between gap-6">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-medium text-wave-200 tracking-wide">
              {copy.meta}
            </p>
            <h1
              className="font-display font-semibold tracking-tight text-white headline-balance leading-[1.06]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)' }}
            >
              {copy.titleLine1}
              <br />
              {copy.titleLine2}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-white/85 max-w-xl">
              {copy.lead}
            </p>
          </div>

          <button
            type="button"
            onClick={handleScrollToFacts}
            aria-label={copy.scrollToProfileAriaLabel}
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Studio Facts Strip */}
        <section
          ref={factsRef}
          className="scroll-mt-16 py-10 md:py-12 border-b border-dawn-300 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {copy.facts.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <span className="block text-xs text-dawn-600">{fact.label}</span>
              <span className="block font-display text-base font-semibold text-dawn-900 tabular-nums">
                {fact.value}
              </span>
            </div>
          ))}
        </section>

        {/* Why we build eye trackers + Illustrative WaveIoT.tech Netherlands Campus Visual */}
        <section className="py-14 md:py-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
                {copy.storyTitle}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 max-w-2xl">
              {copy.storyParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-relaxed text-dawn-700">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <figure className="lg:col-span-7 overflow-hidden rounded-xl border border-dawn-300 bg-dawn-50 flex flex-col">
              <div className="relative flex-1 min-h-[260px]">
                <ResilientImage
                  src={WAVEIOT_OFFICE_IMAGE}
                  alt={copy.hqImageAlt}
                  aspectClassName="aspect-[16/10]"
                  fallbackTitle="WaveIoT.tech B.V."
                  className="w-full h-full min-h-[260px] object-cover block"
                />
              </div>
              <figcaption className="px-4 py-2.5 border-t border-dawn-200 bg-white text-xs text-dawn-600">
                {copy.hqImageCaption}
              </figcaption>
            </figure>

            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="overflow-hidden rounded-xl border border-dawn-300 bg-dawn-50 flex-1">
                <ResilientImage
                  src={STUDIO_IMAGE}
                  alt={copy.studioImageAlt}
                  aspectClassName="aspect-[16/10]"
                  fallbackTitle="WaveIoT.tech B.V. · Eindhoven Studio"
                  className="w-full h-full min-h-[190px] object-cover block"
                />
              </div>
              <SpotlightCard className="p-5 sm:p-6">
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-dawn-900">
                    {copy.hqTitle}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-dawn-600">
                    {copy.hqLead}
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* Our Solutions (Desktop 3-col, Tablet 2-col, Mobile 1-col) */}
        <section className="py-14 md:py-20 border-t border-dawn-300">
          <div className="space-y-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
              {copy.solutionsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {copy.solutions.map((solution) => (
                <SpotlightCard key={solution.id} className="p-6">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-lg font-semibold text-dawn-900">
                      {solution.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-dawn-600">
                      {solution.description}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Expanding Architectural Leadership & Engineering Showcase */}
      <TeamScrollGallery
        eyebrow={copy.teamEyebrow}
        title={copy.teamTitle}
        lead={copy.teamLead}
        members={copy.teamMembers}
        labLabel={copy.teamLabLabel}
        language={language}
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Contact Section */}
        <section
          id="about-contact"
          ref={contactAnchorRef}
          className="scroll-mt-20 py-14 md:py-20 border-t border-dawn-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-dawn-900">
                  {copy.contactTitle}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-dawn-600">
                  {copy.contactBody}
                </p>
              </div>

              <dl className="space-y-4 pt-4 border-t border-dawn-300 text-sm">
                <div>
                  <dt className="text-xs text-dawn-600">{copy.addressLabel}</dt>
                  <dd className="text-dawn-900 font-medium mt-1 space-y-0.5 leading-snug">
                    {copy.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-dawn-600">
                    {copy.directEmailLabel}
                  </dt>
                  <dd className="text-wave-700 font-medium mt-0.5">
                    <a
                      href="mailto:waveiot.tech@gmail.com"
                      className="hover:underline underline-offset-4"
                    >
                      waveiot.tech@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-dawn-600">{copy.phoneLabel}</dt>
                    <dd className="text-dawn-900 font-medium mt-0.5 tabular-nums">
                      <a
                        href="tel:+31647200179"
                        className="hover:text-wave-700 transition-colors"
                      >
                        +31647200179
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-dawn-600">
                      {copy.registrationLabel}
                    </dt>
                    <dd className="text-dawn-900 font-medium mt-0.5 tabular-nums space-y-0.5">
                      <span className="block">BTW: 862410897B01</span>
                      <span className="block">KVK: 82284148</span>
                    </dd>
                  </div>
                </div>
              </dl>

              <InteractiveLocationCard
                mapTitle={copy.mapTitle}
                mapCta={copy.mapCta}
                hqImageAlt={copy.hqImageAlt}
                hqImageCaption={copy.hqImageCaption}
                mapTabLabel={copy.mapTabLabel}
                hqTabLabel={copy.hqTabLabel}
                copyAddressLabel={copy.copyAddressLabel}
                copiedAddressLabel={copy.copiedAddressLabel}
              />
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-dawn-300 bg-dawn-50 p-6 sm:p-8 space-y-5">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="about-name"
                        className="block text-xs font-medium text-dawn-700"
                      >
                        {copy.nameLabel}
                      </label>
                      <input
                        id="about-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError('');
                          if (unavailableNotice) setUnavailableNotice(false);
                        }}
                        placeholder={copy.namePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-dawn-100 border border-dawn-300 text-sm text-dawn-900 placeholder:text-dawn-600/70 focus:outline-none focus:border-wave-700 focus:ring-1 focus:ring-wave-700"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="about-email"
                        className="block text-xs font-medium text-dawn-700"
                      >
                        {copy.emailLabel}
                      </label>
                      <input
                        id="about-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                          if (unavailableNotice) setUnavailableNotice(false);
                        }}
                        placeholder={copy.emailPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-dawn-100 border border-dawn-300 text-sm text-dawn-900 placeholder:text-dawn-600/70 focus:outline-none focus:border-wave-700 focus:ring-1 focus:ring-wave-700"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="about-message"
                      className="block text-xs font-medium text-dawn-700"
                    >
                      {copy.messageLabel}
                    </label>
                    <textarea
                      id="about-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (error) setError('');
                        if (unavailableNotice) setUnavailableNotice(false);
                      }}
                      placeholder={copy.messagePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-dawn-100 border border-dawn-300 text-sm text-dawn-900 placeholder:text-dawn-600/70 focus:outline-none focus:border-wave-700 focus:ring-1 focus:ring-wave-700 resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="pt-1">
                    <PrecisionButton type="submit" variant="primary">
                      {copy.submitLabel}
                    </PrecisionButton>
                  </div>
                </form>

                {unavailableNotice && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-lg bg-amber-50 border border-amber-200 px-4 py-4 text-sm text-amber-950"
                  >
                    <Info
                      className="w-5 h-5 text-amber-700 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p>{copy.unavailableMessage}</p>
                      <a
                        href="mailto:waveiot.tech@gmail.com"
                        className="inline-block font-medium text-wave-800 underline underline-offset-4 hover:text-wave-900"
                      >
                        waveiot.tech@gmail.com
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
