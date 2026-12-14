import { buildSubcategories, type Sector } from './sectorsPart1.ts';
import {
  SECTOR_HERO_IMAGES,
  SECTOR_BOARD_IMAGES,
  SUBCATEGORY_IMAGE_MAP,
} from './imageRegistry.ts';

// ============================================================================
// SECTOR 10: OFFICE SUPPLIES, STATIONERY & PRINTING (12 Subcategories)
// ============================================================================
const officeSuppliesSubcategories = buildSubcategories(
  'office-supplies-stationery-printing',
  'Office Supplies, Stationery & Printing',
  SECTOR_BOARD_IMAGES['office-supplies-stationery-printing'],
  [
    {
      name: 'Writing Instruments & General Stationery',
      description:
        'Bulk institutional writing supplies including ball and gel pens, pencils, erasers, sharpeners, highlighters, whiteboard and permanent markers, chalk, and crayons.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/writing-instruments-general-stationery'],
      products: [
        'Ball Pens',
        'Gel Pens',
        'Pencils',
        'Erasers',
        'Sharpeners',
        'Markers',
        'Highlighters',
        'Permanent Markers',
        'Whiteboard Markers',
        'Chalk',
        'Crayons',
      ],
    },
    {
      name: 'Paper, Notebooks & Writing Pads',
      description:
        'Office and academic paper stock covering A4, A3, legal and copier paper reams, drawing sheets, registers, notebooks, writing pads, graph sheets, and exam answer sheets.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/paper-notebooks-writing-pads'],
      products: [
        'A4 Paper',
        'A3 Paper',
        'Legal Paper',
        'Copier Paper',
        'Drawing Sheets',
        'Notebooks',
        'Registers',
        'Writing Pads',
        'Graph Sheets',
        'Chart Paper',
        'Exam Answer Sheets',
      ],
    },
    {
      name: 'Files, Folders & Document Management',
      description:
        'Structured filing and archival solutions including lever arch files, box files, ring binders, spring files, plastic document folders, file boards, and sleeves.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/files-folders-document-management'],
      products: [
        'Office Files',
        'Lever Arch Files',
        'Box Files',
        'Ring Binders',
        'Spring Files',
        'Document Folders',
        'Plastic Folders',
        'File Covers',
        'File Boards',
        'Document Sleeves',
      ],
    },
    {
      name: 'Office Organisation & Desk Accessories',
      description:
        'Daily administrative desk utilities including heavy-duty staplers, punching machines, binder and paper clips, scissors, cutters, tape dispensers, and pen stands.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/office-organisation-desk-accessories'],
      products: [
        'Staplers',
        'Staples',
        'Punching Machines',
        'Paper Clips',
        'Binder Clips',
        'Rubber Bands',
        'Scissors',
        'Paper Cutters',
        'Staple Removers',
        'Tape Dispensers',
        'Desk Organisers',
        'Pen Stands',
      ],
    },
    {
      name: 'Office Consumables & General Supplies',
      description:
        'Essential office replenishment supplies including adhesive tapes, glue sticks, Fevicol, correction pens, sticky notes, envelopes, labels, tags, sealing wax, and seals.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/office-consumables-general-supplies'],
      products: [
        'Adhesive Tapes',
        'Glue Sticks',
        'Fevicol',
        'Correction Pens',
        'Correction Fluids',
        'Sticky Notes',
        'Envelopes',
        'Labels',
        'Tags',
        'Pins',
        'Sealing Wax',
        'Office Seals',
      ],
    },
    {
      name: 'Printing & Photocopying Consumables',
      description:
        'High-yield imaging consumables including OEM-compatible laser toner cartridges, ink bottles, drum units, photocopier toners, thermal rolls, and barcode labels.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/printing-photocopying-consumables'],
      products: [
        'Printer Cartridges',
        'Toner Cartridges',
        'Ink Bottles',
        'Drum Units',
        'Photocopier Toners',
        'Ribbon Cartridges',
        'Thermal Paper Rolls',
        'Barcode Labels',
        'Printing Paper Rolls',
      ],
    },
    {
      name: 'Printing, Binding & Finishing Equipment',
      description:
        'Office document finishing machinery including cross-cut paper shredders, spiral and comb binding machines, thermal laminators, paper cutters, and book binding units.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/printing-binding-finishing-equipment'],
      products: [
        'Paper Shredders',
        'Spiral Binding Machines',
        'Comb Binding Machines',
        'Lamination Machines',
        'Paper Cutting Machines',
        'Paper Folding Machines',
        'Stapling Machines',
        'Book Binding Equipment',
      ],
    },
    {
      name: 'Educational & Examination Supplies',
      description:
        'Board and university examination logistics including answer booklets, question paper sheets, OMR sheets, attendance registers, practical files, and geometry boxes.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/educational-examination-supplies'],
      products: [
        'Examination Answer Books',
        'Question Paper Sheets',
        'OMR Sheets',
        'Attendance Registers',
        'Practical Files',
        'Laboratory Records',
        'Drawing Books',
        'Geometry Boxes',
        'Examination Pads',
        'Writing Boards',
      ],
    },
    {
      name: 'Presentation, Display & Planning Supplies',
      description:
        'Conference room and classroom display boards including magnetic whiteboards, notice and pin boards, flip chart easels, projector screens, and laser pointers.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/presentation-display-planning-supplies'],
      products: [
        'Whiteboards',
        'Notice Boards',
        'Bulletin Boards',
        'Display Boards',
        'Pin Boards',
        'Flip Charts',
        'Easels',
        'Projector Screens',
        'Presentation Pointers',
        'Board Dusters',
      ],
    },
    {
      name: 'Office Printing & Publishing Materials',
      description:
        'Customised institutional printing covering official letterheads, printed envelopes, ID cards, certificates, brochures, booklets, receipt books, and invoice books.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/office-printing-publishing-materials'],
      products: [
        'Letterheads',
        'Visiting Cards',
        'Envelopes with Printing',
        'ID Cards',
        'Certificates',
        'Brochures',
        'Booklets',
        'Forms',
        'Receipt Books',
        'Invoice Books',
        'Customised Registers',
      ],
    },
    {
      name: 'Office Record-Keeping & Administrative Supplies',
      description:
        'Hardbound departmental record books including stock registers, cash and ledger books, dispatch registers, logbooks, visitor registers, and inventory labels.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/office-record-keeping-administrative-supplies'],
      products: [
        'Attendance Registers',
        'Stock Registers',
        'Cash Books',
        'Ledger Books',
        'Dispatch Registers',
        'Receipt Books',
        'Logbooks',
        'Visitor Registers',
        'Movement Registers',
        'Inventory Labels',
      ],
    },
    {
      name: 'Office Utility & Mailing Supplies',
      description:
        'Mailroom and dispatch supplies including tamper-evident courier bags, bubble wrap, document pouches, postal weighing scales, numbering machines, and office clocks.',
      image: SUBCATEGORY_IMAGE_MAP['office-supplies-stationery-printing/office-utility-mailing-supplies'],
      products: [
        'Courier Bags',
        'Mailing Envelopes',
        'Bubble Wrap',
        'Document Pouches',
        'Packaging Tape',
        'Postal Scales',
        'Weighing Scales',
        'Date Stamps',
        'Numbering Machines',
        'Office Clocks',
      ],
    },
  ]
);

