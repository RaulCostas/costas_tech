export const WEB3FORMS_ACCESS_KEY = '245a176d-5f03-4fbe-bd09-2dbc04dbae87';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export const CONTACT_INFO = {
  brandName: 'Costas TECH',
  brandTagline: 'Software Development',
  legalName: 'Costas Tech',
  founder: 'Raul Costas Delgadillo',
  location: 'La Paz, Bolivia',
  phoneDisplay: '(+591) 72002180',
  phoneRaw: '59172002180',
  whatsappUrl: 'https://wa.me/59172002180',
  email: 'contacto@costastech.com',
  website: 'costastech.com',
  websiteUrl: 'https://costastech.com',
};

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'automotive', label: { es: 'Automotriz', en: 'Automotive' } },
  { id: 'health', label: { es: 'Salud & Bienestar', en: 'Health & Wellness' } },
  { id: 'education', label: { es: 'Educación', en: 'Education' } },
  { id: 'retail', label: { es: 'Comercio & Distribución', en: 'Wholesale & Retail' } },
  { id: 'corporate', label: { es: 'Empresarial & Legal', en: 'Corporate & Legal' } },
];

export const PORTFOLIO_SYSTEMS = [
  {
    id: 'autoventas',
    code: 'SYS-01',
    category: 'automotive',
    icon: 'Car',
    screenshot: '/screenshots/01-autoventas.png',
    previewStats: {
      kpiLabel: { es: 'Costeo por VIN', en: 'VIN Unit Costing' },
      kpiValue: '$us / Bs',
      secondaryLabel: { es: 'CRM & Reservas', en: 'CRM & Bookings' },
      secondaryValue: 'En línea',
      accentTag: { es: 'VIN • BIMONEDA', en: 'VIN • DUAL-CURRENCY' },
    },
    es: {
      categoryLabel: 'Automotriz',
      deploymentBadge: 'En Producción • Concesionaria Automotriz',
      title: 'ERP Automotriz, CRM y Catálogo para Autoventas y Concesionarias',
      description:
        'Gestión integral de compra, venta y consignación vehicular con costeo real por chasis/VIN, operación bimoneda ($us / Bs), CRM de prospectos, reservas, caja y portal de catálogo público.',
      modules: [
        'Inventario vehicular por VIN/chasis y catálogo web público',
        'Operación financiera bimoneda ($us / Bs), caja y reservas',
        'CRM de prospectos, cotizaciones y expediente documental',
      ],
    },
    en: {
      categoryLabel: 'Automotive',
      deploymentBadge: 'In Production • Auto Dealership Client',
      title: 'Automotive Dealership ERP, CRM & Public Inventory Portal',
      description:
        'End-to-end vehicle acquisition, sales, and consignment platform featuring unit-level VIN/chassis costing, native dual-currency ($us / Bs) accounting, lead CRM, reservations, and public catalog.',
      modules: [
        'Unit-level VIN/chassis inventory & public web catalog',
        'Dual-currency ($us / Bs) treasury, reservations & sales',
        'Lead pipeline CRM, quotes & vehicle document vault',
      ],
    },
  },
  {
    id: 'talleres-aseguradoras',
    code: 'SYS-02',
    category: 'automotive',
    icon: 'Wrench',
    screenshot: '/screenshots/02-talleres.png',
    previewStats: {
      kpiLabel: { es: 'Órdenes & Seguros', en: 'Orders & Insurers' },
      kpiValue: 'Multi-OT',
      secondaryLabel: { es: 'Alertas WhatsApp', en: 'WhatsApp Bot' },
      secondaryValue: 'Activo',
      accentTag: { es: 'OT • ASEGURADORAS', en: 'WORK ORDERS • INSURERS' },
    },
    es: {
      categoryLabel: 'Automotriz',
      deploymentBadge: 'En Producción • Red de Talleres Especializados',
      title: 'Sistema ERP para Talleres Automotrices y Atención a Aseguradoras',
      description:
        'Control operativo desde la hoja de recepción e inspección técnica hasta órdenes de trabajo, tarifarios diferenciados para aseguradoras, trazabilidad de repuestos, planillas y chatbot WhatsApp.',
      modules: [
        'Hojas de recepción, inspectores y órdenes de trabajo (OT)',
        'Tarifarios para compañías de seguros, cotizaciones y repuestos',
        'Control multi-sucursal, planillas técnicas y avisos WhatsApp',
      ],
    },
    en: {
      categoryLabel: 'Automotive',
      deploymentBadge: 'In Production • Multi-Branch Auto Center',
      title: 'Automotive Workshop & Insurance Claims Management ERP',
      description:
        'Full operational control from digital vehicle intake and technical inspection to work orders, insurer-specific pricing matrices, spare parts tracking, technician payroll, and WhatsApp bot alerts.',
      modules: [
        'Digital vehicle intake, inspections & work order tracking',
        'Insurance company rate tables, estimates & parts tracking',
        'Multi-branch control, staff payroll & WhatsApp notifications',
      ],
    },
  },
  {
    id: 'clinica-odontologica',
    code: 'SYS-03',
    category: 'health',
    icon: 'Stethoscope',
    screenshot: '/screenshots/03-odontologia.png',
    previewStats: {
      kpiLabel: { es: 'Especialidades', en: 'Specialties' },
      kpiValue: '360°',
      secondaryLabel: { es: 'Odontograma & Lab', en: 'Odontogram & Lab' },
      secondaryValue: 'Digital',
      accentTag: { es: 'ODONTOGRAMA • LAB', en: 'ODONTOGRAM • LAB' },
    },
    es: {
      categoryLabel: 'Salud & Bienestar',
      deploymentBadge: 'En Producción • Centro Odontológico Integral',
      title: 'Plataforma Clínica y Administrativa para Centros Odontológicos',
      description:
        'Ecosistema clínico completo con agenda multi-especialista, odontograma digital, consentimientos informados con firma digital, control de laboratorios dentales, liquidación a doctores y chatbot WhatsApp.',
      modules: [
        'Odontograma digital, historia clínica y consentimientos firmados',
        'Trazabilidad de trabajos de laboratorio, proformas y recetario',
        'Liquidación de honorarios médicos, inventario y recordatorios WA',
      ],
    },
    en: {
      categoryLabel: 'Health & Wellness',
      deploymentBadge: 'In Production • Multi-Specialty Dental Clinic',
      title: 'Comprehensive Clinical & Administrative Dental Center Platform',
      description:
        'Complete dental ecosystem featuring multi-specialist scheduling, interactive odontogram, digitally signed informed consents, dental lab workflow tracking, doctor payouts, and WhatsApp reminders.',
      modules: [
        'Interactive odontogram, EHR & digitally signed consents',
        'Dental laboratory job tracking, treatment quotes & e-prescriptions',
        'Doctor commission payouts, clinical stock & WhatsApp bot',
      ],
    },
  },
  {
    id: 'consultorio-especializado',
    code: 'SYS-04',
    category: 'health',
    icon: 'Brain',
    screenshot: '/screenshots/04-consultorio-medico.png',
    previewStats: {
      kpiLabel: { es: 'Diagnóstico Clínico', en: 'Clinical Coding' },
      kpiValue: 'CIE-10',
      secondaryLabel: { es: 'Tests & Recetario', en: 'Tests & Rx' },
      secondaryValue: 'Firmado',
      accentTag: { es: 'CIE-10 • PSICOMETRÍA', en: 'ICD-10 • ASSESSMENTS' },
    },
    es: {
      categoryLabel: 'Salud & Bienestar',
      deploymentBadge: 'En Producción • Consultorio Médico Especializado',
      title: 'Sistema Clínico para Consultorios Médicos y Salud Mental (CIE-10)',
      description:
        'Gestión especializada con expediente clínico codificado bajo estándar CIE-10, evaluaciones y tests interactivos en línea para pacientes, recetario con vademécum y firma digital, agenda y seguimiento por WhatsApp.',
      modules: [
        'Historia clínica electrónica con catálogo diagnóstico CIE-10',
        'Evaluaciones y dinámicas clínicas interactivas para pacientes',
        'Recetario digital firmado, agenda médica y recordatorios WA',
      ],
    },
    en: {
      categoryLabel: 'Health & Wellness',
      deploymentBadge: 'In Production • Specialty Medical Practice',
      title: 'Specialty Medical & Mental Health Clinic System (ICD-10)',
      description:
        'Specialized practice platform featuring ICD-10 coded electronic health records, interactive online patient assessments, digital prescription pad with signature, daily schedule, and WhatsApp follow-ups.',
      modules: [
        'Electronic medical records with built-in ICD-10 diagnostics',
        'Interactive online patient tests & clinical assessments',
        'Digitally signed e-prescriptions, scheduling & WhatsApp alerts',
      ],
    },
  },
  {
    id: 'spa-estetica',
    code: 'SYS-05',
    category: 'health',
    icon: 'Sparkles',
    screenshot: '/screenshots/05-spa-estetica.png',
    previewStats: {
      kpiLabel: { es: 'Caja POS & Citas', en: 'POS & Booking' },
      kpiValue: 'QR / Card',
      secondaryLabel: { es: 'Paquetes & GiftCard', en: 'Packages & Gifts' },
      secondaryValue: 'Atómico',
      accentTag: { es: 'AGENDA • CAJA POS', en: 'BOOKING • SPA POS' },
    },
    es: {
      categoryLabel: 'Salud & Bienestar',
      deploymentBadge: 'En Producción • Centro Estético & Wellness',
      title: 'Sistema Integral POS, Reservas y Fichas para Spa y Estética',
      description:
        'Motor de reservas en línea y control de disponibilidad de cabinas/especialistas, fichas clínicas estéticas, paquetes de sesiones, Gift Cards, caja POS multimétodo (QR, tarjeta, efectivo) y comisiones automáticas.',
      modules: [
        'Portal de reservas y agenda inteligente de cabinas/especialistas',
        'Fichas estéticas, paquetes multi-sesión y canje de Gift Cards',
        'Caja POS transaccional, descuento de insumos y comisiones',
      ],
    },
    en: {
      categoryLabel: 'Health & Wellness',
      deploymentBadge: 'In Production • Wellness & Aesthetic Center',
      title: 'Comprehensive Booking, Clinical & POS System for Aesthetic Spas',
      description:
        'Online booking engine with real-time cabin/specialist availability, aesthetic clinical records, multi-session packages, Gift Cards, multi-payment POS checkout (QR, card, cash), and automated commissions.',
      modules: [
        'Online booking portal & smart cabin/specialist scheduling',
        'Aesthetic records, multi-session packages & Gift Card redemption',
        'Atomic POS checkout, supply deduction & staff commissions',
      ],
    },
  },
  {
    id: 'unidad-educativa',
    code: 'SYS-06',
    category: 'education',
    icon: 'GraduationCap',
    screenshot: '/screenshots/06-educacion.png',
    previewStats: {
      kpiLabel: { es: 'Portales Activos', en: 'Web Portals' },
      kpiValue: '3 Roles',
      secondaryLabel: { es: 'Gestión Académica', en: 'Academic Engine' },
      secondaryValue: 'Ley 070',
      accentTag: { es: 'ACADÉMICO • SIAT', en: 'K-12 ERP • BILLING' },
    },
    es: {
      categoryLabel: 'Educación',
      deploymentBadge: 'En Producción • Institución Educativa Privada',
      title: 'Plataforma ERP Integral para Unidades Educativas y Colegios',
      description:
        'Gestión académica estructurada por niveles y trimestres (Ley 070), registro de calificaciones y reforzamiento, cobranza de pensiones preparada para facturación SIAT, módulo RRHH y portales PWA para padres y alumnos.',
      modules: [
        'Gestión académica, calificaciones, asistencia y reforzamiento',
        'Control de pensiones preparado para facturación SIAT y RRHH',
        'Portales web progresivos (PWA) para padres y estudiantes',
      ],
    },
    en: {
      categoryLabel: 'Education',
      deploymentBadge: 'In Production • Private K-12 Institution',
      title: 'Comprehensive K-12 School ERP, Billing & Parent-Student Portals',
      description:
        'Structured academic ERP covering K-12 levels and trimesters, gradebooks and academic reinforcement, tuition billing ready for electronic tax invoicing, HR payroll, and dedicated parent/student PWA portals.',
      modules: [
        'K-12 academic grading, attendance & reinforcement tracking',
        'Tuition fee billing (e-invoicing ready) & school HR payroll',
        'Progressive Web App (PWA) portals for parents & students',
      ],
    },
  },
  {
    id: 'distribucion-comercial',
    code: 'SYS-07',
    category: 'retail',
    icon: 'Boxes',
    screenshot: '/screenshots/07-distribucion-inventario.png',
    previewStats: {
      kpiLabel: { es: 'Operación Regional', en: 'Multi-City Ops' },
      kpiValue: 'Multi-Sede',
      secondaryLabel: { es: 'Rutas & Kardex', en: 'Routes & Stock' },
      secondaryValue: 'Tiempo Real',
      accentTag: { es: 'SUCURSALES • LOTES', en: 'MULTI-BRANCH • LOTS' },
    },
    es: {
      categoryLabel: 'Comercio & Distribución',
      deploymentBadge: 'En Producción • Importadora y Distribuidora Mayorista',
      title: 'ERP Comercial, Distribución Multi-Sucursal y Control de Inventarios',
      description:
        'Plataforma empresarial para importadoras y distribuidoras con sucursales en múltiples ciudades: compras, ventas, proformas, traspasos entre almacenes, lotes y vencimientos, mermas, rutas de cobranza y WhatsApp.',
      modules: [
        'Inventario multi-sucursal, traspasos, lotes, vencimientos y mermas',
        'Ventas, proformas, muestras comerciales y rutas por ciudad',
        'Cuentas por cobrar, estados de cuenta, proveedores y WhatsApp',
      ],
    },
    en: {
      categoryLabel: 'Wholesale & Retail',
      deploymentBadge: 'In Production • Multi-City Wholesale Distributor',
      title: 'Multi-Branch Distribution, Wholesale & Inventory Control ERP',
      description:
        'Enterprise platform built for importers and multi-city distributors: purchasing, sales, proformas, inter-warehouse transfers, batch expiration and shrinkage tracking, city sales routes, and AR/AP ledgers.',
      modules: [
        'Multi-branch stock, warehouse transfers, expiry lots & shrinkage',
        'Wholesale billing, proformas, product samples & city sales routes',
        'Accounts receivable statements, supplier payouts & WhatsApp',
      ],
    },
  },
  {
    id: 'firma-legal',
    code: 'SYS-08',
    category: 'corporate',
    icon: 'Scale',
    screenshot: '/screenshots/08-firma-legal.png',
    previewStats: {
      kpiLabel: { es: 'Cómputo Procesal', en: 'Deadline Engine' },
      kpiValue: 'Hábil/Fatal',
      secondaryLabel: { es: 'NUREJ / IANUS', en: 'Court Tracking' },
      secondaryValue: '9 Deptos.',
      accentTag: { es: 'PLAZOS • PORTAL', en: 'LITIGATION • PORTAL' },
    },
    es: {
      categoryLabel: 'Empresarial & Legal',
      deploymentBadge: 'En Producción • Estudio Jurídico Corporativo',
      title: 'ERP Jurídico, Cómputo Procesal y Portal para Firmas de Abogados',
      description:
        'Sistema adaptado a la práctica procesal con seguimiento de causas (NUREJ / IANUS), calculadora de plazos en días hábiles judiciales o corridos por departamento, poderes notariales, honorarios/gastos y portal de clientes.',
      modules: [
        'Expedientes judiciales (NUREJ/IANUS) y vigencia de poderes',
        'Calculadora de plazos procesales con feriados departamentales',
        'Honorarios vs. gastos reembolsables, DOCX/PDF y portal cliente',
      ],
    },
    en: {
      categoryLabel: 'Corporate & Legal',
      deploymentBadge: 'In Production • Corporate Law Practice',
      title: 'Legal Practice ERP, Procedural Deadlines & Client Portal',
      description:
        'Tailored legal ERP featuring judicial case tracking, smart procedural deadline calculator (court business days vs. calendar days with regional holidays), power-of-attorney alerts, retainers/expenses, and client portal.',
      modules: [
        'Judicial case files & power-of-attorney expiration alerts',
        'Smart procedural deadline calculator with judicial calendars',
        'Retainer billing vs. reimbursable expenses, DOCX/PDF & client portal',
      ],
    },
  },
  {
    id: 'firma-contable',
    code: 'SYS-09',
    category: 'corporate',
    icon: 'Calculator',
    screenshot: '/screenshots/09-contable-multiempresa.png',
    previewStats: {
      kpiLabel: { es: 'Arquitectura', en: 'Architecture' },
      kpiValue: 'Multi-NIT',
      secondaryLabel: { es: 'Conciliación Fiscal', en: 'Tax Parsers' },
      secondaryValue: 'RCV • SIAT',
      accentTag: { es: 'MULTI-EMPRESA • RCV', en: 'MULTI-ENTITY • TAX' },
    },
    es: {
      categoryLabel: 'Empresarial & Legal',
      deploymentBadge: 'En Producción • Despacho Contable y Tributario',
      title: 'Plataforma SaaS Multi-Empresa para Estudios y Firmas Contables',
      description:
        'Administración centralizada de múltiples carteras empresariales desde un solo despacho: plan de cuentas parametrizable, comprobantes contables, importación y validación RCV-SIAT, libros legales y estados financieros.',
      modules: [
        'Gestión multi-empresa centralizada y control de despacho contable',
        'Plan de cuentas, comprobantes de ingreso/egreso/traspaso y libros',
        'Importación RCV-SIAT y exportación de reportes financieros',
      ],
    },
    en: {
      categoryLabel: 'Corporate & Legal',
      deploymentBadge: 'In Production • Accounting & Tax Advisory Firm',
      title: 'Multi-Entity Accounting Firm & Tax Compliance SaaS Platform',
      description:
        'Centralized multi-client accounting workspace featuring customizable chart of accounts, double-entry vouchers, automated tax purchase/sales ledger (RCV-SIAT) parsing, general ledgers, and financial statement exports.',
      modules: [
        'Centralized multi-company administration & firm workflow control',
        'Customizable chart of accounts, journal vouchers & legal ledgers',
        'Automated RCV-SIAT tax ledger import & financial reporting',
      ],
    },
  },
];

