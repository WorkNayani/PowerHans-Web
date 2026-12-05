export const SITE_CONFIG = {
  brandName: 'PowerHans Electricals',
  shortName: 'PowerHans',
  tagline: 'Electrical Engineer in Surat — HT/LT Connections, Transformers, VCB & Subsidy Experts',
  domainUrl: 'https://powerhanselectricals.com/',
  cityRegion: 'Mota Varachha, Surat, Gujarat',
  officeAddress: '205, Radhika Optima, Yamuna Chowk, Mota Varachha, Surat, Gujarat 394101',
  phoneDisplay: '+91 89389 82782',
  telHref: 'tel:+918938982782',
  whatsappNumber: '918938982782', // Digits only with country code
  email: 'info@powerhanselectricals.com',
  workingHours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  googleRating: 4.9,
  googleReviewCount: 17,
  googleMapEmbedUrl:
    'https://maps.google.com/maps?q=Radhika+Optima,+Yamuna+Chowk,+Mota+Varachha,+Surat,+Gujarat+394101&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Powerhans+Electricals+Radhika+Optima+Yamuna+Chowk+Mota+Varachha+Surat+394101',
  googleReviewUrl:
    'https://www.google.com/search?gs_ssp=eJzj4tVP1zc0rEwvLDQpS0kxYLRSNagwTko1MEkzNbcwSku1TLRIsTKoMDdKTkq0MDVKNDZKTjWxTPYSLcgvTy3KSMwrVkjNSU0uKcpMTswpBgCEhRiV&q=powerhans+electricals&ie=UTF-8',
  instagramHandle: '@powerhanselectricals',
  instagramUrl: 'https://www.instagram.com/powerhanselectricals?bqrl=c2NoOGc0cHNwMHpx',
  facebookUrl: 'https://www.facebook.com/share/1ds6ovVuPH/',
  // Optional Live Feed Integrations (set via .env or here to auto-fetch live data)
  instagramAccessToken: (import.meta as any).env?.VITE_INSTAGRAM_TOKEN || '',
  googleReviewsEndpoint: (import.meta as any).env?.VITE_GOOGLE_REVIEWS_ENDPOINT || '',
  crmApiBaseUrl: (import.meta as any).env?.VITE_CRM_API_BASE || 'https://powerhans-backend.onrender.com',
};

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  accent: 'sky' | 'indigo' | 'amber' | 'emerald' | 'violet' | 'cyan';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ht-connection',
    badge: 'High Tension',
    title: 'HT Power Connections',
    summary:
      'Complete end-to-end execution for High Tension (HT) industrial power connections from initial file readiness to transformer energization.',
    highlights: [
      'File Ready, IFP & Site Survey',
      'Online DISCOM Application & TLE',
      'Electrical Drawing & CEI Approval',
      'Work Completion & TR Release',
    ],
    accent: 'sky',
  },
  {
    id: 'lt-connection',
    badge: 'Low Tension',
    title: 'LT Industrial & Commercial',
    summary:
      'Fast-track Low Tension (LT) load sanction, load enhancement, and meter release for factories, textile units, and commercial buildings.',
    highlights: [
      'Online App & Load Assessment',
      'Quotation & Agreement Processing',
      'Line Work & Transformer Coordination',
      'TC & Final TR Testing Release',
    ],
    accent: 'indigo',
  },
  {
    id: 'subsidy',
    badge: 'Govt. Subsidy',
    title: 'Industrial & Solar Subsidy',
    summary:
      'Dedicated subsidy consultancy ensuring accurate documentation, timely query resolution, and maximum eligible government benefits.',
    highlights: [
      'Eligibility & Document Verification',
      'Online Subsidy Portal Filing',
      'Query Resolution & CA/CEI Sync',
      'End-to-End Approval Tracking',
    ],
    accent: 'amber',
  },
  {
    id: 'temporary',
    badge: 'Short-Term',
    title: 'Temporary Connections',
    summary:
      'Quick temporary power connections for new construction sites and industrial setups, with seamless conversion to permanent LT or HT.',
    highlights: [
      'Rapid App & SR Registration',
      'Sub-Division & Survey Clearance',
      'Quotation & Quick Meter Release',
      'Smooth Permanent Conversion',
    ],
    accent: 'emerald',
  },
  {
    id: 'cei-drawing',
    badge: 'Compliance',
    title: 'CEI & Electrical Drawings',
    summary:
      'Authorized electrical layout drawings, safety compliance audits, and Chief Electrical Inspector (CEI) approvals without delays.',
    highlights: [
      'Single Line & Substation Drawings',
      'CEI Inspection Coordination',
      'Earthing & Safety Testing',
      'Statutory Compliance Clearance',
    ],
    accent: 'violet',
  },
  {
    id: 'turnkey-work',
    badge: 'Execution',
    title: 'Transformer & VCB Service',
    summary:
      'Reliable on-site electrical infrastructure execution including Transformer & VCB installation, servicing, cabling, and DISCOM liaisoning.',
    highlights: [
      'Transformer Erection & Servicing',
      'VCB Testing & Maintenance',
      'HT / LT Overhead & Cable Line Work',
      'Post-Energization Technical Support',
    ],
    accent: 'cyan',
  },
];

