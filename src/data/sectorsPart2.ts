import { buildSubcategories, type Sector } from './sectorsPart1.ts';

// ============================================================================
// SECTOR 05: SPORTS & PHYSICAL EDUCATION (12 Subcategories)
// ============================================================================
const sportsSubcategories = buildSubcategories(
  'sports-physical-education',
  'Sports & Physical Education',
  '/images/boards/sports-items.jpg',
  [
    {
      name: 'Cricket Equipment & Accessories',
      description:
        'Match and training cricket gear including willow bats, leather and tennis balls, protective pads, gloves, stumps, helmets, and complete team kits.',
      image: '/images/products/sports/cricket-equipment.jpg',
      products: [
        'Cricket Bats',
        'Leather Balls',
        'Tennis Balls',
        'Batting Pads',
        'Batting Gloves',
        'Wicket Keeping Gloves',
        'Stumps',
        'Cricket Helmets',
        'Cricket Kits',
      ],
    },
    {
      name: 'Football, Hockey & Goal Sports Equipment',
      description:
        'Field goalposts, stitched footballs, composite hockey sticks, goalkeeper gear, shin guards, nets, and match protective accessories.',
      image: '/images/products/sports/football-goal-sports.jpg',
      products: [
        'Footballs',
        'Goalposts',
        'Goalkeeper Gloves',
        'Shin Guards',
        'Football Nets',
        'Hockey Sticks',
        'Hockey Balls',
        'Hockey Goalposts',
        'Hockey Nets',
        'Protective Gear',
      ],
      productImages: {
        Goalposts: '/images/products/sports/playground-goals.jpg',
        'Hockey Goalposts': '/images/products/sports/playground-goals.jpg',
      },
    },
    {
      name: 'Basketball, Volleyball & Net Sports Equipment',
      description:
        'Court-ready basketball poles, backboards, hoops, volleyballs, net poles, netball equipment, and institutional court accessories.',
      image: '/images/products/sports/basketball-volleyball.jpg',
      products: [
        'Basketballs',
        'Basketball Poles',
        'Hoops',
        'Backboards',
        'Volleyballs',
        'Volleyball Poles',
        'Volleyball Nets',
        'Netball Equipment',
        'Court Accessories',
      ],
    },
    {
      name: 'Badminton, Tennis & Racquet Sports Equipment',
      description:
        'Institutional racquet sets including badminton rackets, shuttlecocks, lawn tennis and squash equipment, table tennis tables, and net posts.',
      image: '/images/products/sports/badminton-racquet.jpg',
      products: [
        'Badminton Rackets',
        'Shuttlecocks',
        'Tennis Rackets',
        'Tennis Balls',
        'Squash Rackets',
        'Squash Balls',
        'Table Tennis Rackets',
        'TT Balls',
        'TT Tables',
        'Nets and Net Posts',
      ],
    },
    {
      name: 'Athletics & Track and Field Equipment',
      description:
        'Track and field meet equipment including starting blocks, hurdles, relay batons, javelins, shot puts, discus, high jump stands, and measuring tapes.',
      image: '/images/products/sports/athletics-track.jpg',
      products: [
        'Starting Blocks',
        'Hurdles',
        'Relay Batons',
        'Javelins',
        'Shot Put',
        'Discus',
        'Measuring Tapes',
        'Starting Pistols',
        'High Jump Stands',
        'Pole Vault Equipment',
      ],
    },
    {
      name: 'Gymnastics & Physical Education Equipment',
      description:
        'School and academy gymnastics apparatus including landing mats, balance beams, parallel and horizontal bars, vaulting boxes, and PE kits.',
      image: '/images/products/sports/gymnastics-pe.jpg',
      products: [
        'Gymnastics Mats',
        'Balance Beams',
        'Parallel Bars',
        'Horizontal Bars',
        'Vaulting Boxes',
        'Gymnastics Rings',
        'Physical Education Kits',
        'PE Training Equipment',
      ],
    },
    {
      name: 'Traditional Indian & Indigenous Sports Equipment',
      description:
        'Dedicated equipment supporting indigenous Indian sports including kabaddi mats, kho-kho poles, wrestling mats, and mallakhamb apparatus.',
      image: '/images/products/sports/indigenous-sports.jpg',
      products: [
        'Kabaddi Mats',
        'Kho-Kho Poles',
        'Wrestling Mats',
        'Mallakhamb Poles',
        'Traditional Sports Kits',
        'Indigenous Game Equipment',
      ],
    },
    {
      name: 'Fitness & Gymnasium Equipment',
      description:
        'Commercial and institutional gym equipment including treadmills, exercise bikes, dumbbells, barbells, weight benches, multi-gyms, and cross trainers.',
      image: '/images/products/sports/fitness-gym.jpg',
      products: [
        'Treadmills',
        'Exercise Bikes',
        'Dumbbells',
        'Barbells',
        'Weight Plates',
        'Weight Benches',
        'Multi-Gyms',
        'Cross Trainers',
        'Strength Training Equipment',
      ],
    },
    {
      name: 'Sports Training, Coaching & Agility Equipment',
      description:
        'Coaching and conditioning accessories including marker cones, agility ladders, speed parachutes, resistance bands, coaching boards, and stopwatches.',
      image: '/images/products/sports/training-agility.jpg',
      products: [
        'Training Cones',
        'Agility Ladders',
        'Speed Parachutes',
        'Resistance Bands',
        'Training Bibs',
        'Coaching Boards',
        'Training Hurdles',
        'Whistles',
        'Stopwatches',
      ],
    },
    {
      name: 'Sports Mats, Flooring & Protective Gear',
      description:
        'High-density interlocking sports mats, synthetic and rubber court flooring, helmets, knee and elbow guards, shin guards, and mouth guards.',
      image: '/images/products/sports/mats-protective-gear.jpg',
      products: [
        'Wrestling Mats',
        'Gym Mats',
        'Yoga Mats',
        'Martial Arts Mats',
        'Synthetic Sports Flooring',
        'Rubber Flooring',
        'Helmets',
        'Knee Guards',
        'Elbow Guards',
        'Shin Guards',
        'Mouth Guards',
      ],
    },
    {
      name: 'Swimming & Aquatic Sports Equipment',
      description:
        'Aquatics and swimming pool training gear including goggles, swim caps, kickboards, lane ropes, floats, and lifeguard safety equipment.',
      image: '/images/products/sports/aquatics-accessories.jpg',
      products: [
        'Swimming Goggles',
        'Swimming Caps',
        'Kickboards',
        'Swimming Floats',
        'Pool Lane Ropes',
        'Lifeguard Equipment',
        'Swimming Training Aids',
      ],
    },
    {
      name: 'Indoor Games, Sports Uniforms & Awards',
      description:
        'Complete indoor recreation kits, athletic jerseys and tracksuits, ceremonial trophies, medals, winner cups, flags, and digital scoreboards.',
      image: '/images/products/sports/indoor-games.jpg',
      products: [
        'Chess Sets',
        'Carrom Boards',
        'Ludo Sets',
        'Indoor Game Kits',
        'Sports Jerseys',
        'Tracksuits',
        'Shorts',
        'Sports T-Shirts',
        'Sports Socks',
        'Trophies',
        'Medals',
        'Winner Cups',
        'Sports Flags',
        'Scoreboards',
      ],
    },
  ]
);

