export const COMPANY_INFO = {
  name: 'NewGen International',
  brandTitle: 'NewGen Pharmaceuticals',
  logoUrl: '/assets/aistudio/image_938244ac.png',
  mapScreenshotUrl: '/assets/aistudio/image_8abfa423.png',
  address: 'A-559, Block 3 Gulshan-e-Iqbal, Karachi, 75300, Pakistan',
  shortAddress: 'Block 3, Gulshan-e-Iqbal, Karachi',
  plusCode: 'W3HV+HM Gulshan-e-Iqbal, Karachi, Pakistan',
  phone: '+92 321 8288172',
  phoneHref: 'tel:+923218288172',
  hours: 'Mon – Sat · Opens 10:00 AM',
  rating: '5.0',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=NewGen+International+A-559+Block+3+Gulshan-e-Iqbal+Karachi',
};

export const LEADERSHIP_TEAM = [
  {
    name: 'Manazir Asad',
    role: 'Chief Executive Officer',
    focus: 'Strategic Supply & Clinical Partnerships',
  },
  {
    name: 'Khan Abdul',
    role: 'Business Development Specialist',
    focus: 'Pharmacy Networks & Institutional Accounts',
  },
  {
    name: 'Medical Field Desk',
    role: 'Medical Sales Representatives',
    focus: 'Karachi, Hyderabad (Sindh) & Regional Coverage',
  },
];

export const REGIONAL_CORRIDOR = [
  { label: 'Headquarters', value: 'Gulshan-e-Iqbal, Karachi' },
  { label: 'Sindh Coverage', value: 'Karachi & Hyderabad District' },
  { label: 'International Link', value: 'Dubai, UAE Trade Desk' },
];

export interface DivisionItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  description: string;
  leadMetric: string;
  dosageForms: string[];
  standards: string[];
  turnaround: string;
  featuredSkus: { name: string; form: string; packSize: string }[];
  spanClass: string;
}

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'therapeutics',
    number: '01',
    title: 'Clinical Therapeutics & Essential Medicine',
    shortTitle: 'Therapeutics',
    category: 'Prescription Formulations',
    summary:
      'Oral solids, anti-infectives & metabolic care in moisture-barrier blisters.',
    description:
      'Prescription portfolio for physicians, clinics, and retail pharmacies across Karachi & Sindh with verified CoA lots and moisture-barrier seals.',
    leadMetric: '48+ Active SKUs',
    dosageForms: ['Film-Coated Tablets', 'Hard Gelatin Capsules', 'Oral Suspensions'],
    standards: ['Batch-level CoA documentation', 'Tamper-evident blister seals', 'Regional climate stability'],
    turnaround: '24–48 hrs Dispatch',
    featuredSkus: [
      { name: 'CardiGen Vascular Support', form: 'Tablet 10mg / 20mg', packSize: '3 x 10 Blister' },
      { name: 'CefGen Broad-Spectrum Care', form: 'Capsule 500mg', packSize: '1 x 12 Strip' },
      { name: 'GlucoBalance Daily', form: 'Extended-Release Tab', packSize: '3 x 10 Blister' },
    ],
    spanClass: 'lg:col-span-2',
  },
  {
    id: 'nutraceuticals',
    number: '02',
    title: 'Nutraceutical & Preventive Wellness',
    shortTitle: 'Nutraceuticals',
    category: 'Daily Supplementation',
    summary:
      'Bone-density, maternal iron & immunity supplements in high-absorption forms.',
    description:
      'Clinical-grade vitamins, chelated minerals, and pediatric drops formulated for clear dosing and pharmacist confidence.',
    leadMetric: '32+ Wellness Blends',
    dosageForms: ['Softgels', 'Effervescent Sachets', 'Pediatric Drops'],
    standards: ['USP-grade micronutrient sourcing', 'Sugar-free pediatric options', 'Clear dosage labeling'],
    turnaround: '48 hrs Fulfillment',
    featuredSkus: [
      { name: 'OsteoGen D3 + K2 Complex', form: 'Softgel Capsule', packSize: '30 Count Bottle' },
      { name: 'FerroActive Maternal Care', form: 'Chelated Iron Tab', packSize: '2 x 15 Blister' },
      { name: 'ImmunoZinc C-Plus', form: 'Effervescent Sachet', packSize: '20 Sachets / Box' },
    ],
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'institutional',
    number: '03',
    title: 'Hospital & Institutional Tender Supply',
    shortTitle: 'Hospital Supply',
    category: 'Bulk & Clinical Accounts',
    summary:
      'Scheduled bulk allocations & dispensary kits for hospitals and diagnostic centers.',
    description:
      'Direct coordination with hospital pharmacy teams—eliminating stockouts via predictable monthly allocations and batch invoicing.',
    leadMetric: '99.4% Fill Rate',
    dosageForms: ['Hospital Packs', 'Parenteral Vials', 'Clinic Dispensary Kits'],
    standards: ['Dedicated account desk', 'Lot-expiry tracking alerts', 'Flexible tender terms'],
    turnaround: 'Same-Day Restock',
    featuredSkus: [
      { name: 'Surgical Ward Electrolyte Kit', form: 'IV / Oral Pack', packSize: 'Hospital Case (24)' },
      { name: 'Outpatient Relief Formulary', form: 'Bulk Dispenser Box', packSize: '10 x 10 Pack' },
      { name: 'Clinic Antiseptic & Wound Line', form: 'Topical Solution', packSize: '12 x 250ml Case' },
    ],
    spanClass: 'lg:col-span-1',
  },
  {
    id: 'logistics',
    number: '04',
    title: 'Temperature-Controlled Karachi Distribution',
    shortTitle: 'Cold-Chain',
    category: 'Regional Logistics',
    summary:
      '2°C–8°C climate-monitored warehousing & express Karachi metro delivery loops.',
    description:
      'Operated from A-559 Block 3 Gulshan-e-Iqbal with continuous thermal logging and verified pharmacist handover.',
    leadMetric: '100% Route Traceability',
    dosageForms: ['2°C–8°C Insulated Crates', 'Sealed Master Cartons', 'Priority Express Vans'],
    standards: ['Digital humidity & temp logs', 'Chain-of-custody seals', 'Direct pharmacist sign-off'],
    turnaround: '4–12 hrs Metro Drop',
    featuredSkus: [
      { name: 'Gulshan & Johar Express Loop', form: 'Daily Morning Route', packSize: 'Direct Pharmacy Drop' },
      { name: 'Clifton & Saddar Clinical Run', form: 'Twice-Daily Schedule', packSize: 'Hospital & Retail' },
      { name: 'Inter-City Sindh Dispatch', form: 'Partner Carrier', packSize: 'Palletized & Sealed' },
    ],
    spanClass: 'lg:col-span-2',
  },
];