export interface ProductItem {
  id: string;
  category: string;
  name: string;
  capacityOrSpec: string;
  description: string;
  features: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-transformer',
    category: 'Power Distribution',
    name: 'Distribution & Power Transformers',
    capacityOrSpec: '25 KVA – 2500 KVA • 11kV / 22kV / 33kV',
    description:
      'High-efficiency oil-cooled and dry-type transformers engineered for industrial units, textile mills, and commercial substations.',
    features: ['IS / BIS Compliant', 'Low Core & Load Losses', 'Supply + Erection & Servicing'],
  },
  {
    id: 'prod-ht-lt-panels',
    category: 'Switchgear',
    name: 'HT / LT Control Panels & VCB',
    capacityOrSpec: '11kV VCB • PCC • MCC • APFC Panels',
    description:
      'Custom-built power control centers, APFC capacitor panels, and VCB switchgear designed for safe, uninterrupted plant operation.',
    features: ['CPRI Tested Designs', 'Power Factor Optimization', 'CEI Inspection Ready'],
  },
  {
    id: 'prod-metering-ct-pt',
    category: 'Metering',
    name: 'Metering Cubicles & CT / PT Units',
    capacityOrSpec: 'DISCOM Approved • 0.2s / 0.5s Class',
    description:
      'Precision outdoor and indoor metering cubicles with certified current & potential transformers for HT/LT billing accuracy.',
    features: ['Utility Approved Specs', 'Weatherproof IP55 Enclosure', 'Calibration Certified'],
  },
  {
    id: 'prod-earthing',
    category: 'Protection',
    name: 'Chemical Earthing & Lightning Protection',
    capacityOrSpec: 'Copper Bonded / GI • Maintenance-Free',
    description:
      'Complete substation earthing grids and lightning arresters engineered to meet strict CEI safety & resistance norms.',
    features: ['Low Earth Resistance', 'CEI Test Report Support', 'Long-Life Corrosion Resistance'],
  },
];

export interface GoogleReviewItem {
  id: string;
  author: string;
  roleOrCompany: string;
  rating: number;
  dateLabel: string;
  comment: string;
}

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Verified Google Reviewer',
    roleOrCompany: 'PowerHans Electricals Client',
    rating: 5,
    dateLabel: 'Google Review',
    comment: 'Professional team, quick response, and high-quality work.',
  },
  {
    id: 'rev-2',
    author: 'Verified Google Reviewer',
    roleOrCompany: 'Transformer & VCB Client',
    rating: 5,
    dateLabel: 'Google Review',
    comment: 'Very professional team for Transformer and VCB service.',
  },
  {
    id: 'rev-3',
    author: 'Verified Google Reviewer',
    roleOrCompany: 'Industrial Client',
    rating: 5,
    dateLabel: 'Google Review',
    comment: 'Well experienced team and technical staff.',
  },
];

export interface InstagramPostItem {
  id: string;
  tag: string;
  title: string;
  caption: string;
  dateLabel: string;
  postUrl: string;
  mediaUrl?: string;
}

export const INSTAGRAM_POSTS: InstagramPostItem[] = [
  {
    id: 'ig-1',
    tag: 'HT Commissioning',
    title: 'HT Transformer & Yard Commissioning',
    caption: 'Complete HT substation erection, testing & energization completed on schedule for industrial unit.',
    dateLabel: 'Latest Post',
    postUrl: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-2',
    tag: 'CEI Approval',
    title: 'Electrical Inspector (CEI) Clearance',
    caption: 'Zero-defect CEI inspection & safety approval for new industrial power setup.',
    dateLabel: 'Recent',
    postUrl: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-3',
    tag: 'VCB & Transformer',
    title: 'Transformer & VCB Servicing',
    caption: 'Preventive maintenance, oil filtration & VCB testing for uninterrupted industrial power.',
    dateLabel: 'Recent',
    postUrl: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-4',
    tag: 'Govt. Subsidy',
    title: 'Industrial Subsidy Approval Milestone',
    caption: 'Helping textile & manufacturing businesses claim eligible government power subsidies.',
    dateLabel: 'Recent',
    postUrl: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-5',
    tag: 'Line Work',
    title: 'HT / LT Pole & Cable Line Execution',
    caption: 'Quality-checked overhead & underground cable laying with DISCOM coordination.',
    dateLabel: 'Recent',
    postUrl: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-6',
    tag: 'Site Survey',
    title: 'Technical Load Assessment & Survey',
    caption: 'On-site load planning and drawing preparation for hassle-free new connections.',
    dateLabel: 'Recent',
    postUrl: SITE_CONFIG.instagramUrl,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Survey & Load Assessment',
    description:
      'We inspect your site, evaluate required KW / KVA load, and recommend the right HT, LT, or Temporary connection strategy.',
  },
  {
    step: '02',
    title: 'Documentation & DISCOM Filing',
    description:
      'Our team prepares complete technical files, electrical drawings, and handles online DISCOM / IFP portal submissions.',
  },
  {
    step: '03',
    title: 'Approvals, Line Work & CEI',
    description:
      'We coordinate quotation payments, agreements, line work, transformer installation, and Electrical Inspector (CEI) clearances.',
  },
  {
    step: '04',
    title: 'Energization & Subsidy Support',
    description:
      'After meter release and TR completion, we seamlessly assist with your eligible Industrial / Solar Subsidy approvals.',
  },
];

export const INDUSTRIES = [
  'Textile & Weaving Units',
  'GIDC Manufacturing Plants',
  'Green Energy & Solar Projects',
  'Cold Storages & Agro Units',
  'Commercial Complexes',
  'Warehouses & Logistics Parks',
];
