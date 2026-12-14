export interface ProjectEntry {
  id: string;
  title: string;
  category: string;
  department: string;
  summary: string;
  referenceDoc: string;
  image: string;
  secondaryImages?: string[];
}

export const PROJECT_CATEGORIES = [
  'All Projects',
  'Furniture Supply Experience',
  'Medical & Healthcare Supplies',
  'Agricultural Equipment Supplies',
  'Government Supply Projects',
  'Institutional Supply Projects',
  'Development & Livelihood Projects',
] as const;

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'west-singhbhum-bunk-beds',
    title: 'Supply & Installation of 2,251 Hostel Bunk Beds (42 Schools & Hostels)',
    category: 'Furniture Supply Experience',
    department: 'District Administration, West Singhbhum (Chaibasa) — DMFT Programme',
    summary:
      'L1 work order for the supply and installation of 2,251 institutional bunk beds across Kasturba Gandhi Balika Awasiya Vidyalayas, Jharkhand Balika Awasiya Vidyalayas, Netaji Subhas Chandra Bose Residential Schools, and ST/SC Welfare Hostels across West Singhbhum district.',
    referenceDoc: 'Work Order — District Planning Office, West Singhbhum',
    image: '/images/projects/wo-west-singhbhum-bunk-1.jpg',
    secondaryImages: [
      '/images/projects/wo-west-singhbhum-bunk-2.jpg',
      '/images/projects/wo-west-singhbhum-bunk-3.jpg',
    ],
  },
  {
    id: 'deoghar-residential-school-furniture',
    title: 'Residential School & Hostel Furniture Supply — Deoghar',
    category: 'Furniture Supply Experience',
    department: 'Jharkhand Balika Awasiya Vidyalaya, Sonaraithari (Deoghar)',
    summary:
      'Satisfactory completion certificate for supply of bookshelves, beds, classroom bench-desks, generator set, bedding, and office furniture as per state tender specifications.',
    referenceDoc: 'Completion Certificate Ref. JBAV/563',
    image: '/images/projects/cert-comp-school-furniture.jpg',
    secondaryImages: ['/images/projects/wo-crac-furniture.jpg'],
  },
  {
    id: 'jhmidpcl-baby-care-kits',
    title: 'Statewide Supply of 50,200 Baby Care Kits',
    category: 'Medical & Healthcare Supplies',
    department: 'Jharkhand Medical & Health Infrastructure Development & Procurement Corporation Ltd. (JHMIDPCL)',
    summary:
      'Large-scale purchase order for 50,200 complete Baby Care Kits supplied to district warehouses across Jharkhand under JHMIDPCL quality verification protocols.',
    referenceDoc: 'P.O. No. JMC-Proc-22/Ven-26/124/568',
    image: '/images/projects/wo-jhmidpcl-2022.jpg',
    secondaryImages: [
      '/images/projects/wo-jhmidpcl-2022-annex.jpg',
      '/images/projects/wo-jhmidpcl-2023.jpg',
    ],
  },
  {
    id: 'jhmidpcl-family-planning-kits',
    title: 'Supply of Family Planning Kits & Contraceptive Dispersal Units',
    category: 'Medical & Healthcare Supplies',
    department: 'Jharkhand Medical & Health Infrastructure Development & Procurement Corporation Ltd. (JHMIDPCL)',
    summary:
      'Purchase order for 50,000 Contraceptive Dispersal Cabinets and 10,000 Contraceptive Dispersal Trays delivered to health institutions across Jharkhand.',
    referenceDoc: 'P.O. No. JMC-Proc-24/Ven-121/FPK/191/1931',
    image: '/images/projects/wo-jhmidpcl-fp-2024.jpg',
  },
  {
    id: 'gem-hypodermic-needles',
    title: 'Supply of 25,00,000 Sterile Disposable Hypodermic Needles',
    category: 'Medical & Healthcare Supplies',
    department: 'Department of Agriculture, Animal Husbandry & Co-operative (Jharkhand)',
    summary:
      'GeM contract for bulk supply of 2.5 million sterile disposable 20G hypodermic needles (IS 10654 / ISO 7864 compliant) for veterinary and animal husbandry programmes.',
    referenceDoc: 'GeM Contract GEMC-511687741691068',
    image: '/images/projects/wo-gem-needles.jpg',
  },
  {
    id: 'jascolampf-lac-toolkits',
    title: 'Lac Cultivation Toolkits & Agricultural Protection Equipment',
    category: 'Agricultural Equipment Supplies',
    department: 'Jharkhand State Co-operative Lac Marketing & Procurement Federation Ltd. (JASCOLAMPF)',
    summary:
      'Completed work orders covering pruning secateurs, scraping knives, daulis, rocking sprayers, synthetic nets, crop protection inputs, and telescopic ladders for lac cultivation beneficiaries.',
    referenceDoc: 'Work Completion Certificate Ref. 96 & GeM GEMC-511687732007540',
    image: '/images/projects/cert-comp-jascolampf.jpg',
    secondaryImages: [
      '/images/projects/wo-jascolampf-lac.jpg',
      '/images/projects/wo-gem-jascolampf-1.jpg',
      '/images/projects/wo-gem-jascolampf-2.jpg',
    ],
  },
  {
    id: 'jhamfcofed-harvesting-tools',
    title: 'Sustainable Harvesting Tools & Equipment for 1,250 Beneficiaries',
    category: 'Agricultural Equipment Supplies',
    department: 'Jharkhand State Minor Forest Produce Co-operative Development & Marketing Federation Ltd. (JHAMFCOFED)',
    summary:
      'Work completion certificate for supplying 1,250 platform step ladder equipment sets and beneficiary training across six districts of Santhal Pargana division.',
    referenceDoc: 'Completion Certificate Ref. 256 (GeM/2024/B/5284897)',
    image: '/images/projects/cert-comp-jhamfcofed.jpg',
    secondaryImages: ['/images/projects/wo-gem-jhamfcofed.jpg'],
  },
  {
    id: 'sidhkofed-lac-toolkits',
    title: 'Authorised Lac Tool Kits Supplier — Departmental Scheme',
    category: 'Agricultural Equipment Supplies',
    department: 'Sidho-Kanho Krishi Evam Vanopaj Rajya Sahakari Sangh Ltd. (SIDHKOFED), Ranchi',
    summary:
      'Empanelled supplier certification confirming successful completion of Lac Tool Kits supply under the departmental agricultural welfare scheme.',
    referenceDoc: 'Certificate Ref. No. 260',
    image: '/images/projects/cert-comp-sidhkofed.jpg',
  },
  {
    id: 'jepc-school-safety-boards',
    title: 'Supply & Fabrication of School Safety Boards Across 35,736 Schools',
    category: 'Institutional Supply Projects',
    department: 'Jharkhand Education Project Council (JEPC)',
    summary:
      'Statewide institutional supply, fabrication, and vinyl printing of school safety boards covering elementary and secondary schools across North Chotanagpur, South Chotanagpur, Santhal Pargana, Palamu, and Kolhan divisions.',
    referenceDoc: 'Letter No. JEPC/Civ/03/526/2019/1192',
    image: '/images/projects/wo-jepc-1.jpg',
    secondaryImages: ['/images/projects/wo-jepc-2.jpg'],
  },
  {
    id: 'matikala-potters-wheels',
    title: '850 Electric Potters Wheels & 200 Toggle Press Machines',
    category: 'Development & Livelihood Projects',
    department: 'Jharkhand Matikala Board — Industries Department, Jharkhand',
    summary:
      'GeM contracts supporting rural artisan livelihood development through supply of 850 Electric Potters Wheels and 200 Toggle Press Machines.',
    referenceDoc: 'GeM Contracts GEMC-511687751415201 & GEMC-511687731228183',
    image: '/images/projects/wo-gem-potters-wheel.jpg',
    secondaryImages: ['/images/projects/wo-gem-toggle-press.jpg'],
  },
  {
    id: 'gem-pulverizers-jute-bags',
    title: 'Semi-Automatic Spice Pulverizers & Agricultural Grain Sacking Bags',
    category: 'Government Supply Projects',
    department: 'State Agricultural & Co-operative Procurement Bodies (GeM)',
    summary:
      'Execution of GeM institutional procurement contracts for semi-automatic mild steel spice pulverizers and grain sacking bags for food processing and warehousing.',
    referenceDoc: 'GeM Contract GEMC-511687796538022',
    image: '/images/projects/wo-gem-pulverizer.jpg',
    secondaryImages: ['/images/projects/wo-gem-jute-bags.jpg'],
  },
  {
    id: 'pandemic-relief-medical-support',
    title: 'Pandemic Relief & Emergency Medical Logistics Support',
    category: 'Medical & Healthcare Supplies',
    department: 'Public Health & State Relief Coordination',
    summary:
      'Contribution of 50,000 N95 protective masks to the State of Manipur and field oxygen cylinder supply support during public health relief operations.',
    referenceDoc: 'Company Profile Documentary Highlights',
    image: '/images/company/supply-oxygen-delivery.jpg',
    secondaryImages: ['/images/company/supply-manipur-masks.jpg'],
  },
];
