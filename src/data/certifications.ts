export interface CertificationEntry {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  sealImage: string;
  fullCertificateImage?: string;
  certificateNo?: string;
}

export interface AdditionalRegistration {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'iso-9001',
    order: 1,
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management System',
    description:
      'International quality management framework governing Mansa Enterprises manufacturing, institutional procurement, inspection, and customer delivery workflows.',
    sealImage: '/certificates/seal-iso-9001.png',
    fullCertificateImage: '/certificates/full-iso-9001.jpg',
  },
  {
    id: 'iso-14001',
    order: 2,
    title: 'ISO 14001:2015',
    subtitle: 'Environmental Management System',
    description:
      'Structured environmental management standard supporting responsible resource usage, eco-conscious production, and regulatory compliance.',
    sealImage: '/certificates/seal-iso-14001.png',
    fullCertificateImage: '/certificates/full-iso-14001.jpg',
  },
  {
    id: 'iso-45001',
    order: 3,
    title: 'ISO 45001:2018',
    subtitle: 'Occupational Health & Safety Management System',
    description:
      'Workplace health and safety management system designed to maintain safe manufacturing, fabrication, warehousing, and field installation operations.',
    sealImage: '/certificates/seal-iso-45001.png',
    fullCertificateImage: '/certificates/full-iso-45001.jpg',
  },
  {
    id: 'iso-13485',
    order: 4,
    title: 'ISO 13485:2016',
    subtitle: 'Medical Devices Quality Management System',
    description:
      'Specialized quality management standard tailored to the sourcing, handling, and institutional supply of hospital, surgical, and medical equipment.',
    sealImage: '/certificates/seal-iso-13485.png',
    fullCertificateImage: '/certificates/certification-overview.jpg',
  },
  {
    id: 'gmp',
    order: 5,
    title: 'GMP',
    subtitle: 'Good Manufacturing Practice',
    description:
      'Good Manufacturing Practice compliance framework ensuring consistent production hygiene, batch quality assurance, and institutional supply traceability.',
    sealImage: '/certificates/seal-gmp.png',
    fullCertificateImage: '/certificates/full-gmp.jpg',
  },
  {
    id: 'greenguard',
    order: 6,
    title: 'GREENGUARD',
    subtitle: 'Indoor Air Quality & Low-Emission Compliance',
    description:
      'Recognised low-emission material standard relevant to institutional furniture used across classrooms, offices, hostels, and healthcare facilities.',
    sealImage: '/certificates/seal-greenguard.png',
    fullCertificateImage: '/certificates/full-greenguard.jpg',
  },
  {
    id: 'rohs',
    order: 7,
    title: 'RoHS Compliant',
    subtitle: 'Restriction of Hazardous Substances',
    description:
      'Compliance standard restricting hazardous substances in electrical, electronic, lighting, IT, and medical equipment supplied to institutions.',
    sealImage: '/certificates/seal-rohs.png',
    fullCertificateImage: '/certificates/full-rohs.jpg',
  },
  {
    id: 'ce',
    order: 8,
    title: 'CE Compliance',
    subtitle: 'European Conformity Framework',
    description:
      'Conformity assessment reference covering product safety, performance, and technical compliance across applicable institutional equipment lines.',
    sealImage: '/certificates/seal-ce.png',
    fullCertificateImage: '/certificates/full-ce.jpg',
  },
  {
    id: 'msme-zed',
    order: 9,
    title: 'MSME ZED Bronze',
    subtitle: 'Zero Defect Zero Effect Certification',
    description:
      'Ministry of Micro, Small & Medium Enterprises (Government of India) ZED Bronze recognition for disciplined quality and environmental manufacturing.',
    sealImage: '/certificates/seal-msme-zed.png',
    fullCertificateImage: '/certificates/certification-overview.jpg',
  },
  {
    id: 'iec',
    order: 10,
    title: 'IEC Registration',
    subtitle: 'Importer-Exporter Code (DGFT, Govt. of India)',
    description:
      'Official Importer-Exporter Code enabling direct international sourcing, import collaborations, and global technology partnerships.',
    sealImage: '/certificates/seal-iec.png',
    fullCertificateImage: '/certificates/certification-overview.jpg',
  },
  {
    id: 'ohsas-18001',
    order: 11,
    title: 'OHSAS 18001:2007',
    subtitle: 'Occupational Health & Safety Assessment Series',
    description:
      'Foundational occupational health and safety recognition from the official Mansa Enterprises certification record.',
    sealImage: '/certificates/seal-ohsas-18001.png',
    fullCertificateImage: '/certificates/full-ohsas-18001.jpg',
  },
];

export const ADDITIONAL_REGISTRATIONS: AdditionalRegistration[] = [
  {
    id: 'nsic-enlistment',
    title: 'NSIC Government Purchase Enlistment',
    subtitle:
      'National Small Industries Corporation Single Point Registration covering institutional manufacturing at Kokar Industrial Area, Ranchi.',
    image: '/certificates/full-nsic-enlistment.jpg',
  },
  {
    id: 'nsic-stores',
    title: 'NSIC Approved Store & Production Capacities',
    subtitle:
      'Annexure detailing enlisted NIC categories and annual production capacities across furniture, fabrication, apparel, and machinery.',
    image: '/certificates/full-nsic-store-1.jpg',
  },
  {
    id: 'iso-50001',
    title: 'ISO 50001 Energy Management Documentation',
    subtitle:
      'Energy management system documentation included in the Mansa Enterprises Company Profile.',
    image: '/certificates/full-iso-50001.jpg',
  },
];