export const CUSTOM_OPTION_ID = 'custom';

export const TRANSLATIONS = {
  es: {
    metaTitle: 'Costas Tech | Desarrollo de Software a Medida',
    nav: {
      home: 'Inicio',
      solutions: 'Soluciones',
      portfolio: 'Portafolio',
      process: 'Proceso',
      contact: 'Contacto',
      cta: 'Solicitar Cotización',
      langAria: 'Cambiar idioma',
      menuOpen: 'Abrir menú de navegación',
      menuClose: 'Cerrar menú de navegación',
    },
    hero: {
      badge: '// SOFTWARE DEVELOPMENT • LA PAZ, BOLIVIA',
      title:
        'Transformamos la gestión de tu empresa con software a medida para cualquier rubro o especialidad.',
      subtitle:
        'Diseñamos y desarrollamos sistemas web, plataformas de gestión y puntos de venta escalables adaptados exactamente a los procesos de tu negocio.',
      primaryCta: 'Explorar Proyectos Implementados',
      secondaryCta: 'Agendar Consultoría por WhatsApp',
      stats: [
        { value: '9+', label: 'Sistemas Empresariales en Producción' },
        { value: '100%', label: 'Arquitectura Adaptada a tu Flujo' },
        { value: '24/7', label: 'Operación Web Segura y Escalable' },
      ],
    },
    portfolio: {
      eyebrow: '// PORTAFOLIO DE SISTEMAS EN PRODUCCIÓN',
      title: 'Proyectos Implementados y Operando en Producción Real',
      subtitle:
        'Conoce 9 plataformas empresariales desarrolladas e implementadas por Costas Tech que actualmente operan en empresas, clínicas e instituciones reales (presentadas bajo resguardo de confidencialidad de marca).',
      confidentialNote: 'Identidad de clientes protegida por acuerdo de confidencialidad • Demos funcionales disponibles con datos de prueba',
      keyModulesLabel: 'Módulos en Producción',
      requestDemoBtn: 'Solicitar Demo',
      previewReadyLabel: 'Vista de Interfaz',
      expandPreviewAria: 'Ver ficha técnica del sistema',
      screenshotSlotHint: 'Contenedor listo para captura real',
      modalClose: 'Cerrar vista',
      modalTechNote:
        'Por confidencialidad corporativa se resguarda la razón social de cada cliente en operación. Solicita una demostración guiada con entorno de prueba.',
      customBanner: {
        badge: '</> DESARROLLO A MEDIDA MULTISECTORIAL',
        text: '¿Tu negocio pertenece a otro rubro? Desarrollamos software 100% a medida para cualquier especialidad, industria o flujo operativo.',
        cta: 'Cuéntanos tu proyecto',
      },
    },
    services: {
      eyebrow: '// SOLUCIONES TECNOLÓGICAS B2B',
      title: '¿Qué desarrollamos?',
      subtitle:
        'Ingeniería de software enfocada en rentabilidad operativa, control total de la información y experiencia de usuario intuitiva.',
      items: [
        {
          code: '01 // ERP & CRM',
          icon: 'Layers',
          title: 'Sistemas Web a Medida (ERP / CRM)',
          description:
            'Centralizamos las operaciones críticas de tu organización: finanzas, flujos administrativos, clientes, recursos y reportes gerenciales en tiempo real.',
          tags: ['Flujos a Medida', 'Roles y Permisos', 'Reportes Gerenciales'],
        },
        {
          code: '02 // POS & STOCK',
          icon: 'ShoppingCart',
          title: 'Sistemas POS e Inventarios',
          description:
            'Control exacto de ventas, facturación ágil, kardex valorizado, trazabilidad por lotes, alertas de reposición y sincronización multi-sucursal.',
          tags: ['Multi-Almacén', 'Kardex Valorizado', 'Punto de Venta Ágil'],
        },
        {
          code: '03 // SAAS & PORTALS',
          icon: 'Globe',
          title: 'Plataformas SaaS y Portales Institucionales',
          description:
            'Aplicaciones web modernas de alta concurrencia con portales autogestionables para clientes, estudiantes, pacientes, asociados o equipos remotos.',
          tags: ['Arquitectura Cloud', 'Portales de Usuario', 'API & Integraciones'],
        },
        {
          code: '04 // SCALE & QA',
          icon: 'ShieldCheck',
          title: 'Consultoría, Soporte y Escalabilidad',
          description:
            'Auditoría técnica, modernización de sistemas heredados, optimización de bases de datos, respaldo continuo y evolución funcional de tu plataforma.',
          tags: ['Soporte Directo', 'Seguridad de Datos', 'Evolución Continua'],
        },
      ],
    },
    process: {
      eyebrow: '// METODOLOGÍA DE INGENIERÍA',
      title: 'Metodología de Trabajo Clara y Transparente',
      subtitle:
        'De la idea a la operación en producción a través de cuatro etapas estructuradas con entregas verificables.',
      steps: [
        {
          number: '01',
          title: 'Análisis y Arquitectura',
          description:
            'Relevamos tus procesos reales, cuellos de botella y reglas de negocio para diseñar la arquitectura de datos y módulos óptima.',
          deliverable: 'Alcance técnico + Mapa de módulos',
        },
        {
          number: '02',
          title: 'Diseño UI/UX y Prototipo',
          description:
            'Estructuramos interfaces claras, rápidas y fáciles de operar para tu equipo, validando flujos antes de escribir código.',
          deliverable: 'Prototipo interactivo validado',
        },
        {
          number: '03',
          title: 'Desarrollo Ágil y Pruebas',
          description:
            'Construimos el sistema mediante entregas iterativas, estándares de seguridad modernos y pruebas exhaustivas de calidad (QA).',
          deliverable: 'Avances funcionales + QA riguroso',
        },
        {
          number: '04',
          title: 'Despliegue, Capacitación y Garantía',
          description:
            'Ponemos el software en producción, capacitamos a todo tu personal y brindamos soporte técnico y garantía post-implementación.',
          deliverable: 'Puesta en marcha + Capacitación',
        },
      ],
    },
    contact: {
      eyebrow: '// CONTACTO DIRECTO & COTIZACIÓN',
      title: 'Hablemos sobre el software que tu empresa necesita',
      subtitle:
        'Solicita una demostración de cualquiera de nuestros sistemas implementados o cuéntanos tus requerimientos para diseñar una solución a medida.',
      directCardTitle: 'Atención Directa de Ingeniería',
      founderRole: 'Fundador y Desarrollador Principal',
      labels: {
        location: 'Ubicación',
        phone: 'Teléfono / WhatsApp',
        email: 'Correo Corporativo',
        website: 'Sitio Web',
      },
      directWhatsappBtn: 'Escribir directo por WhatsApp',
      guaranteeNote:
        'Respuesta directa y asesoría técnica personalizada desde el primer contacto, sin intermediarios comerciales.',
      form: {
        title: 'Cotización Rápida / Solicitud de Demo',
        preselectedNotice: 'Sistema preseleccionado:',
        fullName: 'Nombre completo',
        fullNamePlaceholder: 'Ej. Carlos Mendoza',
        company: 'Empresa / Institución',
        companyPlaceholder: 'Ej. Importadora Andina S.R.L.',
        email: 'Correo electrónico (opcional)',
        emailPlaceholder: 'Ej. carlos@empresa.com',
        phone: 'Teléfono / WhatsApp',
        phonePlaceholder: 'Ej. +591 70000000',
        interest: 'Rubro o Sistema de interés',
        customOption: 'Otro rubro / Desarrollo 100% a medida',
        description: 'Descripción breve del proyecto',
        descriptionPlaceholder:
          'Cuéntanos brevemente qué procesos deseas optimizar, número aproximado de usuarios o si deseas agendar una demo...',
        submitBtn: 'Enviar Solicitud',
        submittingBtn: 'Enviando mensaje...',
        submitWhatsapp: 'Consultar por WhatsApp',
        requiredError: 'Por favor completa tu nombre, teléfono/WhatsApp y una breve descripción.',
        invalidEmailError: 'Por favor ingresa un correo electrónico válido.',
        networkError:
          'No se pudo enviar el formulario en este momento. Por favor intenta nuevamente o escríbenos por WhatsApp.',
        successMessage:
          '¡Mensaje enviado con éxito! Hemos recibido tu solicitud en contacto@costastech.com y nos pondremos en contacto contigo a la brevedad.',
      },
    },
    footer: {
      description:
        'Ingeniería y desarrollo de software a medida para empresas, instituciones y comercios que buscan eficiencia, control y crecimiento sostenible.',
      quickLinks: 'Navegación',
      contactTitle: 'Contacto Corporativo',
      copyright: '© 2026 Costas Tech. Todos los derechos reservados. La Paz, Bolivia.',
      founderCredit: 'Fundado por Raul Costas Delgadillo',
    },
    whatsappFloat: {
      tooltip: 'Consultoría por WhatsApp',
      ariaLabel: 'Contactar a Costas Tech por WhatsApp',
      defaultMessage:
        'Hola Costas Tech, visité costastech.com y me gustaría solicitar información sobre desarrollo de software / demo de sistemas.',
    },
  },
  en: {
    metaTitle: 'Costas Tech | Custom Software Development',
    nav: {
      home: 'Home',
      solutions: 'Solutions',
      portfolio: 'Portfolio',
      process: 'Process',
      contact: 'Contact',
      cta: 'Request a Quote',
      langAria: 'Switch language',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      badge: '// SOFTWARE DEVELOPMENT • LA PAZ, BOLIVIA',
      title:
        'We transform your business management with custom software tailored to any industry or specialty.',
      subtitle:
        'We design and develop scalable web systems, management platforms, and POS solutions tailored precisely to your business workflows.',
      primaryCta: 'Explore Implemented Projects',
      secondaryCta: 'Schedule a WhatsApp Consultation',
      stats: [
        { value: '9+', label: 'Enterprise Systems in Production' },
        { value: '100%', label: 'Tailored to Your Exact Workflow' },
        { value: '24/7', label: 'Secure & Scalable Web Operations' },
      ],
    },
    portfolio: {
      eyebrow: '// PRODUCTION SOFTWARE PORTFOLIO',
      title: 'Implemented Systems Running in Live Production',
      subtitle:
        'Explore 9 enterprise platforms engineered and deployed by Costas Tech currently running in real companies, clinics, and institutions (presented under client brand confidentiality).',
      confidentialNote: 'Client identities safeguarded under NDA • Guided sandbox demos available upon request',
      keyModulesLabel: 'Production Modules',
      requestDemoBtn: 'Request Demo',
      previewReadyLabel: 'Interface View',
      expandPreviewAria: 'View system technical sheet',
      screenshotSlotHint: 'Container ready for live screenshot',
      modalClose: 'Close preview',
      modalTechNote:
        'Client corporate names are safeguarded under confidentiality standards. Request a guided walkthrough using a dedicated demo environment.',
      customBanner: {
        badge: '</> MULTI-INDUSTRY CUSTOM SOFTWARE',
        text: 'Is your business in a different industry? We build 100% custom software for any specialty, sector, or operational workflow.',
        cta: 'Tell us about your project',
      },
    },
    services: {
      eyebrow: '// B2B TECHNOLOGY SOLUTIONS',
      title: 'What We Build',
      subtitle:
        'Software engineering focused on operational profitability, complete data visibility, and intuitive user experiences.',
      items: [
        {
          code: '01 // ERP & CRM',
          icon: 'Layers',
          title: 'Custom Web Systems (ERP / CRM)',
          description:
            'Centralize your mission-critical operations: finance, administrative workflows, client pipelines, resources, and real-time executive reporting.',
          tags: ['Custom Workflows', 'Role Permissions', 'Executive BI'],
        },
        {
          code: '02 // POS & STOCK',
          icon: 'ShoppingCart',
          title: 'POS & Inventory Systems',
          description:
            'Accurate sales control, fast billing, valued kardex ledgers, batch traceability, restock alerts, and seamless multi-branch synchronization.',
          tags: ['Multi-Warehouse', 'Valued Kardex', 'High-Speed POS'],
        },
        {
          code: '03 // SAAS & PORTALS',
          icon: 'Globe',
          title: 'SaaS Platforms & Corporate Portals',
          description:
            'High-concurrency modern web applications with self-service portals for clients, students, patients, partners, or distributed teams.',
          tags: ['Cloud Architecture', 'Self-Service Portals', 'APIs & Integrations'],
        },
        {
          code: '04 // SCALE & QA',
          icon: 'ShieldCheck',
          title: 'Consulting, Support & Scalability',
          description:
            'Technical audits, legacy system modernization, database optimization, continuous backups, and ongoing feature evolution for your platform.',
          tags: ['Direct Engineering Support', 'Data Security', 'Continuous Growth'],
        },
      ],
    },
    process: {
      eyebrow: '// ENGINEERING METHODOLOGY',
      title: 'A Clear, Transparent 4-Step Delivery Process',
      subtitle:
        'From operational discovery to production deployment through four structured phases with verifiable deliverables.',
      steps: [
        {
          number: '01',
          title: 'Analysis & Architecture',
          description:
            'We map your real-world workflows, bottlenecks, and business rules to design the optimal database schema and modular architecture.',
          deliverable: 'Technical scope + Module blueprint',
        },
        {
          number: '02',
          title: 'UI/UX Design & Prototyping',
          description:
            'We craft clean, fast, and intuitive interfaces for your team, validating every operational screen before development begins.',
          deliverable: 'Validated interactive prototype',
        },
        {
          number: '03',
          title: 'Agile Development & QA',
          description:
            'We build your platform in iterative milestones using modern security practices and comprehensive quality assurance testing.',
          deliverable: 'Iterative builds + Rigorous QA',
        },
        {
          number: '04',
          title: 'Deployment, Training & Warranty',
          description:
            'We launch your system to production, train your staff thoroughly, and provide dedicated post-launch technical support and warranty.',
          deliverable: 'Production launch + Team training',
        },
      ],
    },
    contact: {
      eyebrow: '// DIRECT CONTACT & QUOTE',
      title: 'Let’s Build the Software Your Organization Needs',
      subtitle:
        'Request a live demo of any of our implemented systems or share your requirements so we can architect a 100% custom solution.',
      directCardTitle: 'Direct Engineering Contact',
      founderRole: 'Founder & Lead Developer',
      labels: {
        location: 'Location',
        phone: 'Phone / WhatsApp',
        email: 'Corporate Email',
        website: 'Website',
      },
      directWhatsappBtn: 'Chat Directly on WhatsApp',
      guaranteeNote:
        'Direct response and personalized technical guidance from day one—straight from the lead software architect.',
      form: {
        title: 'Quick Quote / Demo Request',
        preselectedNotice: 'Preselected system:',
        fullName: 'Full name',
        fullNamePlaceholder: 'e.g. Carlos Mendoza',
        company: 'Company / Institution',
        companyPlaceholder: 'e.g. Andean Imports Ltd.',
        email: 'Email address (optional)',
        emailPlaceholder: 'e.g. carlos@company.com',
        phone: 'Phone / WhatsApp',
        phonePlaceholder: 'e.g. +591 70000000',
        interest: 'Industry or System of interest',
        customOption: 'Other industry / 100% Custom Development',
        description: 'Brief project description',
        descriptionPlaceholder:
          'Tell us briefly which workflows you want to optimize, approximate user count, or if you would like to schedule a live demo...',
        submitBtn: 'Send Request',
        submittingBtn: 'Sending message...',
        submitWhatsapp: 'Chat on WhatsApp',
        requiredError: 'Please enter your full name, phone/WhatsApp, and a brief project description.',
        invalidEmailError: 'Please enter a valid email address.',
        networkError:
          'Could not submit the form right now. Please try again or reach out directly via WhatsApp.',
        successMessage:
          'Message sent successfully! We received your inquiry at contacto@costastech.com and will respond shortly.',
      },
    },
    footer: {
      description:
        'Custom software engineering and enterprise web platforms built for organizations seeking operational control, efficiency, and sustainable growth.',
      quickLinks: 'Navigation',
      contactTitle: 'Corporate Contact',
      copyright: '© 2026 Costas Tech. All rights reserved. La Paz, Bolivia.',
      founderCredit: 'Founded by Raul Costas Delgadillo',
    },
    whatsappFloat: {
      tooltip: 'WhatsApp Consultation',
      ariaLabel: 'Contact Costas Tech on WhatsApp',
      defaultMessage:
        'Hello Costas Tech, I visited costastech.com and would like information about custom software development / a system demo.',
    },
  },
};
