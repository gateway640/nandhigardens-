export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface PlantCategory {
  slug: string;
  name: string;
  shortTitle: string;
  tagline: string;
  description: string;
  metaTitle: string;
  metaDesc: string;
  targetKeywords: string[];
  typicalMoq: string;
  retailPack: string;
  popularUses: string[];
  soilAndClimate: string;
  image: string;
  imageAlt: string;
  faqs: CategoryFaq[];
}

export const plantCategories: PlantCategory[] = [
  {
    slug: "avenue-shade-trees",
    name: "Roadside Avenue & Canopy Shade Trees",
    shortTitle: "Avenue Shade Trees",
    tagline:
      "Root-trained 6ft to 16ft tall highway & boulevard specimens with high post-transplant vigor",
    description:
      "Field-hardened native and ornamental avenue shade trees grown in alluvial root beds and reinforced grow bags. Calibrated for NHAI expressways, smart city boulevards, gated villa avenues, campuses, and farm boundary screens.",
    metaTitle:
      "Avenue Shade Trees Wholesale Supplier | Highway & Garden Trees | Nandi Nursery",
    metaDesc:
      "Buy bulk roadside avenue shade trees (Neem, Pongamia, Tabebuia, Peltophorum, Terminalia Mantaly) from Nandi Nursery & Gardens. Root-trained 6ft–16ft stock with nationwide dispatch.",
    targetKeywords: [
      "avenue shade trees wholesale india",
      "bulk roadside plantation trees supplier",
      "nhai avenue trees nursery",
      "terminalia mantaly bulk price",
      "tabebuia rosea avenue tree supplier",
      "neem saplings bulk wholesale",
    ],
    typicalMoq: "50 – 500 saplings (or Full Truckload)",
    retailPack: "Single & 5-Tree Estate Packs available at garden center",
    popularUses: [
      "NHAI Highway Medians & Expressways",
      "Gated Villa Boulevards & Tech Parks",
      "University & Institutional Campuses",
      "Farmhouse Perimeter Windbreaks",
    ],
    soilAndClimate:
      "Sun-hardened in open-field tropical conditions (4°C to 46°C tolerant); prefers well-drained sandy loam or alluvial soil.",
    image: "/images/avenue-shade-trees-palms-wholesale.jpg",
    imageAlt:
      "Root-trained avenue shade trees and tall nursery saplings arranged for bulk dispatch at Nandi Nursery and Gardens",
    faqs: [
      {
        question:
          "What caliper and bag sizes are available for bulk avenue shade trees?",
        answer:
          "We supply avenue trees in 12x12, 14x14, 18x18, and 21x21 heavy-duty poly-bags as well as hessian-burlap root-balled field specimens ranging from 6 ft to 16 ft height with 1.5 to 4 inch trunk caliper.",
      },
      {
        question:
          "Can Nandi Nursery supply NHAI / CPWD tender documentation with tree consignments?",
        answer:
          "Yes. Every commercial tree shipment includes a 100% GST B2B tax invoice, state e-way bill, phytosanitary health clearance certificate, and botanical species tagging per NHAI/CPWD plantation norms.",
      },
    ],
  },
  {
    slug: "tropical-palms",
    name: "Architectural & Exotic Tropical Palms",
    shortTitle: "Tropical Palms",
    tagline:
      "Statement Royal, Foxtail, Bismarckia & Areca palms for resorts, villas & focal gardens",
    description:
      "Specimen architectural palms cultivated with fibrous root-ball stabilization for zero canopy drop. Tailored for luxury resort entrances, villa driveways, courtyard focal points, and urban plaza colonnades.",
    metaTitle:
      "Tropical & Ornamental Palms Wholesale | Royal, Foxtail & Bismarckia Palms",
    metaDesc:
      "Procure mature Royal Palms, Foxtail Palms, Silver Bismarckia, and Areca Palms directly from Nandi Nursery & Gardens. Wholesale bulk containers & villa garden specimens.",
    targetKeywords: [
      "wholesale tropical palms india",
      "royal palm trees bulk price",
      "foxtail palm nursery supplier",
      "bismarckia silver palm landscaping",
      "areca palm wholesale nursery",
    ],
    typicalMoq: "25 – 100 mature stems (bulk) / Single specimen",
    retailPack: "Single courtyard & villa entrance specimens ready with root-ball",
    popularUses: [
      "5-Star Resort & Club Entrances",
      "Luxury Villa Driveways & Courtyards",
      "Golf Course & Waterfront Promenades",
      "Poolside Tropical Landscape Borders",
    ],
    soilAndClimate:
      "Acclimatized for humid coastal and dry inland Indian climates; thrives in porous sandy loam with organic compost.",
    image: "/images/luxury-garden-design-landscaping.jpg",
    imageAlt:
      "Architectural tropical palms and manicured landscape garden specimens at Nandi Nursery and Gardens",
    faqs: [
      {
        question:
          "How are tall Royal and Foxtail Palms protected during long-distance truck transit?",
        answer:
          "Root balls are bound tightly in double-layer hessian burlap treated with organic moisture-retention hydrogel, while fronds are softly braided in breathable shade sleeve to prevent wind desiccation.",
      },
      {
        question:
          "Do you supply multi-stem Areca and Bottle Palms for small home gardens too?",
        answer:
          "Yes, alongside full-truckload specimen palms for resorts, we stock compact 3 ft to 7 ft potted Areca, Raphis, and Bottle Palms ready for terrace and bungalow gardens.",
      },
    ],
  },
  {
    slug: "grafted-fruit-plants",
    name: "Commercial & Backyard Grafted Fruit Plants",
    shortTitle: "Grafted Fruit Plants",
    tagline:
      "True-to-type fast-fruiting Thai Mango, Pink Guava, Kagzi Lime & Hybrid Coconut grafts",
    description:
      "Clonal softwood and veneer-grafted fruit trees selected from elite mother orchards for rapid 12-to-18 month fruiting. Ideal for high-density revenue orchards, farmhouse gardens, and home terrace fruit pots.",
    metaTitle:
      "Grafted Fruit Plants Nursery | Thai Mango, Pink Guava & Citrus Wholesale",
    metaDesc:
      "Buy authentic grafted fruit saplings (All-Time Thai Mango, Taiwan Pink Guava, Kagzi Lemon, Sapota, Tender Coconut) from Nandi Nursery & Gardens for orchards & home gardens.",
    targetKeywords: [
      "grafted fruit plants wholesale nursery",
      "thai all time mango plant nursery",
      "taiwan pink guava plants bulk",
      "backyard fruit tree saplings india",
      "high density mango orchard plants",
    ],
    typicalMoq: "100 – 1,000 grafts (Orchards) / 2+ Saplings (Home Gardens)",
    retailPack: "Home Orchard Trio & Terrace Drum Fruit Combos",
    popularUses: [
      "Commercial High-Density Orchards",
      "Weekend Farmhouses & Agro-Resorts",
      "Home Backyards & Terrace Fruit Containers",
      "CSR Rural Livelihood Greening",
    ],
    soilAndClimate:
      "Vigorously rooted in fertile loamy media; adaptable across red soil, black cotton soil (raised beds), and terrace grow bags.",
    image: "/images/grafted-fruit-saplings-mango-guava.jpg",
    imageAlt:
      "Healthy grafted mango, guava, citrus lemon, and coconut fruit saplings at Nandi Nursery and Gardens",
    faqs: [
      {
        question:
          "How soon do your grafted fruit plants begin bearing fruit?",
        answer:
          "Our certified Thai All-Time Mango, Taiwan Pink Guava, and Kagzi Lime grafts typically flower within 8 to 14 months of transplanting, while we advise pinching early blooms in year 1 for stronger branch structure.",
      },
      {
        question:
          "Can these grafted fruit varieties grow in large terrace pots or grow bags?",
        answer:
          "Yes! Dwarf rootstock selections like All-Time Mango, Dwarf Pomegranate, Barbados Cherry, and Seedless Lime thrive in 18–24 inch terrace containers with regular organic feeding.",
      },
    ],
  },
  {
    slug: "flowering-shrubs",
    name: "Flowering Shrubs, Hedges & Perennial Beds",
    shortTitle: "Flowering Shrubs",
    tagline:
      "Year-round blooming Bougainvillea, Ixora, Hibiscus, Tecoma & manicured hedge lines",
    description:
      "Mass-cultivated colorful flowering shrubs, fragrant garden favorites, and hardy median hedges grown in 6-inch to 12-inch nursery bags. Built to deliver vibrant blooms across residential gardens and commercial landscapes.",
    metaTitle:
      "Flowering Shrubs & Hedge Plants Wholesale | Bougainvillea, Ixora, Hibiscus",
    metaDesc:
      "Vibrant wholesale flowering shrubs and landscape hedges from Nandi Nursery & Gardens. Multi-graft Bougainvillea, Dwarf Ixora, Tecoma, Clerodendrum & Jasmine for medians and gardens.",
    targetKeywords: [
      "flowering shrubs wholesale india",
      "bougainvillea bulk supplier nursery",
      "highway median hedge plants",
      "ixora dwarf plants wholesale",
      "flowering plants for indian home garden",
    ],
    typicalMoq: "500 – 5,000 poly-bags (Bulk) / 10+ Garden Packs",
    retailPack: "10-Plant Color Border Packs for Bungalow & Villa Lawns",
    popularUses: [
      "Highway Anti-Glare Medians",
      "Residential Villa Borders & Flowerbeds",
      "Public Parks & Community Gardens",
      "Balcony Boxes & Sunny Terraces",
    ],
    soilAndClimate:
      "Heat, wind, and urban-dust tolerant; thrives in 6+ hours of daily sunlight with moderate watering.",
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    imageAlt:
      "Blooming bougainvillea, ixora, hibiscus, and tecoma shrubs inside Nandi Nursery shade house",
    faqs: [
      {
        question:
          "Which flowering shrubs require the least maintenance in hot Indian summers?",
        answer:
          "Bougainvillea spectabilis, Tecoma Gaudichaudi, Dwarf Ixora, Nerium Oleander, and Caesalpinia thrive in intense heat and direct sun with minimal irrigation once established.",
      },
    ],
  },
  {
    slug: "lawn-grass-carpets",
    name: "Natural Lawn Grass Carpets & Turf Sod Rolls",
    shortTitle: "Lawn Grass & Turf",
    tagline:
      "Freshly harvested Korean Velvet, Bermuda 419 & Selection-1 natural turf rolls cut to order",
    description:
      "Dense, weed-free natural lawn carpets harvested fresh on dispatch morning with intact soil mat for rapid 7-to-10 day rooting. Available for stadiums, villa lawns, wedding venues, and backyard makeovers.",
    metaTitle:
      "Natural Lawn Grass Carpets & Turf Rolls | Korean Velvet & Bermuda 419",
    metaDesc:
      "Order fresh-cut natural lawn grass carpets (Korean Velvet Zoysia, Bermuda 419, Selection-1 Mexican Grass) from Nandi Nursery & Gardens. Pan-India turf rolls & installation.",
    targetKeywords: [
      "natural lawn grass price per sq ft",
      "korean velvet grass carpet supplier",
      "bermuda 419 turf rolls india",
      "selection 1 lawn grass wholesale",
      "ready lawn carpet nursery",
    ],
    typicalMoq: "1,000 – 50,000 sq. ft. (Bulk) / 250+ sq. ft. (Home Lawn)",
    retailPack: "Home Lawn Starter Rolls (250 – 800 sq. ft.) + Soil Prep Guide",
    popularUses: [
      "Luxury Villa Lawns & Courtyards",
      "Sports Fields & Golf Practice Greens",
      "Wedding Lawns & Resort Landscapes",
      "Corporate Tech Park Central Greens",
    ],
    soilAndClimate:
      "Requires leveled porous red earth + river sand + cocopeat bed; full sun for Bermuda 419, sun-to-semi-shade for Korean Velvet.",
    image: "/images/natural-lawn-grass-turf-rolls.jpg",
    imageAlt:
      "Freshly cut emerald natural lawn grass turf sod rolls stacked on pallets at Nandi Nursery and Gardens",
    faqs: [
      {
        question:
          "What is the difference between Korean Velvet Grass and Bermuda 419?",
        answer:
          "Korean Velvet (Zoysia japonica) creates a lush, cushiony, slow-growing dark-green carpet ideal for villa lawns and courtyards with less frequent mowing. Bermuda 419 is ultra-resilient to heavy foot traffic, ideal for sports grounds, parks, and large open lawns.",
      },
    ],
  },
  {
    slug: "indoor-office-foliage",
    name: "Indoor Biophilic & Air-Purifying Foliage",
    shortTitle: "Indoor Foliage",
    tagline:
      "Shade-acclimatized Fiddle Leaf Fig, Monstera, Snake Plant, Aglaonema & Areca Palms",
    description:
      "Greenhouse shade-acclimatized indoor plants cultivated in sterile cocopeat-perlite blends to eliminate indoor pests and leaf shock. Ideal for corporate offices, hospitality lobbies, modern apartments, and gifting.",
    metaTitle:
      "Indoor Air-Purifying & Biophilic Office Plants Wholesale | Nandi Nursery",
    metaDesc:
      "Shop shade-acclimatized indoor plants (Monstera, Fiddle Leaf Fig, Sansevieria Snake Plant, ZZ, Aglaonema) in bulk & retail from Nandi Nursery & Gardens.",
    targetKeywords: [
      "indoor plants wholesale nursery india",
      "biophilic office greenery supplier",
      "air purifying indoor plants india",
      "fiddle leaf fig wholesale price",
      "monstera deliciosa nursery supplier",
    ],
    typicalMoq: "100 – 2,000 pots (Corporate) / 5+ Potted Plants (Home)",
    retailPack: "Curated Home Air-Purifier Collection in Ceramic/Nursery Pots",
    popularUses: [
      "IT Campus Atriums & Co-Working Lounges",
      "Hotel Lobbies, Clinics & Cafes",
      "Apartment Living Rooms & Study Desks",
      "Eco-Friendly Corporate Gifting",
    ],
    soilAndClimate:
      "Acclimatized under 75% shade nets for bright indirect light or office LED lighting; breathable coco-bark potting mix.",
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    imageAlt:
      "Biophilic indoor plants including Fiddle Leaf Fig, Monstera, and Snake Plants inside Nandi Nursery glasshouse",
    faqs: [
      {
        question:
          "How do you ensure indoor plants survive low-light AC office rooms?",
        answer:
          "Before dispatch, our indoor stock undergoes 3–4 weeks of staged shade-acclimatization under 75%–85% UV shade cloth and is potted in airy cocopeat-perlite media that resists root rot in air-conditioned interiors.",
      },
    ],
  },
  {
    slug: "bamboo-hedges",
    name: "Bamboo Clumps & Living Privacy Screens",
    shortTitle: "Bamboo & Privacy",
    tagline:
      "Clumping Golden Bamboo, Buddha Belly & dense vertical compound screening",
    description:
      "Non-invasive clumping bamboo varieties and tall evergreen hedge lines engineered for architectural compound privacy, acoustic road-noise buffering, and tranquil Zen garden corners.",
    metaTitle:
      "Bamboo Clumps & Living Privacy Screen Plants Wholesale | Nandi Nursery",
    metaDesc:
      "Buy Golden Bamboo, Buddha Belly Bamboo, and tall compound privacy hedge plants directly from Nandi Nursery & Gardens. Non-invasive clumping varieties for villas & estates.",
    targetKeywords: [
      "bamboo plants wholesale nursery india",
      "golden bamboo privacy screen price",
      "buddha belly bamboo landscaping",
      "compound wall privacy plants india",
    ],
    typicalMoq: "50 – 500 clumps (Projects) / 6+ Culms (Boundary)",
    retailPack: "6-Clump Villa Privacy Screen Starter Set",
    popularUses: [
      "Villa & Resort Compound Wall Privacy",
      "Acoustic Sound Barriers Along Highways",
      "Zen Water Courts & Spa Courtyards",
      "Terrace Planter Wind Screens",
    ],
    soilAndClimate:
      "Clumping (sympodial) species that do not spread destructively; rapid vertical screening up to 12–22 ft.",
    image: "/images/bamboo-hedges-ground-covers-courtyard.jpg",
    imageAlt:
      "Golden and green bamboo privacy hedges with wedelia ground cover in a sunlit garden courtyard",
    faqs: [
      {
        question: "Will your landscape bamboo damage boundary walls or paving?",
        answer:
          "No. We cultivate strictly sympodial (clumping) bamboo varieties such as Bambusa vulgaris 'Vittata' and Bambusa multiplex, which expand gently in tight vertical clusters rather than sending invasive underground runners.",
      },
    ],
  },
  {
    slug: "ground-covers",
    name: "Ground Covers, Creepers & Terrace Soil Stabilizers",
    shortTitle: "Ground Covers",
    tagline:
      "Dense living carpets of Wedelia, Mondo Grass, Alternanthera & Vernonia for slopes & beds",
    description:
      "Fast-spreading ground covers, vertical trellis creepers, and erosion-control mats that suppress weeds, lock embankment soil, and soften stone walkways under sun or tree canopy shade.",
    metaTitle:
      "Ground Covers & Creeper Plants Wholesale | Wedelia, Mondo Grass & Slope Flora",
    metaDesc:
      "Bulk Wedelia, Ophiopogon Mondo Grass, Alternanthera, and slope-stabilizing ground cover plants from Nandi Nursery & Gardens for embankments, terraces & pathways.",
    targetKeywords: [
      "ground cover plants wholesale india",
      "wedelia trilobata bulk supplier",
      "mondo grass ophiopogon price",
      "slope erosion control plants highway",
    ],
    typicalMoq: "1,000 – 10,000 bags (Projects) / 20+ Packs (Home Beds)",
    retailPack: "25-Bag Pathway & Rockery Filler Pack",
    popularUses: [
      "Flyover Embankments & Slope Retention",
      "Under-Tree Shade Carpets & Rockeries",
      "Pergola & Compound Trellis Creepers",
      "Stepping Stone & Border Softening",
    ],
    soilAndClimate:
      "Adapts to both scorching slopes (Wedelia, Portulaca) and deep tree-canopy shade (Mondo Grass, Rhoeo).",
    image: "/images/bamboo-hedges-ground-covers-courtyard.jpg",
    imageAlt:
      "Lush yellow flowering Wedelia ground covers bordering stone walkways and hedges",
    faqs: [
      {
        question:
          "How many ground cover bags are required per 100 sq. ft. of garden bed?",
        answer:
          "For rapid 45-day full canopy closure, plant at 6 to 9 inch triangular spacing—requiring approximately 180 to 250 poly-bags per 100 sq. ft.",
      },
    ],
  },
];
