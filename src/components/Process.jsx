import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Process({ t }) {
  return (
    <section
      id="proceso"
      className="py-20 sm:py-24 lg:py-28 bg-white text-[#0B192C] border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0B192C] text-[#00D8FF] font-mono text-xs font-semibold tracking-wider">
            {t.process.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#0B192C] tracking-tight">
            {t.process.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.process.subtitle}
          </p>
        </div>

        {/* 4-Step Engineering Flow */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {t.process.steps.map((step, index) => {
            const isLast = index === t.process.steps.length - 1;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl bg-[#F8FAFC] border border-slate-200/90 hover:border-[#0B192C]/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-lg"
              >
                <div>
                  {/* Step Number & Connector Arrow */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0B192C] text-[#00D8FF] font-mono text-lg font-extrabold shadow-sm">
                      {step.number}
                    </div>
                    {!isLast && (
                      <ArrowRight
                        className="hidden lg:block w-5 h-5 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Step Title */}
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0B192C] mb-3 leading-snug">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Verifiable Deliverable */}
                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs font-mono font-semibold text-[#0B192C]">
                  <CheckCircle2 className="w-4 h-4 text-[#0088A8] shrink-0" />
                  <span>{step.deliverable}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
