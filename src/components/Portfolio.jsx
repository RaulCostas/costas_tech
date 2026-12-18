import React, { useState } from 'react';
import {
  Car,
  Wrench,
  Stethoscope,
  Brain,
  GraduationCap,
  Boxes,
  Scale,
  Sparkles,
  Calculator,
  Check,
  ArrowRight,
  Code2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_SYSTEMS,
  CUSTOM_OPTION_ID,
} from '../data/siteContent';
import SystemPreviewFrame from './SystemPreviewFrame';

const ICON_MAP = {
  Car,
  Wrench,
  Stethoscope,
  Brain,
  GraduationCap,
  Boxes,
  Scale,
  Sparkles,
  Calculator,
};

export default function Portfolio({ lang, t, onSelectSystem }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [inspectedSystem, setInspectedSystem] = useState(null);

  const filteredSystems =
    activeCategory === 'all'
      ? PORTFOLIO_SYSTEMS
      : PORTFOLIO_SYSTEMS.filter((sys) => sys.category === activeCategory);

  const getCategoryCount = (catId) => {
    if (catId === 'all') return PORTFOLIO_SYSTEMS.length;
    return PORTFOLIO_SYSTEMS.filter((s) => s.category === catId).length;
  };

  return (
    <section
      id="portafolio"
      className="py-20 sm:py-24 lg:py-28 bg-[#F8FAFC] bg-tech-grid-light text-[#0B192C] border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B192C] text-[#00D8FF] font-mono text-xs font-semibold tracking-wider shadow-sm">
            {t.portfolio.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#0B192C] tracking-tight leading-tight">
            {t.portfolio.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.portfolio.subtitle}
          </p>
          <div className="pt-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0088A8] shrink-0" />
              <span>{t.portfolio.confidentialNote}</span>
            </span>
          </div>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = getCategoryCount(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B192C] text-white shadow-md ring-2 ring-[#00D8FF]'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0B192C]/40 hover:text-[#0B192C]'
                }`}
              >
                <span>{cat.label[lang]}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md font-mono text-[11px] ${
                    isActive
                      ? 'bg-[#00D8FF] text-[#0B192C] font-bold'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Systems Grid (3x3 Desktop Layout for 9 Production Systems) */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredSystems.map((system) => {
            const IconComponent = ICON_MAP[system.icon] || Code2;
            const content = system[lang];

            return (
              <article
                key={system.id}
                className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0B192C]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Screenshot-Ready Application Container */}
                <SystemPreviewFrame
                  system={system}
                  lang={lang}
                  IconComponent={IconComponent}
                  onExpand={setInspectedSystem}
                  expandAriaLabel={t.portfolio.expandPreviewAria}
                />

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3.5">
                    {/* Technical Icon + Category Badge + Code */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-[#0B192C] font-mono text-xs font-semibold">
                        <IconComponent className="w-3.5 h-3.5 text-[#0088A8]" />
                        {content.categoryLabel}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {system.code}
                      </span>
                    </div>

                    {/* Anonymized Real Production Case Badge */}
                    {content.deploymentBadge && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="truncate">{content.deploymentBadge}</span>
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="text-xl font-bold text-[#0B192C] leading-snug group-hover:text-[#0F233D]">
                      {content.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-slate-600 leading-relaxed">{content.description}</p>
                  </div>

                  {/* 3 Key Modules + Request Demo Action */}
                  <div className="space-y-5 pt-2 border-t border-slate-100">
                    <div>
                      <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                        // {t.portfolio.keyModulesLabel}
                      </div>
                      <ul className="space-y-2">
                        {content.modules.map((mod, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-700"
                          >
                            <span className="mt-0.5 w-4 h-4 rounded-full bg-[#0B192C] text-[#00D8FF] flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSystem(system.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B192C] hover:bg-[#0F233D] text-white font-semibold text-sm transition-all duration-200 group/btn cursor-pointer shadow-sm"
                    >
                      <span>{t.portfolio.requestDemoBtn}</span>
                      <ArrowRight className="w-4 h-4 text-[#00D8FF] group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Highlighted Multi-Industry Custom Development Banner */}
        <div className="mt-14 sm:mt-16 relative rounded-2xl bg-[#0B192C] border-2 border-[#00D8FF] p-7 sm:p-10 lg:p-12 shadow-cyan-glow overflow-hidden">
          <div
            className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 rounded-full opacity-20 blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(0,216,255,0.6) 0%, rgba(11,25,44,0) 70%)',
            }}
            aria-hidden="true"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0F233D] border border-[#1E3A5F] font-mono text-xs font-semibold text-[#00D8FF]">
                {t.portfolio.customBanner.badge}
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-[1.65rem] font-extrabold text-white leading-snug">
                {t.portfolio.customBanner.text}
              </h3>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onSelectSystem(CUSTOM_OPTION_ID)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#00D8FF] hover:bg-[#26E0FF] text-[#0B192C] font-extrabold text-sm sm:text-base transition-all duration-200 shadow-cyan-glow-sm cursor-pointer"
              >
                <span>{t.portfolio.customBanner.cta}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Quick-Inspect Modal */}
      {inspectedSystem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-system-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B192C]/80 backdrop-blur-sm"
          onClick={() => setInspectedSystem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <SystemPreviewFrame
              system={inspectedSystem}
              lang={lang}
              IconComponent={ICON_MAP[inspectedSystem.icon] || Code2}
              large
            />
            <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#0088A8] uppercase">
                      {inspectedSystem.code} • {inspectedSystem[lang].categoryLabel}
                    </span>
                    {inspectedSystem[lang].deploymentBadge && (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {inspectedSystem[lang].deploymentBadge}
                      </span>
                    )}
                  </div>
                  <h3
                    id="modal-system-title"
                    className="text-xl sm:text-2xl font-extrabold text-[#0B192C]"
                  >
                    {inspectedSystem[lang].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedSystem(null)}
                  aria-label={t.portfolio.modalClose}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {inspectedSystem[lang].description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {inspectedSystem[lang].modules.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-[#0B192C] flex items-start gap-2"
                  >
                    <Check className="w-4 h-4 text-[#0088A8] shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-500 italic flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0088A8] shrink-0" />
                <span>{t.portfolio.modalTechNote}</span>
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setInspectedSystem(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-sm cursor-pointer"
                >
                  {t.portfolio.modalClose}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = inspectedSystem.id;
                    setInspectedSystem(null);
                    onSelectSystem(id);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#0F233D] text-white font-bold text-sm cursor-pointer"
                >
                  <span>{t.portfolio.requestDemoBtn}</span>
                  <ArrowRight className="w-4 h-4 text-[#00D8FF]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
