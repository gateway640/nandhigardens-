export interface PillarPageData {
  slug: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  lead: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  highlights: { title: string; detail: string }[];
  bodyParagraphs: string[];
  faqs: { question: string; answer: string }[];
}

export const pillarPages: PillarPageData[] = [
  {
    slug: "nearest-plant-nursery-and-gardens",
    eyebrow: "Local garden center & display grounds",
    h1: "Nearest Plant Nursery &",
    h1Accent: "Curated Gardens",
    lead: "Searching for the nearest plant nursery or best gardens around Visakhapatnam (Vizag), Vijayawada, Rajahmundry, Kakinada, Guntur, Hyderabad, Bengaluru, or Chennai? Order farm-fresh trees, palms, flowers, fruit grafts, and lawn turf directly from Nandi Nursery & Gardens.",
    metaTitle:
      "Nearest Plant Nursery & Best Gardens | Vizag, Vijayawada & South India | Nandi Nursery",
    metaDesc:
      "Find your nearest plant nursery and best curated gardens at Nandi Nursery & Gardens. Express delivery across Vizag, Vijayawada, Rajahmundry, Kakinada, Guntur, Hyderabad & Bengaluru.",
    keywords: [
      "nearest plant nursery",
      "nearest gardens and nursery",
      "plant nursery near me",
      "best gardens in vizag",
      "best gardens in vijayawada",
      "home garden plants near me",
    ],
    highlights: [
      {
        title: "Same-Day Coastal AP Dispatch",
        detail:
          "Reaching Rajahmundry, Kakinada, Vijayawada, Guntur, and Visakhapatnam (Vizag) in 1 to 4.5 hours along NH-16.",
      },
      {
        title: "Single Pot to Full Villa Setup",
        detail:
          "Pick backyard fruit grafts, balcony flowers, indoor air-purifiers, or full Korean Velvet lawn installation.",
      },
      {
        title: "Live Video Yard Selection",
        detail:
          "Verify plant heights, flowering condition, and pot health on WhatsApp video before van dispatch.",
      },
    ],
    bodyParagraphs: [
      "When searching for the nearest plant nursery or best gardens in Visakhapatnam (Vizag), Vijayawada, Rajahmundry, Kakinada, or Hyderabad, visiting small roadside resellers often means sun-stressed plants at inflated prices. Nandi Nursery & Gardens (Nandhi Nursery) grows stock directly across fertile alluvial beds so every sapling arrives vibrant and well-rooted.",
      "From single-family apartment balconies and coastal villa lawns to 10-acre estate plantations, our horticulturists tailor plant selection to your exact soil, sunlight, and coastal wind conditions.",
    ],
    faqs: [
      {
        question:
          "Can home gardeners order plants without large wholesale minimums?",
        answer:
          "Yes! Across Coastal Andhra Pradesh and metro hubs we provide single-specimen palms, terrace fruit sets, flowering packs, and residential lawn turf rolls.",
      },
    ],
  },
  {
    slug: "best-gardens-landscaping-india",
    eyebrow: "Landscape design & garden showcase",
    h1: "Best Gardens &",
    h1Accent: "Turnkey Landscaping",
    lead: "Crafting lush, enduring gardens across villas, resorts, rooftops, and commercial campuses—combining Korean Velvet turf, flowering perennials, privacy bamboo, and automated drip irrigation.",
    metaTitle:
      "Best Gardens & Turnkey Garden Landscaping in Vizag, Vijayawada & South India | Nandi Nursery",
    metaDesc:
      "Transform empty plots, villas, and terraces into India's best gardens. Custom garden design, lawn turf laying, vertical screens & drip irrigation by Nandi Nursery & Gardens.",
    keywords: [
      "best gardens in vizag",
      "best gardens in vijayawada",
      "garden landscaping company",
      "villa garden design",
      "terrace garden makers",
    ],
    highlights: [
      {
        title: "Coastal & Heat-Smart Palettes",
        detail:
          "Every garden pairs resilient native trees with effortless tropical blooms suited to Indian summers.",
      },
      {
        title: "Fresh Morning-Cut Lawn Carpets",
        detail:
          "Zero-weed Korean Velvet Zoysia and Bermuda 419 laid over laser-graded porous soil beds.",
      },
      {
        title: "Zero Middleman Plant Pricing",
        detail:
          "Direct nursery supply cuts total garden creation cost while upgrading mature tree and palm sizes.",
      },
    ],
    bodyParagraphs: [
      "A great garden thrives effortlessly when every plant matches its microclimate. Our garden architects combine architectural canopy height (Terminalia Mantaly, Royal Palms), mid-level seasonal blooms (Hibiscus, Bougainvillea, Dwarf Ixora), and clean edge covers (Mondo Grass, Wedelia) backed by automated timer drip lines.",
    ],
    faqs: [
      {
        question: "How long does a complete villa or terrace garden take?",
        answer:
          "Terrace gardens install cleanly in 2–5 days, while complete villa soil grading, lawn turf, palm placement, and drip irrigation complete in 7–21 days.",
      },
    ],
  },
  {
    slug: "home-garden-plants-online",
    eyebrow: "Residential garden center",
    h1: "Home & Terrace",
    h1Accent: "Garden Plants",
    lead: "Curated low-maintenance flowering ornamentals, early-fruiting terrace mango & guava grafts, bamboo privacy screens, and air-purifying indoor houseplants delivered fresh from our growing beds.",
    metaTitle:
      "Home Garden & Terrace Plants Online | Fruit Grafts & Flowers | Nandi Nursery",
    metaDesc:
      "Shop shade-hardened indoor air purifiers, terrace grafted fruit trees, hibiscus, bougainvillea & lawn turf rolls for Indian home gardens from Nandi Nursery & Gardens.",
    keywords: [
      "home garden plants online",
      "terrace garden plants nursery",
      "indoor plants nursery",
      "flowering plants for indian home garden",
    ],
    highlights: [
      {
        title: "Fruiting in 12 Months",
        detail:
          "Dwarf Thai Mango, Taiwan Pink Guava, and Seedless Kagzi Lime grafts suited to 20-inch planters.",
      },
      {
        title: "Air-Purifying Indoor Stock",
        detail:
          "75% shade-acclimatized ZZ Plant, Snake Plant, Fiddle Leaf Fig, Monstera, and Areca Palms.",
      },
      {
        title: "Non-Invasive Privacy Bamboo",
        detail:
          "Clumping Golden and Buddha Belly Bamboo that screen boundary walls cleanly.",
      },
    ],
    bodyParagraphs: [
      "Home gardens succeed when plants arrive acclimatized to real household conditions rather than forced inside chemical greenhouses. Our nursery team guides potting soil ratios, watering schedules, and sunlight placement for effortless year-round growth.",
    ],
    faqs: [
      {
        question: "Which indoor plants survive low-light bedrooms and offices?",
        answer:
          "Sansevieria Snake Plant, ZZ Plant (Zamioculcas), and multi-cane Areca Palms thrive cleanly in indirect room light with light fortnightly watering.",
      },
    ],
  },
  {
    slug: "bulk-plants-supplier",
    eyebrow: "DIRECT FARM-GATE INFRASTRUCTURE SUPPLY",
    h1: "India's Reliable",
    h1Accent: "Bulk Plants Supplier",
    lead: "Supplying 500+ contiguous acres of root-trained avenue trees, architectural palms, flowering shrubs, and fresh lawn turf directly to infrastructure tenders and commercial developments across India.",
    metaTitle:
      "Bulk Plants Supplier India | Commercial Wholesale Nursery | Nandi Nursery & Gardens",
    metaDesc:
      "Nandi Nursery & Gardens is a premier bulk plants supplier in India for NHAI highways, townships, and landscaping contractors. Direct farm-gate pricing & 98.4% survival.",
    keywords: [
      "bulk plants supplier",
      "bulk plants supplier india",
      "commercial landscaping plants wholesale",
      "bulk trees for highways",
    ],
    highlights: [
      {
        title: "Uniform Tender-Grade Sizing",
        detail:
          "Consistent trunk calipers (1.5\"–4\") and uniform poly-bag gauges ready for NHAI & CPWD site inspection.",
      },
      {
        title: "24/7 Container Loading Bays",
        detail:
          "Dedicated farm-gate marshalling yard handling 17ft Eicher, 22ft, and 32ft multi-axle racked trucks.",
      },
      {
        title: "100% Compliance Documentation",
        detail:
          "GST B2B tax invoices, e-way bills, and agricultural transit phytosanitary clearances issued with every drop.",
      },
    ],
    bodyParagraphs: [
      "Procuring plant stock through multi-tier urban resellers routinely inflates commercial landscaping budgets by 40% to 120% while introducing root-shock from unacclimatized transfers. Nandi Nursery & Gardens (also searched as Nandhi Nursery & Gardens) operates direct growing grounds where every sapling is raised from seed, graft, or cutting in fertile alluvial loam.",
      "Whether your Bill of Quantities (BOQ) calls for 400 Peltophorum avenue trees, 8,000 median Bougainvillea bags, or 45,000 sq. ft. of freshly harvested Bermuda 419 turf rolls, our commercial sourcing desk compiles itemized quotations with live stock photos within 2 to 4 hours.",
    ],
    faqs: [
      {
        question: "What is your minimum order quantity (MOQ) for bulk dispatches?",
        answer:
          "Commercial bulk orders generally start at 50–100 saplings for tall avenue trees, 25 stems for specimen palms, 500 bags for shrubs, or 1,000 sq. ft. for lawn turf (plus retail/estate starter packs for local and villa garden deliveries).",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier",
    eyebrow: "CERTIFIED HORTICULTURAL GROWER NETWORK",
    h1: "Certified Direct",
    h1Accent: "Wholesale Plants Supplier",
    lead: "Direct grower pricing with zero brokerage on 150+ field-hardened varieties—spanning avenue shade trees, ornamental palms, grafted fruit crops, and biophilic indoor collections.",
    metaTitle:
      "Wholesale Plants Supplier in India | Direct Grower Nursery | Nandi Nursery",
    metaDesc:
      "Source directly from Nandi Nursery & Gardens, a certified wholesale plants supplier and seller in India offering farm-gate prices, bulk catalogs & nationwide racked transit.",
    keywords: [
      "wholesale plants supplier",
      "wholesale plants seller in india",
      "direct farm gate plant nursery",
      "wholesale nursery price india",
    ],
    highlights: [
      {
        title: "Direct Grower Farm Rates",
        detail:
          "Save 35%–55% compared to urban transit nurseries by booking straight from our growing blocks.",
      },
      {
        title: "Alluvial Root Encapsulation",
        detail:
          "Fibrous feeder root systems bind natural moisture inside burlap root-balls during highway travel.",
      },
      {
        title: "Wholesale + Retail Flexibility",
        detail:
          "Dedicated B2B BOQ desk for contractors alongside curated garden packs for homeowners & boutique designers.",
      },
    ],
    bodyParagraphs: [
      "As both a wholesale production nursery and a curated garden center, Nandi Nursery & Gardens bridges commercial volume with botanical craftsmanship. Landscape architects, garden designers, municipal buyers, and nursery resellers nationwide trust our standardized grading and transparent pricing tiers.",
    ],
    faqs: [
      {
        question: "Do retail garden centers and resellers purchase from you?",
        answer:
          "Yes! Dozens of regional garden centers across South, West, and Central India source monthly mixed container loads of Bougainvillea, grafted fruit saplings, indoor palms, and ornamental shrubs directly from us.",
      },
    ],
  },
  {
    slug: "landscaping-projects-nationwide",
    eyebrow: "TURNKEY LANDSCAPE & INFRASTRUCTURE PARTNERSHIP",
    h1: "Landscaping Plants &",
    h1Accent: "Garden Projects Nationwide",
    lead: "Comprehensive flora supply and turnkey landscape design packages for NHAI expressways, IT tech parks, luxury villas, resorts, and residential terrace gardens.",
    metaTitle:
      "Landscaping Plants Online & Garden Projects Nationwide | Nandi Nursery",
    metaDesc:
      "Wholesale plants online for landscaping and gardening projects nationwide plus turnkey villa garden design, lawn turf installation, and drip irrigation.",
    keywords: [
      "wholesale plants online for landscaping and gardening projects nationwide",
      "turnkey garden landscaping india",
      "villa garden design nursery",
      "tech park landscape plants",
    ],
    highlights: [
      {
        title: "Highways & Infrastructure",
        detail:
          "Conocarpus, Neem, Pongamia, Bougainvillea & Wedelia packages engineered for zero-fuss highway medians.",
      },
      {
        title: "Luxury Villas & Resorts",
        detail:
          "Silver Bismarckia, Foxtail Palms, Korean Velvet lawns, and vertical Golden Bamboo privacy walls.",
      },
      {
        title: "Home & Terrace Sanctuaries",
        detail:
          "Custom residential planting blueprints, drip irrigation, organic soil blending, and seasonal floral upkeep.",
      },
    ],
    bodyParagraphs: [
      "Great landscaping succeeds when architectural vision meets regionally adapted plants. Our horticultural advisors work directly with project engineers, architects, and homeowners to specify sun-appropriate, water-smart palettes that establish rapidly and stay lush year after year.",
    ],
    faqs: [
      {
        question: "Can we send CAD plant schedules or architect BOQs for pricing?",
        answer:
          "Yes—simply email or WhatsApp your Excel/PDF BOQ sheet and we return an itemized farm-gate + freight quote within 2–4 business hours.",
      },
    ],
  },
  {
    slug: "kadiyam-nursery-wholesale",
    eyebrow: "HERITAGE HORTICULTURE CAPITAL NETWORK",
    h1: "Delta-Grown Excellence:",
    h1Accent: "Kadiyam Wholesale Direct",
    lead: "Tap into India's legendary alluvial riverbed nursery ecosystem—delivering field-grown resilience, deeper fibrous roots, and 98.4% post-transplant survival nationwide.",
    metaTitle:
      "Kadiyam Nursery Wholesale Direct | Delta Alluvial Plants | Nandi Nursery",
    metaDesc:
      "Procure alluvial delta-grown wholesale plants direct from India's premier horticulture hub. Authentic pricing, specimen palms, avenue trees & fruit grafts.",
    keywords: [
      "kadiyam nursery wholesale",
      "kadiyam wholesale plants price list",
      "alluvial delta plant nursery india",
    ],
    highlights: [
      {
        title: "Mineral-Rich Alluvial Soil",
        detail:
          "Balanced pH 6.5–7.2 silt fosters abundant fibrous root hairs that anchor instantly at destination sites.",
      },
      {
        title: "100% Open-Sun Hardened",
        detail:
          "Trees and palms grow under full coastal tropical light so they don't scorch in harsh inland summers.",
      },
      {
        title: "Unified Single-Yard Consolidation",
        detail:
          "Skip negotiating with 15 small plots—load multi-category trees, palms, shrubs, and turf in one coordinated drop.",
      },
    ],
    bodyParagraphs: [
      "For generations, India's fertile East Godavari delta belt has supplied the nation's finest avenues, royal gardens, and commercial orchards. Nandi Nursery & Gardens pairs this timeless alluvial soil advantage with modern phytosanitary compliance, digital inventory tracking, and protective multi-tier container logistics.",
    ],
    faqs: [
      {
        question: "Can buyers or landscape architects visit the growing beds?",
        answer:
          "Always! We welcome project engineers, landscape architects, and villa owners to inspect blocks in person or request a live WhatsApp video walk before dispatch.",
      },
    ],
  },
];

export const globalProcurementFaqs = [
  {
    id: "faq-moq",
    question:
      "Do you serve both bulk commercial contractors AND individual home garden buyers?",
    answer:
      "Yes! Nandi Nursery & Gardens operates a dedicated Commercial B2B Sourcing Desk (supporting 50-tree to 50,000-plant container loads across 28 states) alongside a Residential Garden Center & Landscaping Division for villa lawns, terrace fruit pots, flowering combos, and residential makeovers.",
  },
  {
    id: "faq-spelling",
    question:
      "Are Nandi Nursery & Gardens and Nandhi Nursery & Gardens the same nursery?",
    answer:
      "Yes—our brand emblem and formal seal read 'Nandi Nursery & Gardens', and customers frequently search or write 'Nandhi Nursery & Gardens'. Both refer to our single unified wholesale plant nursery and garden design center.",
  },
  {
    id: "faq-survival",
    question:
      "How do you maintain a 98.4% survival index across multi-day interstate highway transit?",
    answer:
      "Plants are sun-hardened in open fields, root-dipped with organic hydrogel and seaweed extracts 12 hours prior to dispatch, and loaded onto horizontal steel/timber racks inside breathable covered containers so stems never snap or overheat.",
  },
  {
    id: "faq-docs",
    question:
      "What documentation is provided for government, NHAI, CPWD, and corporate tenders?",
    answer:
      "Every commercial consignment includes a 100% GST tax invoice, portal-verified E-Way bill, species count packing slip, and agricultural transit phytosanitary health clearance certificate.",
  },
  {
    id: "faq-turf",
    question:
      "How fresh is your Korean Velvet and Bermuda 419 natural lawn grass upon delivery?",
    answer:
      "Turf rolls are machine-harvested exclusively at dawn on the scheduled dispatch day and shipped on palletized ventilated decks, arriving moist and ready to root within 7 to 10 days.",
  },
  {
    id: "faq-quote",
    question: "How quickly can I get an itemized quote for a BOQ or home garden plan?",
    answer:
      "Use our interactive Freight & Quote Calculator on this site or forward your species list via WhatsApp or email—our agronomy desk sends itemized pricing with live stock photographs within 2 to 4 business hours.",
  },
];

export const sectorMatrixData = {
  nhai: {
    title: "NHAI Highways & Smart Cities",
    tag: "CPWD & NHAI Compliant",
    spec: '8ft – 16ft Root-Trained Avenue Trees (14"–21" Bags / Hessian Root-Ball)',
    varieties:
      "Peltophorum, Azadirachta indica (Neem), Pongamia, Tabebuia Rosea, Bougainvillea Medians, Wedelia",
    capacity: "180 – 450 Trees + 2,000 Median Shrubs per Multi-Axle Container",
  },
  corporate: {
    title: "IT Campuses, Townships & Resorts",
    tag: "Architectural Grade",
    spec: "Specimen Palms (10ft–22ft), Pagoda Trees & Fresh-Cut Turf Rolls",
    varieties:
      "Terminalia Mantaly, Royal Palm, Foxtail Palm, Silver Bismarckia, Korean Velvet Turf, Fiddle Leaf Fig",
    capacity: "Consolidated FTL Drops with Staggered Site Unloading Schedules",
  },
  home: {
    title: "Home Gardens, Villas & Terraces",
    tag: "Turnkey & Retail Packs",
    spec: "Potted Flowering Combos, Dwarf Fruit Grafts & Courtyard Screening",
    varieties:
      "Thai All-Time Mango, Taiwan Pink Guava, Hibiscus, Dwarf Ixora, Golden Bamboo, ZZ & Snake Plants",
    capacity: "Curated Estate Packs, Local Delivery & Garden Installation Services",
  },
  orchard: {
    title: "High-Density Fruit Orchards",
    tag: "True-to-Type Mother Grafts",
    spec: "Clonal Veneer-Grafted & Air-Layered Saplings (12-Month Fruiting)",
    varieties:
      "Thai Katimon Mango, Taiwan Pink Guava, Seedless Kagzi Lime, Hybrid Tender Coconut",
    capacity: "500 – 1,200 Grafts per Truckload + Complimentary Drip Spacing Map",
  },
};

export interface GardenServicePackage {
  slug: string;
  title: string;
  subtitle: string;
  idealFor: string;
  deliverables: string[];
  timeline: string;
}

export const gardenServices: GardenServicePackage[] = [
  {
    slug: "villa-landscape-turnkey",
    title: "Luxury Villa & Farmhouse Turnkey Landscaping",
    subtitle:
      "End-to-end site grading, pathway stone borders, turf installation, privacy bamboo, and specimen palm curation.",
    idealFor: "Independent bungalows, weekend farmhouses, gated community plots",
    deliverables: [
      "3D/2D botanical planting layout & sun-shade mapping",
      "Red earth + compost + river sand bed preparation",
      "Korean Velvet or Bermuda 419 fresh lawn laying",
      "Automated pop-up sprinklers & inline drip irrigation",
    ],
    timeline: "7 – 21 Days Complete Execution",
  },
  {
    slug: "terrace-balcony-sanctuary",
    title: "Terrace Rooftop & Urban Balcony Garden Setup",
    subtitle:
      "Structural-lightweight planters, UV grow-bag fruit trees, colorful perennials, and mess-free drip micro-irrigation.",
    idealFor: "Apartments, penthouses, cafes & residential rooftops",
    deliverables: [
      "Waterproofing-friendly lightweight cocopeat-perlite soil mix",
      "Dwarf Thai Mango, Guava & Citrus terrace fruit containers",
      "Vertical privacy screens & flowering pergola arches",
      "Timer-controlled drip watering kits for effortless travel",
    ],
    timeline: "2 – 5 Days Clean Installation",
  },
  {
    slug: "corporate-biophilic-greening",
    title: "Corporate Office, Tech Park & Hospitality Greening",
    subtitle:
      "Acclimatized air-purifying indoor plant installations, outdoor campus avenues, and AMC maintenance contracts.",
    idealFor: "IT offices, hospitals, boutique hotels, educational campuses",
    deliverables: [
      "Shade-hardened ZZ, Snake Plant, Fiddle Leaf Fig & Monstera planters",
      "Outdoor central lawns, focal palms & flowering walkways",
      "100% GST invoicing & quarterly plant health replacement AMC",
    ],
    timeline: "3 – 14 Days Rapid Deployment",
  },
];

export function getPillarBySlug(slug: string): PillarPageData | undefined {
  return pillarPages.find((p) => p.slug === slug);
}
