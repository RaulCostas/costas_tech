import React from 'react';
import { CONTACT_INFO } from '../data/siteContent';

export default function WhatsAppFloat({ t }) {
  const encodedMsg = encodeURIComponent(t.whatsappFloat.defaultMessage);

  return (
    <div className="fixed bottom-5 right-5 z-40 group">
      {/* Discrete Hover Tooltip */}
      <span className="pointer-events-none absolute right-15 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg bg-[#0F233D] border border-[#1E3A5F] text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg hidden sm:block">
        {t.whatsappFloat.tooltip}
      </span>

      <a
        href={`${CONTACT_INFO.whatsappUrl}?text=${encodedMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsappFloat.ariaLabel}
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#0F233D] hover:bg-[#132C4D] border border-[#00D8FF]/60 hover:border-[#00D8FF] text-[#00D8FF] flex items-center justify-center shadow-lg hover:shadow-cyan-glow transition-all duration-200"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path d="M12.031 2C6.508 2 2.023 6.485 2.023 12.007c0 1.766.461 3.49 1.337 5.01L2 22l5.123-1.343a9.97 9.97 0 0 0 4.906 1.292h.004c5.522 0 10.007-4.485 10.007-10.007C22.04 6.485 17.554 2 12.031 2Zm5.822 14.139c-.246.693-1.432 1.325-1.983 1.409-.507.076-1.148.108-1.853-.116-.428-.136-.977-.318-1.68-.622-2.957-1.277-4.888-4.254-5.036-4.451-.147-.197-1.202-1.6-1.202-3.052 0-1.452.761-2.166 1.031-2.462.271-.296.591-.37.788-.37.197 0 .394.002.566.01.182.009.426-.069.667.509.246.591.837 2.044.911 2.192.074.148.123.32.025.517-.099.197-.148.32-.296.493-.147.172-.311.385-.443.517-.148.147-.302.307-.13.603.173.295.765 1.263 1.643 2.046 1.129 1.007 2.081 1.319 2.377 1.467.295.148.468.123.64-.074.173-.197.739-.862.936-1.158.197-.295.394-.246.665-.147.271.098 1.724.813 2.019.96.296.148.493.222.567.345.074.123.074.714-.172 1.407Z" />
        </svg>
      </a>
    </div>
  );
}
