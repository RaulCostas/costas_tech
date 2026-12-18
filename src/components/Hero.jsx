import React from 'react';
import {
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  Activity,
  Database,
  Shield,
  Terminal,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteContent';

export default function Hero({ t, lang }) {
  const whatsappText = encodeURIComponent(
    lang === 'es'
      ? 'Hola Costas Tech, me gustaría agendar una consultoría sobre desarrollo de software a medida.'
      : 'Hello Costas Tech, I would like to schedule a consultation regarding custom software development.'
  );

  return (
    <section
      id="inicio"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-[#0B192C] bg-tech-grid-dark"
    >
      {/* Ambient Radial Accents */}
      <div
        className="pointer-events-none absolute -top-28 right-1/4 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(0,216,255,0.45) 0%, rgba(11,25,44,0) 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(0,216,255,0.35) 0%, rgba(11,25,44,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            {/* Top Monospaced Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0F233D] border border-[#1E3A5F] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#00D8FF] animate-pulse" />
              <span className="font-mono text-xs sm:text-[13px] font-medium tracking-wider text-[#00D8FF]">
                {t.hero.badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-[3.35rem] font-extrabold text-white tracking-tight leading-[1.13]">
              {t.hero.title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-[#A8C0D6] leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#portafolio"
                className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-[#00D8FF] hover:bg-[#26E0FF] text-[#0B192C] font-bold text-sm sm:text-[15px] whitespace-nowrap transition-all duration-200 shadow-cyan-glow"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
              </a>

              <a
                href={`${CONTACT_INFO.whatsappUrl}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-[#0F233D]/90 hover:bg-[#132C4D] text-white border border-[#1E3A5F] hover:border-[#00D8FF]/70 font-semibold text-sm sm:text-[15px] whitespace-nowrap transition-all duration-200"
              >
                <MessageSquare className="w-4 h-4 text-[#00D8FF] shrink-0" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Key B2B Metrics Bar */}
            <div className="pt-6 border-t border-[#1E3A5F]/80 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl">
              {t.hero.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-xl sm:text-2xl font-extrabold font-mono text-[#00D8FF]">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#A8C0D6] leading-snug">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Enterprise Modular Dashboard Mockup */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-[#0F233D] border border-[#1E3A5F] shadow-2xl overflow-hidden">
              {/* Top Cyan Accent Line */}
              <div className="h-1 w-full bg-gradient-to-r from-[#00D8FF] via-[#00D8FF]/60 to-transparent" />

              {/* Window Chrome Header */}
              <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#0B192C]/90 border-b border-[#1E3A5F]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1E3A5F] shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00D8FF] shrink-0" />
                  <span className="ml-1.5 font-mono text-[11px] text-[#A8C0D6] truncate">
                    {t.hero.mockup.windowTitle}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#00D8FF]/12 border border-[#00D8FF]/35 font-mono text-[10px] font-semibold text-[#00D8FF] shrink-0 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D8FF]" />
                  {t.hero.mockup.statusBadge}
                </span>
              </div>

              {/* Dashboard Body */}
              <div className="p-5 sm:p-6 space-y-5">
                {/* Architecture Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#0B192C] border border-[#1E3A5F] text-[#00D8FF]">
                      <Terminal className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-[#5A6E82] uppercase">
                        &lt;/&gt; ARCHITECTURE v4.2
                      </div>
                      <div className="text-sm font-bold text-white">
                        {t.hero.mockup.moduleHeader}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#00D8FF] bg-[#0B192C] px-2.5 py-1 rounded-md border border-[#1E3A5F]">
                    99.98% SLA
                  </span>
                </div>

                {/* Dual Telemetry Cards */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-xl bg-[#0B192C] border border-[#1E3A5F]">
                    <div className="flex items-center justify-between text-[#5A6E82] mb-1.5">
                      <span className="text-[11px] font-medium text-[#A8C0D6]">
                        {t.hero.mockup.metric1Label}
                      </span>
                      <Activity className="w-3.5 h-3.5 text-[#00D8FF]" />
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold font-mono text-white">
                      {t.hero.mockup.metric1Value}
                    </div>
                    <div className="mt-1 text-[11px] text-[#00D8FF]">{t.hero.mockup.metric1Sub}</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B192C] border border-[#1E3A5F]">
                    <div className="flex items-center justify-between text-[#5A6E82] mb-1.5">
                      <span className="text-[11px] font-medium text-[#A8C0D6]">
                        {t.hero.mockup.metric2Label}
                      </span>
                      <Database className="w-3.5 h-3.5 text-[#00D8FF]" />
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold font-mono text-white">
                      {t.hero.mockup.metric2Value}
                    </div>
                    <div className="mt-1 text-[11px] text-[#A8C0D6]">{t.hero.mockup.metric2Sub}</div>
                  </div>
                </div>

                {/* Telemetry Throughput Bar Chart */}
                <div className="p-4 rounded-xl bg-[#0B192C]/80 border border-[#1E3A5F]">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[11px] text-[#A8C0D6]">
                      API • MULTI-TENANT WORKFLOWS
                    </span>
                    <span className="font-mono text-[11px] text-[#00D8FF]">HTTPS / TLS 1.3</span>
                  </div>
                  <div className="grid grid-cols-12 gap-1.5 items-end h-16">
                    {[38, 52, 46, 68, 62, 78, 72, 86, 80, 92, 88, 100].map((height, idx) => (
                      <div
                        key={idx}
                        className="rounded-t transition-all duration-300"
                        style={{
                          height: `${height}%`,
                          backgroundColor:
                            idx >= 9
                              ? '#00D8FF'
                              : idx >= 6
                              ? 'rgba(0, 216, 255, 0.55)'
                              : 'rgba(30, 58, 95, 0.95)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Connected System Modules */}
                <div className="space-y-2.5">
                  {t.hero.mockup.pillars.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#0B192C] border border-[#1E3A5F] hover:border-[#00D8FF]/50 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-2 py-0.5 rounded bg-[#00D8FF]/12 font-mono text-[11px] font-semibold text-[#00D8FF] shrink-0">
                          {pillar.code}
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-white truncate">
                          {pillar.name}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#A8C0D6] shrink-0 ml-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00D8FF]" />
                        {pillar.state}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer Security Badge */}
                <div className="pt-2 border-t border-[#1E3A5F]/70 flex items-center gap-2 text-[11px] text-[#5A6E82] font-mono">
                  <Shield className="w-3.5 h-3.5 text-[#00D8FF] shrink-0" />
                  <span className="text-[#A8C0D6]/80 truncate">{t.hero.mockup.footerNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
