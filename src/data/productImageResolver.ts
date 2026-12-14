/**
 * Strict 1-to-1 Product-to-Image Mapping Registry for Mansa Enterprises.
 *
 * POLICY (PRODUCT NAME = EXACT PRODUCT IMAGE):
 * 1. Every entry is keyed strictly by canonical productId (`sectorSlug/subcategorySlug/productSlug`).
 * 2. Every mapped image is a visually audited, authentic single-product photograph
 *    from the Official Mansa Enterprises Product Catalogue.
 * 3. No image path is ever reused across unrelated products.
 * 4. No AI-generated fictional product photographs, multi-item collages, or
 *    same-industry fallback substitutes are permitted.
 * 5. Any product without a verified authentic photograph resolves to:
 *    { image: '', imageSource: 'Pending Authentic Catalogue Photo', imageVerified: false }
 *    so the UI renders a clean, honest B2B verification placeholder instead of a misleading image.
 */

import { SOURCED_PRODUCT_IMAGES } from './verifiedProductImages.generated.ts';

export interface VerifiedProductImageEntry {
  image: string;
  source: string;
}

export interface ResolvedProductImage {
  image: string;
  imageSource: string;
  imageVerified: boolean;
}

export const OFFICIAL_CATALOGUE_SOURCE = 'Official Mansa Enterprises Catalogue';
export const PENDING_IMAGE_SOURCE = 'Pending Authentic Catalogue Photo';