// ============================================================================
// SECTOR 06: HOTEL & HOSPITALITY SUPPLIES (12 Subcategories)
// ============================================================================
const hospitalitySubcategories = buildSubcategories(
  'hotel-hospitality',
  'Hotel & Hospitality Supplies',
  '/images/boards/hotel-hospitality.jpg',
  [
    {
      name: 'Commercial Kitchen Equipment & Appliances',
      description:
        'Heavy-duty hotel and catering kitchen equipment including commercial gas ranges, ovens, fryers, griddles, dough kneaders, and vegetable cutters.',
      image: '/images/products/hospitality/hosp-commercial-kitchen.jpg',
      products: [
        'Commercial Gas Ranges',
        'Cooking Burners',
        'Commercial Ovens',
        'Deep Fryers',
        'Griddles',
        'Food Processors',
        'Mixers',
        'Dough Kneaders',
        'Vegetable Cutters',
        'Potato Peelers',
      ],
    },
    {
      name: 'Refrigeration & Food Storage Equipment',
      description:
        'Commercial cold-chain and kitchen storage solutions including upright chillers, deep freezers, ice machines, cold rooms, GN pans, and ingredient bins.',
      image: '/images/products/hospitality/hosp-refrigeration-storage.jpg',
      products: [
        'Commercial Refrigerators',
        'Deep Freezers',
        'Display Chillers',
        'Bottle Coolers',
        'Ice Machines',
        'Cold Rooms',
        'Food Storage Containers',
        'GN Pans',
        'Ingredient Bins',
      ],
    },
    {
      name: 'Kitchen Utensils, Cookware & Tableware',
      description:
        'Hospitality-grade stainless steel pots, pressure cookers, kettles, chef knives, cutting boards, dinnerware, glassware, and cutlery sets.',
      image: '/images/products/hospitality/hosp-tableware-cutlery.jpg',
      products: [
        'Stainless Steel Pots',
        'Pans',
        'Pressure Cookers',
        'Kettles',
        'Cooking Vessels',
        'Knives',
        'Cutting Boards',
        'Plates',
        'Bowls',
        'Cups',
        'Glasses',
        'Cutlery Sets',
      ],
    },
    {
      name: 'Food & Beverage Service Equipment',
      description:
        'Front-of-house F&B equipment including espresso and tea machines, beverage dispensers, chafing dishes, buffet counters, and insulated carriers.',
      image: '/images/products/hospitality/hosp-fb-service.jpg',
      products: [
        'Coffee Machines',
        'Tea Machines',
        'Juicers',
        'Blenders',
        'Beverage Dispensers',
        'Water Dispensers',
        'Food Warmers',
        'Chafing Dishes',
        'Buffet Counters',
        'Serving Trays',
        'Insulated Food Carriers',
      ],
    },
    {
      name: 'Hotel Room Supplies & Guest Amenities',
      description:
        'Crisp hotel bed linen, bath towels, duvets, pillows, bathroom toiletries, soap dispensers, luggage racks, and wardrobe hangers for guest houses and hotels.',
      image: '/images/products/hospitality/hosp-bed-linen-amenities.jpg',
      products: [
        'Bedsheets',
        'Pillow Covers',
        'Blankets',
        'Comforters',
        'Pillows',
        'Bath Towels',
        'Hand Towels',
        'Bath Mats',
        'Shower Curtains',
        'Guest Toiletry Kits',
        'Soap Dispensers',
        'Luggage Racks',
        'Hangers',
      ],
      productImages: {
        'Bath Towels': '/images/products/hospitality/bath-linen.jpg',
        'Hand Towels': '/images/products/hospitality/bath-linen.jpg',
        'Bath Mats': '/images/products/hospitality/bath-linen.jpg',
        'Guest Toiletry Kits': '/images/products/hospitality/guest-amenities.jpg',
        'Soap Dispensers': '/images/products/hospitality/guest-amenities.jpg',
      },
    },
    {
      name: 'Restaurant, Dining & Banquet Supplies',
      description:
        'Banquet and restaurant furnishings including dining tables, stackable banquet chairs, folding conference tables, podiums, table linen, and buffet tables.',
      image: '/images/products/hospitality/hosp-banquet-dining.jpg',
      products: [
        'Dining Tables',
        'Dining Chairs',
        'Banquet Chairs',
        'Folding Tables',
        'Conference Tables',
        'Podiums',
        'Table Linen',
        'Chair Covers',
        'Buffet Tables',
      ],
    },
    {
      name: 'Housekeeping & Cleaning Equipment',
      description:
        'Professional janitorial and housekeeping equipment including trolley carts, vacuum cleaners, floor scrubbers, wringer buckets, and cleaning chemicals.',
      image: '/images/products/hospitality/hosp-housekeeping.jpg',
      products: [
        'Cleaning Carts',
        'Mops',
        'Buckets',
        'Vacuum Cleaners',
        'Floor Scrubbers',
        'Sweeping Machines',
        'Cleaning Tools',
        'Floor Cleaners',
        'Glass Cleaners',
        'Toilet Cleaners',
        'Disinfectants',
      ],
    },
    {
      name: 'Laundry & Linen Care Equipment',
      description:
        'Institutional laundry room machinery including commercial washers, industrial dryers, steam presses, ironing tables, and linen transport carts.',
      image: '/images/products/hospitality/hosp-laundry-linen.jpg',
      products: [
        'Commercial Washing Machines',
        'Industrial Dryers',
        'Steam Irons',
        'Ironing Tables',
        'Laundry Carts',
        'Linen Trolleys',
        'Dry Cleaning Equipment',
      ],
    },
    {
      name: 'Hotel Reception & Front Office Supplies',
      description:
        'Lobby and concierge equipment including reception counters, key cabinets, brass luggage trolleys, queue stanchions, room plaques, and signage.',
      image: '/images/products/hospitality/hosp-room-furniture.jpg',
      products: [
        'Reception Counters',
        'Key Cabinets',
        'Luggage Trolleys',
        'Bell Carts',
        'Queue Management Stanchions',
        'Guest Registration Supplies',
        'Room Number Plates',
        'Directional Signage',
      ],
    },
    {
      name: 'Hotel Safety, Security & Fire Protection',
      description:
        'Hospitality property safety equipment including fire extinguishers, smoke detectors, CCTV surveillance, emergency exit lights, and safety signage.',
      image: '/images/products/hospitality/hosp-safety-security.jpg',
      products: [
        'Fire Extinguishers',
        'Fire Blankets',
        'Smoke Detectors',
        'CCTV Systems',
        'Emergency Lights',
        'First Aid Kits',
        'Safety Signage',
      ],
    },
    {
      name: 'Waste Management & Sanitation Products',
      description:
        'Stainless steel and HDPE hotel waste bins, colour-coded segregation bins, garbage trolleys, pedal bins, and sanitary disposal supplies.',
      image: '/images/products/hospitality/hosp-waste-bins.jpg',
      products: [
        'Dustbins',
        'Waste Segregation Bins',
        'Garbage Trolleys',
        'Stainless Steel Bins',
        'Pedal Bins',
        'Waste Collection Containers',
        'Sanitation Products',
      ],
    },
    {
      name: 'Hotel Electrical Appliances & Guest Convenience',
      description:
        'In-room electrical conveniences including LED televisions, mini refrigerators, hair dryers, cordless kettles, digital safes, and ironing boards.',
      image: '/images/products/hospitality/hosp-room-appliances.jpg',
      products: [
        'Televisions',
        'Mini Refrigerators',
        'Hair Dryers',
        'Electric Kettles',
        'Room Safes',
        'Telephones',
        'Alarm Clocks',
        'Mirrors',
        'Ironing Boards',
      ],
    },
  ]
);