// ============================================================================
// SECTOR 11: INDUSTRIAL, ENGINEERING & UTILITY SUPPLIES (12 Subcategories)
// ============================================================================
const industrialEngineeringSubcategories = buildSubcategories(
  'industrial-engineering-utility',
  'Industrial, Engineering & Utility Supplies',
  SECTOR_BOARD_IMAGES['industrial-engineering-utility'],
  [
    {
      name: 'Industrial Machinery & Equipment',
      description:
        'Precision workshop and production machinery including centre lathes, radial drilling and milling machines, hydraulic presses, CNC equipment, grinders, and cutters.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/industrial-machinery-equipment'],
      products: [
        'Lathe Machines',
        'Drilling Machines',
        'Milling Machines',
        'Hydraulic Presses',
        'CNC Machines',
        'Industrial Grinders',
        'Cutting Machines',
        'Fabrication Machines',
      ],
    },
    {
      name: 'Power Tools & Hand Tools',
      description:
        'Heavy-duty maintenance and assembly tools covering electric drills, angle grinders, impact wrenches, chrome-vanadium spanner sets, pliers, and industrial tool kits.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/power-tools-hand-tools'],
      products: [
        'Electric Drills',
        'Angle Grinders',
        'Impact Wrenches',
        'Welding Grinders',
        'Spanner Sets',
        'Screwdriver Sets',
        'Pliers',
        'Industrial Tool Kits',
      ],
    },
    {
      name: 'Pumps, Motors & Fluid Handling Equipment',
      description:
        'Industrial pumping and drive solutions including centrifugal, submersible, monoblock and gear pumps, electric induction motors, and automated pump controllers.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/pumps-motors-fluid-handling-equipment'],
      products: [
        'Centrifugal Pumps',
        'Submersible Pumps',
        'Monoblock Pumps',
        'Industrial Pumps',
        'Electric Motors',
        'Gear Pumps',
        'Pump Controllers',
        'Pump Accessories',
      ],
    },
    {
      name: 'Material Handling & Lifting Equipment',
      description:
        'Shop-floor lifting and load movement machinery including forklifts, hand pallet trucks, hydraulic stackers, chain pulley blocks, electric hoists, cranes, and slings.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/material-handling-lifting-equipment'],
      products: [
        'Forklifts',
        'Hand Pallet Trucks',
        'Hydraulic Stackers',
        'Platform Trolleys',
        'Chain Pulley Blocks',
        'Electric Hoists',
        'Industrial Cranes',
        'Lifting Slings',
      ],
    },
    {
      name: 'Welding, Fabrication & Cutting Equipment',
      description:
        'Metal joining and thermal cutting setups including inverter arc, MIG and TIG welders, plasma cutters, oxy-fuel gas cutting sets, electrodes, and welding cables.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/welding-fabrication-cutting-equipment'],
      products: [
        'Arc Welding Machines',
        'MIG Welders',
        'TIG Welders',
        'Plasma Cutting Machines',
        'Gas Cutting Equipment',
        'Welding Electrodes',
        'Welding Cables',
        'Welding Accessories',
      ],
    },
    {
      name: 'Pipes, Valves, Fittings & Fluid Control',
      description:
        'Industrial piping infrastructure covering MS, GI, HDPE and PVC pipes, heavy-duty gate, ball and butterfly valves, flanges, elbows, and fluid control fittings.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/pipes-valves-fittings-fluid-control'],
      products: [
        'MS Pipes',
        'GI Pipes',
        'HDPE Pipes',
        'PVC Pipes',
        'Gate Valves',
        'Ball Valves',
        'Butterfly Valves',
        'Pipe Fittings',
      ],
    },
    {
      name: 'Bearings, Fasteners & Industrial Hardware',
      description:
        'Precision mechanical power-transmission hardware including ball and roller bearings, high-tensile nuts and bolts, screws, washers, bushings, chains, and sprockets.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/bearings-fasteners-industrial-hardware'],
      products: [
        'Ball Bearings',
        'Roller Bearings',
        'Nuts & Bolts',
        'Industrial Screws',
        'Washers',
        'Bushings',
        'Chains',
        'Sprockets',
      ],
    },
    {
      name: 'Air Compressors & Pneumatic Equipment',
      description:
        'Compressed air generation and actuation systems including reciprocating and rotary screw compressors, air receivers, dryers, filters, pneumatic drills, and cylinders.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/air-compressors-pneumatic-equipment'],
      products: [
        'Industrial Air Compressors',
        'Screw Compressors',
        'Air Receivers',
        'Pneumatic Drills',
        'Pneumatic Cylinders',
        'Air Dryers',
        'Air Filters',
        'Pressure Regulators',
      ],
    },
    {
      name: 'Workshop, Maintenance & Repair Supplies',
      description:
        'Industrial MRO workshop furnishings including steel workbenches, lockable tool cabinets, mobile tool trolleys, hydraulic jacks, grease guns, and gear pullers.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/workshop-maintenance-repair-supplies'],
      products: [
        'Workbenches',
        'Tool Cabinets',
        'Tool Trolleys',
        'Hydraulic Jacks',
        'Grease Guns',
        'Lubrication Equipment',
        'Maintenance Tool Kits',
        'Industrial Pullers',
      ],
    },
    {
      name: 'Industrial Safety & Personal Protective Equipment',
      description:
        'IS-compliant workplace PPE including hard-hat safety helmets, steel-toe safety shoes, cut-resistant gloves, splash goggles, face shields, full-body harnesses, and respirators.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/industrial-safety-personal-protective-equipment'],
      products: [
        'Safety Helmets',
        'Safety Shoes',
        'Industrial Gloves',
        'Safety Goggles',
        'Face Shields',
        'Ear Protection',
        'Safety Harnesses',
        'Respirators',
      ],
    },
    {
      name: 'Industrial Storage & Material Organisation',
      description:
        'High-load industrial storage systems covering slotted-angle shelving, heavy-duty pallet racks, shop-floor tool cabinets, staff lockers, storage bins, and containers.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/industrial-storage-material-organisation'],
      products: [
        'Heavy-Duty Storage Racks',
        'Pallet Racks',
        'Industrial Shelving',
        'Tool Cabinets',
        'Industrial Lockers',
        'Storage Bins',
        'Metal Containers',
        'Warehouse Trolleys',
      ],
    },
    {
      name: 'Industrial Utility, Plumbing & Maintenance Products',
      description:
        'Plant utility and instrumentation supplies including reinforced industrial hoses, water tanks, heavy-duty exhaust fans, ventilation ducts, gauges, and flow meters.',
      image: SUBCATEGORY_IMAGE_MAP['industrial-engineering-utility/industrial-utility-plumbing-maintenance-products'],
      products: [
        'Industrial Hoses',
        'Water Tanks',
        'Industrial Fans',
        'Exhaust Systems',
        'Ventilation Equipment',
        'Pressure Gauges',
        'Temperature Gauges',
        'Flow Meters',
      ],
    },
  ]
);

