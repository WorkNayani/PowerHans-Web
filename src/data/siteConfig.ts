export const SITE_CONFIG = {
  brandName: 'Powerhans Electricals',
  shortName: 'Powerhans',
  tagline: 'Electrical Engineer in Surat — HT/LT Connections, Transformers, VCB & Subsidy Experts',
  domainUrl: 'https://www.powerhanselectricals.com/',
  cityRegion: 'Mota Varachha, Surat, Gujarat',
  officeAddress: '205, Radhika Optima, Yamuna Chowk, Mota Varachha, Surat, Gujarat 394101',
  phoneDisplay: '+91 89389 82782',
  telHref: 'tel:+918938982782',
  whatsappNumber: '918938982782', // Digits only with country code
  email: 'powerhanselectricals@gmail.com',
  workingHours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  googleRating: 4.9,
  googleReviewCount: 17,
  googleMapEmbedUrl:
    'https://maps.google.com/maps?q=Radhika+Optima,+Yamuna+Chowk,+Mota+Varachha,+Surat,+Gujarat+394101&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsUrl:
    'https://www.google.com/maps/place/POWERHANS+ELECTRICALS/data=!4m6!3m5!1s0x3be04f5782fe9a8d:0x72cba852a32ce49c!8m2!3d21.2322237!4d72.8786589!16s%2Fg%2F11ygqq4vdd',
  googleReviewUrl:
    'https://www.google.com/maps/place/POWERHANS+ELECTRICALS/data=!4m6!3m5!1s0x3be04f5782fe9a8d:0x72cba852a32ce49c!8m2!3d21.2322237!4d72.8786589!16s%2Fg%2F11ygqq4vdd',
  instagramHandle: '@powerhanselectricals',
  instagramUrl: 'https://www.instagram.com/powerhanselectricals/',
  facebookUrl: 'https://www.facebook.com/people/Powerhans-Electricals/pfbid02xVsNnt2Yx4bvH8sGXMHz9PMxavrQqrFaWL47VmHTLXbpikC7Y2yKv3mGdANUCUMbl/',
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
  { id: 'ht', badge: 'High tension', title: 'HT Connections', summary: 'Support for high tension power connection requirements for industrial and commercial projects.', highlights: ['New HT connections', 'Load enhancement guidance', 'Industrial power requirements'], accent: 'sky' },
  { id: 'lt', badge: 'Low tension', title: 'LT Connections', summary: 'Assistance with low tension electricity connection requirements for businesses and facilities.', highlights: ['New LT connections', 'Load enhancement guidance', 'Commercial and industrial needs'], accent: 'indigo' },
  { id: 'temporary', badge: 'Short term', title: 'Temporary Connections', summary: 'Power connection assistance for temporary site and project requirements.', highlights: ['Construction sites', 'Short-term power needs', 'Project site requirements'], accent: 'emerald' },
  { id: 'dg', badge: 'Generator', title: 'DG Set Approval', summary: 'Guidance and coordination for diesel generator approval requirements.', highlights: ['DG set requirements', 'Approval documentation', 'Site-specific guidance'], accent: 'amber' },
  { id: 'industrial-solar', badge: 'Energy solutions', title: 'Industrial & Solar', summary: 'Electrical assistance for industrial facilities and solar project requirements.', highlights: ['Industrial electrical needs', 'Solar project support', 'Site-specific requirements'], accent: 'cyan' },
  { id: 'subsidy', badge: 'Consultancy', title: 'Subsidy', summary: 'Guidance on industrial and solar subsidy applications, subject to applicable scheme eligibility.', highlights: ['Eligibility guidance', 'Document requirements', 'Application assistance'], accent: 'amber' },
  { id: 'underground', badge: 'Cable work', title: 'Underground', summary: 'Assistance with underground electrical cable work for site and power distribution needs.', highlights: ['Underground cable requirements', 'Industrial and commercial sites', 'Site-specific planning'], accent: 'indigo' },
  { id: 'ei', badge: 'Electrical inspection', title: 'EI Approval', summary: 'Support for electrical inspector approval and related documentation requirements.', highlights: ['Electrical inspection requirements', 'Technical documentation', 'Approval coordination'], accent: 'violet' },
];