// ============================================================================
// SECTOR 07: IT, ELECTRICAL & SOLAR SOLUTIONS (12 Subcategories)
// ============================================================================
const itElectricalSolarSubcategories = buildSubcategories(
  'it-electrical-solar',
  'IT, Electrical & Solar Solutions',
  '/images/boards/infrastructure-it-solar.jpg',
  [
    {
      name: 'Computers, Laptops & Accessories',
      description:
        'Enterprise and institutional computing systems including desktop PCs, laptops, all-in-one computers, workstations, monitors, and peripherals.',
      image: '/images/products/it-solar/it-computers-laptops.jpg',
      products: [
        'Desktop Computers',
        'Laptops',
        'Workstations',
        'All-in-One PCs',
        'Monitors',
        'Keyboards',
        'Mouse',
        'Webcams',
        'Computer Cables',
        'Laptop Bags',
      ],
    },
    {
      name: 'Printers, Scanners & Office IT Equipment',
      description:
        'Document imaging and office automation hardware including laser and multifunction printers, photocopiers, biometric devices, and shredders.',
      image: '/images/products/it-solar/it-printers-scanners.jpg',
      products: [
        'Laser Printers',
        'Inkjet Printers',
        'Multifunction Printers',
        'Photocopiers',
        'Document Scanners',
        'Barcode Printers',
        'Biometric Devices',
        'Shredders',
      ],
    },
    {
      name: 'Networking & Communication Equipment',
      description:
        'Campus and office networking gear including enterprise routers, switches, Wi-Fi access points, optical fibre cabling, IP phones, and video conferencing.',
      image: '/images/products/it-solar/it-networking-routers.jpg',
      products: [
        'Routers',
        'Network Switches',
        'Modems',
        'Wi-Fi Access Points',
        'LAN Cables',
        'Network Racks',
        'Patch Panels',
        'Optical Fibre Cables',
        'IP Phones',
        'Video Conferencing Systems',
      ],
    },
    {
      name: 'IT Infrastructure, Servers & Data Storage',
      description:
        'Data room infrastructure covering rack servers, server cabinets, NAS storage, SSD arrays, enterprise backup systems, and server-grade UPS units.',
      image: '/images/products/it-solar/it-servers-racks.jpg',
      products: [
        'Servers',
        'Server Racks',
        'NAS Storage',
        'External Hard Drives',
        'SSDs',
        'Network Attached Storage',
        'Data Backup Systems',
        'UPS for Servers',
        'Data Centre Accessories',
      ],
    },
    {
      name: 'Audio-Visual & Smart Classroom Solutions',
      description:
        'Interactive flat panels, smart boards, projectors, digital podiums, PA systems, and integrated auditorium audio-visual systems for smart schools.',
      image: '/images/products/it-solar/it-smart-classrooms.jpg',
      products: [
        'Projectors',
        'Interactive Flat Panels',
        'Smart Boards',
        'LED Displays',
        'Digital Podiums',
        'PA Systems',
        'Speakers',
        'Microphones',
        'Video Conferencing Equipment',
        'Classroom Audio Systems',
      ],
    },
    {
      name: 'Electrical Wires, Cables & Accessories',
      description:
        'ISI-compliant building wiring, armoured power cables, flexible industrial cables, conduits, cable trays, glands, and junction boxes.',
      image: '/images/products/it-solar/it-electrical-cables.jpg',
      products: [
        'House Wiring Cables',
        'Industrial Cables',
        'Power Cables',
        'Flexible Cables',
        'Electrical Conduits',
        'Cable Trays',
        'Cable Glands',
        'Connectors',
        'Junction Boxes',
      ],
    },
    {
      name: 'Electrical Switchgear & Distribution Systems',
      description:
        'Power distribution panels, MCBs, MCCBs, RCCBs, circuit breakers, busbars, contactors, and distribution transformers for institutional campuses.',
      image: '/images/products/it-solar/it-switchgear-panels.jpg',
      products: [
        'Distribution Boards',
        'MCBs',
        'MCCBs',
        'RCCBs',
        'Circuit Breakers',
        'Electrical Panels',
        'Busbars',
        'Contactors',
        'Relays',
        'Distribution Transformers',
      ],
    },
    {
      name: 'Lighting & Illumination Solutions',
      description:
        'Energy-efficient indoor and outdoor LED illumination including bulbs, battens, panels, street lights, high-mast flood lights, and emergency fixtures.',
      image: '/images/products/it-solar/it-lighting-led.jpg',
      products: [
        'LED Bulbs',
        'LED Tubelights',
        'LED Panels',
        'Street Lights',
        'High Mast Lights',
        'Flood Lights',
        'Solar Street Lights',
        'Emergency Lights',
        'Industrial Lighting Fixtures',
      ],
    },
    {
      name: 'Electrical Equipment & Power Backup Solutions',
      description:
        'Uninterrupted institutional power backup including diesel generators, pure sine-wave inverters, online UPS systems, tubular batteries, and servo stabilizers.',
      image: '/images/products/it-solar/it-power-backup-ups.jpg',
      products: [
        'Generators',
        'Inverters',
        'Online UPS',
        'Batteries',
        'Voltage Stabilizers',
        'Servo Stabilizers',
        'Power Distribution Units',
        'Battery Chargers',
        'Earthing Equipment',
      ],
    },
    {
      name: 'Solar Power Generation Systems',
      description:
        'Turnkey photovoltaic generation setups including solar modules, on-grid, off-grid, and hybrid solar plants, inverters, batteries, and mounting structures.',
      image: '/images/products/it-solar/it-solar-panels.jpg',
      products: [
        'Solar Panels',
        'Solar Modules',
        'On-Grid Solar Systems',
        'Off-Grid Solar Systems',
        'Hybrid Solar Systems',
        'Solar Inverters',
        'Solar Batteries',
        'Solar Mounting Structures',
      ],
    },
    {
      name: 'Solar Pumps, Water Heating & Solar Applications',
      description:
        'Applied solar thermal and pumping technologies including solar submersible water pumps, controllers, solar water heaters, dryers, and solar fencing.',
      image: '/images/products/it-solar/it-solar-applications.jpg',
      products: [
        'Solar Water Pumps',
        'Solar Pump Controllers',
        'Solar Water Heaters',
        'Solar Water Heating Systems',
        'Solar Dryers',
        'Solar Fencing',
        'Solar Irrigation Systems',
      ],
    },
    {
      name: 'Electrical Installation, Automation & Safety Solutions',
      description:
        'Campus electrical safety and automation systems including earthing kits, lightning arresters, smart energy meters, fire alarm panels, and surge protectors.',
      image: '/images/products/it-solar/it-cctv-automation.jpg',
      products: [
        'Electrical Installation Materials',
        'Earthing Systems',
        'Lightning Arresters',
        'Smart Meters',
        'Energy Meters',
        'Industrial Sensors',
        'Automatic Control Panels',
        'Smart Switches',
        'Fire Alarm Systems',
        'Surge Protection Devices',
      ],
    },
  ]
);

