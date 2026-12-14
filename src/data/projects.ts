export type ProjectSector =
  | 'Stores & food'
  | 'Business & industry'
  | 'Health & education'
  | 'Home & local services'
  | 'Creative, travel & events';

export interface ProjectItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  sector: ProjectSector;
  featured?: boolean;
  featuredLabel?: string;
  summary?: string;
  engineeringFocus?: string;
  deliverables?: string[];
  screenshotPath?: string;
}

export interface CoverLetterVariant {
  id: 'team-lead' | 'senior-wordpress';
  label: string;
  targetRole: string;
  subjectLine: string;
  salutation: string;
  opening: string;
  bodyParagraphs: string[];
  closing: string;
  signatureName: string;
  signatureTitle: string;
  signatureLocation: string;
}

export const PROFILE = {
  name: 'Ehsan Bashir',
  kicker: 'WordPress Developer · Team Lead · Istanbul, Türkiye',
  headline: 'WordPress architecture and hands-on engineering leadership.',
  lead:
    'I build, scale, and maintain custom WordPress websites and WooCommerce stores. Since 2012, I have delivered over 100 production web properties featuring custom themes, bespoke plugins, and API integrations while leading engineering teams of up to six developers.',
  location: 'Istanbul, Türkiye',
  experienceSince: '2012',
  metrics: [
    {
      value: 'Since 2012',
      label: 'Working with WordPress & PHP architecture',
    },
    {
      value: '100+ sites',
      label: 'Production builds launched & maintained',
    },
    {
      value: '6 developers',
      label: 'Led across web & WooCommerce delivery',
    },
    {
      value: '5 sectors',
      label: 'E-commerce, industry, health, services & travel',
    },
  ],
};

