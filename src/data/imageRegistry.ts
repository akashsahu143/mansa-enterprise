import type { Sector } from './sectorsPart1.ts';

/**
 * Central Image Mapping & Uniqueness Registry for Mansa Enterprises.
 * Guarantees every sector hero and every subcategory across all 12 business sectors
 * resolves to a distinct, category-accurate photograph.
 */
export const SECTOR_HERO_IMAGES = {
  furniture: '/images/products/furniture/furniture-hero.jpg',
  'hospital-medical-surgical': '/images/products/medical/medical-hero.jpg',
  agriculture: '/images/products/agriculture/tractors-machinery.jpg',
  'rural-development': '/src/assets/images/sector_rural_dev_1796186967129.jpg',
  'sports-physical-education': '/src/assets/images/sector_sports_1796186968623.jpg',
  'hotel-hospitality': '/src/assets/images/sector_hospitality_1796186969931.jpg',
  'it-electrical-solar': '/src/assets/images/sector_it_solar_1796186970267.jpg',
  'kitchen-utensils': '/src/assets/images/sector_kitchen_1796186972036.jpg',
  'uniform-solutions': '/src/assets/images/sector_uniforms_1796186972695.jpg',
  'office-supplies-stationery-printing': '/src/assets/images/sector_office_stationery_1796273196089.jpg',
  'industrial-engineering-utility': '/src/assets/images/sector_industrial_engineering_1796273197363.jpg',
  'packaging-warehousing-material-handling': '/src/assets/images/sector_packaging_warehousing_1796273198616.jpg',
} as const;

export const SECTOR_BOARD_IMAGES = {
  furniture: '/images/boards/school-furniture.jpg',
  'hospital-medical-surgical': '/images/boards/hospital-surgical-vet.jpg',
  agriculture: '/images/boards/agriculture.jpg',
  'rural-development': '/images/boards/kits-institutional.jpg',
  'sports-physical-education': '/images/boards/sports-items.jpg',
  'hotel-hospitality': '/images/boards/hotel-hospitality.jpg',
  'it-electrical-solar': '/images/boards/infrastructure-it-solar.jpg',
  'kitchen-utensils': '/images/boards/kitchen-utensils.jpg',
  'uniform-solutions': '/images/boards/uniform-solutions.jpg',
  'office-supplies-stationery-printing': '/src/assets/images/sector_office_stationery_1796273196089.jpg',
  'industrial-engineering-utility': '/images/boards/industrial-utility.jpg',
  'packaging-warehousing-material-handling': '/src/assets/images/sector_packaging_warehousing_1796273198616.jpg',
} as const;