// ============================================================================
// SECTOR 08: KITCHEN & UTENSILS (12 Subcategories)
// ============================================================================
const kitchenUtensilsSubcategories = buildSubcategories(
  'kitchen-utensils',
  'Kitchen & Utensils',
  '/images/boards/kitchen-utensils.jpg',
  [
    {
      name: 'Stainless Steel Kitchen Utensils',
      description:
        'Food-grade stainless steel plates, partitioned thalis, bowls, tumblers, serving spoons, trays, and containers for mid-day meals, hostels, and canteens.',
      image: '/images/products/kitchen/kit-ss-utensils.jpg',
      products: [
        'Stainless Steel Plates',
        'Bowls',
        'Thalis',
        'Glasses',
        'Tumblers',
        'Spoons',
        'Serving Spoons',
        'Trays',
        'Storage Containers',
      ],
    },
    {
      name: 'Cookware & Cooking Vessels',
      description:
        'Heavy-gauge institutional cookware including cooking pots, kadai, frying pans, stock pots, commercial pressure cookers, handis, degchis, and tawas.',
      image: '/images/products/kitchen/kit-cookware-vessels.jpg',
      products: [
        'Cooking Pots',
        'Kadai',
        'Frying Pans',
        'Sauce Pans',
        'Stock Pots',
        'Pressure Cookers',
        'Handis',
        'Degchi',
        'Tawas',
      ],
    },
    {
      name: 'Commercial & Institutional Cooking Equipment',
      description:
        'Bulk meal preparation units including multi-burner gas ranges, steam cooking vessels, jumbo pressure cookers, and institutional rice boilers.',
      image: '/images/products/kitchen/kit-commercial-cooking.jpg',
      products: [
        'Commercial Gas Stoves',
        'Multi-Burner Cooking Ranges',
        'Commercial Pressure Cookers',
        'Steam Cooking Units',
        'Bulk Cooking Vessels',
        'Rice Boilers',
      ],
    },
    {
      name: 'Food Preparation Tools & Equipment',
      description:
        'High-efficiency prep tools including vegetable cutters, choppers, peelers, graters, chef knives, food-grade cutting boards, and dough kneaders.',
      image: '/images/products/kitchen/kit-food-prep.jpg',
      products: [
        'Vegetable Cutters',
        'Choppers',
        'Peelers',
        'Graters',
        'Knives',
        'Cutting Boards',
        'Dough Kneaders',
        'Mixers',
        'Food Processors',
      ],
    },
    {
      name: 'Kitchen Storage & Organisation Products',
      description:
        'Hygienic dry-ration and pantry storage including airtight containers, ingredient bins, spice racks, stainless steel shelves, and lidded grain bins.',
      image: '/images/products/kitchen/kit-storage-org.jpg',
      products: [
        'Storage Containers',
        'Airtight Containers',
        'Ingredient Bins',
        'Spice Racks',
        'Kitchen Shelves',
        'Storage Racks',
        'Grain Storage Bins',
        'Containers with Lids',
      ],
    },
    {
      name: 'Serving & Dining Accessories',
      description:
        'Canteen and mess serviceware including serving trays, bowls, insulated food carriers, water jugs, bottles, dinner sets, and bussing trolleys.',
      image: '/images/products/kitchen/kit-serving-dining.jpg',
      products: [
        'Serving Trays',
        'Serving Bowls',
        'Food Carriers',
        'Water Jugs',
        'Water Bottles',
        'Cutlery Sets',
        'Dinner Sets',
        'Serving Trolleys',
      ],
    },
    {
      name: 'Kitchen Appliances & Electrical Equipment',
      description:
        'Commercial and institutional countertop appliances including heavy-duty mixer grinders, wet grinders, induction cooktops, kettles, and steamers.',
      image: '/images/products/kitchen/kit-appliances.jpg',
      products: [
        'Mixer Grinders',
        'Wet Grinders',
        'Induction Cooktops',
        'Electric Kettles',
        'Rice Cookers',
        'Microwave Ovens',
        'Electric Steamers',
        'Toasters',
      ],
    },
    {
      name: 'Commercial Food Processing Equipment',
      description:
        'Large-kitchen processing machines including dough mixers, vegetable slicers, potato peelers, flour mills, spice pulverisers, and meat mincers.',
      image: '/images/products/kitchen/kit-food-processing.jpg',
      products: [
        'Commercial Mixers',
        'Dough Mixers',
        'Vegetable Slicers',
        'Potato Peelers',
        'Wet Grinders',
        'Flour Mills',
        'Pulverisers',
        'Meat Mincers',
      ],
    },
    {
      name: 'Food Preservation & Refrigeration Equipment',
      description:
        'Temperature-controlled food preservation units including refrigerators, deep freezers, bottle coolers, hot cases, and insulated containers.',
      image: '/images/products/kitchen/kit-preservation-insulated.jpg',
      products: [
        'Refrigerators',
        'Deep Freezers',
        'Bottle Coolers',
        'Food Warmers',
        'Hot Cases',
        'Insulated Food Containers',
        'Food Storage Cabinets',
      ],
    },
    {
      name: 'Kitchen Cleaning & Hygiene Supplies',
      description:
        'Commercial kitchen sanitation supplies including dishwashing brushes, scrubbers, cleaning cloths, liquid detergents, hand wash dispensers, and sanitizers.',
      image: '/images/products/kitchen/kit-cleaning-hygiene.jpg',
      products: [
        'Dishwashing Brushes',
        'Scrubbers',
        'Cleaning Cloths',
        'Dishwashing Liquid',
        'Kitchen Cleaning Chemicals',
        'Hand Wash Dispensers',
        'Food-Safe Sanitizers',
      ],
    },
    {
      name: 'Kitchen Safety & Gas Accessories',
      description:
        'Commercial LPG safety fittings including high-pressure regulators, reinforced gas hoses, manifolds, fire blankets, extinguishers, and heat-resistant gloves.',
      image: '/images/products/kitchen/kit-safety-gas.jpg',
      products: [
        'LPG Gas Regulators',
        'Gas Hoses',
        'Commercial Burners',
        'Gas Manifolds',
        'Fire Extinguishers',
        'Fire Blankets',
        'Heat-Resistant Gloves',
        'Kitchen Safety Equipment',
      ],
    },
    {
      name: 'Crockery, Glassware & Tableware',
      description:
        'Institutional and executive dining crockery including ceramic plates, porcelain dinner sets, cups and saucers, melamine ware, serving dishes, and cutlery.',
      image: '/images/products/kitchen/kit-crockery-tableware.jpg',
      products: [
        'Ceramic Plates',
        'Porcelain Dinner Sets',
        'Cups',
        'Saucers',
        'Mugs',
        'Glasses',
        'Melamine Dinnerware',
        'Serving Dishes',
        'Cutlery',
      ],
    },
  ]
);

