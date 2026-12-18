import React from 'react';
import {
  AlertCircle,
  Box,
  Cpu,
  Globe,
  Layers,
  Package,
  Palette,
  Sparkles,
} from 'lucide-react';
import { ArchitectureLayerItem } from '../i18n/translations';
import { SpotlightCard } from './SpotlightCard';

interface WebsiteSystemArchitectureProps {
  eyebrow: string;
  heading: string;
  lead: string;
  layers: ArchitectureLayerItem[];
  transparencyHeading: string;
  transparencyLead: string;
  notImplementedItems: string[];
  connectsToLayerPrefix?: string;
}

const LAYER_ICONS = [Layers, Palette, Box, Sparkles, Globe, Package];

/**
 * Verified Website Software Architecture Section.
 * Documents the exact 6 frontend software layers present in this repository
 * and explicitly distinguishes them from unimplemented Edge-AI / backend systems.
 */
export const WebsiteSystemArchitecture: React.FC<
  WebsiteSystemArchitectureProps
> = ({
  eyebrow,
  heading,
  lead,
  layers,
  transparencyHeading,
  transparencyLead,
  notImplementedItems,
  connectsToLayerPrefix = '→ Connects to layer ',
}) => {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-wave-700">
          <Cpu className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-dawn-900 headline-balance">
          {heading}
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-dawn-600">
          {lead}
        </p>
      </div>

      {/* Connected Six-Layer Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {layers.map((layer, idx) => {
          const Icon = LAYER_ICONS[idx % LAYER_ICONS.length];
          return (
            <SpotlightCard key={layer.index} className="p-5 sm:p-6">
              <div className="h-full flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-wave-50 border border-wave-200 text-wave-700">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-wave-700 tabular-nums">
                      {layer.index}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-semibold text-dawn-900">
                      {layer.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-wave-800">
                      {layer.technology}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-dawn-600">
                    {layer.responsibility}
                  </p>
                </div>

                {idx < layers.length - 1 && (
                  <div className="pt-2 border-t border-dawn-200 text-[11px] font-medium text-dawn-500 tabular-nums">
                    {connectsToLayerPrefix}0{idx + 2}
                  </div>
                )}
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Architecture Transparency Boundary Box */}
      <div className="rounded-xl border border-dawn-300 bg-dawn-50 p-5 sm:p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-dawn-900">
          <AlertCircle className="w-4 h-4 text-wave-700 shrink-0" aria-hidden="true" />
          <span>{transparencyHeading}</span>
        </div>
        <p className="text-xs sm:text-sm text-dawn-700">{transparencyLead}</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
          {notImplementedItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-lg bg-white border border-dawn-200 px-3 py-2 text-xs text-dawn-700"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-dawn-400 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