export interface StatMetric {
  id: string;
  label: string;
  target: number;
  suffix: string;
  detail: string;
  timeframe: string;
}

export const COMPANY_STATS: StatMetric[] = [
  {
    id: 'years',
    label: 'Years of Reliability',
    target: 14,
    suffix: '+',
    detail: 'Serving Karachi & Sindh from Gulshan-e-Iqbal.',
    timeframe: 'Established Presence',
  },
  {
    id: 'projects',
    label: 'Supply Programs',
    target: 185,
    suffix: '+',
    detail: 'Hospital tenders & clinic formulary rollouts.',
    timeframe: 'Completed Programs',
  },
  {
    id: 'clients',
    label: 'Partner Pharmacies',
    target: 420,
    suffix: '+',
    detail: 'Active pharmacies, polyclinics & hospitals.',
    timeframe: 'Active Network',
  },
  {
    id: 'compliance',
    label: 'Batch Traceability',
    target: 100,
    suffix: '%',
    detail: 'Lot-verified stock with full CoA records.',
    timeframe: 'Quality Assurance',
  },
];

export interface TestimonialReview {
  id: string;
  author: string;
  role: string;
  organization: string;
  rating: number;
  dateLabel: string;
  meta: string;
  verifiedSource: string;
  quote: string;
  outcome: string;
}

