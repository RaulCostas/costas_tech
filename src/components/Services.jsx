import React from 'react';
import { Layers, ShoppingCart, Globe, ShieldCheck } from 'lucide-react';

const SERVICE_ICONS = {
  Layers,
  ShoppingCart,
  Globe,
  ShieldCheck,
};

export default function Services({ t }) {
  return (
    <section
      id="soluciones"
      className="py-20 sm:py-24 lg:py-28 bg-[#0B192C] bg-tech-grid-dark relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F233D] border border-[#1E3A5F] font-mono text-xs font-semibold text-[#00D8FF] tracking-wider">
            {t.services.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-base sm:text-lg text-[#A8C0D6] leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {t.services.items.map((item) => {
            const IconComponent = SERVICE_ICONS[item.icon] || Layers;
            return (
              <div
                key={item.code}
                className="group relative rounded-2xl bg-[#0F233D] border border-[#1E3A5F] hover:border-[#00D8FF]/70 p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#0B192C] border border-[#1E3A5F] group-hover:border-[#00D8FF]/60 flex items-center justify-center text-[#00D8FF] transition-colors shadow-cyan-glow-sm">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#00D8FF] bg-[#0B192C] px-3 py-1 rounded-md border border-[#1E3A5F]">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#A8C0D6] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Tech Deliverable Pills */}
                <div className="mt-6 pt-5 border-t border-[#1E3A5F]/80 flex flex-wrap gap-2">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#0B192C] border border-[#1E3A5F] font-mono text-xs text-[#A8C0D6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