export interface ProductItem {
  id: string;
  category: string;
  name: string;
  description: string;
  features: string[];
  imagePosition: string;
}

export const PRODUCTS: ProductItem[] = [
  { id: 'transformer', category: 'Power distribution', name: 'Transformer', imagePosition: '0% 0%', description: 'Transformers for industrial and commercial power distribution requirements.', features: ['Required capacity in kVA', 'Input and output voltage', 'Installation location and application'] },
  { id: 'vcb', category: 'Switchgear', name: 'Vacuum Circuit Breaker', imagePosition: '50% 0%', description: 'Vacuum circuit breakers for switching and protection in electrical distribution systems.', features: ['System voltage and current', 'Protection and control requirements', 'New installation or replacement'] },
  { id: 'htmc', category: 'Metering', name: 'HTMC', imagePosition: '100% 0%', description: 'High tension metering cubicles for industrial power metering applications.', features: ['Utility and site requirements', 'Metering and CT / PT details', 'Indoor or outdoor installation'] },
  { id: 'cable', category: 'Power connection', name: 'Cable', imagePosition: '0% 100%', description: 'Electrical power cables selected for your equipment and site requirements.', features: ['Voltage and conductor size', 'Number of cores and length', 'Installation and application details'] },
  { id: 'panel', category: 'Power distribution', name: 'Distribution Panel', imagePosition: '50% 100%', description: 'Distribution panels for organizing and controlling power across a facility.', features: ['Connected load and supply', 'Number of outgoing circuits', 'Site and enclosure requirements'] },
  { id: 'drive', category: 'Motor control', name: 'UFD / VFD Drive', imagePosition: '100% 100%', description: 'Variable frequency drives for controlling motor speed in industrial applications.', features: ['Motor power in kW or HP', 'Supply voltage and phase', 'Motor and application details'] },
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
    roleOrCompany: 'Powerhans Electricals Client',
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

export interface ClientLogoItem {
  name: string;
  image: string;
}

// Client marks supplied for the landing page. Keep this list data-driven so a
// logo can be added or replaced without touching the layout component.
export const CLIENT_LOGOS: ClientLogoItem[] = [
  { name: 'Anugra Plastic', image: '/client-logos/anugra-plastic.webp' },
  { name: 'ASPL', image: '/client-logos/aspl.webp' },
  { name: 'Download', image: '/client-logos/download.webp' },
  { name: 'Client partner', image: '/client-logos/client-04.webp' },
  { name: 'Client partner', image: '/client-logos/client-05.webp' },
  { name: 'Client partner', image: '/client-logos/client-06.webp' },
  { name: 'IRAA', image: '/client-logos/iraa.webp' },
  { name: 'Kajal', image: '/client-logos/kajal.webp' },
  { name: 'Kanak Ratna', image: '/client-logos/kanak-ratna.webp' },
  { name: 'Kesari Aluminium', image: '/client-logos/kesari-aluminium.webp' },
  { name: 'Krinapal Hardware', image: '/client-logos/krinapal-hardware.webp' },
  { name: 'L&T', image: '/client-logos/l-and-t.webp' },
  { name: 'Laxmi Kapat', image: '/client-logos/laxmi-kapat.webp' },
  { name: 'Client partner', image: '/client-logos/client-14.webp' },
  { name: 'NTPC', image: '/client-logos/ntpc.webp' },
  { name: 'Pravesh Doors', image: '/client-logos/pravesh-doors.webp' },
  { name: 'Regal Remedies', image: '/client-logos/regal-remides.webp' },
  { name: 'Reine', image: '/client-logos/reine.webp' },
  { name: 'SVG Group', image: '/client-logos/svg-group.webp' },
  { name: 'Client partner', image: '/client-logos/client-20.webp' },
  { name: 'Value Tex Coating', image: '/client-logos/value-tex.webp' },
];
