import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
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
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden bg-[#0B192C] bg-tech-grid-dark"
    >
      {/* Centered Ambient Cyan Glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(0,216,255,0.48) 0%, rgba(11,25,44,0) 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Monospaced Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0F233D] border border-[#1E3A5F] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#00D8FF] animate-pulse" />
          <span className="font-mono text-xs sm:text-[13px] font-medium tracking-wider text-[#00D8FF]">
            {t.hero.badge}
          </span>
        </div>

        {/* Main Centered Headline */}
        <h1 className="mt-7 text-3xl sm:text-5xl lg:text-[3.45rem] font-extrabold text-white tracking-tight leading-[1.14] max-w-4xl mx-auto">
          {t.hero.title}
        </h1>

        {/* Centered Subtitle */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-[#A8C0D6] leading-relaxed max-w-2xl mx-auto">
          {t.hero.subtitle}
        </p>

        {/* Centered Primary & Secondary Action Buttons */}
        <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
          <a
            href="#portafolio"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#00D8FF] hover:bg-[#26E0FF] text-[#0B192C] font-bold text-sm sm:text-base whitespace-nowrap transition-all duration-200 shadow-cyan-glow"
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5] shrink-0" />
          </a>

          <a
            href={`${CONTACT_INFO.whatsappUrl}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#0F233D]/90 hover:bg-[#132C4D] text-white border border-[#1E3A5F] hover:border-[#00D8FF]/70 font-semibold text-sm sm:text-base whitespace-nowrap transition-all duration-200"
          >
            <MessageSquare className="w-4 h-4 text-[#00D8FF] shrink-0" />
            <span>{t.hero.secondaryCta}</span>
          </a>
        </div>

        {/* Clean Centered Key Metrics Strip */}
        <div className="mt-14 pt-8 border-t border-[#1E3A5F]/75 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
          {t.hero.stats.map((stat, idx) => (
            <div
              key={idx}
              className="px-5 py-4 rounded-2xl bg-[#0F233D]/65 border border-[#1E3A5F]/80"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#00D8FF]">
                {stat.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-[#A8C0D6] leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
