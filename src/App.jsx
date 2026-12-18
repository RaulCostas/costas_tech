import React, { useState, useEffect } from 'react';
import { TRANSLATIONS } from './data/siteContent';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  const [lang, setLang] = useState('es');
  const [selectedSystem, setSelectedSystem] = useState('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  const handleSelectSystemForDemo = (systemId) => {
    setSelectedSystem(systemId);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B192C] text-white">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main className="flex-1">
        <Hero t={t} lang={lang} />
        <Portfolio lang={lang} t={t} onSelectSystem={handleSelectSystemForDemo} />
        <Services t={t} />
        <Process t={t} />
        <Contact
          lang={lang}
          t={t}
          selectedSystem={selectedSystem}
          onChangeSelectedSystem={setSelectedSystem}
        />
      </main>

      <Footer t={t} />
      <WhatsAppFloat t={t} />
    </div>
  );
}
