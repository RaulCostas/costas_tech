import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';

export default function SystemPreviewFrame({
  system,
  lang,
  IconComponent,
  onExpand,
  expandAriaLabel,
  large = false,
}) {
  const [hasRealImage, setHasRealImage] = useState(false);
  const content = system[lang];
  const stats = system.previewStats;

  return (
    <div
      className={`relative w-full ${
        large ? 'aspect-[16/9]' : 'aspect-[16/10]'
      } bg-[#0B192C] overflow-hidden select-none border-b border-slate-200 group/frame`}
    >
      {/* Top Browser/App Window Bar */}
      <div className="relative z-20 flex items-center justify-between px-3.5 py-2 bg-[#081322] border-b border-[#1E3A5F]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#1E3A5F]" />
          <span className="w-2 h-2 rounded-full bg-[#1E3A5F]" />
          <span className="w-2 h-2 rounded-full bg-[#00D8FF]" />
          <span className="ml-2 font-mono text-[10px] text-[#A8C0D6] tracking-wide truncate max-w-[175px] sm:max-w-[220px]">
            app.costastech.com/{system.id}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-1.5 py-0.5 rounded bg-[#0F233D] border border-[#1E3A5F] font-mono text-[10px] font-semibold text-[#00D8FF]">
            {system.code}
          </span>
          {onExpand && (
            <button
              type="button"
              onClick={() => onExpand(system)}
              aria-label={expandAriaLabel}
              className="p-1 rounded bg-[#0F233D] hover:bg-[#1E3A5F] text-[#A8C0D6] hover:text-[#00D8FF] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Real Screenshot Slot (auto-activates as soon as image file is placed in public/screenshots/) */}
      <img
        src={system.screenshot}
        alt={content.title}
        loading="lazy"
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth > 0) {
            setHasRealImage(true);
          }
        }}
        onError={() => setHasRealImage(false)}
        className={`absolute inset-x-0 bottom-0 top-[33px] w-full h-[calc(100%-33px)] object-cover object-top transition-opacity duration-300 z-10 ${
          hasRealImage ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Clean Architectural UI Wireframe Fallback (visible when screenshot is not yet inserted) */}
      {!hasRealImage && (
        <div className="relative h-[calc(100%-33px)] p-3.5 sm:p-4 bg-[#0B192C] bg-tech-grid-dark flex flex-col justify-between">
          {/* Ambient Cyan Glow */}
          <div
            className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full opacity-20 blur-2xl"
            style={{
              background: 'radial-gradient(circle, rgba(0,216,255,0.6) 0%, rgba(11,25,44,0) 70%)',
            }}
            aria-hidden="true"
          />

          {/* Simulated App Top Bar */}
          <div className="relative flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#0F233D] border border-[#00D8FF]/40 flex items-center justify-center text-[#00D8FF] shrink-0">
                <IconComponent className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-[#00D8FF] uppercase tracking-wider">
                  {typeof stats.accentTag === 'object' ? stats.accentTag[lang] : stats.accentTag}
                </div>
                <div className="text-xs font-semibold text-white truncate">{content.categoryLabel}</div>
              </div>
            </div>

            <span className="px-2 py-0.5 rounded-full bg-[#00D8FF]/12 border border-[#00D8FF]/30 font-mono text-[10px] text-[#00D8FF] shrink-0">
              LIVE UI
            </span>
          </div>

          {/* Simulated Dashboard Widgets */}
          <div className="relative grid grid-cols-12 gap-2.5 my-auto py-2">
            {/* KPI 1 */}
            <div className="col-span-5 p-2.5 rounded-lg bg-[#0F233D]/95 border border-[#1E3A5F]">
              <div className="text-[10px] text-[#A8C0D6] truncate">{stats.kpiLabel[lang]}</div>
              <div className="mt-0.5 text-base sm:text-lg font-extrabold font-mono text-white">
                {stats.kpiValue}
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#0B192C] overflow-hidden">
                <div className="h-full w-4/5 bg-[#00D8FF] rounded-full" />
              </div>
            </div>

            {/* KPI 2 + Mini Table */}
            <div className="col-span-7 p-2.5 rounded-lg bg-[#0F233D]/95 border border-[#1E3A5F] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#A8C0D6] truncate">
                  {stats.secondaryLabel[lang]}
                </span>
                <span className="font-mono text-xs font-bold text-[#00D8FF]">
                  {stats.secondaryValue}
                </span>
              </div>
              <div className="space-y-1.5 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D8FF]" />
                  <div className="h-1.5 flex-1 rounded bg-[#1E3A5F]" />
                  <div className="h-1.5 w-8 rounded bg-[#00D8FF]/45" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D8FF]/60" />
                  <div className="h-1.5 w-3/4 rounded bg-[#1E3A5F]" />
                  <div className="h-1.5 w-10 rounded bg-[#1E3A5F]" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Screenshot Path Hint Bar */}
          <div className="relative flex items-center justify-between text-[10px] font-mono text-[#5A6E82] pt-1 border-t border-[#1E3A5F]/60">
            <span className="truncate text-[#A8C0D6]/75">16:10 • HD SCREENSHOT READY</span>
            <span className="text-[#00D8FF]">&lt;/&gt; Costas TECH</span>
          </div>
        </div>
      )}
    </div>
  );
}
