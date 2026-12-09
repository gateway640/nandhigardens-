export interface PlantSpecies {
  id: string;
  slug: string;
  name: string;
  commonAliases: string[];
  botanicalName: string;
  family: string;
  category: string;
  categoryLabel: string;
  tagline: string;
  description: string;
  careInstructions: string;
  plantingSpacing: string;
  heightRange: string;
  bagSizes: string[];
  wholesalePriceMin: number;
  wholesalePriceMax: number;
  retailPriceMin: number;
  moq: number;
  retailAvailable: boolean;
  sunlight: "Full Sun" | "Partial Shade" | "Indoor Low-Light";
  waterNeed: string;
  growthRate: "Fast" | "Moderate" | "Slow-Steady";
  climateZones: string[];
  primaryUse: string;
  truckCapacityPer17ft: number;
  featured: boolean;
  inStock: boolean;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
}

export const plantSpeciesList: PlantSpecies[] = [
  // 1. Avenue Shade Trees
  {
    id: "peltophorum-pterocarpum",
    slug: "peltophorum-copperpod-avenue-tree",
    name: "Peltophorum (Copperpod / Yellow Gulmohar)",
    commonAliases: ["Yellow Flame Tree", "Copperpod", "Ivalvagai"],
    botanicalName: "Peltophorum pterocarpum",
    family: "Fabaceae",
    category: "avenue-shade-trees",
    categoryLabel: "Avenue Shade Trees",
    tagline:
      "Broad umbrella canopy avenue tree with golden summer blooms & high NHAI durability",
    description:
      "A premier fast-establishing roadside and boulevard shade tree prized by landscape architects and highway authorities for its dense, spreading umbrella crown and brilliant yellow blossom panicles. Cultivated in fertile alluvial beds with strong tap-and-feeder root balance.",
    careInstructions:
      "Plant in 2x2x2 ft pits enriched with farmyard manure and neem cake. Water weekly during the first two summers; practically self-sustaining once rooted.",
    plantingSpacing: "25 ft – 30 ft center-to-center along avenues",
    heightRange: "8 ft to 15 ft",
    bagSizes: ['12" heavy bag', '16" nursery bag', '21" root-ball container'],
    wholesalePriceMin: 85,
    wholesalePriceMax: 390,
    retailPriceMin: 280,
    moq: 100,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low – Moderate",
    growthRate: "Fast",
    climateZones: ["Tropical", "Sub-Tropical", "Semi-Arid", "Coastal"],
    primaryUse:
      "NHAI Highway Green Belts, Industrial Boulevards, Township Avenues",
    truckCapacityPer17ft: 400,
    featured: true,
    inStock: true,
    image: "/images/avenue-shade-trees-palms-wholesale.jpg",
    imageAlt:
      "Peltophorum pterocarpum Copperpod avenue shade tree wholesale saplings at Nandi Nursery",
    metaTitle:
      "Peltophorum Pterocarpum (Copperpod) Bulk Avenue Tree Supplier | Nandi Nursery",
    metaDesc:
      "Buy wholesale Peltophorum pterocarpum (Yellow Gulmohar / Copperpod) 8ft–15ft avenue trees directly from Nandi Nursery & Gardens. High survival rate & pan-India delivery.",
    keywords: [
      "peltophorum pterocarpum wholesale",
      "copperpod avenue tree price",
      "yellow gulmohar bulk saplings",
      "highway shade tree supplier",
    ],
  },
  {
    id: "azadirachta-indica",
    slug: "indian-neem-azadirachta-indica",
    name: "Indian Neem Tree (Veppam / Nimba)",
    commonAliases: ["Neem", "Veppam", "Margosa Tree"],
    botanicalName: "Azadirachta indica",
    family: "Meliaceae",
    category: "avenue-shade-trees",
    categoryLabel: "Avenue Shade Trees",
    tagline:
      "Hardy evergreen native oxygen powerhouse with natural pest-repellent canopy",
    description:
      "Vigorous native evergreen tree recognized across India for year-round cooling shade, air purification, and drought resilience. Deep vertical rooting prevents footpath heave, making it ideal for smart cities, campuses, schools, and rural estates.",
    careInstructions:
      "Thrives in stony, dry, or neutral soils with minimal watering after month 4. Avoid waterlogged clay basins during monsoon.",
    plantingSpacing: "20 ft – 25 ft spacing for avenues & boundary shelterbelts",
    heightRange: "5 ft to 16 ft",
    bagSizes: ['8" poly-bag', '12" nursery bag', '18" root trainer'],
    wholesalePriceMin: 55,
    wholesalePriceMax: 320,
    retailPriceMin: 180,
    moq: 150,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low (Drought Hardy)",
    growthRate: "Fast",
    climateZones: ["All-India", "Arid", "Tropical", "Coastal"],
    primaryUse:
      "Smart City Roadside Greening, CSR Afforestation, Farm Estates & Campuses",
    truckCapacityPer17ft: 500,
    featured: true,
    inStock: true,
    image: "/images/avenue-shade-trees-palms-wholesale.jpg",
    imageAlt:
      "Azadirachta indica Indian Neem tree saplings in bulk nursery grow bags",
    metaTitle:
      "Indian Neem Tree (Azadirachta indica) Bulk Saplings Supplier | Nandi Nursery",
    metaDesc:
      "Order field-hardened Azadirachta indica (Neem) saplings 5ft–16ft wholesale and retail from Nandi Nursery & Gardens. Ideal for highway greening, campuses & farmhouses.",
    keywords: [
      "neem tree saplings bulk price",
      "azadirachta indica wholesale supplier",
      "indian neem nursery india",
    ],
  },
  {
    id: "terminalia-mantaly",
    slug: "terminalia-mantaly-madagascar-almond",
    name: "Terminalia Mantaly (Madagascar Almond)",
    commonAliases: ["Umbrella Tree", "Pagoda Tree", "Step Tree"],
    botanicalName: "Terminalia mantaly",
    family: "Combretaceae",
    category: "avenue-shade-trees",
    categoryLabel: "Avenue Shade Trees",
    tagline:
      "Architectural tiered pagoda branching ideal for luxury villas & corporate plazas",
    description:
      "Sculptural specimen tree prized for its unmistakable horizontal layered branches and delicate bright-green foliage canopy. Creates instant resort-grade architectural shade over driveways, gated community walkways, and commercial courts.",
    careInstructions:
      "Water twice weekly during establishment; gentle basal stake support during the first year ensures a razor-straight vertical leader trunk.",
    plantingSpacing: "15 ft – 20 ft in architectural rows",
    heightRange: "6 ft to 14 ft",
    bagSizes: ['12" nursery bag', '16" heavy bag', '21" specimen bag'],
    wholesalePriceMin: 140,
    wholesalePriceMax: 750,
    retailPriceMin: 450,
    moq: 50,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Moderate",
    climateZones: ["Tropical", "Sub-Tropical", "Coastal"],
    primaryUse:
      "Luxury Gated Communities, IT Tech Park Plazas, Villa Driveways",
    truckCapacityPer17ft: 320,
    featured: true,
    inStock: true,
    image: "/images/nandi-nursery-panoramic-grounds.jpg",
    imageAlt:
      "Terminalia mantaly architectural pagoda-tiered specimen trees grown at Nandi Nursery",
    metaTitle:
      "Terminalia Mantaly Wholesale Supplier | Madagascar Almond Tree India",
    metaDesc:
      "Buy straight-trunk Terminalia mantaly (Madagascar Almond) 6ft–14ft specimen trees from Nandi Nursery & Gardens. Direct grower rates for villas & tech parks.",
    keywords: [
      "terminalia mantaly price india",
      "madagascar almond wholesale nursery",
      "umbrella shade tree supplier",
    ],
  },
  {
    id: "tabebuia-rosea",
    slug: "tabebuia-rosea-pink-trumpet-tree",
    name: "Tabebuia Rosea (Pink Trumpet / Bengaluru Blossom)",
    commonAliases: ["Pink Poui", "Rosy Trumpet Tree", "Spring Blossom Tree"],
    botanicalName: "Tabebuia rosea",
    family: "Bignoniaceae",
    category: "avenue-shade-trees",
    categoryLabel: "Avenue Shade Trees",
    tagline:
      "Iconic spring-blooming avenue tree bursting with dense pink floral canopies",
    description:
      "Famous for turning avenues into cherry-blossom-like spectacles every spring. Tabebuia rosea establishes cleanly with non-aggressive roots near paved footpaths and park lawns, beloved across Bengaluru, Hyderabad, Pune, and villa projects.",
    careInstructions:
      "Prefers full direct sun and well-drained soil. Reduced winter watering naturally triggers a richer spring floral flush.",
    plantingSpacing: "18 ft – 25 ft for boulevard displays",
    heightRange: "7 ft to 14 ft",
    bagSizes: ['12" heavy bag', '16" nursery bag', '21" burlap root-ball'],
    wholesalePriceMin: 125,
    wholesalePriceMax: 620,
    retailPriceMin: 390,
    moq: 75,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["Tropical", "Moderate Plateau", "Sub-Tropical"],
    primaryUse:
      "Urban Boulevards, Botanical Parks, Luxury Villa Avenues & Clubhouses",
    truckCapacityPer17ft: 360,
    featured: true,
    inStock: true,
    image: "/images/tabebuia-neem-avenue-boulevard.jpg",
    imageAlt:
      "Tabebuia rosea Pink Trumpet avenue flowering trees at Nandi Nursery and Gardens",
    metaTitle:
      "Tabebuia Rosea (Pink Trumpet) Wholesale Tree Supplier | Nandi Nursery",
    metaDesc:
      "Procure vibrant Tabebuia rosea (Pink Poui) flowering avenue trees 7ft–14ft from Nandi Nursery & Gardens. Wholesale bulk & single villa specimens.",
    keywords: [
      "tabebuia rosea tree wholesale",
      "pink trumpet tree nursery india",
      "bangalore blossom tree supplier",
    ],
  },
  {
    id: "pongamia-pinnata",
    slug: "pongamia-pinnata-karanj-beech",
    name: "Pongamia Pinnata (Karanj / Pungai)",
    commonAliases: ["Indian Beech", "Pungai", "Karanj"],
    botanicalName: "Pongamia pinnata (Millettia pinnata)",
    family: "Fabaceae",
    category: "avenue-shade-trees",
    categoryLabel: "Avenue Shade Trees",
    tagline:
      "Salt, wind & pollution resistant native canopy tree for highways & coastal zones",
    description:
      "Dense evergreen rounded-crown tree featuring glossy compound leaves and fragrant lavender-pink blossoms. Virtually immune to waterlogging, alkaline soils, and heavy highway exhaust—making it a top NHAI/CPWD favorite.",
    careInstructions:
      "Tough native performer requiring minimal fertilizer once established. Tolerates temporary monsoon flooding as well as dry spells.",
    plantingSpacing: "20 ft – 25 ft along expressways and coastal corridors",
    heightRange: "6 ft to 14 ft",
    bagSizes: ['10" nursery bag', '14" heavy bag', '18" container'],
    wholesalePriceMin: 65,
    wholesalePriceMax: 340,
    retailPriceMin: 210,
    moq: 100,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low",
    growthRate: "Moderate",
    climateZones: ["Coastal", "Tropical", "Semi-Arid"],
    primaryUse:
      "NHAI Highways, Coastal Promenades, Industrial & Refinery Green Belts",
    truckCapacityPer17ft: 450,
    featured: false,
    inStock: true,
    image: "/images/avenue-shade-trees-palms-wholesale.jpg",
    imageAlt:
      "Pongamia pinnata Karanj hardy avenue trees cultivated at Nandi Nursery",
    metaTitle:
      "Pongamia Pinnata (Karanj) Bulk Avenue Trees Supplier | Nandi Nursery",
    metaDesc:
      "Buy Pongamia pinnata (Karanj / Indian Beech) bulk saplings for NHAI highways and coastal landscapes from Nandi Nursery & Gardens.",
    keywords: [
      "pongamia pinnata saplings bulk",
      "karanj tree wholesale supplier",
      "pungai tree nursery",
    ],
  },

  // 2. Tropical Palms
  {
    id: "roystonea-regia",
    slug: "roystonea-regia-royal-palm",
    name: "Cuban Royal Palm (Roystonea Regia)",
    commonAliases: ["Royal Palm", "Bottle Avenue Palm", "Imperial Palm"],
    botanicalName: "Roystonea regia",
    family: "Arecaceae",
    category: "tropical-palms",
    categoryLabel: "Tropical Palms",
    tagline:
      "Stately smooth gray trunk and emerald crownshaft for grand avenues & resort gates",
    description:
      "The undisputed monarch of architectural avenue palms. Features a symmetrical swollen gray trunk topped by a sleek green crownshaft and graceful feathery fronds that withstand cyclone-grade coastal winds.",
    careInstructions:
      "Plant with intact wrapped root-ball in rich sandy loam; maintain deep soaking 3x weekly for the first 45 days until new central spear leaf emerges.",
    plantingSpacing: "12 ft – 18 ft rhythmic boulevard spacing",
    heightRange: "8 ft to 22 ft (total height)",
    bagSizes: ['18" root bag', '24" hessian burlap root-ball'],
    wholesalePriceMin: 650,
    wholesalePriceMax: 3200,
    retailPriceMin: 1450,
    moq: 20,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Moderate",
    climateZones: ["Tropical", "Coastal", "Sub-Tropical"],
    primaryUse:
      "Luxury Resort Approaches, Villa Main Boulevards, Golf Clubs & Gateways",
    truckCapacityPer17ft: 70,
    featured: true,
    inStock: true,
    image: "/images/real/kadiam-royal-palm-avenue-stock.jpg",
    imageAlt:
      "Tall bagged Cuban Royal Palm Roystonea regia specimens lined along Kadiam nursery lane",
    metaTitle:
      "Cuban Royal Palm (Roystonea regia) Wholesale & Specimen Supplier | Nandi Nursery",
    metaDesc:
      "Buy tall mature Cuban Royal Palms (Roystonea regia) 8ft–22ft from Nandi Nursery & Gardens. Root-balled architectural palms for resorts, villas & driveways.",
    keywords: [
      "royal palm tree price india",
      "roystonea regia wholesale supplier",
      "avenue palm trees nursery",
    ],
  },
  {
    id: "wodyetia-bifurcata",
    slug: "foxtail-palm-wodyetia-bifurcata",
    name: "Foxtail Palm (Wodyetia Bifurcata)",
    commonAliases: ["Foxtail Palm", "Bushy Tail Palm"],
    botanicalName: "Wodyetia bifurcata",
    family: "Arecaceae",
    category: "tropical-palms",
    categoryLabel: "Tropical Palms",
    tagline:
      "Plumose brush-like fronds with self-cleaning trunk in single & twin-stem specs",
    description:
      "Clean, self-pruning architectural palm celebrated for lush cylindrical fronds resembling a fox's brush. Low litter and compact root zone make it ideal close to swimming pools, marble patios, and luxury residential lawns.",
    careInstructions:
      "Feed quarterly with magnesium and micro-nutrient palm fertilizer to keep fronds deeply emerald; ensure fast drainage.",
    plantingSpacing: "10 ft – 14 ft poolside or entrance clusters",
    heightRange: "6 ft to 16 ft",
    bagSizes: ['16" heavy bag', '21" nursery bag', '24" burlap ball'],
    wholesalePriceMin: 550,
    wholesalePriceMax: 2400,
    retailPriceMin: 1200,
    moq: 25,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low – Moderate",
    growthRate: "Moderate",
    climateZones: ["Tropical", "Sub-Tropical", "Coastal"],
    primaryUse:
      "Poolside Decks, Villa Courtyards, Resort Lawns & Commercial Forecourts",
    truckCapacityPer17ft: 85,
    featured: true,
    inStock: true,
    image: "/images/real/kadiam-palm-truck-loading-crew.jpg",
    imageAlt:
      "Ringed Foxtail and Royal Palms being loaded onto container truck at Nandi Nursery Kadiam",
    metaTitle:
      "Foxtail Palm (Wodyetia bifurcata) Bulk & Garden Supplier | Nandi Nursery",
    metaDesc:
      "Shop healthy Foxtail Palms (Wodyetia bifurcata) single and multi-stem specimens at Nandi Nursery & Gardens. Farm-gate wholesale & residential delivery.",
    keywords: [
      "foxtail palm wholesale india",
      "wodyetia bifurcata nursery price",
      "poolside palm tree garden",
    ],
  },
  {
    id: "bismarckia-nobilis",
    slug: "silver-bismarckia-nobilis-palm",
    name: "Silver Bismarck Palm (Bismarckia Nobilis)",
    commonAliases: ["Bismarck Palm", "Silver Fan Palm"],
    botanicalName: "Bismarckia nobilis",
    family: "Arecaceae",
    category: "tropical-palms",
    categoryLabel: "Tropical Palms",
    tagline:
      "Sculptural metallic-blue fan fronds creating instant centerpiece focal drama",
    description:
      "One of the most coveted architectural palms in luxury landscape architecture. Massive powder-blue silvery fan fronds create unmistakable geometric contrast against dark basalt walls and green Korean velvet lawns.",
    careInstructions:
      "Provide generous sun and a large uncrowded root pit (minimum 3x3 ft) with gritty drainage; handle root ball gently during planting.",
    plantingSpacing: "18 ft – 25 ft focal centerpiece spacing",
    heightRange: "5 ft to 12 ft",
    bagSizes: ['21" heavy container', '24" reinforced root-ball'],
    wholesalePriceMin: 1400,
    wholesalePriceMax: 6500,
    retailPriceMin: 2800,
    moq: 10,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low",
    growthRate: "Slow-Steady",
    climateZones: ["Tropical", "Semi-Arid", "Coastal"],
    primaryUse:
      "Boutique Resort Focal Courts, Luxury Villa Centerpieces, Museum Plazas",
    truckCapacityPer17ft: 40,
    featured: false,
    inStock: true,
    image: "/images/luxury-garden-design-landscaping.jpg",
    imageAlt:
      "Silver Bismarckia nobilis architectural fan palm specimen at Nandi Nursery",
    metaTitle:
      "Silver Bismarck Palm (Bismarckia nobilis) Supplier | Nandi Nursery",
    metaDesc:
      "Acquire architectural Silver Bismarckia nobilis palms for luxury villa lawns & resorts directly from Nandi Nursery & Gardens.",
    keywords: [
      "bismarckia nobilis silver palm price",
      "silver fan palm landscape supplier",
    ],
  },
  {
    id: "dypsis-lutescens",
    slug: "areca-palm-dypsis-lutescens",
    name: "Areca Palm (Golden Cane Clumping Palm)",
    commonAliases: ["Butterfly Palm", "Yellow Palm", "Areca"],
    botanicalName: "Dypsis lutescens",
    family: "Arecaceae",
    category: "tropical-palms",
    categoryLabel: "Tropical Palms",
    tagline:
      "Multi-cane golden-stemmed screening & NASA-recognized indoor air purifier",
    description:
      "Dual-purpose superstar thriving outdoors as a soft privacy screen and indoors in bright foyers. Grown in dense multi-shoot clumps (5–12 canes per pot) for immediate lush fullness.",
    careInstructions:
      "Keep soil lightly moist indoors; mist foliage occasionally in dry AC spaces. Outdoors, partial-to-full sun yields rich golden stems.",
    plantingSpacing: "3 ft – 4 ft for continuous courtyard hedges",
    heightRange: "3 ft to 8 ft",
    bagSizes: ['10" nursery bag', '14" pot', '18" cluster bag'],
    wholesalePriceMin: 85,
    wholesalePriceMax: 420,
    retailPriceMin: 220,
    moq: 100,
    retailAvailable: true,
    sunlight: "Partial Shade",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["All-India Indoor", "Tropical Outdoor"],
    primaryUse:
      "Living Room Corners, Office Lobbies, Villa Boundary Screening",
    truckCapacityPer17ft: 450,
    featured: true,
    inStock: true,
    image: "/images/real/kadiam-areca-palm-bulk-bags.jpg",
    imageAlt:
      "Lush multi-cane Areca Palm Dypsis lutescens in wholesale grow bags at Nandi Nursery Kadiam",
    metaTitle:
      "Areca Palm (Dypsis lutescens) Wholesale & Home Indoor Supplier | Nandi Nursery",
    metaDesc:
      "Buy lush multi-cane Areca Palms for indoor air purification & outdoor boundary screens from Nandi Nursery & Gardens.",
    keywords: [
      "areca palm wholesale price",
      "dypsis lutescens indoor palm",
      "areca palm bulk nursery",
    ],
  },

  // 3. Grafted Fruit Plants
  {
    id: "thai-all-time-mango",
    slug: "all-time-thai-mango-grafted-plant",
    name: "All-Time Thai Mango Graft (Baramasi)",
    commonAliases: ["Baramasi Mango", "Thai Katimon Mango", "3-Season Mango"],
    botanicalName: "Mangifera indica 'All Time Thai'",
    family: "Anacardiaceae",
    category: "grafted-fruit-plants",
    categoryLabel: "Grafted Fruit Plants",
    tagline:
      "Dwarf-habit multi-season flowering mango grafted for orchards & terrace drums",
    description:
      "True-to-type veneer-grafted mango prized by commercial orchard growers and home gardeners alike. Produces sweet, low-fiber golden-blushed mangoes multiple times a year on compact, manageable canopies.",
    careInstructions:
      "Ensure 6+ hours direct sunlight, well-drained soil, and balanced organic potash before flowering flushes. Suitable for 20-inch terrace planters or 10x10 ft high-density orchard grids.",
    plantingSpacing: "10 ft x 10 ft high-density orchard / 16 ft backyard",
    heightRange: "2.5 ft to 5 ft (grafted sapling)",
    bagSizes: ['8" orchard bag', '12" fruiting bag', '16" big specimen'],
    wholesalePriceMin: 75,
    wholesalePriceMax: 290,
    retailPriceMin: 240,
    moq: 100,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["Tropical", "Sub-Tropical", "All-India Plains"],
    primaryUse:
      "High-Density Revenue Orchards, Farmhouse Gardens, Terrace Fruit Containers",
    truckCapacityPer17ft: 850,
    featured: true,
    inStock: true,
    image: "/images/real/kadiam-grafted-mango-fruiting-saplings.jpg",
    imageAlt:
      "Grafted mango saplings actively bearing mangoes in nursery polybags at Nandi Nursery Kadiam",
    metaTitle:
      "Thai All-Time Mango Grafted Plants Wholesale & Home Garden | Nandi Nursery",
    metaDesc:
      "Order authentic Thai All-Time / Katimon Mango grafted saplings from Nandi Nursery & Gardens. Early fruiting varieties for high-density orchards & terrace pots.",
    keywords: [
      "thai all time mango plant price",
      "katimon mango grafted saplings",
      "high density mango nursery india",
    ],
  },
  {
    id: "taiwan-pink-guava",
    slug: "taiwan-pink-guava-grafted-plant",
    name: "Taiwan Pink Guava (VNR / Thai Pink Graft)",
    commonAliases: ["Red Guava", "Taiwan Amrud", "Pink Koyya"],
    botanicalName: "Psidium guajava 'Taiwan Pink'",
    family: "Myrtaceae",
    category: "grafted-fruit-plants",
    categoryLabel: "Grafted Fruit Plants",
    tagline:
      "Heavy-yielding crisp ruby-fleshed guava grafts fruiting within 9–12 months",
    description:
      "High-margin air-layered and grafted guava variety producing aromatic salmon-pink flesh with minimal soft seeds and high Brix sweetness. Exceptional ROI for commercial orchards and ultra-rewarding for family backyards.",
    careInstructions:
      "Light tip-pruning after each harvest encourages dense fruiting shoots. Thrives in full sun with drip irrigation and vermicompost top-dressing.",
    plantingSpacing: "8 ft x 10 ft ultra-high-density orchard spacing",
    heightRange: "2 ft to 4 ft",
    bagSizes: ['7" poly-bag', '10" nursery bag'],
    wholesalePriceMin: 48,
    wholesalePriceMax: 165,
    retailPriceMin: 160,
    moq: 150,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["All-India Plains", "Tropical", "Sub-Tropical"],
    primaryUse:
      "Commercial Fruit Farms, Agro-Tourism Orchards, Backyard Kitchen Gardens",
    truckCapacityPer17ft: 1100,
    featured: true,
    inStock: true,
    image: "/images/grafted-fruit-saplings-mango-guava.jpg",
    imageAlt:
      "Taiwan Pink Guava grafted saplings bearing young fruit in poly-bags at Nandi Nursery",
    metaTitle:
      "Taiwan Pink Guava Grafted Saplings Bulk & Home Orchard | Nandi Nursery",
    metaDesc:
      "Buy genuine Taiwan Pink Guava grafts fruiting in 12 months from Nandi Nursery & Gardens. Wholesale orchard pricing & single terrace fruit plants.",
    keywords: [
      "taiwan pink guava plant bulk",
      "pink guava grafted nursery price",
      "high density guava farming saplings",
    ],
  },
  {
    id: "seedless-kagzi-lime",
    slug: "seedless-kagzi-lime-citrus-plant",
    name: "Seedless Kagzi Lime (Balaji / Thai Lemon)",
    commonAliases: ["Kagzi Nimbu", "Elumichai", "All-Season Lime"],
    botanicalName: "Citrus aurantifolia 'Kagzi'",
    family: "Rutaceae",
    category: "grafted-fruit-plants",
    categoryLabel: "Grafted Fruit Plants",
    tagline:
      "Thin-skinned juicy seedless lemon grafts with continuous 3-flush fruiting",
    description:
      "Clonal air-layered Kagzi lime selected for disease resistance, thin glossy rind, high juice yield, and reliable year-round bearing in both commercial groves and sunny kitchen terraces.",
    careInstructions:
      "Needs crisp drainage—never let roots stand in stagnant water. Monthly micronutrients (zinc, boron, magnesium) preserve deep leaf greenness.",
    plantingSpacing: "12 ft x 12 ft commercial / 18-inch container on terraces",
    heightRange: "2 ft to 3.5 ft",
    bagSizes: ['7" poly-bag', '12" nursery bag'],
    wholesalePriceMin: 45,
    wholesalePriceMax: 150,
    retailPriceMin: 150,
    moq: 150,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["All-India", "Semi-Arid", "Tropical"],
    primaryUse:
      "Commercial Citrus Groves, Kitchen Gardens & Farmhouse Orchards",
    truckCapacityPer17ft: 1200,
    featured: false,
    inStock: true,
    image: "/images/grafted-fruit-saplings-mango-guava.jpg",
    imageAlt:
      "Seedless Kagzi Lime grafted citrus saplings cultivated at Nandi Nursery",
    metaTitle:
      "Seedless Kagzi Lime Grafted Saplings Wholesale & Retail | Nandi Nursery",
    metaDesc:
      "Order true-to-type Seedless Kagzi Lime (Balaji Lemon) saplings from Nandi Nursery & Gardens for commercial citrus farms and home terrace gardens.",
    keywords: [
      "seedless kagzi lime plants wholesale",
      "balaji lemon saplings price",
      "terrace lemon tree india",
    ],
  },

  // 4. Flowering Shrubs & Hedges
  {
    id: "bougainvillea-spectabilis",
    slug: "multi-graft-bougainvillea-shrubs",
    name: "Multi-Graft & Bush Bougainvillea (12+ Colors)",
    commonAliases: ["Paper Flower", "Kagithapoo", "Boganvel"],
    botanicalName: "Bougainvillea spectabilis",
    family: "Nyctaginaceae",
    category: "flowering-shrubs",
    categoryLabel: "Flowering Shrubs",
    tagline:
      "Drought-proof riot of magenta, golden yellow, crimson, salmon & white bracts",
    description:
      "India's toughest all-weather flowering powerhouse. Available both in mass highway-median bush poly-bags and sculptural multi-color grafted bonsai/standard standards for villa gates and sunny pergola arches.",
    careInstructions:
      "Loves blazing sun (6+ hours). Slightly withholding water after vegetative growth triggers intense, continuous colorful bract displays.",
    plantingSpacing: "2 ft – 3 ft for median hedges / 6 ft for trained arches",
    heightRange: "1.5 ft to 6 ft (bush & grafted standards)",
    bagSizes: ['6" median bag', '10" bush bag', '16" multi-graft specimen'],
    wholesalePriceMin: 28,
    wholesalePriceMax: 850,
    retailPriceMin: 110,
    moq: 500,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low (Drought Hardy)",
    growthRate: "Fast",
    climateZones: ["All-India", "Arid", "Coastal", "Urban Median"],
    primaryUse:
      "Highway Anti-Glare Medians, Compound Arches, Villa Pergolas & Terraces",
    truckCapacityPer17ft: 2200,
    featured: true,
    inStock: true,
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    imageAlt:
      "Colorful blooming Bougainvillea shrubs and grafted standards at Nandi Nursery",
    metaTitle:
      "Bougainvillea Bulk Supplier | Multi-Graft & Median Plants | Nandi Nursery",
    metaDesc:
      "Buy wholesale Bougainvillea bush bags and multi-color grafted bonsai specimens in 12+ colors from Nandi Nursery & Gardens.",
    keywords: [
      "bougainvillea bulk supplier india",
      "multi graft bougainvillea price",
      "highway median flowering shrubs",
    ],
  },
  {
    id: "ixora-coccinea-dwarf",
    slug: "dwarf-ixora-coccinea-flowering-shrub",
    name: "Dwarf Ixora (Red, Yellow, Pink & White)",
    commonAliases: ["Jungle Flame", "Thetti", "Rukmini"],
    botanicalName: "Ixora coccinea 'Compacta'",
    family: "Rubiaceae",
    category: "flowering-shrubs",
    categoryLabel: "Flowering Shrubs",
    tagline:
      "Dense evergreen flowering borders with pom-pom clusters virtually year-round",
    description:
      "Compact, rounded landscape shrub prized for neat low borders around pathways, villa lawns, and corporate campuses. Continuously produces bright scarlet, apricot, or golden floral corymbs without needing heavy pruning.",
    careInstructions:
      "Thrives in slightly acidic rich loam; occasional vermicompost keeps blooms abundant even through monsoon and early winter.",
    plantingSpacing: "1.5 ft center-to-center for seamless flowering borders",
    heightRange: "1 ft to 2.5 ft",
    bagSizes: ['6" poly-bag', '8" nursery bag', '10" bushy pot'],
    wholesalePriceMin: 22,
    wholesalePriceMax: 65,
    retailPriceMin: 85,
    moq: 500,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Moderate",
    climateZones: ["Tropical", "Coastal", "Sub-Tropical"],
    primaryUse:
      "Pathway Flowerbeds, Tech Park Lawns, Villa Borders & Balcony Planters",
    truckCapacityPer17ft: 2600,
    featured: true,
    inStock: true,
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    imageAlt:
      "Dwarf Ixora coccinea compact blooming border shrubs at Nandi Nursery",
    metaTitle:
      "Dwarf Ixora Coccinea Wholesale Border Shrubs | Nandi Nursery",
    metaDesc:
      "Shop compact Dwarf Ixora in red, yellow, pink, and orange directly from Nandi Nursery & Gardens for landscape borders and home flowerbeds.",
    keywords: [
      "dwarf ixora wholesale price",
      "ixora coccinea landscape border",
      "flowering hedge plants india",
    ],
  },
  {
    id: "tecoma-gaudichaudi",
    slug: "tecoma-stans-yellow-orange-bells",
    name: "Tecoma Stans / Gaudichaudi (Golden & Orange Bells)",
    commonAliases: ["Yellow Bells", "Swarna Ganneru", "Trumpetbush"],
    botanicalName: "Tecoma stans",
    family: "Bignoniaceae",
    category: "flowering-shrubs",
    categoryLabel: "Flowering Shrubs",
    tagline:
      "Fast-growing heat-loving highway median & boundary hedge bursting with bell blooms",
    description:
      "Lush, vigorous upright flowering shrub widely specified by municipal corporations and residential townships. Handles extreme highway heat, dust, and pruning into clean 4-to-7 ft floral screens.",
    careInstructions:
      "Very low fuss—prune lightly twice yearly to encourage dense lateral branches and nonstop bright yellow/orange trumpet clusters.",
    plantingSpacing: "2.5 ft – 3 ft for median or wall screening",
    heightRange: "2 ft to 5 ft",
    bagSizes: ['7" nursery bag', '10" heavy bag'],
    wholesalePriceMin: 24,
    wholesalePriceMax: 75,
    retailPriceMin: 95,
    moq: 500,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low",
    growthRate: "Fast",
    climateZones: ["All-India", "Arid", "Tropical"],
    primaryUse:
      "Highway Medians, Boundary Hedges, Butterfly Gardens & Institutional Parks",
    truckCapacityPer17ft: 2000,
    featured: false,
    inStock: true,
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    imageAlt:
      "Tecoma stans yellow trumpet flowering shrubs cultivated in bulk at Nandi Nursery",
    metaTitle:
      "Tecoma Stans / Gaudichaudi Bulk Shrubs Supplier | Nandi Nursery",
    metaDesc:
      "Order bulk Tecoma stans and orange Tecoma capensis flowering hedges from Nandi Nursery & Gardens at farm-gate wholesale rates.",
    keywords: [
      "tecoma stans wholesale price",
      "tecoma median plants supplier",
      "flowering boundary hedge india",
    ],
  },

  // 5. Lawn Grass Carpets & Turf
  {
    id: "korean-velvet-grass",
    slug: "korean-velvet-lawn-grass-carpet",
    name: "Korean Velvet Carpet Grass (Zoysia Japonica)",
    commonAliases: ["Korean Lawn", "Zoysia Carpet", "Velvet Grass"],
    botanicalName: "Zoysia japonica",
    family: "Poaceae",
    category: "lawn-grass-carpets",
    categoryLabel: "Lawn Grass & Turf",
    tagline:
      "Ultra-dense dark emerald cushioned carpet grass requiring 50% less mowing",
    description:
      "The gold standard for luxury bungalow lawns, boutique courtyards, and serene temple/garden retreats. Fine, springy emerald blades knit into an exceptionally thick weed-resistant sod mat cut fresh to order.",
    careInstructions:
      "Lay on leveled 3-inch sand-red-earth-compost bed, roll lightly for firm root-to-soil contact, and water generously daily for the first 12 days.",
    plantingSpacing: "Sold in interlocking 2 sq. ft. sod sheets / rolls (per sq. ft.)",
    heightRange: "1.5 inch manicured turf height",
    bagSizes: ["2x1 ft Fresh Cut Sod Roll", "Palletized 500 sq. ft. Bundle"],
    wholesalePriceMin: 18,
    wholesalePriceMax: 34,
    retailPriceMin: 38,
    moq: 1000,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Moderate",
    climateZones: ["Tropical", "Sub-Tropical", "Coastal", "Plateau"],
    primaryUse:
      "Luxury Villa Lawns, Boutique Courtyard Greens, Terrace Lawns & Resorts",
    truckCapacityPer17ft: 7500,
    featured: true,
    inStock: true,
    image: "/images/natural-lawn-grass-turf-rolls.jpg",
    imageAlt:
      "Freshly cut Korean Velvet Zoysia natural lawn grass carpet rolls on wooden pallets",
    metaTitle:
      "Korean Velvet Grass (Zoysia) Natural Lawn Carpet Supplier | Nandi Nursery",
    metaDesc:
      "Order fresh-cut Korean Velvet natural lawn grass carpets per sq. ft. from Nandi Nursery & Gardens. Ideal for villas, courtyards & terrace gardens.",
    keywords: [
      "korean velvet grass price per sq ft",
      "zoysia japonica lawn carpet supplier",
      "natural villa lawn grass india",
    ],
  },
  {
    id: "bermuda-419-turf",
    slug: "bermuda-419-tifway-sports-turf",
    name: "Bermuda 419 / Tifway Natural Sports Turf",
    commonAliases: ["Bermuda Turf", "Tifway 419", "Sports Lawn Grass"],
    botanicalName: "Cynodon dactylon 'Tifway 419'",
    family: "Poaceae",
    category: "lawn-grass-carpets",
    categoryLabel: "Lawn Grass & Turf",
    tagline:
      "High-traffic self-healing athletic & wedding lawn turf for rapid ground coverage",
    description:
      "Engineered hybrid sports turf featuring rapid lateral stolon recovery under heavy foot traffic, outdoor events, children's play areas, and commercial corporate campuses.",
    careInstructions:
      "Loves full direct sunlight (6+ hours). Mow every 10–14 days during monsoon/summer to encourage tight horizontal matting.",
    plantingSpacing: "Sold per sq. ft. fresh machine-cut turf rolls",
    heightRange: "1 inch – 2 inch turf carpet",
    bagSizes: ["Fresh Machine-Cut Sod Roll (per sq. ft.)"],
    wholesalePriceMin: 14,
    wholesalePriceMax: 26,
    retailPriceMin: 30,
    moq: 2000,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low – Moderate",
    growthRate: "Fast",
    climateZones: ["All-India", "Hot Semi-Arid", "Tropical"],
    primaryUse:
      "Sports Grounds, Tech Park Central Lawns, Wedding Lawns & Golf Fairways",
    truckCapacityPer17ft: 9000,
    featured: true,
    inStock: true,
    image: "/images/natural-lawn-grass-turf-rolls.jpg",
    imageAlt:
      "Bermuda 419 Tifway sports-grade natural lawn grass rolls harvested at Nandi Nursery",
    metaTitle:
      "Bermuda 419 Sports Turf & Bulk Natural Lawn Grass Supplier | Nandi Nursery",
    metaDesc:
      "Buy Bermuda 419 (Tifway) natural lawn grass sod rolls in bulk from Nandi Nursery & Gardens for parks, stadiums, tech parks & event lawns.",
    keywords: [
      "bermuda 419 grass wholesale price",
      "sports stadium lawn grass supplier india",
      "selection 1 bermuda turf rolls",
    ],
  },

  // 6. Indoor Biophilic Foliage
  {
    id: "ficus-lyrata-fiddle-leaf",
    slug: "ficus-lyrata-fiddle-leaf-fig-indoor",
    name: "Fiddle Leaf Fig (Ficus Lyrata — Bush & Tree Form)",
    commonAliases: ["Fiddle Leaf Fig", "Bambino Fig", "Lyrata"],
    botanicalName: "Ficus lyrata",
    family: "Moraceae",
    category: "indoor-office-foliage",
    categoryLabel: "Indoor Foliage",
    tagline:
      "Iconic violin-shaped architectural indoor tree for lobbies, living rooms & studios",
    description:
      "Architectural statement foliage grown in breathable cocopeat-perlite blends and shade-hardened for modern interior spaces. Available in compact tabletop Bambino forms as well as tall 4-to-7 ft multi-branch indoor trees.",
    careInstructions:
      "Place near bright filtered window or indoor atrium light. Water thoroughly only when top 2 inches of potting mix feel dry; wipe glossy leaves monthly.",
    plantingSpacing: "Indoor architectural container centerpiece",
    heightRange: "2.5 ft to 7 ft",
    bagSizes: ['10" indoor pot', '14" designer bag', '18" tree specimen'],
    wholesalePriceMin: 260,
    wholesalePriceMax: 1850,
    retailPriceMin: 550,
    moq: 30,
    retailAvailable: true,
    sunlight: "Indoor Low-Light",
    waterNeed: "Low – Moderate",
    growthRate: "Moderate",
    climateZones: ["Indoor Biophilic", "Shaded Patios"],
    primaryUse:
      "Corporate Lobbies, Boutique Cafes, Living Rooms & Interior Design Projects",
    truckCapacityPer17ft: 300,
    featured: true,
    inStock: true,
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    imageAlt:
      "Fiddle Leaf Fig Ficus lyrata architectural indoor plant specimens at Nandi Nursery",
    metaTitle:
      "Fiddle Leaf Fig (Ficus lyrata) Wholesale & Home Indoor Supplier | Nandi Nursery",
    metaDesc:
      "Shop shade-acclimatized Fiddle Leaf Fig (Ficus lyrata) in bush and tree forms from Nandi Nursery & Gardens for offices, cafes & modern homes.",
    keywords: [
      "fiddle leaf fig wholesale india",
      "ficus lyrata indoor tree price",
      "office lobby statement plants",
    ],
  },
  {
    id: "sansevieria-snake-plant",
    slug: "sansevieria-trifasciata-snake-plant",
    name: "Sansevieria Snake Plant (Laurentii & Moonshine)",
    commonAliases: ["Mother-in-Law's Tongue", "Snake Plant", "Dracaena"],
    botanicalName: "Dracaena trifasciata (Sansevieria)",
    family: "Asparagaceae",
    category: "indoor-office-foliage",
    categoryLabel: "Indoor Foliage",
    tagline:
      "Nearly indestructible nocturnal oxygen-releasing succulent for low-light offices & bedrooms",
    description:
      "Releases oxygen at night while scrubbing indoor VOCs. Its architectural upright variegated blades survive forgotten watering cycles and low office light effortlessly, making it #1 for corporate desk dividers and bedroom corners.",
    careInstructions:
      "Water sparingly every 10–14 days indoors; ensure pot drainage holes stay clear. Never overwater.",
    plantingSpacing: "Trough planter rows or tabletop designer planters",
    heightRange: "1 ft to 3 ft",
    bagSizes: ['6" desk pot', '8" cluster bag', '10" multi-blade pot'],
    wholesalePriceMin: 65,
    wholesalePriceMax: 240,
    retailPriceMin: 180,
    moq: 100,
    retailAvailable: true,
    sunlight: "Indoor Low-Light",
    waterNeed: "Very Low",
    growthRate: "Slow-Steady",
    climateZones: ["Indoor All-Climate", "Shaded Verandahs"],
    primaryUse:
      "Office Desk Troughs, Bedrooms, Hospital Reception & Low-Light Corridors",
    truckCapacityPer17ft: 1400,
    featured: false,
    inStock: true,
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    imageAlt:
      "Sansevieria Snake Plant upright variegated clusters inside Nandi Nursery glasshouse",
    metaTitle:
      "Sansevieria Snake Plant Wholesale Air Purifier | Nandi Nursery",
    metaDesc:
      "Order hardy Sansevieria Snake Plants (Laurentii, Zeylanica, Moonshine) in bulk or home packs from Nandi Nursery & Gardens.",
    keywords: [
      "snake plant wholesale price india",
      "sansevieria office desk plants bulk",
      "bedroom oxygen plant nursery",
    ],
  },
  {
    id: "monstera-deliciosa",
    slug: "monstera-deliciosa-swiss-cheese-plant",
    name: "Monstera Deliciosa (Swiss Cheese Tropical Vine)",
    commonAliases: ["Swiss Cheese Plant", "Split-Leaf Philodendron"],
    botanicalName: "Monstera deliciosa",
    family: "Araceae",
    category: "indoor-office-foliage",
    categoryLabel: "Indoor Foliage",
    tagline:
      "Iconic fenestrated glossy tropical leaves cultivated on moss poles & designer pots",
    description:
      "A centerpiece of contemporary interior gardening and luxury hospitality spaces. Delivered with deeply split mature foliage on sturdy coco-coir moss sticks or bushy pot bases.",
    careInstructions:
      "Bright indirect indoor light; water when top 2 inches dry out. Mist aerial roots weekly for dramatic leaf fenestrations.",
    plantingSpacing: "Single focal indoor container or shaded pergola bed",
    heightRange: "2 ft to 5 ft",
    bagSizes: ['8" nursery pot', '12" moss-stick pot', '14" designer specimen'],
    wholesalePriceMin: 180,
    wholesalePriceMax: 920,
    retailPriceMin: 420,
    moq: 40,
    retailAvailable: true,
    sunlight: "Partial Shade",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["Indoor Biophilic", "Shaded Courtyards"],
    primaryUse:
      "Modern Living Rooms, Boutique Hotels, Cafes & Shaded Garden Pergolas",
    truckCapacityPer17ft: 450,
    featured: false,
    inStock: true,
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    imageAlt:
      "Monstera deliciosa split-leaf tropical foliage grown in Nandi Nursery greenhouse",
    metaTitle:
      "Monstera Deliciosa Wholesale & Moss-Pole Indoor Plant | Nandi Nursery",
    metaDesc:
      "Buy lush fenestrated Monstera deliciosa indoor foliage from Nandi Nursery & Gardens. Direct nursery wholesale & home garden delivery.",
    keywords: [
      "monstera deliciosa wholesale price india",
      "swiss cheese plant nursery",
      "indoor tropical foliage supplier",
    ],
  },

  // 7. Bamboo & Privacy Screens
  {
    id: "golden-bamboo-vittata",
    slug: "golden-bamboo-bambusa-vulgaris-vittata",
    name: "Golden Striped Bamboo (Bambusa Vulgaris 'Vittata')",
    commonAliases: ["Golden Bamboo", "Painted Bamboo", "Compound Bamboo"],
    botanicalName: "Bambusa vulgaris 'Vittata'",
    family: "Poaceae",
    category: "bamboo-hedges",
    categoryLabel: "Bamboo & Privacy",
    tagline:
      "Non-invasive clumping golden canes striped with emerald green for serene privacy walls",
    description:
      "Architectural clumping bamboo featuring luminous butter-gold culms striped with crisp forest-green bands. Rapidly builds a 12-to-20 ft living acoustic and privacy screen along compound walls, spa decks, and resort boundaries.",
    careInstructions:
      "Clumping root system stays compact. Plant 3 ft apart in deep trench beds; mulch fallen leaves at base for organic silica nutrition.",
    plantingSpacing: "3 ft – 4 ft center-to-center along boundary walls",
    heightRange: "6 ft to 14 ft",
    bagSizes: ['14" heavy bag', '18" multi-culm clump bag'],
    wholesalePriceMin: 165,
    wholesalePriceMax: 680,
    retailPriceMin: 420,
    moq: 40,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["Tropical", "Sub-Tropical", "Coastal"],
    primaryUse:
      "Villa Compound Privacy Walls, Resort Zen Gardens & Acoustic Barriers",
    truckCapacityPer17ft: 220,
    featured: true,
    inStock: true,
    image: "/images/bamboo-hedges-ground-covers-courtyard.jpg",
    imageAlt:
      "Golden striped clumping bamboo privacy hedges along stone wall at Nandi Nursery",
    metaTitle:
      "Golden Bamboo (Bambusa vulgaris Vittata) Privacy Screen Supplier | Nandi Nursery",
    metaDesc:
      "Order non-invasive Golden Bamboo privacy clumps directly from Nandi Nursery & Gardens for villa compound walls, resorts & Zen gardens.",
    keywords: [
      "golden bamboo privacy plant price",
      "bambusa vulgaris vittata wholesale",
      "compound wall bamboo screen india",
    ],
  },
  {
    id: "buddha-belly-bamboo",
    slug: "buddha-belly-bamboo-bambusa-ventricosa",
    name: "Buddha Belly Bamboo (Bambusa Ventricosa)",
    commonAliases: ["Buddha Bamboo", "Swollen Node Bamboo"],
    botanicalName: "Bambusa ventricosa",
    family: "Poaceae",
    category: "bamboo-hedges",
    categoryLabel: "Bamboo & Privacy",
    tagline:
      "Sculptural bulbous-internode bamboo ideal for architectural planters & entrance courts",
    description:
      "Celebrated for decorative bottle-shaped swollen cane segments. Compact enough for large stone planters on sunny balconies, luxury hotel lobbies, and water-feature edges.",
    careInstructions:
      "Keeping the plant slightly root-bound in stone planters naturally accentuates the signature swollen 'belly' internodes.",
    plantingSpacing: "3 ft spacing or single specimen planter",
    heightRange: "4 ft to 9 ft",
    bagSizes: ['12" nursery bag', '16" specimen clump'],
    wholesalePriceMin: 210,
    wholesalePriceMax: 780,
    retailPriceMin: 490,
    moq: 30,
    retailAvailable: true,
    sunlight: "Partial Shade",
    waterNeed: "Moderate",
    growthRate: "Moderate",
    climateZones: ["Tropical", "Sub-Tropical", "Terrace Planter"],
    primaryUse:
      "Balcony Planters, Water Courts, Boutique Hotels & Zen Entrances",
    truckCapacityPer17ft: 280,
    featured: false,
    inStock: true,
    image: "/images/bamboo-hedges-ground-covers-courtyard.jpg",
    imageAlt:
      "Buddha Belly Bamboo clumps in stone garden courtyard borders",
    metaTitle:
      "Buddha Belly Bamboo (Bambusa ventricosa) Wholesale & Terrace Supplier | Nandi Nursery",
    metaDesc:
      "Shop sculptural Buddha Belly Bamboo clumps for architectural planters and serene courtyards at Nandi Nursery & Gardens.",
    keywords: [
      "buddha belly bamboo price india",
      "bambusa ventricosa nursery supplier",
    ],
  },

  // 8. Ground Covers & Creepers
  {
    id: "wedelia-trilobata",
    slug: "wedelia-trilobata-yellow-ground-cover",
    name: "Wedelia Trilobata (Creeping Gold Daisy Mat)",
    commonAliases: ["Singapore Daisy", "Creeping Oxeye", "Yellow Carpet"],
    botanicalName: "Sphagneticola trilobata (Wedelia)",
    family: "Asteraceae",
    category: "ground-covers",
    categoryLabel: "Ground Covers",
    tagline:
      "Ultra-dense evergreen weed-suppressing carpet starred with sunny yellow daisy blooms",
    description:
      "Fast-knotting creeping ground cover engineered for flyover embankments, driveway slopes, tree basins, and wide sunny landscape beds. Halts soil erosion rapidly while carpeting soil in glossy green leaves and yellow flowers.",
    careInstructions:
      "Plant 6–9 inches apart in loosened soil; covers fully within 45–60 days. Trim edges twice yearly for crisp walkway lines.",
    plantingSpacing: "6 inches – 9 inches triangular grid (200 bags per 100 sq. ft.)",
    heightRange: "6 inch – 10 inch dense mat",
    bagSizes: ['5" poly-bag', '6" nursery bag'],
    wholesalePriceMin: 12,
    wholesalePriceMax: 24,
    retailPriceMin: 45,
    moq: 1000,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low – Moderate",
    growthRate: "Fast",
    climateZones: ["All-India", "Highway Slope", "Coastal"],
    primaryUse:
      "Slope Soil Stabilization, Flyover Embankments, Tree Basins & Sun Borders",
    truckCapacityPer17ft: 6500,
    featured: true,
    inStock: true,
    image: "/images/wedelia-mondo-ground-covers.jpg",
    imageAlt:
      "Wedelia trilobata dense yellow-flowering ground cover carpet along stone walkway",
    metaTitle:
      "Wedelia Trilobata Ground Cover Wholesale Supplier | Slope & Bed Flora | Nandi Nursery",
    metaDesc:
      "Buy wholesale Wedelia trilobata (Creeping Daisy) poly-bags for flyover slope erosion control and landscape ground cover beds from Nandi Nursery & Gardens.",
    keywords: [
      "wedelia trilobata wholesale price",
      "ground cover plants bulk india",
      "slope erosion control ground cover",
    ],
  },
  {
    id: "ophiopogon-mondo-grass",
    slug: "ophiopogon-japonicus-mondo-grass",
    name: "Mondo Grass (Ophiopogon Japonicus — Green & Black)",
    commonAliases: ["Dwarf Lilyturf", "Mondo Border Grass"],
    botanicalName: "Ophiopogon japonicus",
    family: "Asparagaceae",
    category: "ground-covers",
    categoryLabel: "Ground Covers",
    tagline:
      "Zero-mow tufted evergreen ground cover thriving in deep shade under tree canopies",
    description:
      "Where standard lawn grass dies beneath mature trees or shaded building corridors, Mondo Grass flourishes effortlessly. Forms neat arch-shaped cushions around stepping stones, water basins, and zen pathways.",
    careInstructions:
      "Requires no mowing! Plant 6 inches apart in partial-to-deep shade; water moderately until rooted.",
    plantingSpacing: "6 inches – 8 inches around flagstones and under canopy shade",
    heightRange: "5 inch – 8 inch tuft",
    bagSizes: ['5" nursery bag', '6" cluster pot'],
    wholesalePriceMin: 16,
    wholesalePriceMax: 38,
    retailPriceMin: 60,
    moq: 500,
    retailAvailable: true,
    sunlight: "Partial Shade",
    waterNeed: "Moderate",
    growthRate: "Moderate",
    climateZones: ["All-India", "Shaded Courtyards", "Sub-Tropical"],
    primaryUse:
      "Stepping-Stone Interstices, Shaded Under-Tree Beds & Zen Water Borders",
    truckCapacityPer17ft: 5500,
    featured: false,
    inStock: true,
    image: "/images/wedelia-mondo-ground-covers.jpg",
    imageAlt:
      "Ophiopogon japonicus Mondo Grass green shaded border beds at Nandi Nursery",
    metaTitle:
      "Mondo Grass (Ophiopogon japonicus) Shade Ground Cover Supplier | Nandi Nursery",
    metaDesc:
      "Procure shade-tolerant Mondo Grass (Ophiopogon japonicus) for stepping stones and under-canopy landscape beds from Nandi Nursery & Gardens.",
    keywords: [
      "mondo grass price india",
      "ophiopogon japonicus wholesale",
      "shade ground cover plants india",
    ],
  },
  {
    id: "cassia-fistula",
    slug: "cassia-fistula-golden-shower-amaltas",
    name: "Cassia Fistula (Amaltas / Golden Shower Tree)",
    commonAliases: ["Amaltas", "Konna", "Golden Shower", "Indian Laburnum"],
    botanicalName: "Cassia fistula",
    family: "Fabaceae",
    category: "avenue-shade-trees",
    categoryLabel: "Avenue Shade Trees",
    tagline:
      "Cascading chandeliers of golden summer blossoms revered across avenues & temple gardens",
    description:
      "Native Indian flowering icon renowned for dramatic 1-to-2 ft drooping golden flower racemes through peak summer. Hardy against heat, poor soils, and urban pollution while attracting pollinators to parks and estates.",
    careInstructions:
      "Plant in full sun with well-drained soil. Practically drought-proof once 2 years established.",
    plantingSpacing: "20 ft – 25 ft boulevard & avenue spacing",
    heightRange: "6 ft to 14 ft",
    bagSizes: ['12" heavy bag', '16" nursery bag'],
    wholesalePriceMin: 80,
    wholesalePriceMax: 360,
    retailPriceMin: 260,
    moq: 100,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low",
    growthRate: "Moderate",
    climateZones: ["All-India", "Tropical", "Semi-Arid"],
    primaryUse:
      "Heritage Avenues, Temple Grounds, Botanical Parks & Highway Greening",
    truckCapacityPer17ft: 420,
    featured: false,
    inStock: true,
    image: "/images/nandi-nursery-panoramic-grounds.jpg",
    imageAlt:
      "Cassia fistula Amaltas Golden Shower avenue flowering tree saplings at Nandi Nursery",
    metaTitle:
      "Cassia Fistula (Amaltas / Golden Shower) Bulk Tree Supplier | Nandi Nursery",
    metaDesc:
      "Buy native Cassia fistula (Amaltas / Golden Shower) avenue saplings directly from Nandi Nursery & Gardens for parks, temples & highway plantations.",
    keywords: [
      "cassia fistula saplings wholesale",
      "amaltas golden shower tree price",
      "native flowering tree nursery india",
    ],
  },
  {
    id: "hybrid-dwarf-coconut",
    slug: "hybrid-dwarf-tender-coconut-sapling",
    name: "Hybrid Dwarf Tender Coconut (Chowghat / Ganga Bondam)",
    commonAliases: ["Dwarf Coconut", "Elaneer", "Ganga Bondam"],
    botanicalName: "Cocos nucifera 'Dwarf Hybrid'",
    family: "Arecaceae",
    category: "grafted-fruit-plants",
    categoryLabel: "Grafted Fruit Plants",
    tagline:
      "Early-bearing 3.5-year fruiting dwarf coconut yielding sweet tender water at reach height",
    description:
      "Certified seed-nut propagated dwarf coconut selections prized for farmhouses, coastal resorts, and backyard orchards. Produces 120–160 sweet tender nuts per palm annually on manageable compact trunks.",
    careInstructions:
      "Plant in 3x3x3 ft pits filled with sandy loam, red earth, rock salt trace, and organic compost. Irrigate generously in summer.",
    plantingSpacing: "22 ft x 22 ft orchard & estate boundary layout",
    heightRange: "3 ft to 6 ft",
    bagSizes: ['14" nursery bag', '18" heavy bag'],
    wholesalePriceMin: 120,
    wholesalePriceMax: 320,
    retailPriceMin: 350,
    moq: 50,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate – High",
    growthRate: "Moderate",
    climateZones: ["Coastal", "Tropical Plains", "Southern India"],
    primaryUse:
      "Farmhouses, Coastal Estates, Resorts & Commercial Coconut Groves",
    truckCapacityPer17ft: 320,
    featured: true,
    inStock: true,
    image: "/images/grafted-fruit-saplings-mango-guava.jpg",
    imageAlt:
      "Hybrid dwarf tender coconut saplings cultivated in nursery grow bags at Nandi Nursery",
    metaTitle:
      "Hybrid Dwarf Tender Coconut Saplings Wholesale & Retail | Nandi Nursery",
    metaDesc:
      "Order early-fruiting Chowghat & Ganga Bondam Hybrid Dwarf Tender Coconut saplings from Nandi Nursery & Gardens.",
    keywords: [
      "dwarf coconut plant price india",
      "ganga bondam tender coconut nursery",
      "hybrid coconut saplings bulk",
    ],
  },
  {
    id: "hibiscus-rosa-sinensis",
    slug: "hybrid-hibiscus-chempakam-flowering-shrub",
    name: "Tropical & Hybrid Hibiscus (Double & Desi Varieties)",
    commonAliases: ["Sembaruthi", "Jaswand", "Shoe Flower"],
    botanicalName: "Hibiscus rosa-sinensis",
    family: "Malvaceae",
    category: "flowering-shrubs",
    categoryLabel: "Flowering Shrubs",
    tagline:
      "Lush evergreen nectar-rich garden shrub blooming daily in crimson, saffron, peach & rose",
    description:
      "A cornerstone of Indian home gardens, sacred landscapes, and butterfly borders. Cultivated across multi-petal hybrids and resilient single-petal Desi hedges for vivid daily blossoms.",
    careInstructions:
      "Give 5+ hours of morning sun, enrich monthly with banana-peel potash or vermicompost, and neem-oil spray preventively every 3 weeks.",
    plantingSpacing: "2.5 ft – 3 ft for lush flowering hedges",
    heightRange: "1.5 ft to 4 ft",
    bagSizes: ['7" poly-bag', '10" blooming bag', '12" pot'],
    wholesalePriceMin: 26,
    wholesalePriceMax: 95,
    retailPriceMin: 95,
    moq: 250,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Fast",
    climateZones: ["Tropical", "Sub-Tropical", "Home Balconies"],
    primaryUse:
      "Home Gardens, Temple Courtyard Borders, Butterfly Parks & Balconies",
    truckCapacityPer17ft: 1900,
    featured: false,
    inStock: true,
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    imageAlt:
      "Colorful Tropical Hibiscus shrubs blooming inside Nandi Nursery shade house",
    metaTitle:
      "Hybrid & Desi Hibiscus Shrubs Wholesale & Garden Center | Nandi Nursery",
    metaDesc:
      "Shop blooming Hybrid and Desi Hibiscus plants in vibrant colors from Nandi Nursery & Gardens for home gardens and landscape borders.",
    keywords: [
      "hibiscus plant wholesale price",
      "sembaruthi flowering shrub nursery",
      "indian home garden flowering plants",
    ],
  },
  {
    id: "selection-1-lawn-turf",
    slug: "selection-1-mexican-lawn-grass-turf",
    name: "Selection-1 / Mexican Natural Lawn Grass Rolls",
    commonAliases: ["Selection 1", "Doob Lawn Grass", "Mexican Turf"],
    botanicalName: "Cynodon dactylon 'Selection-1'",
    family: "Poaceae",
    category: "lawn-grass-carpets",
    categoryLabel: "Lawn Grass & Turf",
    tagline:
      "Ultra-tough value turf carpet resilient to heat, sun & uneven residential soil",
    description:
      "The economical all-climate workhorse of Indian landscaping. Establishes faster than delicate grasses, tolerates periodic dry intervals, and recovers swiftly after gatherings or pet play.",
    careInstructions:
      "Lay fresh rolls snugly seam-to-seam over raked moist sandy loam; light roller press plus daily morning watering for 10 days.",
    plantingSpacing: "Fresh-cut 2x1 ft interlocking sod rolls (per sq. ft.)",
    heightRange: "1.5 inch dense lawn",
    bagSizes: ["Fresh Harvested Turf Roll (per sq. ft.)"],
    wholesalePriceMin: 12,
    wholesalePriceMax: 22,
    retailPriceMin: 26,
    moq: 1500,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Low – Moderate",
    growthRate: "Fast",
    climateZones: ["All-India", "Dry Semi-Arid", "Tropical"],
    primaryUse:
      "Community Parks, Farmhouses, Institutional Lawns & Residential Yards",
    truckCapacityPer17ft: 9500,
    featured: false,
    inStock: true,
    image: "/images/natural-lawn-grass-turf-rolls.jpg",
    imageAlt:
      "Selection 1 Mexican natural lawn grass sod rolls stacked for dispatch at Nandi Nursery",
    metaTitle:
      "Selection 1 Natural Lawn Grass Rolls Wholesale Supplier | Nandi Nursery",
    metaDesc:
      "Order fresh-cut Selection 1 / Mexican natural lawn grass sod rolls per sq. ft. from Nandi Nursery & Gardens with fast nationwide dispatch.",
    keywords: [
      "selection 1 grass price per sq ft",
      "mexican lawn grass supplier india",
      "economical natural lawn turf",
    ],
  },
  {
    id: "zamioculcas-zz-plant",
    slug: "zamioculcas-zamiifolia-zz-indoor-plant",
    name: "ZZ Plant (Zamioculcas Zamiifolia — Emerald & Raven)",
    commonAliases: ["Zanzibar Gem", "ZZ Plant", "Eternity Plant"],
    botanicalName: "Zamioculcas zamiifolia",
    family: "Araceae",
    category: "indoor-office-foliage",
    categoryLabel: "Indoor Foliage",
    tagline:
      "Wax-gloss architectural indoor succulent thriving under office fluorescent lights",
    description:
      "Beloved by interior designers and corporate facility teams for its mirror-gloss architectural leaflets and thick water-storing rhizomes that laugh off low light and 2-week travel schedules.",
    careInstructions:
      "Water only once every 14–18 days when soil is completely dry. Thrives in low-to-medium ambient room illumination.",
    plantingSpacing: "Desk planter, lobby console, or bedroom stand",
    heightRange: "1 ft to 2.8 ft",
    bagSizes: ['6" pot', '8" lush rhizome bag', '10" executive specimen'],
    wholesalePriceMin: 145,
    wholesalePriceMax: 480,
    retailPriceMin: 320,
    moq: 50,
    retailAvailable: true,
    sunlight: "Indoor Low-Light",
    waterNeed: "Very Low",
    growthRate: "Slow-Steady",
    climateZones: ["Indoor All-Climate", "Shaded Studios"],
    primaryUse:
      "Corporate Workstations, Executive Cabins, Apartments & Gifting",
    truckCapacityPer17ft: 900,
    featured: true,
    inStock: true,
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    imageAlt:
      "Zamioculcas zamiifolia ZZ glossy architectural indoor plant at Nandi Nursery",
    metaTitle:
      "ZZ Plant (Zamioculcas zamiifolia) Wholesale & Indoor Supplier | Nandi Nursery",
    metaDesc:
      "Buy lush glossy ZZ Plants (Emerald & Black Raven) in wholesale trays or home pots from Nandi Nursery & Gardens.",
    keywords: [
      "zz plant wholesale price india",
      "zamioculcas zamiifolia nursery",
      "low light office indoor plants",
    ],
  },
  {
    id: "ficus-spiral-cloud-bonsai",
    slug: "ficus-microcarpa-bonsai-cloud-topiary",
    name: "Ficus Spiral & Cloud Bonsai Topiary (Sculpted Specimens)",
    commonAliases: [
      "Ficus Bonsai Tree",
      "Cloud Topiary",
      "Spiral Ficus Microcarpa",
    ],
    botanicalName: "Ficus microcarpa 'Cloud Topiary'",
    family: "Moraceae",
    category: "indoor-office-foliage",
    categoryLabel: "Indoor Foliage",
    tagline:
      "Multi-tier cloud pom-poms & sculpted spiral trunks trained for villa entrances & resorts",
    description:
      "Signature Kadiam-trained mature Ficus bonsai and cloud topiary specimens with exposed sculpted aerial trunks, burlap-stabilized root balls, and dense manicured foliage tiers for flagship villa gardens, courtyards, and hotel drop-offs.",
    careInstructions:
      "Place in bright full sun or semi-shade with well-drained loamy soil; light scissor tipping every 45 days preserves crisp cloud spheres.",
    plantingSpacing: "Focal courtyard feature or flanked villa gate pair",
    heightRange: "5 ft to 12 ft",
    bagSizes: ['21" grow bag', '24" reinforced root-ball', '30" specimen ball'],
    wholesalePriceMin: 2400,
    wholesalePriceMax: 14500,
    retailPriceMin: 4800,
    moq: 5,
    retailAvailable: true,
    sunlight: "Full Sun",
    waterNeed: "Moderate",
    growthRate: "Slow-Steady",
    climateZones: ["Tropical", "Sub-Tropical", "Courtyard Specimen"],
    primaryUse:
      "Flagship Villa Entrances, Hotel Lobbles, Clubhouse Gardens & Focal Lawns",
    truckCapacityPer17ft: 40,
    featured: true,
    inStock: true,
    image: "/images/real/kadiam-ficus-spiral-bonsai-topiary.jpg",
    imageAlt:
      "Sculpted Ficus spiral and cloud bonsai topiary trees grown at Nandi Nursery Kadiam",
    metaTitle:
      "Ficus Bonsai & Cloud Topiary Specimens Wholesale | Kadiam Nursery India",
    metaDesc:
      "Buy mature sculpted Ficus microcarpa spiral and cloud topiary trees directly from Nandi Nursery & Gardens Kadiam.",
    keywords: [
      "ficus bonsai tree price india",
      "cloud topiary ficus kadiam",
      "spiral ficus landscape specimen",
    ],
  },
  {
    id: "licuala-livistona-fan-palm",
    slug: "licuala-grandis-table-fan-palm",
    name: "Table & Ruffled Fan Palm (Licuala Grandis & Livistona)",
    commonAliases: ["Table Palm", "Chinese Fan Palm", "Ruffled Fan Palm"],
    botanicalName: "Licuala grandis / Livistona rotundifolia",
    family: "Arecaceae",
    category: "tropical-palms",
    categoryLabel: "Tropical Palms",
    tagline:
      "Pleated fan-shaped emerald foliage ideal for shaded courtyards, foyers & patio pots",
    description:
      "Highly sought-after compact ornamental palms featuring pleated circular fronds that bring instant resort drama to shaded verandas, covered corridors, and living room planters.",
    careInstructions:
      "Thrives in filtered shade to indirect morning sunlight; water regularly without waterlogging roots.",
    plantingSpacing: "3 ft – 5 ft accent clusters or verandah pots",
    heightRange: "2.5 ft to 6 ft",
    bagSizes: ['10" nursery bag', '14" pot', '16" courtyard specimen'],
    wholesalePriceMin: 160,
    wholesalePriceMax: 850,
    retailPriceMin: 380,
    moq: 50,
    retailAvailable: true,
    sunlight: "Partial Shade",
    waterNeed: "Moderate",
    growthRate: "Slow-Steady",
    climateZones: ["Tropical", "Coastal", "Shaded Courtyards"],
    primaryUse:
      "Shaded Verandas, Boutique Hotels, Interior Atriums & Villa Patios",
    truckCapacityPer17ft: 320,
    featured: true,
    inStock: true,
    image: "/images/real/kadiam-licuala-grandis-fan-palm.jpg",
    imageAlt:
      "Ruffled Licuala grandis and Livistona fan palms in polybags under shade trees at Nandi Nursery",
    metaTitle:
      "Licuala Grandis & Table Fan Palm Wholesale & Home Garden | Nandi Nursery",
    metaDesc:
      "Buy lush Licuala grandis ruffled fan palms and Livistona table palms direct from Nandi Nursery & Gardens Kadiam.",
    keywords: [
      "licuala grandis palm price",
      "table palm wholesale kadiam",
      "fan palm indoor courtyard plant",
    ],
  },
];

export function getSpeciesBySlug(slug: string): PlantSpecies | undefined {
  return plantSpeciesList.find((s) => s.slug === slug);
}

export function getSpeciesByCategory(categorySlug: string): PlantSpecies[] {
  return plantSpeciesList.filter((s) => s.category === categorySlug);
}
