export interface EmailBuild {
  id: string;
  number: string;
  client: string;
  title: string;
  descriptor: string;
  tag: string;
  image: string;
  fullImage: string;
  isPlaceholder?: boolean;
}

export interface ClientProject {
  id: string;
  number: string;
  client: string;
  title: string;
  description: string;
  metrics: {
    value: string;
    label: string;
  }[];
  role?: string;
  focus?: string;
  cardTheme: {
    bg: string;
    bgColor: string;
    border: string;
    shadow: string;
    brandColor: string;
  };
  caseStudyUrl?: string;
  builds: EmailBuild[];
}

export const clientProjects: ClientProject[] = [
  {
    id: 'nissan',
    number: '01',
    client: 'Nissan Australia & New Zealand',
    title: 'Nissan Australia & New Zealand',
    description:
      'Developed 70+ responsive HTML email campaigns from Figma for Nissan Australia and New Zealand, spanning newsletters, vehicle launches, and transactional emails.',
    metrics: [
      {
        value: '70+',
        label: 'EDM Builds',
      },
      {
        value: '100%',
        label: 'Cross-Client QA',
      },
    ],
    role: 'Lead Email Developer',
    focus: 'HTML/CSS · Kinetic Email · Cross-Client QA',
    cardTheme: {
      bg: 'bg-gradient-to-b from-[#fff1f2] to-[#fce7ea]',
      bgColor: '#FFF1F2',
      border: 'border-[#fecdd3]',
      shadow: 'shadow-[0_20px_50px_rgba(195,0,47,0.06)]',
      brandColor: '#C3002F',
    },
    caseStudyUrl: '#',
    builds: [
      {
        id: 'nissan-qashqai',
        number: '01',
        client: 'Nissan',
        title: 'Nissan Qashqai e-POWER',
        descriptor: 'Interactive vehicle launch experience with dynamic visual styling.',
        tag: 'Launch Campaign',
        image: '/assets/nissan-qashqai.png',
        fullImage: '/assets/nissan-qashqai-full.png',
      },
      {
        id: 'nissan-navara',
        number: '02',
        client: 'Nissan',
        title: 'Nissan Navara PRO-4X',
        descriptor: 'Driveaway retail campaign with vehicle specs and finance CTAs.',
        tag: 'Retail Driveaway',
        image: '/assets/nissan-navara.png',
        fullImage: '/assets/nissan-navara-full.png',
      },
      {
        id: 'nissan-enews',
        number: '03',
        client: 'Nissan',
        title: 'Nissan eNews Editorial',
        descriptor: 'Multi-story lifestyle newsletter with grid hierarchy & feature articles.',
        tag: 'Customer eNews',
        image: '/assets/nissan-enews.png',
        fullImage: '/assets/nissan-enews-full.png',
      },
      {
        id: 'nissan-retail',
        number: '04',
        client: 'Nissan',
        title: 'Nissan Retail Offers',
        descriptor: '1% finance promotion architecture with model breakdown grids.',
        tag: 'Finance Promotion',
        image: '/assets/nissan-april-retail.png',
        fullImage: '/assets/nissan-april-retail-full.png',
      },
    ],
  },
  {
    id: 'officeworks',
    number: '02',
    client: 'Officeworks Australia',
    title: 'Officeworks Australia',
    description:
      'Developed 150+ responsive HTML email campaigns for Officeworks Australia, supporting retail promotional campaigns, seasonal communications, and personalised customer experiences with robust cross-client rendering across major email platforms.',
    metrics: [
      {
        value: '150+',
        label: 'EDM Builds',
      },
      {
        value: '100%',
        label: 'Cross-Client QA',
      },
    ],
    role: 'EDM / HTML Email Developer',
    focus:
      'HTML Email · Dynamic Content · Responsive Development · Cross-client QA · Email Personalisation',
    cardTheme: {
      bg: 'bg-gradient-to-b from-[#f2f7fc] to-[#eaf2fa]',
      bgColor: '#EEF4FA',
      border: 'border-[#cfe0f2]',
      shadow: 'shadow-[0_20px_50px_rgba(15,23,42,0.06)]',
      brandColor: '#004B91',
    },
    caseStudyUrl: '#',
    builds: [
      {
        id: 'ow-naplan',
        number: '01',
        client: 'Officeworks',
        title: 'NAPLAN Education Campaign',
        descriptor: 'School essentials & learning workbooks retail EDM.',
        tag: 'Retail Campaign',
        image: '/assets/ow1.png',
        fullImage: '/assets/ow1.png',
      },
      {
        id: 'ow-tax-time',
        number: '02',
        client: 'Officeworks',
        title: 'Tax Time & EOFY Tech Promotion',
        descriptor: 'Commercial & consumer tech promotional campaign.',
        tag: 'EOFY Promotion',
        image: '/assets/ow2.png',
        fullImage: '/assets/ow2.png',
      },
      {
        id: 'ow-software-renewal',
        number: '03',
        client: 'Officeworks',
        title: 'Software Subscription Renewal',
        descriptor: 'Automated subscription lifecycle & Microsoft 365 upgrade EDM.',
        tag: 'Lifecycle & CRM',
        image: '/assets/ow3.png',
        fullImage: '/assets/ow3.png',
      },
      {
        id: 'ow-back-to-school',
        number: '04',
        client: 'Officeworks',
        title: 'Back to School Magazine',
        descriptor: 'Editorial seasonal catalogue & back-to-school essentials campaign.',
        tag: 'Seasonal Campaign',
        image: '/assets/ow4.png',
        fullImage: '/assets/ow4.png',
      },
      {
        id: 'ow-workspace-essentials',
        number: '05',
        client: 'Officeworks',
        title: 'Workspace Essentials Showcase',
        descriptor: 'Modular ergonomic furniture & desk accessories retail EDM.',
        tag: 'Retail Campaign',
        image: '/assets/ow1.png',
        fullImage: '/assets/ow1.png',
      },
      {
        id: 'ow-eofy-clearance',
        number: '06',
        client: 'Officeworks',
        title: 'EOFY Tech & Print Clearance',
        descriptor: 'High-volume dynamic product grid & B2B account offer email.',
        tag: 'EOFY Promotion',
        image: '/assets/ow2.png',
        fullImage: '/assets/ow2.png',
      },
      {
        id: 'ow-business-rewards',
        number: '07',
        client: 'Officeworks',
        title: 'Business Account Lifecycle',
        descriptor: 'Automated onboarding & account retention CRM communication.',
        tag: 'Lifecycle & CRM',
        image: '/assets/ow3.png',
        fullImage: '/assets/ow3.png',
      },
      {
        id: 'ow-midyear-catalogue',
        number: '08',
        client: 'Officeworks',
        title: 'Mid-Year Study & Tech Guide',
        descriptor: 'Multi-category seasonal newsletter with responsive hero modules.',
        tag: 'Seasonal Campaign',
        image: '/assets/ow4.png',
        fullImage: '/assets/ow4.png',
      },
    ],
  },
  {
    id: 'kfc',
    number: '03',
    client: 'KFC Australia',
    title: 'KFC Australia',
    description:
      'Developed 40+ high-impact responsive HTML email templates for KFC Australia, powering retail promotions, app-exclusive meal deals, game day campaigns, and Colonel’s Club lifecycle automation.',
    metrics: [
      {
        value: '40+',
        label: 'Email Templates',
      },
      {
        value: '100%',
        label: 'Cross-Client QA',
      },
    ],
    role: 'EDM & HTML Email Developer',
    focus: 'HTML Email · Promotional EDM · App Lifecycle · Cross-Client QA',
    cardTheme: {
      bg: 'bg-gradient-to-b from-[#fdf2f2] to-[#fae6e6]',
      bgColor: '#FAF0F0',
      border: 'border-[#f2cece]',
      shadow: 'shadow-[0_20px_50px_rgba(228,0,43,0.06)]',
      brandColor: '#E4002B',
    },
    caseStudyUrl: '#',
    builds: [
      {
        id: 'kfc-zinger-box',
        number: '01',
        client: 'KFC Australia',
        title: 'Crispy™ Zinger® Burger Box',
        descriptor: 'App-exclusive retail EDM with multi-product meal deal recommendations.',
        tag: 'App Exclusive',
        image: '/assets/kfc1.png',
        fullImage: '/assets/kfc1.png',
      },
      {
        id: 'kfc-flg-promo',
        number: '02',
        client: 'KFC Australia',
        title: '$6 OFF KFC FLG Promotion',
        descriptor: 'Promotional EDM template with bold offer hero & modular snack pack highlights.',
        tag: 'Online & Pickup',
        image: '/assets/kfc2.png',
        fullImage: '/assets/kfc2.png',
      },
      {
        id: 'kfc-magic-code',
        number: '03',
        client: 'KFC Australia',
        title: 'The Magic Code (Account OTP)',
        descriptor: 'Dynamic account verification & OTP authentication transactional email.',
        tag: 'Transactional & Security',
        image: '/assets/kfc3.png',
        fullImage: '/assets/kfc3.png',
      },
      {
        id: 'kfc-stranger-things',
        number: '04',
        client: 'KFC Australia',
        title: 'Stranger Things Double Promo',
        descriptor: 'Limited-edition brand partnership EDM with high-impact editorial visuals.',
        tag: 'Brand Partnership',
        image: '/assets/kfc4.png',
        fullImage: '/assets/kfc4.png',
      },
    ],
  },
  {
    id: 'mitsubishi',
    number: '04',
    client: 'Mitsubishi Australia & New Zealand',
    title: 'Mitsubishi Australia & New Zealand',
    description:
      'Developed responsive HTML email campaigns and modular EDM templates for Mitsubishi Australia & New Zealand, supporting vehicle launches, retail finance offers, and customer lifecycle communications.',
    metrics: [
      {
        value: '30+',
        label: 'EDM Builds',
      },
      {
        value: '100%',
        label: 'Cross-Client QA',
      },
    ],
    role: 'EDM & HTML Email Developer',
    focus: 'HTML Email · Responsive Templates · Cross-Client QA',
    cardTheme: {
      bg: 'bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9]',
      bgColor: '#F4F5F7',
      border: 'border-slate-300/80',
      shadow: 'shadow-[0_20px_50px_rgba(15,23,42,0.08)]',
      brandColor: '#1E293B',
    },
    caseStudyUrl: '#',
    builds: [
      {
        id: 'mitsubishi-01',
        number: '01',
        client: 'Mitsubishi Australia & New Zealand',
        title: 'Vehicle Launch EDM',
        descriptor: 'Responsive launch showcase template with model highlights.',
        tag: 'Launch Campaign',
        image: '',
        fullImage: '',
        isPlaceholder: true,
      },
      {
        id: 'mitsubishi-02',
        number: '02',
        client: 'Mitsubishi Australia & New Zealand',
        title: 'Retail Finance Promotion',
        descriptor: 'Modular offer hierarchy with dealership CTA blocks.',
        tag: 'Retail Offer',
        image: '',
        fullImage: '',
        isPlaceholder: true,
      },
      {
        id: 'mitsubishi-03',
        number: '03',
        client: 'Mitsubishi Australia & New Zealand',
        title: 'Owner Lifecycle eNews',
        descriptor: 'Service reminders and loyalty newsletter architecture.',
        tag: 'Lifecycle EDM',
        image: '',
        fullImage: '',
        isPlaceholder: true,
      },
      {
        id: 'mitsubishi-04',
        number: '04',
        client: 'Mitsubishi Australia & New Zealand',
        title: 'Fleet & Commercial Campaign',
        descriptor: 'B2B vehicle showcase with cross-client tested layout.',
        tag: 'B2B Campaign',
        image: '',
        fullImage: '',
        isPlaceholder: true,
      },
    ],
  },
];

// Flat list of all non-placeholder builds for lightbox iteration
export const allEmailBuilds: EmailBuild[] = clientProjects
  .flatMap((c) => c.builds)
  .filter((b) => !b.isPlaceholder && b.fullImage);