export const CAPABILITIES = [
  {
    index: '01.',
    title: 'Custom WordPress & Theme Engineering',
    summary:
      'Bespoke themes, modular Gutenberg blocks, and structured ACF data models engineered for editorial autonomy, clean markup, and dependable Core Web Vitals.',
    highlights: [
      'Custom theme & child-theme architecture',
      'Gutenberg block & ACF Pro content systems',
      'Performance tuning, caching & technical SEO',
    ],
  },
  {
    index: '02.',
    title: 'WooCommerce & API Integrations',
    summary:
      'Commercial storefronts built for complex product catalogs, multi-currency checkout flows, ERP/CRM synchronization, and resilient third-party REST webhooks.',
    highlights: [
      'Custom WooCommerce checkout & pricing rules',
      'Payment gateway, shipping & inventory APIs',
      'Zero-downtime migrations & store hardening',
    ],
  },
  {
    index: '03.',
    title: 'Engineering Team Leadership',
    summary:
      'Hands-on leadership guiding teams of up to six developers from technical scoping and Git code review through QA sign-off and long-term maintenance.',
    highlights: [
      'Sprint planning, estimation & workload balance',
      'Code review standards & mentor pairing',
      'Client discovery & stakeholder communication',
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'koru-lifestyle',
    name: 'Koru Lifestyle',
    domain: 'koru-lifestyle.com',
    url: 'https://koru-lifestyle.com/',
    sector: 'Stores & food',
    featured: true,
    featuredLabel: 'E-commerce',
    summary: 'Footwear storefront with product collections and an online shop.',
    engineeringFocus: 'WooCommerce Storefront · Custom Theme',
    deliverables: [
      'Collection-driven WooCommerce catalog & variant filtering',
      'Mobile-first checkout flow & cart performance tuning',
      'Custom editorial merchandising templates',
    ],
    screenshotPath: '/screenshots/koru-lifestyle.jpg',
  },
  {
    id: 'pluspuu',
    name: 'PlusPUU',
    domain: 'pluspuu.com',
    url: 'https://pluspuu.com/',
    sector: 'Home & local services',
    featured: true,
    featuredLabel: 'Architecture',
    summary: 'Log-home brand website with a model catalog, galleries and service information.',
    engineeringFocus: 'Architectural Catalog · Custom Post Types',
    deliverables: [
      'Structured architectural model catalog with spec sheets',
      'High-resolution project galleries & lazy media loading',
      'Multilingual-ready service & consultation routing',
    ],
    screenshotPath: '/screenshots/pluspuu.jpg',
  },
  {
    id: 'washx',
    name: 'WASHX',
    domain: 'gowashx.com',
    url: 'https://gowashx.com/',
    sector: 'Home & local services',
    featured: true,
    featuredLabel: 'Local services',
    summary: 'Mobile car detailing website with service and package information.',
    engineeringFocus: 'Service Conversion · Booking Integrations',
    deliverables: [
      'Interactive detailing package comparison & booking flow',
      'Local service-area landing architecture',
      'Speed-optimized mobile conversion funnel',
    ],
    screenshotPath: '/screenshots/washx.jpg',
  },
  {
    id: 'dobravila',
    name: 'Dobra Vila Maja',
    domain: 'dobravila.com',
    url: 'https://www.dobravila.com/',
    sector: 'Stores & food',
    featured: true,
    featuredLabel: 'E-commerce',
    summary: 'Online shop for books, gifts and other products.',
    engineeringFocus: 'Boutique WooCommerce · Custom Taxonomies',
    deliverables: [
      'Curated category & gift-collection taxonomy structure',
      'Custom product archive layouts & quick-browse controls',
      'Reliable order workflow & ongoing maintenance',
    ],
    screenshotPath: '/screenshots/dobravila.jpg',
  },
  {
    id: 'easy-import-auto',
    name: 'Easy Import Auto',
    domain: 'easyimportauto.com',
    url: 'https://www.easyimportauto.com/',
    sector: 'Business & industry',
    featured: true,
    featuredLabel: 'Business services',
    summary: 'International vehicle shipping website with dedicated pages for logistics services.',
    engineeringFocus: 'Logistics Architecture · Quote Workflows',
    deliverables: [
      'Dedicated route & international shipping service templates',
      'Structured vehicle import inquiry & documentation forms',
      'Lead-capture integration & technical SEO structure',
    ],
    screenshotPath: '/screenshots/easy-import-auto.jpg',
  },
  {
    id: 'volo-booking',
    name: 'Volo Booking',
    domain: 'volobooking.com',
    url: 'https://volobooking.com/',
    sector: 'Creative, travel & events',
    featured: true,
    featuredLabel: 'Travel',
    summary: 'Travel website presenting flight booking and itinerary services.',
    engineeringFocus: 'Travel Platform · API & Itinerary UX',
    deliverables: [
      'Clean flight-booking & itinerary service presentation',
      'Third-party booking API & inquiry endpoint integration',
      'Responsive cross-device user journey',
    ],
    screenshotPath: '/screenshots/volo-booking.jpg',
  },
];

export const DIRECTORY_PROJECTS: ProjectItem[] = [
  // Stores & food (7)
  {
    id: 'the-pool-factory',
    name: 'The Pool Factory',
    domain: 'thepoolfactory.com',
    url: 'https://www.thepoolfactory.com/',
    sector: 'Stores & food',
    screenshotPath: '/screenshots/the-pool-factory.jpg',
  },
  {
    id: 'grilled-town',
    name: 'Grilled Town',
    domain: 'grilledtown.com',
    url: 'https://grilledtown.com/',
    sector: 'Stores & food',
    screenshotPath: '/screenshots/grilled-town.jpg',
  },
  {
    id: 'backyard-dreams',
    name: 'Backyard Dreams',
    domain: 'backyard-dreams.com',
    url: 'https://backyard-dreams.com/',
    sector: 'Stores & food',
    screenshotPath: '/screenshots/backyard-dreams.jpg',
  },
  {
    id: 'groomarts',
    name: 'Groomarts',
    domain: 'groomarts.shop',
    url: 'https://groomarts.shop/',
    sector: 'Stores & food',
    screenshotPath: '/screenshots/groomarts.jpg',
  },
  {
    id: 'ahipoki',
    name: 'Ahipoki',
    domain: 'ahipokibowl.com',
    url: 'https://www.ahipokibowl.com/',
    sector: 'Stores & food',
    screenshotPath: '/screenshots/ahipoki.jpg',
  },
  {
    id: 'styertowne-bakery',
    name: 'Styertowne Bakery',
    domain: 'styertownebakery.com',
    url: 'https://styertownebakery.com/',
    sector: 'Stores & food',
    screenshotPath: '/screenshots/styertowne-bakery.jpg',
  },
  {
    id: 'the-nutrition-store',
    name: 'The Nutrition Store',
    domain: 'thenutrition.store',
    url: 'https://thenutrition.store/',
    sector: 'Stores & food',
    screenshotPath: '/screenshots/the-nutrition-store.jpg',
  },

  // Business & industry (10)
  {
    id: 'phoenix-equipment',
    name: 'Phoenix Equipment',
    domain: 'phxequip.com',
    url: 'https://www.phxequip.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/phoenix-equipment.jpg',
  },
  {
    id: 'hwwa-consulting',
    name: 'HWWA Consulting',
    domain: 'hwwaconsulting.co.uk',
    url: 'https://www.hwwaconsulting.co.uk/',
    sector: 'Business & industry',
  },
  {
    id: 'the-safety-consortium',
    name: 'The Safety Consortium',
    domain: 'thesafetyconsort.com',
    url: 'https://thesafetyconsort.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/the-safety-consortium.jpg',
  },
  {
    id: 'catredox',
    name: 'Catredox',
    domain: 'catredox.com',
    url: 'https://catredox.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/catredox.jpg',
  },
  {
    id: 'iva-paralegal',
    name: 'IVA Paralegal',
    domain: 'ivaparalegal.com',
    url: 'https://ivaparalegal.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/iva-paralegal.jpg',
  },
  {
    id: 'integrated-id-systems',
    name: 'Integrated ID Systems',
    domain: 'integratedid.com',
    url: 'https://integratedid.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/integrated-id-systems.jpg',
  },
  {
    id: 'klass-insurance',
    name: 'Klass Insurance',
    domain: 'klassinsurance.com',
    url: 'https://klassinsurance.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/klass-insurance.jpg',
  },
  {
    id: 'the-csc-group',
    name: 'The CSC Group',
    domain: 'thecscgrp.com',
    url: 'https://thecscgrp.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/the-csc-group.jpg',
  },
  {
    id: 'we-buy-cre-notes',
    name: 'We Buy CRE Notes',
    domain: 'webuycrenotes.com',
    url: 'https://webuycrenotes.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/we-buy-cre-notes.jpg',
  },
  {
    id: 'live-prop-firm-trading',
    name: 'Live Prop Firm Trading',
    domain: 'livepropfirmtrading.com',
    url: 'https://livepropfirmtrading.com/',
    sector: 'Business & industry',
    screenshotPath: '/screenshots/live-prop-firm-trading.jpg',
  },

  // Health & education (6)
  {
    id: 'prestige-physiotherapy',
    name: 'Prestige Physiotherapy',
    domain: 'prestigephysio.ca',
    url: 'https://www.prestigephysio.ca/',
    sector: 'Health & education',
    screenshotPath: '/screenshots/prestige-physiotherapy.jpg',
  },
  {
    id: 'health-coach-katherine',
    name: 'Health Coach Katherine',
    domain: 'healthcoachkatherine.com',
    url: 'https://healthcoachkatherine.com/',
    sector: 'Health & education',
    screenshotPath: '/screenshots/health-coach-katherine.jpg',
  },
  {
    id: 'institut-lipofilling-paris',
    name: 'Institut de Lipofilling Paris',
    domain: 'lipofillingparis.fr',
    url: 'https://www.lipofillingparis.fr/',
    sector: 'Health & education',
  },
  {
    id: 'pediatric-housecalls',
    name: 'Pediatric Housecalls',
    domain: 'pedshousecalls.com',
    url: 'https://pedshousecalls.com/',
    sector: 'Health & education',
    screenshotPath: '/screenshots/pediatric-housecalls.jpg',
  },
  {
    id: 'med-aesthetics-miami',
    name: 'Med Aesthetics Miami',
    domain: 'medaestheticsmiami.com',
    url: 'https://www.medaestheticsmiami.com/',
    sector: 'Health & education',
    screenshotPath: '/screenshots/med-aesthetics-miami.jpg',
  },
  {
    id: 'cary-learning-academy',
    name: 'Cary Learning Academy',
    domain: 'cla-nc.org',
    url: 'https://cla-nc.org/en/',
    sector: 'Health & education',
    screenshotPath: '/screenshots/cary-learning-academy.jpg',
  },

  // Home & local services (8)
  {
    id: 'airco-man',
    name: 'Airco-Man',
    domain: 'airco-man.nl',
    url: 'https://airco-man.nl/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/airco-man.jpg',
  },
  {
    id: 'blue-diamond-pools',
    name: 'Blue Diamond Pools',
    domain: 'bluediamondpools.com',
    url: 'https://bluediamondpools.com/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/blue-diamond-pools.jpg',
  },
  {
    id: 'sharkey-pools',
    name: 'Sharkey Pools',
    domain: 'sharkeypools.com',
    url: 'https://sharkeypools.com/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/sharkey-pools.jpg',
  },
  {
    id: 'restoration-connection',
    name: 'Restoration Connection',
    domain: 'restoration-connection.com',
    url: 'https://www.restoration-connection.com/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/restoration-connection.jpg',
  },
  {
    id: 'duckbox-dumpsters',
    name: 'Duckbox Dumpsters',
    domain: 'duckboxdumpsters.com',
    url: 'https://www.duckboxdumpsters.com/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/duckbox-dumpsters.jpg',
  },
  {
    id: 'soma-construction',
    name: 'Soma Construction',
    domain: 'somaconstruction.biz',
    url: 'https://somaconstruction.biz/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/soma-construction.jpg',
  },
  {
    id: 'moto-elite-nb',
    name: 'Moto Elite NB',
    domain: 'motoelitenb.ca',
    url: 'https://motoelitenb.ca/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/moto-elite-nb.jpg',
  },
  {
    id: 'cc-platinum',
    name: 'C&C Platinum',
    domain: 'candcplatinum.com',
    url: 'https://candcplatinum.com/',
    sector: 'Home & local services',
    screenshotPath: '/screenshots/cc-platinum.jpg',
  },

  // Creative, travel & events (11)
  {
    id: 'bonadea',
    name: 'Bonadea',
    domain: 'bonadea.online',
    url: 'https://bonadea.online/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/bonadea.jpg',
  },
  {
    id: 'matt-zemon',
    name: 'Matt Zemon',
    domain: 'mattzemon.com',
    url: 'https://www.mattzemon.com/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/matt-zemon.jpg',
  },
  {
    id: 'le-cube-vr',
    name: 'Le Cube VR',
    domain: 'lecubevr.fr',
    url: 'https://www.lecubevr.fr/',
    sector: 'Creative, travel & events',
  },
  {
    id: 'oynk',
    name: 'OYNK',
    domain: 'oynk.co.uk',
    url: 'https://oynk.co.uk/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/oynk.jpg',
  },
  {
    id: 'fraktalia-studios',
    name: 'Fraktalia Studios',
    domain: 'fraktaliastudios.com',
    url: 'https://fraktaliastudios.com/',
    sector: 'Creative, travel & events',
  },
  {
    id: 'kathos-agency',
    name: 'Kathos Agency',
    domain: 'kathos.agency',
    url: 'https://www.kathos.agency/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/kathos-agency.jpg',
  },
  {
    id: 'brinkman-fotografie',
    name: 'Brinkman Fotografie',
    domain: 'brinkmanfotografie.nl',
    url: 'https://www.brinkmanfotografie.nl/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/brinkman-fotografie.jpg',
  },
  {
    id: 'gus-newport-project',
    name: 'Gus Newport Project',
    domain: 'gusnewport.com',
    url: 'https://gusnewport.com/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/gus-newport-project.jpg',
  },
  {
    id: 'loving-maldivas',
    name: 'Loving Maldivas',
    domain: 'lovingmaldivas.es',
    url: 'https://lovingmaldivas.es/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/loving-maldivas.jpg',
  },
  {
    id: 'spooky-pinball',
    name: 'Spooky Pinball',
    domain: 'spookypinball.com',
    url: 'https://www.spookypinball.com/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/spooky-pinball.jpg',
  },
  {
    id: 'everything-eventful',
    name: 'Everything Eventful',
    domain: 'everythingeventfulllc.com',
    url: 'https://everythingeventfulllc.com/',
    sector: 'Creative, travel & events',
    screenshotPath: '/screenshots/everything-eventful.jpg',
  },
];

export const ALL_PROJECTS: ProjectItem[] = [...FEATURED_PROJECTS, ...DIRECTORY_PROJECTS];

export const SECTORS: ProjectSector[] = [
  'Stores & food',
  'Business & industry',
  'Health & education',
  'Home & local services',
  'Creative, travel & events',
];

export const COVER_LETTERS: Record<CoverLetterVariant['id'], CoverLetterVariant> = {
  'team-lead': {
    id: 'team-lead',
    label: 'Team Lead & Agency Role',
    targetRole: 'WordPress Engineering Team Lead',
    subjectLine: 'Application: Senior WordPress Developer & Engineering Team Lead',
    salutation: 'Dear Hiring Team,',
    opening:
      'Since 2012, I have architected, launched, and maintained more than 100 WordPress and WooCommerce production sites while leading multidisciplinary engineering teams of up to six developers across international client engagements.',
    bodyParagraphs: [
      'My career blends deep, hands-on WordPress engineering with dependable delivery leadership. On the technical side, I specialize in custom theme architecture, bespoke plugin development, WooCommerce catalog and checkout customization, and reliable third-party REST API integrations. Projects such as Koru Lifestyle, PlusPUU, Easy Import Auto, and Volo Booking reflect my focus on clean codebases, editorial flexibility, and measurable conversion reliability.',
      'As a Team Lead, I focus on turning complex agency and product requirements into predictable delivery. I oversee technical scoping, establish Git and code-review standards, mentor developers across front-end and PHP back-end tracks, and partner closely with designers and stakeholders so launches ship on schedule without sacrificing maintainability or Core Web Vitals.',
      'Based in Istanbul, Türkiye, I am experienced in collaborating asynchronously and in real time with distributed teams across Europe, North America, and the UK. I would welcome the opportunity to bring both architectural rigor and calm team leadership to your upcoming WordPress initiatives.',
    ],
    closing: 'Thank you for your time and consideration. I look forward to discussing how I can contribute to your team.',
    signatureName: 'Ehsan Bashir',
    signatureTitle: 'WordPress Developer & Engineering Team Lead',
    signatureLocation: 'Istanbul, Türkiye',
  },
  'senior-wordpress': {
    id: 'senior-wordpress',
    label: 'Senior WordPress & WooCommerce',
    targetRole: 'Senior WordPress & WooCommerce Developer',
    subjectLine: 'Application: Senior WordPress & WooCommerce Engineer',
    salutation: 'Dear Engineering & Product Lead,',
    opening:
      'With over twelve years of production WordPress experience since 2012 and more than 100 websites built and maintained, I help brands and agencies ship fast, maintainable WordPress platforms and high-converting WooCommerce stores.',
    bodyParagraphs: [
      'Rather than relying on fragile off-the-shelf templates or bloated plugin stacks, I build purpose-fit custom themes, modular block architectures, and clean custom plugins tailored to each business model—from commercial e-commerce storefronts like Koru Lifestyle and Dobra Vila Maja to architectural catalogs like PlusPUU and international logistics platforms like Easy Import Auto.',
      'I routinely handle complex API integrations, custom post type ecosystems, performance optimization, security hardening, and long-term site stewardship. Having also led a team of six web and e-commerce developers, I communicate clearly, document architectural decisions thoroughly, and take full ownership from initial specification through post-launch support.',
      'Every project listed in My Projects on this page represents live production work across e-commerce, B2B industry, healthcare, local services, and travel. I would be glad to walk through relevant technical case notes and explore how we can work together.',
    ],
    closing: 'Thank you for reviewing my portfolio and letter. I welcome a conversation at your convenience.',
    signatureName: 'Ehsan Bashir',
    signatureTitle: 'Senior WordPress & WooCommerce Developer',
    signatureLocation: 'Istanbul, Türkiye',
  },
};
