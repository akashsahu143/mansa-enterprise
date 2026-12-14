import {
  SECTORS_PART_1,
  type Sector,
  type Subcategory,
  type ProductItem,
  type ProductSpecification,
} from './sectorsPart1.ts';
import { SECTORS_PART_2 } from './sectorsPart2.ts';
import { SECTORS_PART_3 } from './sectorsPart3.ts';

export type { Sector, Subcategory, ProductItem, ProductSpecification };

export const SECTORS: Sector[] = [...SECTORS_PART_1, ...SECTORS_PART_2, ...SECTORS_PART_3];

export const ALL_SUBCATEGORIES: Subcategory[] = SECTORS.flatMap((s) => s.subcategories);

export const ALL_PRODUCTS: ProductItem[] = ALL_SUBCATEGORIES.flatMap((sc) => sc.products);

export const FEATURED_PRODUCT_KEYS: Array<[string, string, string]> = [
  ['furniture', 'school-classroom-furniture', 'student-desks'],
  ['furniture', 'office-administrative-furniture', 'executive-tables'],
  ['furniture', 'healthcare-hospital-furniture', 'hospital-beds'],
  ['furniture', 'hostel-residential-furniture', 'bunk-beds'],
  ['hospital-medical-surgical', 'patient-monitoring-equipment', 'multiparameter-monitors'],
  ['hospital-medical-surgical', 'sterilization-disinfection-equipment', 'autoclaves'],
  ['agriculture', 'agricultural-machinery-equipment', 'tractors'],
  ['agriculture', 'harvesting-threshing-equipment', 'combine-harvesters'],
];
