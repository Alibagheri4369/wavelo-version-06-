import React, { useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CognitiveTabItem } from '../i18n/translations';

interface CognitiveFeatureTabsProps {
  eyebrow: string;
  heading: string;
  body: string;
  tabs: CognitiveTabItem[];
}

/**
 * Interactive Feature Strip with WAI-ARIA compliant tablist (COACH, ONBOARDING, ATTENTION, PRIVACY).
 * Supports click selection as well as ArrowLeft / ArrowRight / Home / End keyboard navigation.
 */
export const CognitiveFeatureTabs: React.FC<CognitiveFeatureTabsProps> = ({
  eyebrow,
  heading,
  body,
  tabs,
}) => {
  const [activeId, setActiveId] = useState<CognitiveTabItem['id']>(
    tabs[0]?.id ?? 'coach'
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId)
  );
  const activeTab = tabs[activeIndex] ?? tabs[0];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = tabs.length - 1;
    }
    if (nextIdx !== null && tabs[nextIdx]) {
      e.preventDefault();
      setActiveId(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  if (!activeTab) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-7 space-y-2.5">
          <p className="text-xs font-semibold tracking-wide text-wave-700">
            {eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-dawn-900 headline-balance">
            {heading}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-dawn-600 max-w-2xl">
            {body}
          </p>
        </div>

        {/* Accessible Tablist */}
        <div className="lg:col-span-5 flex lg:justify-end">
          <div
            role="tablist"
            aria-label={heading}
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-dawn-200/80 border border-dawn-300"
          >
            {tabs.map((tab, idx) => {
              const selected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`feature-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`feature-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-[38px] px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wave-700 ${
                    selected
                      ? 'bg-wave-700 text-white shadow-xs'
                      : 'text-dawn-700 hover:text-dawn-900 hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Tabpanel */}
      <div
        id={`feature-panel-${activeTab.id}`}
        role="tabpanel"
        aria-labelledby={`feature-tab-${activeTab.id}`}
        className="rounded-2xl border border-dawn-300 bg-white p-6 sm:p-8 shadow-2xs"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-2.5">
            <span className="inline-block text-xs font-semibold text-wave-700 tracking-wide">
              {activeTab.label}
            </span>
            <h3 className="font-display text-xl font-semibold text-dawn-900">
              {activeTab.title}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-dawn-600">
              {activeTab.summary}
            </p>
          </div>

          <ul className="lg:col-span-5 space-y-3 pt-1 lg:border-l lg:border-dawn-200 lg:pl-6">
            {activeTab.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-dawn-700"
              >
                <CheckCircle2
                  className="w-4 h-4 text-wave-700 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