// ============================================================================
// SECTOR 09: UNIFORM SOLUTIONS (8 Subcategories)
// ============================================================================
const uniformSolutionsSubcategories = buildSubcategories(
  'uniform-solutions',
  'Uniform Solutions',
  '/images/boards/uniform-solutions.jpg',
  [
    {
      name: 'School, College & Institutional Uniforms',
      description:
        'Bulk stitched school and college uniforms including shirts, trousers, skirts, tunics, blazers, winter sweaters, ties, belts, and institutional T-shirts.',
      image: '/images/products/uniforms/uni-school.jpg',
      products: [
        'School Shirts',
        'Trousers',
        'Skirts',
        'Tunics',
        'Shorts',
        'Blazers',
        'Sweaters',
        'Ties',
        'Belts',
        'College Uniforms',
        'Institutional T-Shirts',
      ],
    },
    {
      name: 'Corporate, Office & Government Uniforms',
      description:
        'Tailored formal attire and departmental uniforms for corporate offices, public sector undertakings, police, traffic personnel, and field staff.',
      image: '/images/products/uniforms/uni-corporate.jpg',
      products: [
        'Formal Shirts',
        'Trousers',
        'Blazers',
        'Waistcoats',
        'Corporate T-Shirts',
        'Office Staff Uniforms',
        'Police Uniforms',
        'Traffic Police Uniforms',
        'Departmental Uniforms',
      ],
    },
    {
      name: 'Healthcare & Medical Uniforms',
      description:
        'Breathable hospital workwear including doctor lab coats, nursing uniforms, OT scrub suits, medical tunics, surgical caps, and patient attendant apparel.',
      image: '/images/products/uniforms/uni-medical.jpg',
      products: [
        'Doctor Coats',
        'Nurse Uniforms',
        'Scrub Suits',
        'Medical Tunics',
        'Surgical Caps',
        'Hospital Staff Uniforms',
        'Patient Attendant Uniforms',
      ],
    },
    {
      name: 'Industrial, Factory & Workwear Uniforms',
      description:
        'Heavy-duty industrial coveralls, boiler suits, factory shirts and trousers, high-visibility reflective jackets, protective aprons, and utility workwear.',
      image: '/images/products/uniforms/uni-industrial.jpg',
      products: [
        'Industrial Coveralls',
        'Boiler Suits',
        'Work Shirts',
        'Work Trousers',
        'Factory Uniforms',
        'Reflective Jackets',
        'Protective Aprons',
      ],
    },
    {
      name: 'Security, Defence & Safety Uniforms',
      description:
        'Turnout-ready security guard uniforms, ceremonial attire, defence apparel, high-visibility vests, flame-resistant gear, and weatherproof raincoats.',
      image: '/images/products/uniforms/uni-security.jpg',
      products: [
        'Security Guard Uniforms',
        'Security Jackets',
        'Defence Uniforms',
        'Ceremonial Uniforms',
        'High-Visibility Vests',
        'Flame-Resistant Clothing',
        'Chemical-Resistant Suits',
        'Raincoats',
      ],
    },
    {
      name: 'Hotel, Hospitality & Catering Uniforms',
      description:
        'Refined culinary and service apparel including double-breasted chef coats, trousers, chef caps, catering aprons, waiter uniforms, and housekeeping wear.',
      image: '/images/products/uniforms/uni-hospitality.jpg',
      products: [
        'Chef Coats',
        'Chef Trousers',
        'Chef Caps',
        'Aprons',
        'Waiter Uniforms',
        'Housekeeping Uniforms',
        'Hotel Staff Uniforms',
      ],
    },
    {
      name: 'Sportswear & Physical Education Uniforms',
      description:
        'Moisture-wicking athletic apparel including team jerseys, school tracksuits, sports shorts, house T-shirts, socks, and training bibs.',
      image: '/images/products/uniforms/uni-sports.jpg',
      products: [
        'Sports Jerseys',
        'Tracksuits',
        'Sports Shorts',
        'T-Shirts',
        'Sports Socks',
        'Team Kits',
        'House T-Shirts',
        'Sports Bibs',
      ],
    },
    {
      name: 'Uniform Accessories, Footwear & Customisation',
      description:
        'Complete uniform finishing including school, formal, safety, and sports footwear, belts, caps, badges, name tags, uniform fabrics, embroidery, and custom stitching.',
      image: '/images/products/uniforms/uni-accessories.jpg',
      products: [
        'School Shoes',
        'Formal Shoes',
        'Safety Shoes',
        'Sports Shoes',
        'Belts',
        'Ties',
        'Caps',
        'Badges',
        'Name Tags',
        'Epaulettes',
        'Uniform Fabrics',
        'Embroidery',
        'Logo Printing',
        'Custom Stitching',
      ],
    },
  ]
);

