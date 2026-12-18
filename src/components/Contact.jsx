import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  UserCheck,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Loader2,
} from 'lucide-react';
import {
  CONTACT_INFO,
  PORTFOLIO_SYSTEMS,
  CUSTOM_OPTION_ID,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from '../data/siteContent';

export default function Contact({ lang, t, selectedSystem, onChangeSelectedSystem }) {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    description: '',
    botcheck: false,
  });
  const [highlightPulse, setHighlightPulse] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Highlight form selector whenever user clicks "Request Demo" or "Tell us about your project"
  useEffect(() => {
    if (selectedSystem) {
      setHighlightPulse(true);
      const timer = setTimeout(() => setHighlightPulse(false), 2600);
      return () => clearTimeout(timer);
    }
  }, [selectedSystem]);

  const getSelectedSystemLabel = (id) => {
    if (!id || id === CUSTOM_OPTION_ID) {
      return t.contact.form.customOption;
    }
    const found = PORTFOLIO_SYSTEMS.find((s) => s.id === id);
    return found ? found[lang].title : t.contact.form.customOption;
  };

  const currentInterestId = selectedSystem || CUSTOM_OPTION_ID;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errorMsg) setErrorMsg('');
    if (submitted) setSubmitted(false);
  };

  const validateForm = () => {
    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.description.trim()
    ) {
      setErrorMsg(t.contact.form.requiredError);
      return false;
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      setErrorMsg(t.contact.form.invalidEmailError);
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const buildFormattedMessage = () => {
    const interestLabel = getSelectedSystemLabel(currentInterestId);
    if (lang === 'es') {
      return [
        'Hola Costas Tech, solicito cotización / demo desde costastech.com:',
        `• Nombre: ${formData.fullName.trim()}`,
        `• Empresa / Institución: ${formData.company.trim() || 'No especificada'}`,
        ...(formData.email.trim() ? [`• Correo: ${formData.email.trim()}`] : []),
        `• Teléfono / WhatsApp: ${formData.phone.trim()}`,
        `• Sistema / Rubro: ${interestLabel}`,
        `• Detalle del proyecto: ${formData.description.trim()}`,
      ].join('\n');
    }
    return [
      'Hello Costas Tech, I am requesting a quote / demo from costastech.com:',
      `• Name: ${formData.fullName.trim()}`,
      `• Company / Institution: ${formData.company.trim() || 'Not specified'}`,
      ...(formData.email.trim() ? [`• Email: ${formData.email.trim()}`] : []),
      `• Phone / WhatsApp: ${formData.phone.trim()}`,
      `• System / Industry: ${interestLabel}`,
      `• Project details: ${formData.description.trim()}`,
    ].join('\n');
  };

  const handleSubmitWeb3Forms = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validateForm()) return;

    const interestLabel = getSelectedSystemLabel(currentInterestId);
    const trimmedEmail = formData.email.trim();

    const payload = {
      access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY,
      subject:
        lang === 'es'
          ? `Nueva solicitud web: ${interestLabel} — ${formData.fullName.trim()}`
          : `New web inquiry: ${interestLabel} — ${formData.fullName.trim()}`,
      from_name: 'Costas Tech Web (costastech.com)',
      name: formData.fullName.trim(),
      ...(trimmedEmail ? { email: trimmedEmail, replyto: trimmedEmail } : {}),
      empresa_o_institucion:
        formData.company.trim() || (lang === 'es' ? 'No especificada' : 'Not specified'),
      telefono_whatsapp: formData.phone.trim(),
      sistema_o_rubro: interestLabel,
      idioma_formulario: lang.toUpperCase(),
      message: formData.description.trim(),
      botcheck: formData.botcheck,
    };

    setIsSubmitting(true);
    setErrorMsg('');
    setSubmitted(false);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        setFormData({
          fullName: '',
          company: '',
          email: '',
          phone: '',
          description: '',
          botcheck: false,
        });
      } else {
        setErrorMsg(result.message || t.contact.form.networkError);
      }
    } catch {
      setErrorMsg(t.contact.form.networkError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenWhatsApp = () => {
    if (!validateForm()) return;
    const text = encodeURIComponent(buildFormattedMessage());
    window.open(`${CONTACT_INFO.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contacto"
      className="py-20 sm:py-24 lg:py-28 bg-[#0B192C] bg-tech-grid-dark relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F233D] border border-[#1E3A5F] font-mono text-xs font-semibold text-[#00D8FF] tracking-wider">
            {t.contact.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-tight">
            {t.contact.title}
          </h2>
          <p className="text-base sm:text-lg text-[#A8C0D6] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Founder & Corporate Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0F233D] border border-[#1E3A5F] p-7 sm:p-8 space-y-7">
              {/* Founder Profile Header */}
              <div className="pb-6 border-b border-[#1E3A5F]">
                <span className="font-mono text-xs text-[#00D8FF] uppercase tracking-wider">
                  // {t.contact.directCardTitle}
                </span>
                <div className="mt-4 flex items-center gap-4">
                  <div className="w-13 h-13 rounded-xl bg-[#0B192C] border border-[#00D8FF]/50 flex items-center justify-center text-[#00D8FF] font-mono font-extrabold text-lg shrink-0 shadow-cyan-glow-sm">
                    RC
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white">{CONTACT_INFO.founder}</h3>
                    <p className="text-sm text-[#00D8FF] font-medium mt-0.5 flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 shrink-0" />
                      <span>{t.contact.founderRole}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Contact Channels */}
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-[#0B192C] border border-[#1E3A5F] text-[#00D8FF] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#5A6E82] uppercase">
                      {t.contact.labels.location}
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-white">
                      {CONTACT_INFO.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-[#0B192C] border border-[#1E3A5F] text-[#00D8FF] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#5A6E82] uppercase">
                      {t.contact.labels.phone}
                    </div>
                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-semibold text-white hover:text-[#00D8FF] transition-colors"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-[#0B192C] border border-[#1E3A5F] text-[#00D8FF] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#5A6E82] uppercase">
                      {t.contact.labels.email}
                    </div>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-sm sm:text-base font-semibold text-white hover:text-[#00D8FF] transition-colors break-all"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-[#0B192C] border border-[#1E3A5F] text-[#00D8FF] shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-[#5A6E82] uppercase">
                      {t.contact.labels.website}
                    </div>
                    <a
                      href={CONTACT_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-semibold text-[#00D8FF] hover:underline"
                    >
                      {CONTACT_INFO.website}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div className="pt-4 border-t border-[#1E3A5F] space-y-3">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#0B192C] hover:bg-[#132C4D] text-white border border-[#00D8FF]/50 hover:border-[#00D8FF] font-semibold text-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-[#00D8FF]" />
                  <span>{t.contact.directWhatsappBtn}</span>
                </a>
                <p className="text-xs text-[#A8C0D6]/80 leading-relaxed">
                  {t.contact.guaranteeNote}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Bilingual Quote / Demo Form Connected to Web3Forms */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmitWeb3Forms}
              noValidate
              className={`rounded-2xl bg-[#0F233D] border p-7 sm:p-9 space-y-6 transition-all duration-300 ${
                highlightPulse
                  ? 'border-[#00D8FF] shadow-cyan-glow'
                  : 'border-[#1E3A5F]'
              }`}
            >
              {/* Web3Forms Anti-Spam Honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                checked={formData.botcheck}
                onChange={handleInputChange}
                className="hidden"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#1E3A5F]">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {t.contact.form.title}
                </h3>
                <span className="font-mono text-xs text-[#00D8FF]">
                  &lt;/&gt; {CONTACT_INFO.email}
                </span>
              </div>

              {/* Preselection Confirmation Banner */}
              {selectedSystem && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#00D8FF]/12 border border-[#00D8FF]/40 text-xs sm:text-sm text-white">
                  <Sparkles className="w-4 h-4 text-[#00D8FF] shrink-0" />
                  <div>
                    <span className="text-[#A8C0D6] mr-1.5">
                      {t.contact.form.preselectedNotice}
                    </span>
                    <strong className="text-[#00D8FF]">
                      {getSelectedSystemLabel(selectedSystem)}
                    </strong>
                  </div>
                </div>
              )}

              {/* Row 1: Full Name & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#A8C0D6] mb-2"
                  >
                    {t.contact.form.fullName} <span className="text-[#00D8FF]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder={t.contact.form.fullNamePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B192C] border border-[#1E3A5F] focus:border-[#00D8FF] text-white placeholder-[#5A6E82] text-sm transition-colors outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#A8C0D6] mb-2"
                  >
                    {t.contact.form.company}
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    disabled={isSubmitting}
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder={t.contact.form.companyPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B192C] border border-[#1E3A5F] focus:border-[#00D8FF] text-white placeholder-[#5A6E82] text-sm transition-colors outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Row 2: Phone/WhatsApp & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#A8C0D6] mb-2"
                  >
                    {t.contact.form.phone} <span className="text-[#00D8FF]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    disabled={isSubmitting}
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder={t.contact.form.phonePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B192C] border border-[#1E3A5F] focus:border-[#00D8FF] text-white placeholder-[#5A6E82] text-sm transition-colors outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#A8C0D6] mb-2"
                  >
                    {t.contact.form.email}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-[#0B192C] border border-[#1E3A5F] focus:border-[#00D8FF] text-white placeholder-[#5A6E82] text-sm transition-colors outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Row 3: System / Industry Dropdown */}
              <div>
                <label
                  htmlFor="contact-interest"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#A8C0D6] mb-2"
                >
                  {t.contact.form.interest} <span className="text-[#00D8FF]">*</span>
                </label>
                <select
                  id="contact-interest"
                  name="interest"
                  disabled={isSubmitting}
                  value={currentInterestId}
                  onChange={(e) => onChangeSelectedSystem(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B192C] border border-[#1E3A5F] focus:border-[#00D8FF] text-white text-sm transition-colors outline-none cursor-pointer disabled:opacity-60"
                >
                  <option value={CUSTOM_OPTION_ID} className="bg-[#0B192C] text-white">
                    {t.contact.form.customOption}
                  </option>
                  {PORTFOLIO_SYSTEMS.map((sys) => (
                    <option key={sys.id} value={sys.id} className="bg-[#0B192C] text-white">
                      {sys[lang].title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Row 4: Project Description */}
              <div>
                <label
                  htmlFor="contact-description"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#A8C0D6] mb-2"
                >
                  {t.contact.form.description} <span className="text-[#00D8FF]">*</span>
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder={t.contact.form.descriptionPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#0B192C] border border-[#1E3A5F] focus:border-[#00D8FF] text-white placeholder-[#5A6E82] text-sm transition-colors outline-none resize-y disabled:opacity-60"
                />
              </div>

              {/* Validation Error / Confirmation Alerts */}
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/15 border border-red-400/40 text-xs sm:text-sm text-red-200"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {submitted && !errorMsg && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#00D8FF]/12 border border-[#00D8FF]/45 text-xs sm:text-sm text-white"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#00D8FF] shrink-0" />
                  <span>{t.contact.form.successMessage}</span>
                </div>
              )}

              {/* Submit Buttons: Primary Web3Forms JSON POST + Secondary WhatsApp */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#00D8FF] hover:bg-[#26E0FF] disabled:opacity-70 disabled:cursor-not-allowed text-[#0B192C] font-extrabold text-sm sm:text-base transition-all duration-200 shadow-cyan-glow-sm hover:shadow-cyan-glow cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin stroke-[2.5]" />
                      <span>{t.contact.form.submittingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 stroke-[2.5]" />
                      <span>{t.contact.form.submitBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleOpenWhatsApp}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#0B192C] hover:bg-[#132C4D] text-[#A8C0D6] hover:text-white border border-[#1E3A5F] hover:border-[#00D8FF]/60 font-semibold text-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  <MessageSquare className="w-4 h-4 text-[#00D8FF]" />
                  <span>{t.contact.form.submitWhatsapp}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