export const VERIFIED_PRODUCT_IMAGES: Record<string, VerifiedProductImageEntry> = {
  // ==========================================================================
  // SECTOR 01: FURNITURE & INFRASTRUCTURE SOLUTIONS (32 verified photos)
  // ==========================================================================
  'furniture/school-classroom-furniture/student-desks': {
    image: '/images/products/furniture/student-desks.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/school-classroom-furniture/benches': {
    image: '/images/products/furniture/benches.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/school-classroom-furniture/dual-desks': {
    image: '/images/products/furniture/dual-desks.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/school-classroom-furniture/teacher-tables': {
    image: '/images/products/furniture/teacher-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/school-classroom-furniture/classroom-chairs': {
    image: '/images/products/furniture/classroom-chairs.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  'furniture/office-administrative-furniture/office-desks': {
    image: '/images/products/furniture/office-desks.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/office-administrative-furniture/executive-tables': {
    image: '/images/products/furniture/executive-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/office-administrative-furniture/workstations': {
    image: '/images/products/furniture/workstations.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/office-administrative-furniture/office-chairs': {
    image: '/images/products/furniture/office-chairs.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/office-administrative-furniture/reception-desks': {
    image: '/images/products/furniture/reception-desks.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  'furniture/healthcare-hospital-furniture/hospital-beds': {
    image: '/images/products/furniture/hospital-beds.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/healthcare-hospital-furniture/bedside-lockers': {
    image: '/images/products/furniture/bedside-lockers.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/healthcare-hospital-furniture/examination-tables': {
    image: '/images/products/furniture/examination-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/healthcare-hospital-furniture/patient-chairs': {
    image: '/images/products/furniture/patient-chairs.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/healthcare-hospital-furniture/waiting-room-seating': {
    image: '/images/products/furniture/waiting-seating.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  'furniture/hostel-residential-furniture/bunk-beds': {
    image: '/images/products/furniture/bunk-beds.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/hostel-residential-furniture/single-beds': {
    image: '/images/products/furniture/single-beds.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/hostel-residential-furniture/wardrobes': {
    image: '/images/products/furniture/ward-cupboards.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/hostel-residential-furniture/study-tables': {
    image: '/images/products/furniture/study-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/hostel-residential-furniture/coffee-tables': {
    image: '/images/products/furniture/coffee-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/hostel-residential-furniture/dining-tables': {
    image: '/images/products/furniture/dining-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  'furniture/institutional-furniture-storage/steel-almirahs': {
    image: '/images/products/furniture/steel-almirahs.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/institutional-furniture-storage/filing-cabinets': {
    image: '/images/products/furniture/filing-cabinets.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/institutional-furniture-storage/lockers': {
    image: '/images/products/furniture/lockers.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/institutional-furniture-storage/storage-cupboards': {
    image: '/images/products/furniture/storage-cupboards.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/institutional-furniture-storage/display-cabinets': {
    image: '/images/products/furniture/display-cabinets.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  'furniture/library-reading-room-furniture/bookshelves': {
    image: '/images/products/furniture/bookshelves.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/library-reading-room-furniture/library-racks': {
    image: '/images/products/furniture/library-racks.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/library-reading-room-furniture/reading-tables': {
    image: '/images/products/furniture/reading-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  'furniture/laboratory-furniture/lab-tables': {
    image: '/images/products/furniture/lab-tables.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/laboratory-furniture/laboratory-stools': {
    image: '/images/products/furniture/laboratory-stools.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'furniture/laboratory-furniture/storage-cabinets': {
    image: '/images/products/furniture/lab-storage.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  // ==========================================================================
  // SECTOR 02: HOSPITAL, SURGICAL & VETERINARY SOLUTIONS (12 verified photos)
  // ==========================================================================
  'hospital-medical-surgical/medical-diagnostic-equipment/ecg-machines': {
    image: '/images/products/medical/ecg-machines.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/medical-diagnostic-equipment/nebulisers': {
    image: '/images/products/medical/nebulisers.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/patient-monitoring-equipment/multiparameter-monitors': {
    image: '/images/products/medical/patient-monitors.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/operation-theatre-equipment/operating-lights': {
    image: '/images/products/medical/ot-lights.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/operation-theatre-equipment/suction-machines': {
    image: '/images/products/medical/suction-machines.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/icu-critical-care-equipment/defibrillators': {
    image: '/images/products/medical/defibrillators.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/icu-critical-care-equipment/infusion-pumps': {
    image: '/images/products/medical/infusion-pumps.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/respiratory-oxygen-therapy-equipment/oxygen-concentrators': {
    image: '/images/products/medical/oxygen-concentrators.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/sterilization-disinfection-equipment/autoclaves': {
    image: '/images/products/medical/autoclaves.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/laboratory-equipment/microscopes': {
    image: '/images/products/medical/microscopes.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/laboratory-equipment/centrifuges': {
    image: '/images/products/medical/centrifuges.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'hospital-medical-surgical/laboratory-equipment/laboratory-analysers': {
    image: '/images/products/medical/lab-analysers.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },

  // ==========================================================================
  // SECTOR 03: AGRICULTURE (19 verified photos)
  // ==========================================================================
  'agriculture/agricultural-machinery-equipment/tractors': {
    image: '/images/products/agriculture/tractor.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/agricultural-machinery-equipment/power-tillers': {
    image: '/images/products/agriculture/power-tiller.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/agricultural-machinery-equipment/rotavators': {
    image: '/images/products/agriculture/rotavator.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/farm-implements-tools/seed-drills': {
    image: '/images/products/agriculture/seed-drill.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/farm-implements-tools/sickles': {
    image: '/images/products/agriculture/sickle-official.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/seeds-planting-materials/paddy-seeds': {
    image: '/images/products/agriculture/paddy-seeds.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/seeds-planting-materials/pulses': {
    image: '/images/products/agriculture/pulses-seeds.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/fertilisers-soil-nutrients/organic-fertilisers': {
    image: '/images/products/agriculture/organic-manure.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/pesticides-crop-protection/insecticides': {
    image: '/images/products/agriculture/insecticide.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/pesticides-crop-protection/fungicides': {
    image: '/images/products/agriculture/fungicide.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/pesticides-crop-protection/herbicides': {
    image: '/images/products/agriculture/herbicide.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/pesticides-crop-protection/bio-pesticides': {
    image: '/images/products/agriculture/bio-pesticide.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/harvesting-threshing-equipment/combine-harvesters': {
    image: '/images/products/agriculture/combine-harvester.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/harvesting-threshing-equipment/reapers': {
    image: '/images/products/agriculture/reaper-machine.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/harvesting-threshing-equipment/threshers': {
    image: '/images/products/agriculture/crop-thresher.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/post-harvest-processing-equipment/rice-mills': {
    image: '/images/products/agriculture/rice-mill.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/post-harvest-processing-equipment/flour-mills': {
    image: '/images/products/agriculture/flour-mill.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/post-harvest-processing-equipment/oil-expellers': {
    image: '/images/products/agriculture/oil-expeller.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
  'agriculture/post-harvest-processing-equipment/pulverisers': {
    image: '/images/products/agriculture/pulveriser-mill.jpg',
    source: OFFICIAL_CATALOGUE_SOURCE,
  },
};

/**
 * Resolves a product's image strictly by its canonical productId.
 * Official Mansa Enterprises Catalogue entries take top priority, followed by
 * uniquely verified locally stored real product photographs.
 * Never guesses by array index, keyword, or generic category fallback.
 */
export function resolveVerifiedProductImage(productId: string): ResolvedProductImage {
  const entry = VERIFIED_PRODUCT_IMAGES[productId] || SOURCED_PRODUCT_IMAGES[productId];
  if (entry) {
    return {
      image: entry.image,
      imageSource: entry.source,
      imageVerified: true,
    };
  }
  return {
    image: '',
    imageSource: PENDING_IMAGE_SOURCE,
    imageVerified: false,
  };
}

export function getVerifiedProductCount(): number {
  return new Set([
    ...Object.keys(VERIFIED_PRODUCT_IMAGES),
    ...Object.keys(SOURCED_PRODUCT_IMAGES),
  ]).size;
}