export const SECTORS_PART_2: Sector[] = [
  {
    order: 5,
    slug: 'sports-physical-education',
    name: 'Sports & Physical Education',
    shortName: 'Sports & Physical Education',
    tagline: 'Outdoor, Indoor, Athletics, Gymnasium & Indigenous Sports Gear',
    description:
      'Comprehensive sports infrastructure and equipment supply for schools, universities, stadiums, and youth sports departments across cricket, football, athletics, fitness gyms, aquatics, and indoor games.',
    heroImage: '/src/assets/images/sector_sports_1796186968623.jpg',
    boardImage: '/images/boards/sports-items.jpg',
    subcategories: sportsSubcategories,
  },
  {
    order: 6,
    slug: 'hotel-hospitality',
    name: 'Hotel & Hospitality Supplies',
    shortName: 'Hotel & Hospitality',
    tagline: 'Commercial Kitchens, Guest Amenities, Linen, Banquet & Housekeeping',
    description:
      'End-to-end commercial hospitality supplies tailored for hotels, circuit houses, guesthouses, and catering venues—strictly organized across kitchen equipment, room linen, banquet dining, laundry, and guest appliances.',
    heroImage: '/src/assets/images/sector_hospitality_1796186969931.jpg',
    boardImage: '/images/boards/hotel-hospitality.jpg',
    subcategories: hospitalitySubcategories,
  },
  {
    order: 7,
    slug: 'it-electrical-solar',
    name: 'IT, Electrical & Solar Solutions',
    shortName: 'IT, Electrical & Solar',
    tagline: 'Smart Classrooms, Computing, Networking, Switchgear & Solar Plants',
    description:
      'Integrated technology, power infrastructure, and renewable energy supply covering desktop computers, interactive smart classrooms, servers, electrical switchgear, LED illumination, UPS backup, and turnkey solar systems.',
    heroImage: '/src/assets/images/sector_it_solar_1796186970267.jpg',
    boardImage: '/images/boards/infrastructure-it-solar.jpg',
    subcategories: itElectricalSolarSubcategories,
  },
  {
    order: 8,
    slug: 'kitchen-utensils',
    name: 'Kitchen & Utensils',
    shortName: 'Kitchen & Utensils',
    tagline: 'Institutional Utensils, Bulk Cookware, Mess Dining & Kitchen Appliances',
    description:
      'Durable stainless steel utensils, bulk cooking vessels, hostel dining thalis, commercial food processors, pantry storage, kitchen hygiene supplies, and LPG safety fittings for schools, hostels, and canteens.',
    heroImage: '/src/assets/images/sector_kitchen_1796186972036.jpg',
    boardImage: '/images/boards/kitchen-utensils.jpg',
    subcategories: kitchenUtensilsSubcategories,
  },
  {
    order: 9,
    slug: 'uniform-solutions',
    name: 'Uniform Solutions',
    shortName: 'Uniform Solutions',
    tagline: 'NSIC-Enlisted School, Corporate, Medical, Industrial & Security Apparel',
    description:
      'High-volume institutional garment manufacturing and uniform customization backed by NSIC enlistment—serving schools, government departments, hospitals, factories, security agencies, hotels, and athletic teams.',
    heroImage: '/src/assets/images/sector_uniforms_1796186972695.jpg',
    boardImage: '/images/boards/uniform-solutions.jpg',
    subcategories: uniformSolutionsSubcategories,
  },
];
