import React, { useState } from 'react';
import { Building2, Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { WAVEIOT_OFFICE_IMAGE } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface InteractiveLocationCardProps {
  mapTitle: string;
  mapCta: string;
  hqImageAlt: string;
  hqImageCaption: string;
  mapTabLabel: string;
  hqTabLabel: string;
  copyAddressLabel: string;
  copiedAddressLabel: string;
}

const EINDHOVEN_ADDRESS_FULL =
  'WaveIoT.tech B.V., High Tech Campus 5, 5656 AE Eindhoven, The Netherlands';
const EINDHOVEN_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=High+Tech+Campus+5%2C+5656+AE+Eindhoven%2C+The+Netherlands';

/**
 * Interactive Studio HQ & Location Map Card for High Tech Campus 5, Eindhoven, The Netherlands.
 */
export const InteractiveLocationCard: React.FC<
  InteractiveLocationCardProps
> = ({
  mapTitle,
  mapCta,
  hqImageAlt,
  hqImageCaption,
  mapTabLabel,
  hqTabLabel,
  copyAddressLabel,
  copiedAddressLabel,
}) => {
  const [viewMode, setViewMode] = useState<'hq' | 'map'>('map');
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EINDHOVEN_ADDRESS_FULL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-dawn-300 bg-white overflow-hidden shadow-xs">
      {/* Top Interactive Mode Header */}
      <div className="px-4 py-3 border-b border-dawn-200 bg-dawn-50 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-dawn-900">
          <MapPin className="w-3.5 h-3.5 text-wave-700" aria-hidden="true" />
          <span>{mapTitle}</span>
        </div>

        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-dawn-200 border border-dawn-300">
          <button
            type="button"
            onClick={() => setViewMode('map')}
            aria-pressed={viewMode === 'map'}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'map'
                ? 'bg-white text-wave-800 shadow-xs'
                : 'text-dawn-600 hover:text-dawn-900'
            }`}
          >
            {mapTabLabel}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('hq')}
            aria-pressed={viewMode === 'hq'}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'hq'
                ? 'bg-white text-wave-800 shadow-xs'
                : 'text-dawn-600 hover:text-dawn-900'
            }`}
          >
            <Building2 className="w-3 h-3" aria-hidden="true" />
            <span>{hqTabLabel}</span>
          </button>
        </div>
      </div>

      {/* Viewport: Vector Locator Map or Illustrative WaveIoT.tech Corporate Image */}
      {viewMode === 'hq' ? (
        <div className="relative h-56 bg-dawn-200 overflow-hidden">
          <ResilientImage
            src={WAVEIOT_OFFICE_IMAGE}
            alt={hqImageAlt}
            aspectClassName="h-full w-full"
            fallbackTitle="WaveIoT.tech B.V."
            className="w-full h-full object-cover block"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06121e]/88 via-[#06121e]/55 to-transparent px-3 py-2">
            <p className="text-[11px] leading-snug text-white/90">
              {hqImageCaption}
            </p>
          </div>
        </div>
      ) : (
        <a
          href={EINDHOVEN_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block h-56 bg-[#EDF1F5] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700"
        >
          <svg
            viewBox="0 0 460 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          >
            <rect width="460" height="220" fill="#EDF1F5" />
            <path
              d="M0 44 H460 M0 96 H460 M0 152 H460 M64 0 V220 M158 0 V220 M256 0 V220 M360 0 V220"
              stroke="#DCE3EC"
              strokeWidth="2"
            />
            <path
              d="M-12 146 Q135 120 230 102 T475 58"
              stroke="#C5D9EA"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M142 0 Q186 105 246 220"
              stroke="#FFFFFF"
              strokeWidth="6"
            />
            <path
              d="M32 184 L208 90 L422 156"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <circle
              cx="230"
              cy="102"
              r="46"
              fill="#1D5B8C"
              fillOpacity="0.08"
              stroke="#1D5B8C"
              strokeOpacity="0.24"
              strokeDasharray="4 4"
            />
            <circle
              cx="230"
              cy="102"
              r="24"
              fill="#1D5B8C"
              fillOpacity="0.16"
            />
            <circle cx="230" cy="102" r="9" fill="#1D5B8C" />
            <circle cx="230" cy="102" r="3.5" fill="#FFFFFF" />
          </svg>

          <div className="absolute bottom-3 left-3 rounded-md bg-white/95 border border-dawn-300 px-2.5 py-1 text-[11px] font-medium text-dawn-800 tabular-nums">
            51.4101° N · 5.4549° E · Eindhoven, HTC 5
          </div>
        </a>
      )}

      {/* Footer Actions */}
      <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 border-t border-dawn-200 bg-white">
        <button
          type="button"
          onClick={handleCopyAddress}
          className="inline-flex items-center gap-1.5 text-xs text-dawn-700 hover:text-wave-800 transition-colors"
        >
          {copied ? (
            <>
              <Check
                className="w-3.5 h-3.5 text-emerald-700"
                aria-hidden="true"
              />
              <span className="font-medium text-emerald-700">
                {copiedAddressLabel}
              </span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-dawn-500" aria-hidden="true" />
              <span>{copyAddressLabel}</span>
            </>
          )}
        </button>

        <a
          href={EINDHOVEN_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-wave-700 hover:text-wave-900 whitespace-nowrap shrink-0"
        >
          <span>{mapCta}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