// ============================================================================
// SECTOR 12: PACKAGING, WAREHOUSING & MATERIAL HANDLING (12 Subcategories)
// ============================================================================
const packagingWarehousingSubcategories = buildSubcategories(
  'packaging-warehousing-material-handling',
  'Packaging, Warehousing & Material Handling',
  SECTOR_BOARD_IMAGES['packaging-warehousing-material-handling'],
  [
    {
      name: 'Packaging Bags & Sacks',
      description:
        'Bulk commodity and industrial bagging solutions including HDPE bags, PP woven sacks, BOPP printed bags, jute and gunny sacks, and laminated moisture-barrier bags.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/packaging-bags-sacks'],
      products: [
        'HDPE Bags',
        'PP Woven Bags',
        'BOPP Bags',
        'Jute Bags',
        'Gunny Bags',
        'Laminated Packaging Bags',
      ],
    },
    {
      name: 'Corrugated Boxes & Carton Packaging',
      description:
        'Multi-ply shipping and dispatch cartons including 3/5/7-ply corrugated boxes, heavy-duty master cartons, folding boxes, die-cut inserts, and custom printed cartons.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/corrugated-boxes-carton-packaging'],
      products: [
        'Corrugated Boxes',
        'Shipping Cartons',
        'Folding Cartons',
        'Heavy-Duty Boxes',
        'Die-Cut Boxes',
        'Printed Cartons',
      ],
    },
    {
      name: 'Plastic Containers, Crates & Storage Bins',
      description:
        'Injection-moulded HDPE industrial crates, stackable nesting bins, food-grade containers, chemical drums, and returnable logistics containers.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/plastic-containers-crates-storage-bins'],
      products: [
        'Plastic Crates',
        'Stackable Crates',
        'Storage Bins',
        'Food-Grade Containers',
        'Plastic Drums',
        'Industrial Containers',
      ],
    },
    {
      name: 'Pallets & Industrial Packaging',
      description:
        'Forklift-compatible palletization platforms including virgin HDPE plastic pallets, heat-treated wooden pallets, export pallets, and collapsible pallet boxes.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/pallets-industrial-packaging'],
      products: [
        'Plastic Pallets',
        'Wooden Pallets',
        'HDPE Pallets',
        'Export Pallets',
        'Heavy-Duty Pallets',
        'Pallet Boxes',
      ],
    },
    {
      name: 'Protective & Flexible Packaging Materials',
      description:
        'Transit cushioning and pallet-wrapping consumables including LLDPE stretch film, air bubble wrap, shrink film, EPE foam sheets, and corrugated protective rolls.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/protective-flexible-packaging-materials'],
      products: [
        'Stretch Film',
        'Bubble Wrap',
        'Shrink Film',
        'Foam Sheets',
        'EPE Foam',
        'Corrugated Rolls',
      ],
    },
    {
      name: 'Packaging Machinery & Equipment',
      description:
        'Automated and semi-automated end-of-line packaging machines including bag stitchers, weighing-filling units, pouch packers, vacuum sealers, and box strapping machines.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/packaging-machinery-equipment'],
      products: [
        'Bag Stitching Machines',
        'Weighing & Filling Machines',
        'Pouch Packing Machines',
        'Vacuum Packaging Machines',
        'Strapping Machines',
        'Carton Sealing Machines',
      ],
    },
    {
      name: 'Packaging Sealing & Strapping Supplies',
      description:
        'Cargo unitization consumables including machine-grade PP and PET strapping rolls, BOPP self-adhesive tapes, nylon cable ties, and heavy-duty sealing buckles.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/packaging-sealing-strapping-supplies'],
      products: [
        'PP Strapping Rolls',
        'PET Strapping Rolls',
        'BOPP Tapes',
        'Packaging Tapes',
        'Cable Ties',
        'Sealing Buckles',
      ],
    },
    {
      name: 'Warehouse Storage & Racking Systems',
      description:
        'Engineered high-density warehouse racking including selective pallet racks, heavy-duty industrial shelving, cantilever racks, mezzanine decks, and mobile racks.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/warehouse-storage-racking-systems'],
      products: [
        'Heavy-Duty Racks',
        'Pallet Racking Systems',
        'Industrial Shelving',
        'Cantilever Racks',
        'Mezzanine Storage Systems',
        'Mobile Storage Racks',
      ],
    },
    {
      name: 'Material Handling & Transportation Equipment',
      description:
        'Internal warehouse movement fleets including hydraulic hand pallet trucks, platform trolleys, electric stackers, forklifts, drum lifters, and conveyor systems.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/material-handling-transportation-equipment'],
      products: [
        'Hand Pallet Trucks',
        'Platform Trolleys',
        'Hydraulic Stackers',
        'Forklifts',
        'Drum Handling Trolleys',
        'Conveyor Systems',
      ],
    },
    {
      name: 'Weighing & Measurement Equipment',
      description:
        'Calibrated logistics weighing instruments including digital platform scales, pitless weighbridges, pallet-truck scales, bag weighers, and digital moisture meters.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/weighing-measurement-equipment'],
      products: [
        'Platform Weighing Scales',
        'Industrial Weighbridges',
        'Digital Weighing Scales',
        'Pallet Weighing Scales',
        'Bag Weighing Machines',
        'Moisture Meters',
      ],
    },
    {
      name: 'Warehouse Storage & Handling Accessories',
      description:
        'Order-picking and container-securing accessories including compartmentalized storage bins, plastic pallet boxes, picking baskets, warehouse trolleys, and dunnage bags.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/warehouse-storage-handling-accessories'],
      products: [
        'Industrial Storage Bins',
        'Plastic Pallet Boxes',
        'Material Handling Baskets',
        'Warehouse Trolleys',
        'Stackable Storage Containers',
        'Dunnage Bags',
      ],
    },
    {
      name: 'Warehouse Automation & Logistics Equipment',
      description:
        'Modern dispatch and inventory automation covering gravity roller and belt conveyors, industrial barcode scanners, RFID tracking, thermal label printers, and dock levellers.',
      image: SUBCATEGORY_IMAGE_MAP['packaging-warehousing-material-handling/warehouse-automation-logistics-equipment'],
      products: [
        'Roller Conveyors',
        'Belt Conveyors',
        'Barcode Scanners',
        'RFID Systems',
        'Label Printers',
        'Dock Levellers',
      ],
    },
  ]
);

