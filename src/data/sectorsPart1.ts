import { resolveVerifiedProductImage } from './productImageResolver.ts';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductItem {
  productId: string;
  slug: string;
  name: string;
  sectorId: string;
  sectorSlug: string;
  categoryId: string;
  subcategorySlug: string;
  shortDescription: string;
  description: string;
  image: string;
  imageSource: string;
  imageVerified: boolean;
  gallery: string[];
  brandNote?: string;
  specifications?: ProductSpecification[];
  features?: string[];
  published?: boolean;
}

export interface Subcategory {
  slug: string;
  sectorSlug: string;
  name: string;
  description: string;
  image: string;
  products: ProductItem[];
}

export interface Sector {
  order: number;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  heroImage: string;
  boardImage: string;
  accentTheme?: 'default' | 'medical';
  brandHighlight?: string;
  subcategories: Subcategory[];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface SubcategorySeed {
  name: string;
  description: string;
  image: string;
  products: string[];
  productImages?: Record<string, string>;
}

export function buildSubcategories(
  sectorSlug: string,
  sectorName: string,
  _boardImage: string,
  seeds: SubcategorySeed[],
  brandNote?: string
): Subcategory[] {
  return seeds.map((seed) => {
    const subcategorySlug = slugify(seed.name);

    const products: ProductItem[] = seed.products.map((productName) => {
      const productSlug = slugify(productName);
      const productId = `${sectorSlug}/${subcategorySlug}/${productSlug}`;
      const resolved = resolveVerifiedProductImage(productId);
      const gallery = resolved.imageVerified && resolved.image ? [resolved.image] : [];

      return {
        productId,
        slug: productSlug,
        name: productName,
        sectorId: sectorSlug,
        sectorSlug,
        categoryId: subcategorySlug,
        subcategorySlug,
        shortDescription: `${productName} supplied under ${seed.name} for institutional, commercial, and government procurement requirements.`,
        description: `Mansa Enterprises supplies ${productName} within our ${seed.name} portfolio (${sectorName}). Manufactured and sourced to meet institutional durability, compliance, and bulk-order procurement standards across Jharkhand and India.`,
        image: resolved.image,
        imageSource: resolved.imageSource,
        imageVerified: resolved.imageVerified,
        gallery,
        brandNote,
      };
    });

    return {
      slug: subcategorySlug,
      sectorSlug,
      name: seed.name,
      description: seed.description,
      image: seed.image,
      products,
    };
  });
}

// ============================================================================
// SECTOR 01: FURNITURE & INFRASTRUCTURE SOLUTIONS (8 Subcategories)
// ============================================================================
const furnitureSubcategories = buildSubcategories(
  'furniture',
  'Furniture & Infrastructure Solutions',
  '/images/boards/school-furniture.jpg',
  [
    {
      name: 'School & Classroom Furniture',
      description:
        'Ergonomic and durable classroom desks, benches, teacher tables, and student seating engineered for schools, colleges, and government education programmes.',
      image: '/images/products/furniture/student-desks.jpg',
      products: ['Student Desks', 'Benches', 'Dual Desks', 'Teacher Tables', 'Classroom Chairs'],
      productImages: {
        'Student Desks': '/images/products/furniture/student-desks.jpg',
        Benches: '/images/products/furniture/benches.jpg',
        'Dual Desks': '/images/products/furniture/dual-desks.jpg',
        'Teacher Tables': '/images/products/furniture/teacher-tables.jpg',
        'Classroom Chairs': '/images/products/furniture/classroom-chairs.jpg',
      },
    },
    {
      name: 'Office & Administrative Furniture',
      description:
        'Executive tables, modular workstations, office desks, ergonomic chairs, and reception counters tailored for government offices and corporate headquarters.',
      image: '/images/products/furniture/executive-tables.jpg',
      products: ['Office Desks', 'Executive Tables', 'Workstations', 'Office Chairs', 'Reception Desks'],
      productImages: {
        'Office Desks': '/images/products/furniture/office-desks.jpg',
        'Executive Tables': '/images/products/furniture/executive-tables.jpg',
        Workstations: '/images/products/furniture/workstations.jpg',
        'Office Chairs': '/images/products/furniture/office-chairs.jpg',
        'Reception Desks': '/images/products/furniture/reception-desks.jpg',
      },
    },
    {
      name: 'Healthcare & Hospital Furniture',
      description:
        'Clinical-grade hospital beds, bedside lockers, examination tables, patient chairs, and multi-seater waiting benches designed for district hospitals and clinics.',
      image: '/images/products/furniture/hospital-beds.jpg',
      products: [
        'Hospital Beds',
        'Bedside Lockers',
        'Examination Tables',
        'Patient Chairs',
        'Waiting Room Seating',
      ],
      productImages: {
        'Hospital Beds': '/images/products/furniture/hospital-beds.jpg',
        'Bedside Lockers': '/images/products/furniture/bedside-lockers.jpg',
        'Examination Tables': '/images/products/furniture/examination-tables.jpg',
        'Patient Chairs': '/images/products/furniture/patient-chairs.jpg',
        'Waiting Room Seating': '/images/products/furniture/waiting-seating.jpg',
      },
    },
    {
      name: 'Hostel & Residential Furniture',
      description:
        'Heavy-duty institutional bunk beds, single beds, wardrobes, study tables, dining furniture, and cafeteria counters for residential schools and welfare hostels.',
      image: '/images/products/furniture/bunk-beds.jpg',
      products: [
        'Bunk Beds',
        'Single Beds',
        'Wardrobes',
        'Study Tables',
        'Mattresses',
        'Dining Furniture',
        'Coffee Tables',
        'Dining Tables',
        'Dining Benches',
        'Cafeteria Chairs',
        'Serving Counters',
      ],
      productImages: {
        'Bunk Beds': '/images/products/furniture/bunk-beds.jpg',
        'Single Beds': '/images/products/furniture/single-beds.jpg',
        Wardrobes: '/images/products/furniture/ward-cupboards.jpg',
        'Study Tables': '/images/products/furniture/study-tables.jpg',
        Mattresses: '/images/products/furniture/single-beds.jpg',
        'Dining Furniture': '/images/products/furniture/dining-tables.jpg',
        'Coffee Tables': '/images/products/furniture/coffee-tables.jpg',
        'Dining Tables': '/images/products/furniture/dining-tables.jpg',
        'Dining Benches': '/images/products/furniture/benches.jpg',
        'Cafeteria Chairs': '/images/products/furniture/classroom-chairs.jpg',
        'Serving Counters': '/images/products/furniture/reception-desks.jpg',
      },
    },
    {
      name: 'Institutional Furniture & Storage',
      description:
        'Powder-coated steel almirahs, filing cabinets, personal lockers, storage cupboards, and glass-front display cabinets built for secure institutional archiving.',
      image: '/images/products/furniture/steel-almirahs.jpg',
      products: ['Steel Almirahs', 'Filing Cabinets', 'Lockers', 'Storage Cupboards', 'Display Cabinets'],
      productImages: {
        'Steel Almirahs': '/images/products/furniture/steel-almirahs.jpg',
        'Filing Cabinets': '/images/products/furniture/filing-cabinets.jpg',
        Lockers: '/images/products/furniture/lockers.jpg',
        'Storage Cupboards': '/images/products/furniture/storage-cupboards.jpg',
        'Display Cabinets': '/images/products/furniture/display-cabinets.jpg',
      },
    },
    {
      name: 'Library & Reading Room Furniture',
      description:
        'Multi-tier bookshelves, double-sided library racks, reading tables, chairs, and periodical stands for academic and public libraries.',
      image: '/images/products/furniture/library-racks.jpg',
      products: ['Bookshelves', 'Library Racks', 'Reading Tables', 'Reading Chairs', 'Newspaper Stands'],
      productImages: {
        Bookshelves: '/images/products/furniture/bookshelves.jpg',
        'Library Racks': '/images/products/furniture/library-racks.jpg',
        'Reading Tables': '/images/products/furniture/reading-tables.jpg',
        'Reading Chairs': '/images/products/furniture/teacher-chairs.jpg',
        'Newspaper Stands': '/images/products/furniture/podium.jpg',
      },
    },
    {
      name: 'Laboratory Furniture',
      description:
        'Chemical-resistant lab tables, heavy-duty workbenches, revolving lab stools, and reagent storage cabinets for science and technical laboratories.',
      image: '/images/products/furniture/lab-tables.jpg',
      products: ['Lab Tables', 'Workbenches', 'Laboratory Stools', 'Storage Cabinets'],
      productImages: {
        'Lab Tables': '/images/products/furniture/lab-tables.jpg',
        Workbenches: '/images/products/furniture/lab-tables.jpg',
        'Laboratory Stools': '/images/products/furniture/laboratory-stools.jpg',
        'Storage Cabinets': '/images/products/furniture/lab-storage.jpg',
      },
    },
    {
      name: 'Anganwadi & Preschool Furniture',
      description:
        'Child-safe rounded-edge tables, colourful small chairs, group activity tables, and toy storage cabinets for Anganwadi centres and early learning rooms.',
      image: '/images/products/furniture/anganwadi-furniture.jpg',
      products: ["Children's Tables", 'Small Chairs', 'Activity Tables', 'Toy Storage Cabinets'],
      productImages: {
        "Children's Tables": '/images/products/furniture/anganwadi-furniture.jpg',
        'Small Chairs': '/images/products/furniture/classroom-chairs.jpg',
        'Activity Tables': '/images/products/furniture/reading-tables.jpg',
        'Toy Storage Cabinets': '/images/products/furniture/storage-cupboards.jpg',
      },
    },
  ],
  'TEXON by Mansa Enterprises'
);

// ============================================================================
// SECTOR 02: HOSPITAL, SURGICAL & VETERINARY SOLUTIONS (14 Subcategories)
// ============================================================================
const medicalSubcategories = buildSubcategories(
  'hospital-medical-surgical',
  'Hospital, Surgical & Veterinary Solutions',
  '/images/boards/hospital-surgical-vet.jpg',
  [
    {
      name: 'Medical & Diagnostic Equipment',
      description:
        'Reliable primary care and clinical diagnostic instruments including blood pressure monitors, ECG units, oximeters, glucometers, spirometers, and nebulisers.',
      image: '/images/products/medical/diagnostic-monitoring.jpg',
      products: [
        'BP Monitors',
        'ECG Machines',
        'Pulse Oximeters',
        'Glucometers',
        'Digital Thermometers',
        'Spirometers',
        'Nebulisers',
      ],
      productImages: {
        'ECG Machines': '/images/products/medical/ecg-machines.jpg',
        Nebulisers: '/images/products/medical/nebulisers.jpg',
      },
    },
    {
      name: 'Patient Monitoring Equipment',
      description:
        'Continuous bedside and central station monitoring systems engineered for wards, ICUs, maternity units, and emergency care.',
      image: '/images/products/medical/patient-monitors.jpg',
      products: [
        'Multiparameter Monitors',
        'Vital Signs Monitors',
        'Foetal Monitors',
        'ECG Monitoring Systems',
        'Central Monitoring Systems',
      ],
      productImages: {
        'ECG Monitoring Systems': '/images/products/medical/ecg-machines.jpg',
      },
    },
    {
      name: 'Surgical Instruments & Instrument Sets',
      description:
        'Stainless steel precision surgical scissors, forceps, needle holders, clamps, dissecting instruments, and specialty procedure sets.',
      image: '/images/products/medical/surgical-instruments.jpg',
      products: [
        'Surgical Scissors',
        'Forceps',
        'Needle Holders',
        'Clamps',
        'Dissecting Instruments',
        'General Surgery Sets',
        'Orthopaedic Instrument Sets',
      ],
    },
    {
      name: 'Operation Theatre Equipment',
      description:
        'Shadowless LED operating lights, hydraulic/electric OT tables, electrosurgical units, suction apparatus, and ceiling pendant systems.',
      image: '/images/products/medical/ot-lights.jpg',
      products: [
        'Operating Lights',
        'Operating Tables',
        'Electrosurgical Units',
        'Suction Machines',
        'OT Pendant Systems',
        'Surgical Instrument Trays',
      ],
      productImages: {
        'Suction Machines': '/images/products/medical/suction-machines.jpg',
        'Surgical Instrument Trays': '/images/products/medical/surgical-instruments.jpg',
      },
    },
    {
      name: 'Anaesthesia Equipment & Supplies',
      description:
        'Anaesthesia delivery machines, workstations, laryngoscopes, breathing circuits, masks, and endotracheal airway consumables.',
      image: '/images/products/medical/ultrasound-icu.jpg',
      products: [
        'Anaesthesia Machines',
        'Anaesthesia Workstations',
        'Laryngoscopes',
        'Breathing Circuits',
        'Anaesthesia Masks',
        'Endotracheal Tubes',
      ],
    },
    {
      name: 'ICU & Critical Care Equipment',
      description:
        'Critical care ventilators, biphasic defibrillators, volumetric infusion pumps, syringe pumps, and emergency resuscitation stations.',
      image: '/images/products/medical/defibrillators.jpg',
      products: [
        'ICU Ventilators',
        'Defibrillators',
        'Infusion Pumps',
        'Syringe Pumps',
        'Resuscitation Equipment',
        'Critical Care Accessories',
      ],
      productImages: {
        'Infusion Pumps': '/images/products/medical/infusion-pumps.jpg',
        'Syringe Pumps': '/images/products/medical/infusion-pumps.jpg',
        'ICU Ventilators': '/images/products/medical/ultrasound-icu.jpg',
        'Resuscitation Equipment': '/images/products/medical/crash-cart-emergency.jpg',
      },
    },
    {
      name: 'Respiratory & Oxygen Therapy Equipment',
      description:
        'Medical oxygen concentrators, cylinders, CPAP/BiPAP respiratory devices, nebulisers, flowmeters, and humidifiers.',
      image: '/images/products/medical/oxygen-concentrators.jpg',
      products: [
        'Oxygen Concentrators',
        'Oxygen Cylinders',
        'CPAP Machines',
        'BiPAP Machines',
        'Nebulisers',
        'Flowmeters',
        'Humidifiers',
      ],
      productImages: {
        Nebulisers: '/images/products/medical/nebulisers.jpg',
      },
    },
    {
      name: 'Emergency & First Aid Equipment',
      description:
        'Rapid-response first aid kits, trauma care bags, manual resuscitators, emergency oxygen kits, and institutional emergency preparedness supplies.',
      image: '/images/products/medical/crash-cart-emergency.jpg',
      products: [
        'First Aid Kits',
        'Trauma Care Kits',
        'Emergency Medical Kits',
        'Bag Valve Masks',
        'Emergency Oxygen Kits',
        'Resuscitation Kits',
      ],
    },
    {
      name: 'Medical & Surgical Disposables',
      description:
        'Single-use sterile syringes, hypodermic needles, IV infusion sets, cannulas, catheters, urine bags, and blood collection consumables.',
      image: '/images/products/medical/medical-disposables.jpg',
      products: [
        'Disposable Syringes',
        'Hypodermic Needles',
        'IV Sets',
        'IV Cannulas',
        'Catheters',
        'Urine Bags',
        'Blood Collection Tubes',
      ],
    },
    {
      name: 'Wound Care & Dressing Supplies',
      description:
        'Absorbent sterile gauze, surgical cotton rolls, crepe bandages, adhesive tapes, wound dressings, and procedural dressing kits.',
      image: '/images/products/medical/wound-care-dressing.jpg',
      products: [
        'Sterile Gauze',
        'Cotton Rolls',
        'Surgical Bandages',
        'Adhesive Tapes',
        'Wound Dressings',
        'Surgical Pads',
        'Dressing Kits',
      ],
    },
    {
      name: 'Personal Protective Equipment & Infection Prevention',
      description:
        'Clinical surgical and examination gloves, N95 respirators, 3-ply face masks, disposable isolation gowns, caps, shoe covers, and eye shields.',
      image: '/images/products/medical/ppe-infection-control.jpg',
      products: [
        'Surgical Gloves',
        'Examination Gloves',
        'Face Masks',
        'N95 Masks',
        'Disposable Gowns',
        'Surgical Caps',
        'Shoe Covers',
        'Protective Eyewear',
      ],
    },
    {
      name: 'Sterilization & Disinfection Equipment',
      description:
        'Vertical and horizontal autoclaves, steam sterilizers, dry heat ovens, UV disinfection cabinets, dressing drums, and indicator pouches.',
      image: '/images/products/medical/autoclaves.jpg',
      products: [
        'Autoclaves',
        'Steam Sterilizers',
        'Dry Heat Sterilizers',
        'UV Disinfection Cabinets',
        'Sterilization Drums',
        'Sterilization Pouches',
      ],
    },
    {
      name: 'Laboratory Equipment',
      description:
        'Binocular microscopes, clinical centrifuges, laboratory refrigerators, bacteriological incubators, water baths, hot air ovens, and analysers.',
      image: '/images/products/medical/microscopes.jpg',
      products: [
        'Microscopes',
        'Centrifuges',
        'Laboratory Refrigerators',
        'Incubators',
        'Water Baths',
        'Hot Air Ovens',
        'Laboratory Analysers',
      ],
      productImages: {
        Centrifuges: '/images/products/medical/centrifuges.jpg',
        'Laboratory Analysers': '/images/products/medical/lab-analysers.jpg',
      },
    },
    {
      name: 'Laboratory Consumables & Reagents',
      description:
        'Borosilicate glassware, test tubes, micropipettes, sample containers, blood collection tubes, diagnostic reagents, and rapid test kits.',
      image: '/images/products/medical/lab-consumables.jpg',
      products: [
        'Test Tubes',
        'Pipettes',
        'Laboratory Glassware',
        'Sample Collection Containers',
        'Blood Collection Tubes',
        'Laboratory Chemicals',
        'Reagents',
        'Diagnostic Kits',
      ],
    },
  ]
);

// ============================================================================
// SECTOR 03: AGRICULTURE (12 Subcategories)
// ============================================================================
const agricultureSubcategories = buildSubcategories(
  'agriculture',
  'Agriculture',
  '/images/boards/agriculture.jpg',
  [
    {
      name: 'Agricultural Machinery & Equipment',
      description:
        'Mechanized farm power equipment including tractors, power tillers, rotavators, cultivators, weeders, and heavy-duty brush cutters.',
      image: '/images/products/agriculture/machinery-overview.jpg',
      products: ['Tractors', 'Power Tillers', 'Rotavators', 'Cultivators', 'Power Weeders', 'Brush Cutters'],
      productImages: {
        Tractors: '/images/products/agriculture/tractor.jpg',
        'Power Tillers': '/images/products/agriculture/power-tiller.jpg',
        Rotavators: '/images/products/agriculture/rotavator.jpg',
        Cultivators: '/src/assets/images/agri_cultivator_single_1796441224809.jpg',
        'Power Weeders': '/images/products/agriculture/sprayer-weeder.jpg',
        'Brush Cutters': '/src/assets/images/agri_brush_cutter_single_1796448123049.jpg',
      },
    },
    {
      name: 'Farm Implements & Tools',
      description:
        'Durable land-preparation and field hand implements including ploughs, harrows, seed drills, ridgers, spades, hoes, and sickles.',
      image: '/images/products/agriculture/farm-implements.jpg',
      products: ['Ploughs', 'Harrows', 'Seed Drills', 'Ridgers', 'Spades', 'Hoes', 'Sickles'],
      productImages: {
        Ploughs: '/src/assets/images/agri_plough_single_1796448445116.jpg',
        Harrows: '/images/products/agriculture/rotavator.jpg',
        'Seed Drills': '/images/products/agriculture/seed-drill.jpg',
        Ridgers: '/images/products/agriculture/farm-implements.jpg',
        Spades: '/images/products/agriculture/farm-toolkit.jpg',
        Hoes: '/images/products/agriculture/farm-toolkit.jpg',
        Sickles: '/images/products/agriculture/farm-toolkit.jpg',
      },
    },
    {
      name: 'Seeds & Planting Materials',
      description:
        'Certified seasonal crop seeds and planting stock covering paddy, wheat, maize, pulses, vegetables, oilseeds, and fodder varieties.',
      image: '/images/products/agriculture/seeds-grains.jpg',
      products: [
        'Paddy Seeds',
        'Wheat Seeds',
        'Maize Seeds',
        'Pulses',
        'Vegetable Seeds',
        'Oilseed Seeds',
        'Fodder Seeds',
      ],
      productImages: {
        'Paddy Seeds': '/images/products/agriculture/paddy-seeds.jpg',
        'Wheat Seeds': '/images/products/agriculture/seeds-grains.jpg',
        'Maize Seeds': '/images/products/agriculture/seeds-grains.jpg',
        Pulses: '/images/products/agriculture/pulses-seeds.jpg',
        'Vegetable Seeds': '/images/products/agriculture/nursery-trays.jpg',
        'Oilseed Seeds': '/images/products/agriculture/oilseeds-spices.jpg',
        'Fodder Seeds': '/images/products/agriculture/seeds-grains.jpg',
      },
    },
    {
      name: 'Fertilisers & Soil Nutrients',
      description:
        'Organic fertilisers, biofertilisers, NPK blends, micronutrients, vermicompost, and soil conditioners supporting crop nutrition schemes.',
      image: '/images/products/agriculture/fertilisers-nutrients.jpg',
      products: [
        'Organic Fertilisers',
        'Biofertilisers',
        'NPK Fertilisers',
        'Micronutrients',
        'Vermicompost',
        'Soil Conditioners',
      ],
      productImages: {
        'Organic Fertilisers': '/images/products/agriculture/organic-manure.jpg',
        Biofertilisers: '/images/products/agriculture/bio-fertiliser.jpg',
        'NPK Fertilisers': '/images/products/agriculture/fertilisers-nutrients.jpg',
        Micronutrients: '/images/products/agriculture/micronutrients.jpg',
        Vermicompost: '/images/products/agriculture/organic-composting.jpg',
        'Soil Conditioners': '/images/products/agriculture/organic-manure.jpg',
      },
    },
    {
      name: 'Pesticides & Crop Protection',
      description:
        'Institutional crop protection formulations including insecticides, fungicides, herbicides, bio-pesticides, and integrated pest control inputs.',
      image: '/images/products/agriculture/pesticides-protection.jpg',
      products: [
        'Insecticides',
        'Fungicides',
        'Herbicides',
        'Bio-pesticides',
        'Crop Protection Products',
      ],
      productImages: {
        Insecticides: '/images/products/agriculture/insecticide.jpg',
        Fungicides: '/images/products/agriculture/fungicide.jpg',
        Herbicides: '/images/products/agriculture/herbicide.jpg',
        'Bio-pesticides': '/images/products/agriculture/bio-pesticide.jpg',
        'Crop Protection Products': '/images/products/agriculture/pesticides-protection.jpg',
      },
    },
    {
      name: 'Irrigation & Water Management',
      description:
        'Micro-irrigation drip kits, sprinkler systems, agricultural pumps, solar pumping sets, HDPE/PVC irrigation pipes, and farm water tanks.',
      image: '/src/assets/images/agri_irrigation_drip_1796273197933.jpg',
      products: [
        'Drip Irrigation',
        'Sprinkler Systems',
        'Water Pumps',
        'Solar Pumps',
        'Irrigation Pipes',
        'Water Tanks',
      ],
      productImages: {
        'Drip Irrigation': '/images/products/agriculture/drip-coil.jpg',
        'Sprinkler Systems': '/images/products/agriculture/rotary-sprinklers.jpg',
        'Water Pumps': '/images/products/agriculture/agri-water-pump.jpg',
        'Solar Pumps': '/images/products/agriculture/agri-water-pump.jpg',
        'Irrigation Pipes': '/images/products/agriculture/irrigation-pipes.jpg',
        'Water Tanks': '/src/assets/images/agri_irrigation_drip_1796273197933.jpg',
      },
    },
    {
      name: 'Greenhouse & Protected Cultivation',
      description:
        'Protected horticulture infrastructure including greenhouse frames, UV polyhouse films, shade nets, mulching rolls, seedling trays, and hydroponic setups.',
      image: '/src/assets/images/agri_greenhouse_polyhouse_1796273199955.jpg',
      products: [
        'Greenhouse Structures',
        'Polyhouse Materials',
        'Shade Nets',
        'Mulching Films',
        'Nursery Trays',
        'Hydroponic Systems',
      ],
      productImages: {
        'Greenhouse Structures': '/src/assets/images/agri_greenhouse_polyhouse_1796273199955.jpg',
        'Polyhouse Materials': '/images/products/agriculture/polyhouse-film.jpg',
        'Shade Nets': '/images/products/agriculture/shade-net.jpg',
        'Mulching Films': '/images/products/agriculture/mulching-film.jpg',
        'Nursery Trays': '/images/products/agriculture/nursery-trays.jpg',
        'Hydroponic Systems': '/src/assets/images/agri_greenhouse_polyhouse_1796273199955.jpg',
      },
    },
    {
      name: 'Harvesting & Threshing Equipment',
      description:
        'Field harvesting and post-cut threshing machinery including combine harvesters, reapers, multi-crop threshers, maize shellers, and diggers.',
      image: '/images/products/agriculture/harvesters-threshers.jpg',
      products: [
        'Combine Harvesters',
        'Reapers',
        'Threshers',
        'Maize Shellers',
        'Paddy Threshers',
        'Groundnut Diggers',
      ],
      productImages: {
        'Combine Harvesters': '/images/products/agriculture/combine-harvester.jpg',
        Reapers: '/images/products/agriculture/reaper-machine.jpg',
        Threshers: '/images/products/agriculture/crop-thresher.jpg',
        'Maize Shellers': '/images/products/agriculture/crop-thresher.jpg',
        'Paddy Threshers': '/images/products/agriculture/crop-thresher.jpg',
        'Groundnut Diggers': '/images/products/agriculture/harvesters-threshers.jpg',
      },
    },
    {
      name: 'Post-Harvest & Processing Equipment',
      description:
        'Value-addition processing units covering grain cleaners, seed graders, mini rice mills, flour mills, oil expellers, dal mills, and pulverisers.',
      image: '/images/products/agriculture/post-harvest-mills.jpg',
      products: [
        'Grain Cleaners',
        'Seed Graders',
        'Rice Mills',
        'Flour Mills',
        'Oil Expellers',
        'Dal Mills',
        'Pulverisers',
      ],
      productImages: {
        'Grain Cleaners': '/images/products/agriculture/grinder-mill.jpg',
        'Seed Graders': '/images/products/agriculture/grinder-mill.jpg',
        'Rice Mills': '/images/products/agriculture/rice-mill.jpg',
        'Flour Mills': '/images/products/agriculture/flour-mill.jpg',
        'Oil Expellers': '/images/products/agriculture/oil-expeller.jpg',
        'Dal Mills': '/images/products/agriculture/grinder-mill.jpg',
        Pulverisers: '/images/products/agriculture/pulveriser-mill.jpg',
      },
    },
    {
      name: 'Grain Storage & Warehousing',
      description:
        'Safe commodity storage solutions including metallic grain bins, silos, sacking bags, waterproof tarpaulins, warehouse pallets, and moisture meters.',
      image: '/images/products/agriculture/grain-storage.jpg',
      products: ['Grain Storage Bins', 'Silos', 'Grain Bags', 'Tarpaulins', 'Pallets', 'Moisture Meters'],
      productImages: {
        'Grain Storage Bins': '/images/products/agriculture/grain-storage.jpg',
        Silos: '/images/products/agriculture/grain-storage.jpg',
        'Grain Bags': '/images/products/agriculture/organic-packaging.jpg',
        Tarpaulins: '/images/products/agriculture/mulching-film.jpg',
        Pallets: '/images/products/agriculture/seeds-grains.jpg',
        'Moisture Meters': '/images/products/agriculture/ph-moisture-meter.jpg',
      },
    },
    {
      name: 'Agricultural Testing & Laboratory Equipment',
      description:
        'Field and laboratory agronomy kits for soil testing, seed germination verification, water quality testing, and digital pH analysis.',
      image: '/src/assets/images/agri_soil_testing_1796273200116.jpg',
      products: [
        'Soil Testing Kits',
        'Soil Testing Machines',
        'Seed Testing Equipment',
        'Water Testing Kits',
        'pH Meters',
      ],
      productImages: {
        'Soil Testing Kits': '/images/products/agriculture/soil-testing-kit.jpg',
        'Soil Testing Machines': '/src/assets/images/agri_soil_testing_1796273200116.jpg',
        'Seed Testing Equipment': '/images/products/agriculture/seed-balance.jpg',
        'Water Testing Kits': '/images/products/agriculture/soil-testing-kit.jpg',
        'pH Meters': '/images/products/agriculture/ph-moisture-meter.jpg',
      },
    },
    {
      name: 'Organic Farming & Composting Solutions',
      description:
        'Sustainable organic farming assets including vermicompost beds, composting bins, waste shredders, compost sieves, and bio-input units.',
      image: '/images/products/agriculture/organic-composting.jpg',
      products: [
        'Vermicompost Units',
        'Composting Bins',
        'Organic Waste Shredders',
        'Compost Sieves',
        'Bio-input Production Units',
      ],
      productImages: {
        'Vermicompost Units': '/images/products/agriculture/organic-composting.jpg',
        'Composting Bins': '/images/products/agriculture/organic-composting.jpg',
        'Organic Waste Shredders': '/images/products/agriculture/pulveriser-mill.jpg',
        'Compost Sieves': '/images/products/agriculture/organic-manure.jpg',
        'Bio-input Production Units': '/images/products/agriculture/bio-fertiliser.jpg',
      },
    },
  ]
);

// ============================================================================
// SECTOR 04: RURAL DEVELOPMENT (10 Subcategories)
// ============================================================================
const ruralDevelopmentSubcategories = buildSubcategories(
  'rural-development',
  'Rural Development',
  '/images/boards/kits-institutional.jpg',
  [
    {
      name: 'Rural Livelihood & SHG Equipment',
      description:
        'Income-generation machinery for Self-Help Groups and livelihood missions including tailoring units, incense stick machines, leaf plate presses, and food processors.',
      image: '/images/products/rural/shg-livelihood.jpg',
      products: [
        'Tailoring Machines',
        'Incense Stick Machines',
        'Paper Plate Machines',
        'Leaf Plate Making Machines',
        'Food Processing Machines',
      ],
    },
    {
      name: 'Dairy & Milk Processing Equipment',
      description:
        'Village dairy cooperative infrastructure including bulk milk coolers, stainless steel milk cans, electronic testers, cream separators, and milking units.',
      image: '/images/products/rural/dairy-milk-cans.jpg',
      products: [
        'Bulk Milk Coolers',
        'Milk Cans',
        'Milk Testing Kits',
        'Cream Separators',
        'Milk Chillers',
        'Milking Machines',
      ],
    },
    {
      name: 'Animal Husbandry & Livestock Equipment',
      description:
        'Livestock care and veterinary support equipment including cattle feeders, water troughs, chaff cutters, weighing scales, and handling tools.',
      image: '/images/products/rural/livestock-equipment.jpg',
      products: [
        'Cattle Feeders',
        'Water Troughs',
        'Chaff Cutters',
        'Animal Weighing Scales',
        'Livestock Handling Equipment',
      ],
    },
    {
      name: 'Poultry & Fisheries Equipment',
      description:
        'Backyard poultry and aquaculture livelihood supplies including feeders, drinkers, incubators, brooders, fishing nets, and pond aerators.',
      image: '/images/products/rural/poultry-fisheries.jpg',
      products: [
        'Poultry Feeders',
        'Drinkers',
        'Incubators',
        'Brooders',
        'Fish Nets',
        'Aerators',
        'Fish Feeders',
      ],
    },
    {
      name: 'Rural Water Supply & Purification',
      description:
        'Safe drinking water infrastructure for panchayats and schools including hand pumps, community water purifiers, filters, and overhead storage tanks.',
      image: '/images/products/rural/water-tanks-plastics.jpg',
      products: [
        'Hand Pumps',
        'Water Purifiers',
        'Water Filters',
        'Community Water Purification Units',
        'Water Storage Tanks',
      ],
    },
    {
      name: 'Rural Sanitation & Waste Management',
      description:
        'Swachh Bharat and village sanitation assets including twin community dustbins, waste collection bins, composting units, and segregation systems.',
      image: '/images/products/rural/sanitation-waste.jpg',
      products: [
        'Community Dustbins',
        'Waste Collection Bins',
        'Composting Units',
        'Sanitation Products',
        'Waste Segregation Bins',
      ],
    },
    {
      name: 'Solar & Renewable Energy Solutions',
      description:
        'Decentralized clean energy deployments for rural blocks including solar street lights, panels, solar water pumps, fencing, dryers, and home lighting.',
      image: '/images/products/rural/rural-solar.jpg',
      products: [
        'Solar Street Lights',
        'Solar Panels',
        'Solar Water Pumps',
        'Solar Fencing',
        'Solar Dryers',
        'Solar Lighting Systems',
      ],
    },
    {
      name: 'Rural Infrastructure & Community Facilities',
      description:
        'Panchayat bhawan and community centre fittings including hall furniture, public benches, water dispensers, and utility installations.',
      image: '/images/products/rural/community-facilities.jpg',
      products: [
        'Community Hall Furniture',
        'Public Seating',
        'Public Water Dispensers',
        'Community Facility Equipment',
      ],
    },
    {
      name: 'Rural Construction & Utility Products',
      description:
        'Durable village civil and utility products including precast concrete components, interlocking paver blocks, drainage channels, and water tanks.',
      image: '/images/products/rural/rural-construction.jpg',
      products: [
        'Precast Concrete Products',
        'Paver Blocks',
        'Drainage Channels',
        'Water Tanks',
        'Rural Utility Structures',
      ],
    },
    {
      name: 'Rural Education & Skill Development Equipment',
      description:
        'Vocational and youth skill training resources including trade toolkits, computer training kits, sewing machines, and training centre supplies.',
      image: '/images/products/rural/skill-development-kits.jpg',
      products: [
        'Vocational Training Equipment',
        'Computer Training Kits',
        'Sewing Machines',
        'Skill Development Tools',
        'Training Centre Supplies',
      ],
    },
  ]
);

export const SECTORS_PART_1: Sector[] = [
  {
    order: 1,
    slug: 'furniture',
    name: 'Furniture & Infrastructure Solutions',
    shortName: 'Furniture & Infrastructure',
    tagline: 'TEXON Institutional, School, Office, Hostel & Hospital Furniture',
    description:
      'Manufacturing and institutional supply of ergonomic school desks, office workstations, hostel bunk beds, library racks, laboratory furniture, and healthcare furniture under our GeM-registered brand TEXON.',
    heroImage: '/images/products/furniture/furniture-hero.jpg',
    boardImage: '/images/boards/school-furniture.jpg',
    brandHighlight:
      'Manufactured and supplied under Mansa Enterprises registered brand TEXON on Government e-Marketplace (GeM) with NSIC Government Purchase Enlistment.',
    subcategories: furnitureSubcategories,
  },
  {
    order: 2,
    slug: 'hospital-medical-surgical',
    name: 'Hospital, Surgical & Veterinary Solutions',
    shortName: 'Hospital & Medical',
    tagline: 'Diagnostic, Surgical, ICU, Sterilization & Laboratory Supplies',
    description:
      'Supplying complete healthcare, diagnostic, surgical, critical care, sterilization, laboratory, and veterinary equipment for government medical corporations, district hospitals, clinics, and animal husbandry departments.',
    heroImage: '/images/products/medical/medical-hero.jpg',
    boardImage: '/images/boards/hospital-surgical-vet.jpg',
    accentTheme: 'medical',
    subcategories: medicalSubcategories,
  },
  {
    order: 3,
    slug: 'agriculture',
    name: 'Agriculture',
    shortName: 'Agriculture',
    tagline: 'Farm Machinery, Toolkits, Irrigation, Seeds & Post-Harvest Mills',
    description:
      'End-to-end agricultural procurement covering mechanized farm equipment, lac and harvesting toolkits, certified seeds, irrigation systems, post-harvest processing mills, and organic composting units.',
    heroImage: '/images/products/agriculture/tractors-machinery.jpg',
    boardImage: '/images/boards/agriculture.jpg',
    subcategories: agricultureSubcategories,
  },
  {
    order: 4,
    slug: 'rural-development',
    name: 'Rural Development',
    shortName: 'Rural Development',
    tagline: 'SHG Livelihood, Dairy, Water Purification, Sanitation & Skill Kits',
    description:
      'Supporting state rural livelihood missions, panchayats, and welfare departments with SHG machinery, dairy equipment, livestock utilities, clean drinking water, sanitation bins, solar lighting, and vocational kits.',
    heroImage: '/src/assets/images/sector_rural_dev_1796186967129.jpg',
    boardImage: '/images/boards/kits-institutional.jpg',
    subcategories: ruralDevelopmentSubcategories,
  },
];
