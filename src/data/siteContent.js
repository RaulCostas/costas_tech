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
  { id: 'corporate', label: { es: 'Empresarial & Legal', en: 'Corporate & Legal' } },
  { id: 'retail', label: { es: 'Comercio & Importación', en: 'Retail & Import' } },
];

export const PORTFOLIO_SYSTEMS = [
  {
    id: 'autoventas',
    code: 'SYS-01',
    category: 'automotive',
    icon: 'Car',
    screenshot: '/screenshots/01-autoventas.png',
    previewStats: {
      kpiLabel: { es: 'Stock Vehicular', en: 'Units in Stock' },
      kpiValue: '148',
      secondaryLabel: { es: 'Cotizaciones Activas', en: 'Active Quotes' },
      secondaryValue: '36',
      accentTag: { es: 'VIN / CHASIS', en: 'VIN / CHASSIS' },
    },
    es: {
      categoryLabel: 'Automotriz',
      title: 'Sistema de Gestión para Autoventas y Concesionarias',
      description:
        'Control de inventario de vehículos, fichas técnicas por chasis/placa, seguimiento de prospectos y cotizaciones, planes de financiamiento, reservas y reportes de ventas.',
      modules: [
        'Inventario vehicular por chasis / placa',
        'CRM de prospectos, reservas y cotizaciones',
        'Planes de financiamiento y analítica de ventas',
      ],
    },
    en: {
      categoryLabel: 'Automotive',
      title: 'Car Dealership & Auto Sales Management System',
      description:
        'Vehicle inventory tracking, technical specs by VIN/chassis and license plate, lead and quote pipeline management, financing plans, reservations, and sales reporting.',
      modules: [
        'Vehicle inventory by VIN / license plate',
        'Lead CRM, reservations & automated quotes',
        'Financing schedules & sales analytics',
      ],
    },
  },
  {
    id: 'talleres',
    code: 'SYS-02',
    category: 'automotive',
    icon: 'Wrench',
    screenshot: '/screenshots/02-talleres.png',
    previewStats: {
      kpiLabel: { es: 'Órdenes Activas', en: 'Active Orders' },
      kpiValue: '27',
      secondaryLabel: { es: 'Alertas Preventivas', en: 'Preventive Alerts' },
      secondaryValue: '94%',
      accentTag: { es: 'OT / PLACA', en: 'WORK ORDER / PLATE' },
    },
    es: {
      categoryLabel: 'Automotriz',
      title: 'Sistema de Gestión para Talleres Automotrices',
      description:
        'Recepción de vehículos, órdenes de trabajo, diagnóstico técnico, control de repuestos, historial por placa y alertas de mantenimiento preventivo.',
      modules: [
        'Recepción digital y órdenes de trabajo (OT)',
        'Diagnóstico técnico y control de repuestos',
        'Historial por placa y alertas preventivas',
      ],
    },
    en: {
      categoryLabel: 'Automotive',
      title: 'Automotive Workshop Management System',
      description:
        'Digital vehicle intake, work orders, technical diagnostics, spare parts control, service history by license plate, and preventive maintenance alerts.',
      modules: [
        'Digital vehicle intake & work orders',
        'Technical diagnostics & spare parts stock',
        'Plate history & preventive service alerts',
      ],
    },
  },
  {
    id: 'odontologia',
    code: 'SYS-03',
    category: 'health',
    icon: 'Stethoscope',
    screenshot: '/screenshots/03-odontologia.png',
    previewStats: {
      kpiLabel: { es: 'Citas del Día', en: 'Confirmed Visits' },
      kpiValue: '42',
      secondaryLabel: { es: 'Tratamientos Activos', en: 'Active Treatments' },
      secondaryValue: '119',
      accentTag: { es: 'ODONTOGRAMA', en: 'ODONTOGRAM' },
    },
    es: {
      categoryLabel: 'Salud & Bienestar',
      title: 'Sistema de Gestión para Clínicas Odontológicas',
      description:
        'Agenda de citas por especialista, odontograma digital, historial clínico, presupuestos de tratamientos y control de pagos.',
      modules: [
        'Agenda multi-especialista y recordatorios',
        'Odontograma digital e historia clínica',
        'Presupuestos clínicos y control de pagos',
      ],
    },
    en: {
      categoryLabel: 'Health & Wellness',
      title: 'Dental Clinic Management System',
      description:
        'Specialist appointment scheduling, interactive digital odontogram, clinical records, treatment estimates, and patient payment tracking.',
      modules: [
        'Multi-specialist scheduling & reminders',
        'Interactive digital odontogram & EHR',
        'Treatment budgets & payment tracking',
      ],
    },
  },
  {
    id: 'educacion',
    code: 'SYS-04',
    category: 'education',
    icon: 'GraduationCap',
    screenshot: '/screenshots/04-educacion.png',
    previewStats: {
      kpiLabel: { es: 'Alumnos Activos', en: 'Active Students' },
      kpiValue: '1,240',
      secondaryLabel: { es: 'Niveles Académicos', en: 'Academic Levels' },
      secondaryValue: '3',
      accentTag: { es: 'ACADÉMICO', en: 'ACADEMIC K-12' },
    },
    es: {
      categoryLabel: 'Educación',
      title: 'Plataforma Integral para Unidades Educativas',
      description:
        'Gestión académica para niveles Inicial, Primaria y Secundaria, registro de calificaciones, asistencia, control de pensiones/mensualidades y portal para padres y docentes.',
      modules: [
        'Calificaciones y asistencia (Inicial a Secundaria)',
        'Control de pensiones, becas y mensualidades',
        'Portal interactivo para padres y docentes',
      ],
    },
    en: {
      categoryLabel: 'Education',
      title: 'Comprehensive School Management Platform',
      description:
        'Full academic management for Preschool, Elementary, and High School levels, grading books, attendance, tuition fee billing, and portals for parents and teachers.',
      modules: [
        'Grading & attendance (K-12 levels)',
        'Tuition fee billing & payment control',
        'Dedicated parent & teacher web portals',
      ],
    },
  },
  {
    id: 'importadoras',
    code: 'SYS-05',
    category: 'retail',
    icon: 'Boxes',
    screenshot: '/screenshots/05-importadoras.png',
    previewStats: {
      kpiLabel: { es: 'Almacenes Activos', en: 'Synced Warehouses' },
      kpiValue: '06',
      secondaryLabel: { es: 'SKUs Trazables', en: 'Tracked SKUs' },
      secondaryValue: '8,450',
      accentTag: { es: 'KARDEX / POS', en: 'KARDEX / POS' },
    },
    es: {
      categoryLabel: 'Comercio & Importación',
      title: 'Sistema POS e Inventario para Importadoras',
      description:
        'Punto de venta ágil, control multi-almacén, trazabilidad de lotes de importación, kardex valorizado, facturación y reportes de rentabilidad.',
      modules: [
        'Punto de venta ágil y facturación comercial',
        'Multi-almacén y lotes de importación',
        'Kardex valorizado y margen de rentabilidad',
      ],
    },
    en: {
      categoryLabel: 'Retail & Import',
      title: 'POS & Inventory System for Import Companies',
      description:
        'High-speed point of sale, multi-warehouse inventory control, import batch traceability, valued kardex ledger, invoicing, and profitability analytics.',
      modules: [
        'High-speed POS & commercial invoicing',
        'Multi-warehouse & import lot traceability',
        'Valued kardex & SKU profitability reports',
      ],
    },
  },
  {
    id: 'legales',
    code: 'SYS-06',
    category: 'corporate',
    icon: 'Scale',
    screenshot: '/screenshots/06-legales.png',
    previewStats: {
      kpiLabel: { es: 'Causas Activas', en: 'Active Case Files' },
      kpiValue: '312',
      secondaryLabel: { es: 'Plazos en Control', en: 'Tracked Deadlines' },
      secondaryValue: '100%',
      accentTag: { es: 'EXPEDIENTES', en: 'CASE FILES' },
    },
    es: {
      categoryLabel: 'Empresarial & Legal',
      title: 'Software de Gestión para Firmas Legales',
      description:
        'Control de expedientes y procesos judiciales, agenda de audiencias y plazos procesales, repositorio documental seguro y control de honorarios.',
      modules: [
        'Seguimiento de expedientes y causas judiciales',
        'Alertas de audiencias y plazos procesales',
        'Repositorio documental cifrado y honorarios',
      ],
    },
    en: {
      categoryLabel: 'Corporate & Legal',
      title: 'Law Firm Management Software',
      description:
        'Case file and litigation tracking, court hearing and procedural deadline calendar, secure document repository, and legal fee management.',
      modules: [
        'Litigation & judicial case file tracking',
        'Hearing calendar & procedural deadlines',
        'Secure document vault & fee management',
      ],
    },
  },
  {
    id: 'spa',
    code: 'SYS-07',
    category: 'health',
    icon: 'Sparkles',
    screenshot: '/screenshots/07-spa-estetica.png',
    previewStats: {
      kpiLabel: { es: 'Cabinas Activas', en: 'Active Cabins' },
      kpiValue: '12',
      secondaryLabel: { es: 'Paquetes Vigentes', en: 'Active Packages' },
      secondaryValue: '284',
      accentTag: { es: 'SESIONES / CRM', en: 'SESSIONS / CRM' },
    },
    es: {
      categoryLabel: 'Salud & Bienestar',
      title: 'Sistema de Gestión para Spa y Centros Estéticos',
      description:
        'Reserva de cabinas y especialistas, control de paquetes de sesiones, gestión de insumos y fidelización de clientes.',
      modules: [
        'Agenda de cabinas y especialistas en tiempo real',
        'Control de paquetes y sesiones consumidas',
        'Gestión de insumos estéticos y fidelización',
      ],
    },
    en: {
      categoryLabel: 'Health & Wellness',
      title: 'Spa & Aesthetic Center Management System',
      description:
        'Treatment room and specialist booking, multi-session package tracking, consumable supply control, and client loyalty management.',
      modules: [
        'Real-time cabin & specialist booking',
        'Multi-session package & balance control',
        'Consumable stock & client loyalty CRM',
      ],
    },
  },
  {
    id: 'contables',
    code: 'SYS-08',
    category: 'corporate',
    icon: 'Calculator',
    screenshot: '/screenshots/08-contables.png',
    previewStats: {
      kpiLabel: { es: 'Empresas Activas', en: 'Managed Entities' },
      kpiValue: '85',
      secondaryLabel: { es: 'Cumplimiento Fiscal', en: 'Tax Compliance' },
      secondaryValue: '99.8%',
      accentTag: { es: 'MULTI-EMPRESA', en: 'MULTI-ENTITY' },
    },
    es: {
      categoryLabel: 'Empresarial & Legal',
      title: 'Sistema de Gestión para Empresas Contables',
      description:
        'Administración multi-empresa, control de vencimientos tributarios, flujo de tareas del equipo contable, conciliación y archivo digital.',
      modules: [
        'Administración centralizada multi-empresa',
        'Calendario y alertas de vencimientos tributarios',
        'Flujo de tareas contables y archivo digital',
      ],
    },
    en: {
      categoryLabel: 'Corporate & Legal',
      title: 'Accounting Firm Management System',
      description:
        'Multi-client company administration, tax deadline monitoring, accounting team task workflows, reconciliation, and digital document archiving.',
      modules: [
        'Centralized multi-company administration',
        'Automated tax deadline calendar & alerts',
        'Team workflow management & digital archive',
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
        { value: '8+', label: 'Sistemas Empresariales en Producción' },
        { value: '100%', label: 'Arquitectura Adaptada a tu Flujo' },
        { value: '24/7', label: 'Operación Web Segura y Escalable' },
      ],
      mockup: {
        windowTitle: 'costastech.core // arquitectura-empresarial',
        statusBadge: 'PRODUCCIÓN ACTIVA',
        moduleHeader: 'Ecosistema Modular Integrado',
        metric1Label: 'Procesos Automatizados',
        metric1Value: '+94.6%',
        metric1Sub: 'Reducción de carga manual',
        metric2Label: 'Trazabilidad Operativa',
        metric2Value: 'Tiempo Real',
        metric2Sub: 'Multi-sucursal & Cloud',
        pillars: [
          { code: 'ERP.CORE', name: 'Gestión Operativa & Finanzas', state: 'Sincronizado' },
          { code: 'POS.SYNC', name: 'Ventas, Facturación & Kardex', state: 'En línea' },
          { code: 'CRM.FLOW', name: 'Clientes, Agenda & Reportes BI', state: 'Activo' },
        ],
        footerNote: 'Stack moderno • Seguridad por roles • Escalabilidad garantizada',
      },
    },
    portfolio: {
      eyebrow: '// PORTAFOLIO DE SISTEMAS EN PRODUCCIÓN',
      title: 'Proyectos Implementados y Probados en Operación Real',
      subtitle:
        'Conoce 8 plataformas empresariales diseñadas e implementadas por Costas Tech para distintos sectores estratégicos, listas para demostración o personalización.',
      keyModulesLabel: 'Módulos Clave',
      requestDemoBtn: 'Solicitar Demo',
      previewReadyLabel: 'Vista de Interfaz',
      expandPreviewAria: 'Ver ficha técnica del sistema',
      screenshotSlotHint: 'Contenedor listo para captura real',
      modalClose: 'Cerrar vista',
      modalTechNote:
        'Cada implementación se adapta a la identidad corporativa, reglas operativas y permisos de usuario de tu empresa.',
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
        { value: '8+', label: 'Enterprise Systems in Production' },
        { value: '100%', label: 'Tailored to Your Exact Workflow' },
        { value: '24/7', label: 'Secure & Scalable Web Operations' },
      ],
      mockup: {
        windowTitle: 'costastech.core // enterprise-architecture',
        statusBadge: 'PRODUCTION READY',
        moduleHeader: 'Integrated Modular Ecosystem',
        metric1Label: 'Automated Workflows',
        metric1Value: '+94.6%',
        metric1Sub: 'Manual workload reduction',
        metric2Label: 'Operational Traceability',
        metric2Value: 'Real-Time',
        metric2Sub: 'Multi-branch & Cloud',
        pillars: [
          { code: 'ERP.CORE', name: 'Operations & Financial Control', state: 'Synced' },
          { code: 'POS.SYNC', name: 'Sales, Invoicing & Valued Kardex', state: 'Online' },
          { code: 'CRM.FLOW', name: 'Clients, Scheduling & BI Reports', state: 'Active' },
        ],
        footerNote: 'Modern stack • Role-based security • Built to scale',
      },
    },
    portfolio: {
      eyebrow: '// PRODUCTION SOFTWARE PORTFOLIO',
      title: 'Implemented Systems Proven in Real-World Operations',
      subtitle:
        'Explore 8 enterprise platforms engineered and deployed by Costas Tech across key industries—ready for a live demo or tailored customization.',
      keyModulesLabel: 'Key Modules',
      requestDemoBtn: 'Request Demo',
      previewReadyLabel: 'Interface View',
      expandPreviewAria: 'View system technical sheet',
      screenshotSlotHint: 'Container ready for live screenshot',
      modalClose: 'Close preview',
      modalTechNote:
        'Every deployment is customized to your corporate branding, operational rules, and role-based user permissions.',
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