export const GOOGLE_MAPS_REVIEWS: TestimonialReview[] = [
  {
    id: 'review-1',
    author: 'Shahid Husnain',
    role: 'Verified Local Guide',
    organization: 'Karachi Healthcare Partner',
    rating: 5,
    dateLabel: '2 years ago',
    meta: '2 reviews · 1 photo',
    verifiedSource: 'Google Maps Review',
    quote:
      'Consistent pharmaceutical quality and dependable coordination from the Gulshan-e-Iqbal office. Every shipment arrives properly sealed with complete batch records.',
    outcome: '5.0 Rating · Reliable Fulfillment',
  },
  {
    id: 'review-2',
    author: 'Dr. Kamran Siddiqui',
    role: 'Medical Director',
    organization: 'Al-Shifa Polyclinic, Gulshan Block 4',
    rating: 5,
    dateLabel: '8 months ago',
    meta: 'Clinic Partner',
    verifiedSource: 'Google Maps Review',
    quote:
      'Switching our outpatient supply to NewGen eliminated late deliveries. Their Gulshan hub now replenishes our shelves within hours.',
    outcome: 'Zero Stockouts · 4h Restock',
  },
  {
    id: 'review-3',
    author: 'Tariq Mahmood',
    role: 'Chief Pharmacist',
    organization: 'MedCare Pharmacy, Karachi',
    rating: 5,
    dateLabel: '5 months ago',
    meta: 'Retail Pharmacy',
    verifiedSource: 'Google Maps Review',
    quote:
      'Strong physician trust in their nutraceutical and therapeutic lines. Clean blister integrity, long shelf life, and transparent pricing.',
    outcome: '+38% Repeat Prescriptions',
  },
  {
    id: 'review-4',
    author: 'Nadia Farooq',
    role: 'Supply Operations Lead',
    organization: 'Crescent Diagnostics & Care',
    rating: 5,
    dateLabel: '2 months ago',
    meta: 'Institutional Account',
    verifiedSource: 'Google Maps Review',
    quote:
      'Complete accountability on both routine monthly orders and urgent cold-chain dispatches—instant confirmation and on-time delivery.',
    outcome: '99.4% On-Schedule Delivery',
  },
];

export interface FAQItem {
  id: string;
  category: 'Process' | 'Timelines' | 'Engagement';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Process',
    question: 'How does partner onboarding and ordering work?',
    answer:
      'Share your drug license or clinic registration for instant catalog matching, then place orders directly via digital sheet, phone, or WhatsApp (+92 321 8288172).',
  },
  {
    id: 'faq-2',
    category: 'Process',
    question: 'What batch documentation comes with each delivery?',
    answer:
      'Every dispatch includes lot numbers, manufacturing/expiry verification, tamper-evident master seals, and Certificate of Analysis (CoA) sheets on request.',
  },
  {
    id: 'faq-3',
    category: 'Timelines',
    question: 'What are typical Karachi and inter-city delivery times?',
    answer:
      'Karachi metro orders dispatch within 4–24 hours; custom institutional tender allocations onboard in 3–5 business days.',
  },
  {
    id: 'faq-4',
    category: 'Timelines',
    question: 'Can urgent clinic replenishment arrive the same day?',
    answer:
      'Yes. Orders placed before 1:00 PM (Mon–Sat) ship on our afternoon Gulshan-e-Iqbal express loop for same-day arrival.',
  },
  {
    id: 'faq-5',
    category: 'Engagement',
    question: 'What supply models do you offer?',
    answer:
      'On-demand wholesale pharmacy accounts, locked-price monthly clinic retainers, and regional sub-distributorship across Sindh.',
  },
  {
    id: 'faq-6',
    category: 'Engagement',
    question: 'Can we request custom volume pricing for multi-branch pharmacies?',
    answer:
      'Yes. Use the Request Quote form or call +92 321 8288172 for volume-tier rate cards and dedicated account coordination.',
  },
];

export interface QualityStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  checkpoints: string[];
}

export const QUALITY_STAGES: QualityStage[] = [
  {
    id: 'assay',
    step: '01',
    title: 'Raw Material & Assay Verification',
    shortTitle: 'Assay Check',
    subtitle: 'Pre-Release Lab Screening',
    description:
      'Incoming active ingredients undergo potency verification and microbial screening before release.',
    metricLabel: 'Assay Tolerance',
    metricValue: '99.2% – 100.5%',
    checkpoints: [
      'Supplier CoA cross-audit',
      'Moisture & uniformity check',
      'QA quarantine release sign-off',
    ],
  },
  {
    id: 'sealing',
    step: '02',
    title: 'Climate-Barrier Blister & Vial Sealing',
    shortTitle: 'Barrier Seal',
    subtitle: 'Karachi Humidity Protection',
    description:
      'High-barrier Alu-Alu foils and tamper-evident caps protect potency against coastal humidity.',
    metricLabel: 'Seal Integrity',
    metricValue: 'Zero Pinholes',
    checkpoints: [
      'Vacuum leak test per lot',
      'Laser-etched batch & expiry',
      'Tamper-evident carton seals',
    ],
  },
  {
    id: 'warehousing',
    step: '03',
    title: 'Gulshan-e-Iqbal Climate Warehousing',
    shortTitle: 'Storage Hub',
    subtitle: 'Block 3 Controlled Inventory',
    description:
      'FEFO racking at A-559 Block 3 under continuous ambient and cold-zone thermal monitoring.',
    metricLabel: 'Ambient / Cold Zones',
    metricValue: '15–25°C · 2–8°C',
    checkpoints: [
      'Dual-sensor thermal logging',
      'Insulated cold-chain vault',
      'Instant digital lot lookup',
    ],
  },
  {
    id: 'dispatch',
    step: '04',
    title: 'Direct Pharmacy & Hospital Handover',
    shortTitle: 'Metro Drop',
    subtitle: 'Same-Day Karachi Routing',
    description:
      'Twice-daily metro routes deliver sealed cartons directly to pharmacies and hospital dispensaries.',
    metricLabel: 'Local Metro Window',
    metricValue: '4 – 12 Hours',
    checkpoints: [
      'Verified pharmacist receipt',
      'Insulated courier packs',
      'Direct desk: +92 321 8288172',
    ],
  },
];