export const SECTORS_PART_3: Sector[] = [
  {
    order: 10,
    slug: 'office-supplies-stationery-printing',
    name: 'Office Supplies, Stationery & Printing',
    shortName: 'Office & Stationery',
    tagline: 'Stationery, Copier Paper, Document Filing, Toners, Binding & Exam Supplies',
    description:
      'Complete institutional office procurement covering writing instruments, copier paper, document filing systems, printer consumables, binding and shredding machines, examination materials, display boards, and custom office printing.',
    heroImage: SECTOR_HERO_IMAGES['office-supplies-stationery-printing'],
    boardImage: SECTOR_BOARD_IMAGES['office-supplies-stationery-printing'],
    subcategories: officeSuppliesSubcategories,
  },
  {
    order: 11,
    slug: 'industrial-engineering-utility',
    name: 'Industrial, Engineering & Utility Supplies',
    shortName: 'Industrial & Utility',
    tagline: 'Workshop Machinery, Power Tools, Pumps, Welding, Valves, Compressors & PPE',
    description:
      'Heavy-duty engineering and utility supply lines supporting workshops, public works, factories, and municipal departments with industrial machinery, tools, pumps, material lifting gear, piping, fasteners, compressors, and safety PPE.',
    heroImage: SECTOR_HERO_IMAGES['industrial-engineering-utility'],
    boardImage: SECTOR_BOARD_IMAGES['industrial-engineering-utility'],
    subcategories: industrialEngineeringSubcategories,
  },
  {
    order: 12,
    slug: 'packaging-warehousing-material-handling',
    name: 'Packaging, Warehousing & Material Handling',
    shortName: 'Packaging & Warehousing',
    tagline: 'Woven Sacks, Corrugated Cartons, Pallets, Racking, Pallet Trucks & Scales',
    description:
      'End-to-end packaging and warehousing solutions spanning HDPE/jute sacks, corrugated shipping cartons, industrial crates, plastic and wooden pallets, stretch film, packaging machinery, heavy-duty racks, pallet trucks, weighing scales, and conveyors.',
    heroImage: SECTOR_HERO_IMAGES['packaging-warehousing-material-handling'],
    boardImage: SECTOR_BOARD_IMAGES['packaging-warehousing-material-handling'],
    subcategories: packagingWarehousingSubcategories,
  },
];