export const SUBCATEGORY_IMAGE_MAP = {
  // 01. Furniture (8)
  'furniture/school-classroom-furniture': '/images/products/furniture/student-desks.jpg',
  'furniture/office-administrative-furniture': '/images/products/furniture/executive-tables.jpg',
  'furniture/healthcare-hospital-furniture': '/images/products/furniture/hospital-beds.jpg',
  'furniture/hostel-residential-furniture': '/images/products/furniture/bunk-beds.jpg',
  'furniture/institutional-furniture-storage': '/images/products/furniture/steel-almirahs.jpg',
  'furniture/library-reading-room-furniture': '/images/products/furniture/library-racks.jpg',
  'furniture/laboratory-furniture': '/images/products/furniture/lab-tables.jpg',
  'furniture/anganwadi-preschool-furniture': '/images/products/furniture/anganwadi-furniture.jpg',

  // 02. Hospital, Surgical & Veterinary (14)
  'hospital-medical-surgical/medical-diagnostic-equipment': '/images/products/medical/diagnostic-monitoring.jpg',
  'hospital-medical-surgical/patient-monitoring-equipment': '/images/products/medical/patient-monitors.jpg',
  'hospital-medical-surgical/surgical-instruments-instrument-sets': '/images/products/medical/surgical-instruments.jpg',
  'hospital-medical-surgical/operation-theatre-equipment': '/images/products/medical/ot-lights.jpg',
  'hospital-medical-surgical/anaesthesia-equipment-supplies': '/images/products/medical/ultrasound-icu.jpg',
  'hospital-medical-surgical/icu-critical-care-equipment': '/images/products/medical/defibrillators.jpg',
  'hospital-medical-surgical/respiratory-oxygen-therapy-equipment': '/images/products/medical/oxygen-concentrators.jpg',
  'hospital-medical-surgical/emergency-first-aid-equipment': '/images/products/medical/crash-cart-emergency.jpg',
  'hospital-medical-surgical/medical-surgical-disposables': '/images/products/medical/medical-disposables.jpg',
  'hospital-medical-surgical/wound-care-dressing-supplies': '/images/products/medical/wound-care-dressing.jpg',
  'hospital-medical-surgical/personal-protective-equipment-infection-prevention': '/images/products/medical/ppe-infection-control.jpg',
  'hospital-medical-surgical/sterilization-disinfection-equipment': '/images/products/medical/autoclaves.jpg',
  'hospital-medical-surgical/laboratory-equipment': '/images/products/medical/microscopes.jpg',
  'hospital-medical-surgical/laboratory-consumables-reagents': '/images/products/medical/lab-consumables.jpg',

  // 03. Agriculture (12)
  'agriculture/agricultural-machinery-equipment': '/images/products/agriculture/machinery-overview.jpg',
  'agriculture/farm-implements-tools': '/images/products/agriculture/farm-implements.jpg',
  'agriculture/seeds-planting-materials': '/images/products/agriculture/seeds-grains.jpg',
  'agriculture/fertilisers-soil-nutrients': '/images/products/agriculture/fertilisers-nutrients.jpg',
  'agriculture/pesticides-crop-protection': '/images/products/agriculture/pesticides-protection.jpg',
  'agriculture/irrigation-water-management': '/src/assets/images/agri_irrigation_drip_1796273197933.jpg',
  'agriculture/greenhouse-protected-cultivation': '/src/assets/images/agri_greenhouse_polyhouse_1796273199955.jpg',
  'agriculture/harvesting-threshing-equipment': '/images/products/agriculture/harvesters-threshers.jpg',
  'agriculture/post-harvest-processing-equipment': '/images/products/agriculture/post-harvest-mills.jpg',
  'agriculture/grain-storage-warehousing': '/images/products/agriculture/grain-storage.jpg',
  'agriculture/agricultural-testing-laboratory-equipment': '/src/assets/images/agri_soil_testing_1796273200116.jpg',
  'agriculture/organic-farming-composting-solutions': '/images/products/agriculture/organic-composting.jpg',

  // 04. Rural Development (10)
  'rural-development/rural-livelihood-shg-equipment': '/images/products/rural/shg-livelihood.jpg',
  'rural-development/dairy-milk-processing-equipment': '/images/products/rural/dairy-milk-cans.jpg',
  'rural-development/animal-husbandry-livestock-equipment': '/images/products/rural/livestock-equipment.jpg',
  'rural-development/poultry-fisheries-equipment': '/images/products/rural/poultry-fisheries.jpg',
  'rural-development/rural-water-supply-purification': '/images/products/rural/water-tanks-plastics.jpg',
  'rural-development/rural-sanitation-waste-management': '/images/products/rural/sanitation-waste.jpg',
  'rural-development/solar-renewable-energy-solutions': '/images/products/rural/rural-solar.jpg',
  'rural-development/rural-infrastructure-community-facilities': '/images/products/rural/community-facilities.jpg',
  'rural-development/rural-construction-utility-products': '/images/products/rural/rural-construction.jpg',
  'rural-development/rural-education-skill-development-equipment': '/images/products/rural/skill-development-kits.jpg',

  // 05. Sports & Physical Education (12)
  'sports-physical-education/cricket-equipment-accessories': '/images/products/sports/cricket-equipment.jpg',
  'sports-physical-education/football-hockey-goal-sports-equipment': '/images/products/sports/football-goal-sports.jpg',
  'sports-physical-education/basketball-volleyball-net-sports-equipment': '/images/products/sports/basketball-volleyball.jpg',
  'sports-physical-education/badminton-tennis-racquet-sports-equipment': '/images/products/sports/badminton-racquet.jpg',
  'sports-physical-education/athletics-track-and-field-equipment': '/images/products/sports/athletics-track.jpg',
  'sports-physical-education/gymnastics-physical-education-equipment': '/images/products/sports/gymnastics-pe.jpg',
  'sports-physical-education/traditional-indian-indigenous-sports-equipment': '/images/products/sports/indigenous-sports.jpg',
  'sports-physical-education/fitness-gymnasium-equipment': '/images/products/sports/fitness-gym.jpg',
  'sports-physical-education/sports-training-coaching-agility-equipment': '/images/products/sports/training-agility.jpg',
  'sports-physical-education/sports-mats-flooring-protective-gear': '/images/products/sports/mats-protective-gear.jpg',
  'sports-physical-education/swimming-aquatic-sports-equipment': '/images/products/sports/aquatics-accessories.jpg',
  'sports-physical-education/indoor-games-sports-uniforms-awards': '/images/products/sports/indoor-games.jpg',

  // 06. Hotel & Hospitality Supplies (12)
  'hotel-hospitality/commercial-kitchen-equipment-appliances': '/images/products/hospitality/hosp-commercial-kitchen.jpg',
  'hotel-hospitality/refrigeration-food-storage-equipment': '/images/products/hospitality/hosp-refrigeration-storage.jpg',
  'hotel-hospitality/kitchen-utensils-cookware-tableware': '/images/products/hospitality/hosp-tableware-cutlery.jpg',
  'hotel-hospitality/food-beverage-service-equipment': '/images/products/hospitality/hosp-fb-service.jpg',
  'hotel-hospitality/hotel-room-supplies-guest-amenities': '/images/products/hospitality/hosp-bed-linen-amenities.jpg',
  'hotel-hospitality/restaurant-dining-banquet-supplies': '/images/products/hospitality/hosp-banquet-dining.jpg',
  'hotel-hospitality/housekeeping-cleaning-equipment': '/images/products/hospitality/hosp-housekeeping.jpg',
  'hotel-hospitality/laundry-linen-care-equipment': '/images/products/hospitality/hosp-laundry-linen.jpg',
  'hotel-hospitality/hotel-reception-front-office-supplies': '/images/products/hospitality/hosp-room-furniture.jpg',
  'hotel-hospitality/hotel-safety-security-fire-protection': '/images/products/hospitality/hosp-safety-security.jpg',
  'hotel-hospitality/waste-management-sanitation-products': '/images/products/hospitality/hosp-waste-bins.jpg',
  'hotel-hospitality/hotel-electrical-appliances-guest-convenience': '/images/products/hospitality/hosp-room-appliances.jpg',

  // 07. IT, Electrical & Solar Solutions (12)
  'it-electrical-solar/computers-laptops-accessories': '/images/products/it-solar/it-computers-laptops.jpg',
  'it-electrical-solar/printers-scanners-office-it-equipment': '/images/products/it-solar/it-printers-scanners.jpg',
  'it-electrical-solar/networking-communication-equipment': '/images/products/it-solar/it-networking-routers.jpg',
  'it-electrical-solar/it-infrastructure-servers-data-storage': '/images/products/it-solar/it-servers-racks.jpg',
  'it-electrical-solar/audio-visual-smart-classroom-solutions': '/images/products/it-solar/it-smart-classrooms.jpg',
  'it-electrical-solar/electrical-wires-cables-accessories': '/images/products/it-solar/it-electrical-cables.jpg',
  'it-electrical-solar/electrical-switchgear-distribution-systems': '/images/products/it-solar/it-switchgear-panels.jpg',
  'it-electrical-solar/lighting-illumination-solutions': '/images/products/it-solar/it-lighting-led.jpg',
  'it-electrical-solar/electrical-equipment-power-backup-solutions': '/images/products/it-solar/it-power-backup-ups.jpg',
  'it-electrical-solar/solar-power-generation-systems': '/images/products/it-solar/it-solar-panels.jpg',
  'it-electrical-solar/solar-pumps-water-heating-solar-applications': '/images/products/it-solar/it-solar-applications.jpg',
  'it-electrical-solar/electrical-installation-automation-safety-solutions': '/images/products/it-solar/it-cctv-automation.jpg',

  // 08. Kitchen & Utensils (12)
  'kitchen-utensils/stainless-steel-kitchen-utensils': '/images/products/kitchen/kit-ss-utensils.jpg',
  'kitchen-utensils/cookware-cooking-vessels': '/images/products/kitchen/kit-cookware-vessels.jpg',
  'kitchen-utensils/commercial-institutional-cooking-equipment': '/images/products/kitchen/kit-commercial-cooking.jpg',
  'kitchen-utensils/food-preparation-tools-equipment': '/images/products/kitchen/kit-food-prep.jpg',
  'kitchen-utensils/kitchen-storage-organisation-products': '/images/products/kitchen/kit-storage-org.jpg',
  'kitchen-utensils/serving-dining-accessories': '/images/products/kitchen/kit-serving-dining.jpg',
  'kitchen-utensils/kitchen-appliances-electrical-equipment': '/images/products/kitchen/kit-appliances.jpg',
  'kitchen-utensils/commercial-food-processing-equipment': '/images/products/kitchen/kit-food-processing.jpg',
  'kitchen-utensils/food-preservation-refrigeration-equipment': '/images/products/kitchen/kit-preservation-insulated.jpg',
  'kitchen-utensils/kitchen-cleaning-hygiene-supplies': '/images/products/kitchen/kit-cleaning-hygiene.jpg',
  'kitchen-utensils/kitchen-safety-gas-accessories': '/images/products/kitchen/kit-safety-gas.jpg',
  'kitchen-utensils/crockery-glassware-tableware': '/images/products/kitchen/kit-crockery-tableware.jpg',

  // 09. Uniform Solutions (8)
  'uniform-solutions/school-college-institutional-uniforms': '/images/products/uniforms/uni-school.jpg',
  'uniform-solutions/corporate-office-government-uniforms': '/images/products/uniforms/uni-corporate.jpg',
  'uniform-solutions/healthcare-medical-uniforms': '/images/products/uniforms/uni-medical.jpg',
  'uniform-solutions/industrial-factory-workwear-uniforms': '/images/products/uniforms/uni-industrial.jpg',
  'uniform-solutions/security-defence-safety-uniforms': '/images/products/uniforms/uni-security.jpg',
  'uniform-solutions/hotel-hospitality-catering-uniforms': '/images/products/uniforms/uni-hospitality.jpg',
  'uniform-solutions/sportswear-physical-education-uniforms': '/images/products/uniforms/uni-sports.jpg',
  'uniform-solutions/uniform-accessories-footwear-customisation': '/images/products/uniforms/uni-accessories.jpg',

  // 10. Office Supplies, Stationery & Printing (12)
  'office-supplies-stationery-printing/writing-instruments-general-stationery': '/images/products/office/off-writing-instruments.jpg',
  'office-supplies-stationery-printing/paper-notebooks-writing-pads': '/images/products/office/off-paper-notebooks.jpg',
  'office-supplies-stationery-printing/files-folders-document-management': '/images/products/office/off-files-folders.jpg',
  'office-supplies-stationery-printing/office-organisation-desk-accessories': '/images/products/office/off-desk-accessories.jpg',
  'office-supplies-stationery-printing/office-consumables-general-supplies': '/images/products/office/off-consumables.jpg',
  'office-supplies-stationery-printing/printing-photocopying-consumables': '/images/products/office/off-printing-consumables.jpg',
  'office-supplies-stationery-printing/printing-binding-finishing-equipment': '/images/products/office/off-binding-equipment.jpg',
  'office-supplies-stationery-printing/educational-examination-supplies': '/images/products/office/off-exam-supplies.jpg',
  'office-supplies-stationery-printing/presentation-display-planning-supplies': '/images/products/office/off-presentation-boards.jpg',
  'office-supplies-stationery-printing/office-printing-publishing-materials': '/images/products/office/off-printing-publishing.jpg',
  'office-supplies-stationery-printing/office-record-keeping-administrative-supplies': '/images/products/office/off-record-keeping.jpg',
  'office-supplies-stationery-printing/office-utility-mailing-supplies': '/images/products/office/off-utility-mailing.jpg',

  // 11. Industrial, Engineering & Utility Supplies (12)
  'industrial-engineering-utility/industrial-machinery-equipment': '/images/products/industrial/ind-machinery.jpg',
  'industrial-engineering-utility/power-tools-hand-tools': '/images/products/industrial/ind-power-hand-tools.jpg',
  'industrial-engineering-utility/pumps-motors-fluid-handling-equipment': '/images/products/industrial/ind-pumps-motors.jpg',
  'industrial-engineering-utility/material-handling-lifting-equipment': '/images/products/industrial/ind-lifting-handling.jpg',
  'industrial-engineering-utility/welding-fabrication-cutting-equipment': '/images/products/industrial/ind-welding-fabrication.jpg',
  'industrial-engineering-utility/pipes-valves-fittings-fluid-control': '/images/products/industrial/ind-pipes-valves.jpg',
  'industrial-engineering-utility/bearings-fasteners-industrial-hardware': '/images/products/industrial/ind-bearings-fasteners.jpg',
  'industrial-engineering-utility/air-compressors-pneumatic-equipment': '/images/products/industrial/ind-air-compressors.jpg',
  'industrial-engineering-utility/workshop-maintenance-repair-supplies': '/images/products/industrial/ind-workshop-maintenance.jpg',
  'industrial-engineering-utility/industrial-safety-personal-protective-equipment': '/images/products/industrial/ind-safety-ppe.jpg',
  'industrial-engineering-utility/industrial-storage-material-organisation': '/images/products/industrial/ind-storage-racks.jpg',
  'industrial-engineering-utility/industrial-utility-plumbing-maintenance-products': '/images/products/industrial/ind-utility-plumbing.jpg',

  // 12. Packaging, Warehousing & Material Handling (12)
  'packaging-warehousing-material-handling/packaging-bags-sacks': '/images/products/packaging/pkg-bags-sacks.jpg',
  'packaging-warehousing-material-handling/corrugated-boxes-carton-packaging': '/images/products/packaging/pkg-corrugated-boxes.jpg',
  'packaging-warehousing-material-handling/plastic-containers-crates-storage-bins': '/images/products/packaging/pkg-crates-bins.jpg',
  'packaging-warehousing-material-handling/pallets-industrial-packaging': '/images/products/packaging/pkg-pallets.jpg',
  'packaging-warehousing-material-handling/protective-flexible-packaging-materials': '/images/products/packaging/pkg-stretch-bubble.jpg',
  'packaging-warehousing-material-handling/packaging-machinery-equipment': '/images/products/packaging/pkg-machinery.jpg',
  'packaging-warehousing-material-handling/packaging-sealing-strapping-supplies': '/images/products/packaging/pkg-sealing-strapping.jpg',
  'packaging-warehousing-material-handling/warehouse-storage-racking-systems': '/images/products/packaging/pkg-warehouse-racks.jpg',
  'packaging-warehousing-material-handling/material-handling-transportation-equipment': '/images/products/packaging/pkg-pallet-trucks.jpg',
  'packaging-warehousing-material-handling/weighing-measurement-equipment': '/images/products/packaging/pkg-weighing-scales.jpg',
  'packaging-warehousing-material-handling/warehouse-storage-handling-accessories': '/images/products/packaging/pkg-storage-accessories.jpg',
  'packaging-warehousing-material-handling/warehouse-automation-logistics-equipment': '/images/products/packaging/pkg-conveyors-logistics.jpg',
} as const;

