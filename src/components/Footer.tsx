import React from 'react';
import { Linkedin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Language, PageRoute, TranslationContent } from '../i18n/translations';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  navCopy: TranslationContent['nav'];
  footerCopy: TranslationContent['footer'];
}

const LINKEDIN_URL =
  'https://www.linkedin.com/company/waveiot-tech/?viewAsMember=true';

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  language,
  onLanguageChange,
  navCopy,
  footerCopy,
}) => {
  return (
    <footer className="border-t border-dawn-200 bg-white mt-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-dawn-300">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="WaveIoT.tech"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-md"
            >
              <BrandLogo size="footer" />
            </button>
            <p className="text-sm text-dawn-600 max-w-sm">{footerCopy.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-dawn-600">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-dawn-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {navCopy.home}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('product')}
              className="hover:text-dawn-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {navCopy.product}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-dawn-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {navCopy.about}
            </button>
            <span aria-hidden="true" className="text-dawn-400">
              ·
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange(language === 'en' ? 'nl' : 'en')}
              className="text-wave-700 hover:text-wave-900 font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              {language === 'en' ? 'Nederlands' : 'English'}
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-dawn-600">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
            <span className="shrink-0">{footerCopy.rights}</span>
            <span className="hidden sm:inline text-dawn-400" aria-hidden="true">
              ·
            </span>
            <span className="break-words">{footerCopy.studioIdentity}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            <a
              href="mailto:waveiot.tech@gmail.com"
              className="text-dawn-700 hover:text-wave-800 transition-colors underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 rounded-sm"
            >
              waveiot.tech@gmail.com
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footerCopy.linkedinAriaLabel}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-dawn-300 bg-dawn-50 text-dawn-700 hover:border-wave-700 hover:text-wave-800 hover:bg-wave-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