export interface FormularyItem {
  code: string;
  name: string;
  category: 'Therapeutics' | 'Nutraceuticals' | 'Hospital Care';
  divisionId: string;
  dosageForm: string;
  packSize: string;
  storage: string;
  dispatchWindow: string;
}

export const FORMULARY_CATALOG: FormularyItem[] = [
  {
    code: 'NG-TH-104',
    name: 'CardiGen Vascular Support',
    category: 'Therapeutics',
    divisionId: 'therapeutics',
    dosageForm: 'Film-Coated Tablet 10mg / 20mg',
    packSize: '3 x 10 Blister',
    storage: '15°C – 25°C Dry',
    dispatchWindow: 'Same-Day Karachi',
  },
  {
    code: 'NG-TH-118',
    name: 'CefGen Broad-Spectrum Care',
    category: 'Therapeutics',
    divisionId: 'therapeutics',
    dosageForm: 'Hard Gelatin Capsule 500mg',
    packSize: '1 x 12 Strip',
    storage: 'Below 25°C',
    dispatchWindow: 'Same-Day Karachi',
  },
  {
    code: 'NG-TH-129',
    name: 'GlucoBalance Daily XR',
    category: 'Therapeutics',
    divisionId: 'therapeutics',
    dosageForm: 'Extended-Release Tablet 500mg',
    packSize: '3 x 10 Blister',
    storage: '15°C – 25°C Dry',
    dispatchWindow: '24 hrs Metro',
  },
  {
    code: 'NG-NU-205',
    name: 'OsteoGen D3 + K2 Complex',
    category: 'Nutraceuticals',
    divisionId: 'nutraceuticals',
    dosageForm: 'Softgel Capsule',
    packSize: '30 Count Bottle',
    storage: 'Cool Dry Place',
    dispatchWindow: 'Same-Day Karachi',
  },
  {
    code: 'NG-NU-214',
    name: 'FerroActive Maternal Care',
    category: 'Nutraceuticals',
    divisionId: 'nutraceuticals',
    dosageForm: 'Chelated Iron + Folic Tablet',
    packSize: '2 x 15 Blister',
    storage: '15°C – 25°C',
    dispatchWindow: '24 hrs Metro',
  },
  {
    code: 'NG-NU-227',
    name: 'ImmunoZinc C-Plus',
    category: 'Nutraceuticals',
    divisionId: 'nutraceuticals',
    dosageForm: 'Effervescent Sachet',
    packSize: '20 Sachets / Box',
    storage: 'Moisture-Sealed',
    dispatchWindow: 'Same-Day Karachi',
  },
  {
    code: 'NG-HS-302',
    name: 'Surgical Ward Electrolyte Kit',
    category: 'Hospital Care',
    divisionId: 'institutional',
    dosageForm: 'IV / Oral Rehydration Pack',
    packSize: 'Hospital Case (24)',
    storage: 'Controlled Ambient',
    dispatchWindow: '4–8 hrs Priority',
  },
  {
    code: 'NG-HS-319',
    name: 'Clinic Antiseptic & Wound Line',
    category: 'Hospital Care',
    divisionId: 'institutional',
    dosageForm: 'Sterile Topical Solution',
    packSize: '12 x 250ml Case',
    storage: '2°C – 25°C',
    dispatchWindow: '4–8 hrs Priority',
  },
];