export interface ImageUniquenessAudit {
  duplicateSectorHeroes: Array<{ image: string; sectors: string[] }>;
  duplicateSubcategoryImages: Array<{ image: string; subcategories: string[] }>;
  heroSubcategoryCollisions: Array<{ image: string; sector: string; subcategory: string }>;
  duplicateVerifiedProductImages: Array<{ image: string; productIds: string[] }>;
  unverifiedWithImage: string[];
  verifiedWithoutImage: string[];
  totalUniqueSectorHeroes: number;
  totalUniqueSubcategoryImages: number;
  verifiedProductCount: number;
  pendingVerificationCount: number;
}

/**
 * Pure audit helper verifying:
 * - zero duplicate sector hero images (12/12)
 * - zero duplicate subcategory images (136/136)
 * - zero hero/subcategory collisions
 * - zero duplicate verified product images across the entire 12-sector catalogue
 * - strict invariant: imageVerified === true <=> non-empty image; imageVerified === false <=> image === ''
 */
export function auditCatalogImageUniqueness(sectors: Sector[]): ImageUniquenessAudit {
  const heroMap = new Map<string, string[]>();
  const subMap = new Map<string, string[]>();
  const verifiedProdMap = new Map<string, string[]>();
  const unverifiedWithImage: string[] = [];
  const verifiedWithoutImage: string[] = [];
  let verifiedProductCount = 0;
  let pendingVerificationCount = 0;

  for (const sector of sectors) {
    const heroList = heroMap.get(sector.heroImage) || [];
    heroList.push(sector.slug);
    heroMap.set(sector.heroImage, heroList);

    for (const sub of sector.subcategories) {
      const subKey = `${sector.slug}/${sub.slug}`;
      const subList = subMap.get(sub.image) || [];
      subList.push(subKey);
      subMap.set(sub.image, subList);

      for (const prod of sub.products) {
        if (prod.imageVerified) {
          verifiedProductCount++;
          if (!prod.image) {
            verifiedWithoutImage.push(prod.productId);
          } else {
            const pList = verifiedProdMap.get(prod.image) || [];
            pList.push(prod.productId);
            verifiedProdMap.set(prod.image, pList);
          }
        } else {
          pendingVerificationCount++;
          if (prod.image) {
            unverifiedWithImage.push(prod.productId);
          }
        }
      }
    }
  }

  const duplicateSectorHeroes = Array.from(heroMap.entries())
    .filter(([, list]) => list.length > 1)
    .map(([image, list]) => ({ image, sectors: list }));

  const duplicateSubcategoryImages = Array.from(subMap.entries())
    .filter(([, list]) => list.length > 1)
    .map(([image, list]) => ({ image, subcategories: list }));

  const duplicateVerifiedProductImages = Array.from(verifiedProdMap.entries())
    .filter(([, list]) => list.length > 1)
    .map(([image, productIds]) => ({ image, productIds }));

  const heroSubcategoryCollisions: Array<{ image: string; sector: string; subcategory: string }> = [];
  for (const [image, sectorList] of heroMap.entries()) {
    const matchingSubs = subMap.get(image);
    if (matchingSubs) {
      for (const s of sectorList) {
        for (const sub of matchingSubs) {
          heroSubcategoryCollisions.push({ image, sector: s, subcategory: sub });
        }
      }
    }
  }

  return {
    duplicateSectorHeroes,
    duplicateSubcategoryImages,
    heroSubcategoryCollisions,
    duplicateVerifiedProductImages,
    unverifiedWithImage,
    verifiedWithoutImage,
    totalUniqueSectorHeroes: heroMap.size,
    totalUniqueSubcategoryImages: subMap.size,
    verifiedProductCount,
    pendingVerificationCount,
  };
}
