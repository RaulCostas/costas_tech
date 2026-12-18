import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { CONTACT_INFO } from '../data/siteContent';

export default function Footer({ t }) {
  const navLinks = [
    { label: t.nav.home, href: '#inicio' },
    { label: t.nav.solutions, href: '#soluciones' },
    { label: t.nav.portfolio, href: '#portafolio' },
    { label: t.nav.process, href: '#proceso' },
    { label: t.nav.contact, href: '#contacto' },
  ];

  return (
    <footer className="bg-[#07111E] border-t border-[#1E3A5F] text-[#A8C0D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-block focus:outline-none rounded-lg">
              <BrandLogo />
            </a>
            <p className="text-sm text-[#A8C0D6] leading-relaxed max-w-md">
              {t.footer.description}
            </p>
            <div className="text-xs font-mono text-[#5A6E82]">
              &lt;/&gt; {t.footer.founderCredit}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              // {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#A8C0D6] hover:text-[#00D8FF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              // {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00D8FF] shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#00D8FF] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00D8FF] shrink-0" />
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00D8FF] transition-colors"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#00D8FF] shrink-0" />
                <a
                  href={CONTACT_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00D8FF] transition-colors"
                >
                  {CONTACT_INFO.website}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#00D8FF] shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-[#1E3A5F]/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A6E82]">
          <p className="text-[#A8C0D6]/85 text-center sm:text-left">{t.footer.copyright}</p>
          <span className="font-mono text-[#5A6E82]">costastech.com • ES / EN</span>
        </div>
      </div>
    </footer>
  );
}
