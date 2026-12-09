export interface CityCorridor {
  slug: string;
  cityName: string;
  state: string;
  region: "South" | "West" | "North" | "East";
  distanceKm: number;
  transitHours: string;
  highwayCorridor: string;
  localClimateNote: string;
  topDemandCategories: string[];
  popularProjects: string[];
  metaTitle: string;
  metaDesc: string;
  headline: string;
  narrative: string;
  faqs: { question: string; answer: string }[];
}

export const cityCorridors: CityCorridor[] = [
  {
    slug: "wholesale-plants-supplier-bangalore",
    cityName: "Bengaluru",
    state: "Karnataka",
    region: "South",
    distanceKm: 790,
    transitHours: "14 – 16 hrs (Overnight Racked Truck)",
    highwayCorridor: "NH-16 → NH-44 Anantapur–Devanahalli Freight Corridor",
    localClimateNote:
      "Bengaluru's mild plateau climate (14°C–34°C) favors rapid root flush for Tabebuia Rosea, Terminalia Mantaly, Korean Velvet Lawn Grass, and shade-house indoor flora.",
    topDemandCategories: [
      "Tabebuia Rosea & Avenue Trees",
      "Korean Velvet Turf Rolls",
      "IT Campus Biophilic Foliage",
      "Terrace Grafted Fruit Plants",
    ],
    popularProjects: [
      "Whitefield & Outer Ring Road Tech Parks",
      "Sarjapur & Devanahalli Villa Townships",
      "Residential Balcony & Terrace Makeovers",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Bengaluru | Bulk & Garden Plants | Nandi Nursery",
    metaDesc:
      "Direct farm-gate wholesale plants supplier delivering to Bengaluru & Karnataka in 14–16 hrs. Avenue trees, Tabebuia Rosea, Korean Velvet turf & terrace garden plants.",
    headline:
      "Direct Farm-Gate Wholesale & Garden Plants Delivered Across Bengaluru",
    narrative:
      "From Sarjapur Road villa townships and Whitefield IT SEZs to Hebbal residential terrace gardens, Nandi Nursery & Gardens dispatches overnight racked container consignments arriving fresh before dawn—eliminating local urban middleman markups of 40%–90%.",
    faqs: [
      {
        question:
          "How fast can wholesale plants or lawn turf reach Bengaluru sites?",
        answer:
          "Freshly cut lawn turf and racked plant consignments arrive in Bengaluru within 14 to 16 hours overnight, ensuring turf roots within 7 days and leaves show zero wilt.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-hyderabad",
    cityName: "Hyderabad",
    state: "Telangana",
    region: "South",
    distanceKm: 425,
    transitHours: "8 – 10 hrs (Same-Night Dispatch)",
    highwayCorridor: "NH-16 → NH-65 Vijayawada–Suryapet–ORR Express Corridor",
    localClimateNote:
      "Hyderabad's warm Deccan plateau and granite-rich red soils thrive with sun-hardened Neem, Peltophorum, Silver Bismarckia, Golden Bamboo, and Bermuda 419 turf.",
    topDemandCategories: [
      "HMDA / ORR Highway Avenue Trees",
      "Bermuda 419 Villa Lawns",
      "Foxtail & Royal Palms",
      "Grafted Mango & Guava Orchards",
    ],
    popularProjects: [
      "HITEC City, Gachibowli & Kokapet High-Rises",
      "Shamshabad & Shankarpally Farmhouses",
      "Telangana Municipal Avenue Corridors",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Hyderabad | Bulk Landscape & Farm Plants | Nandi Nursery",
    metaDesc:
      "Same-night wholesale plants delivery to Hyderabad & Telangana (8–10 hrs). Bulk avenue trees, palms, Bermuda turf & farmhouse fruit grafts from Nandi Nursery & Gardens.",
    headline:
      "8–10 Hour Express Plant & Turf Supply to Hyderabad & Telangana",
    narrative:
      "Our primary highway link connects directly into Hyderabad's Outer Ring Road (ORR) in under 10 hours—making Nandi Nursery & Gardens the preferred direct farm supplier for Kokapet luxury skyscrapers, Shankarpally farm estates, and HMDA greening contractors.",
    faqs: [
      {
        question:
          "Do you deliver full-truckload avenue trees and lawn grass directly to Hyderabad Outer Ring Road sites?",
        answer:
          "Yes, we operate daily 17ft, 22ft, and 32ft racked trucks directly to Kokapet, Tellapur, Shamshabad, Mokila, and Kompally with full GST and e-way compliance.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-chennai",
    cityName: "Chennai",
    state: "Tamil Nadu",
    region: "South",
    distanceKm: 615,
    transitHours: "11 – 13 hrs (Coastal NH-16 Express)",
    highwayCorridor: "NH-16 East Coast Freight Expressway",
    localClimateNote:
      "Chennai's coastal humidity and saline sea breeze favor salt-tolerant Pongamia, Conocarpus, Royal Palms, Dwarf Tender Coconut, Hibiscus, and Korean Velvet turf.",
    topDemandCategories: [
      "Coastal Salt-Tolerant Avenue Trees",
      "Royal & Foxtail Palms",
      "Dwarf Tender Coconut & Mango Grafts",
      "Korean Velvet Lawn Carpets",
    ],
    popularProjects: [
      "OMR & ECR Beachfront Villas & Resorts",
      "Sriperumbudur & Oragadam Industrial Parks",
      "Chennai Villa & Courtyard Gardens",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Chennai | Coastal Palms & Garden Plants | Nandi Nursery",
    metaDesc:
      "11–13 hr coastal freight delivery to Chennai, ECR & OMR. Salt-tolerant avenue trees, Royal Palms, coconut grafts & fresh lawn carpets from Nandi Nursery & Gardens.",
    headline:
      "Coastal-Hardened Nursery Stock & Garden Design for Chennai & ECR",
    narrative:
      "Plants grown in humid coastal delta air adapt instantaneously to Chennai's ECR villas, OMR IT campuses, and Oragadam industrial belts without climate shock.",
    faqs: [
      {
        question:
          "Which trees and palms survive Chennai coastal salt breeze best?",
        answer:
          "Pongamia pinnata, Peltophorum, Cuban Royal Palm, Dwarf Coconut, Bougainvillea, and Wedelia thrive vigorously along ECR and coastal Chennai corridors.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-coimbatore",
    cityName: "Coimbatore",
    state: "Tamil Nadu",
    region: "South",
    distanceKm: 930,
    transitHours: "16 – 19 hrs (Night Climate-Racked Fleet)",
    highwayCorridor: "NH-16 → NH-44 Salem–Avinashi–Coimbatore Corridor",
    localClimateNote:
      "Kongu belt's warm agricultural soil and Western Ghats breeze excel for commercial grafted fruit orchards, Golden Bamboo privacy screens, and bungalow lawns.",
    topDemandCategories: [
      "Commercial Fruit Orchards (Mango, Guava, Coconut)",
      "Villa & Bungalow Garden Packages",
      "Golden Bamboo & Flowering Shrubs",
    ],
    popularProjects: [
      "Pollachi & Anaimalai Farm Estates",
      "Race Course & Saravanampatti Villas",
      "Industrial & Educational Campuses",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Coimbatore | Fruit Grafts & Villa Gardens | Nandi Nursery",
    metaDesc:
      "Supplying bulk fruit grafts, palms, flowering shrubs & lawn turf directly to Coimbatore, Pollachi, Tiruppur & Erode.",
    headline:
      "Direct Nursery Supply for Coimbatore, Pollachi & Western Tamil Nadu",
    narrative:
      "Serving Coimbatore's thriving farmstay estates, Pollachi coconut/mango groves, and contemporary villa gardens with true-to-type grafted fruit saplings and ornamental flora.",
    faqs: [
      {
        question:
          "Can Coimbatore orchard owners order mixed truckloads of Mango, Guava, and Coconut grafts?",
        answer:
          "Yes! You can combine multiple grafted fruit varieties alongside border bamboo or flowering shrubs in a single consolidated delivery.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-mumbai",
    cityName: "Mumbai MMR",
    state: "Maharashtra",
    region: "West",
    distanceKm: 1180,
    transitHours: "24 – 28 hrs (Multi-Axle Covered Container)",
    highwayCorridor: "NH-65 → Pune Expressway → Navi Mumbai / MMR Corridor",
    localClimateNote:
      "Mumbai's intense monsoon rains and salty coastal air demand sturdy Royal Palms, Foxtail Palms, Areca screens, Bougainvillea, and salt-resilient hedges.",
    topDemandCategories: [
      "High-Rise Podium Palms & Shrubs",
      "Monsoon-Resilient Ground Covers",
      "Terrace & Biophilic Lobby Foliage",
    ],
    popularProjects: [
      "Thane, Navi Mumbai & Panvel Townships",
      "Alibaug & Karjat Luxury Weekend Villas",
      "BKC Corporate Atriums & Rooftop Terraces",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Mumbai & Navi Mumbai | Nandi Nursery",
    metaDesc:
      "Multi-tier container wholesale plants delivery to Mumbai, Thane, Navi Mumbai & Alibaug. Royal palms, podium shrubs & terrace garden plants.",
    headline:
      "Climate-Racked Container Plant Supply for Mumbai, Thane & Alibaug",
    narrative:
      "Our horizontal steel-racked closed containers protect tall architectural palms and indoor foliage across the 24–28 hr journey to Thane townships, BKC towers, and Alibaug beachfront villas.",
    faqs: [
      {
        question:
          "How are plants protected during 24+ hour transit to Mumbai and Alibaug?",
        answer:
          "Every consignment receives anti-transpirant organic moisture sealing, multi-tier wooden/steel decking so pots never crush, and closed tarpaulin wind protection.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-pune",
    cityName: "Pune",
    state: "Maharashtra",
    region: "West",
    distanceKm: 1030,
    transitHours: "20 – 24 hrs (Express Container Fleet)",
    highwayCorridor: "NH-65 Solapur–Pune Freight Express",
    localClimateNote:
      "Pune's pleasant Sahyadri climate supports lush Tabebuia Rosea, Fiddle Leaf Fig, Terminalia Mantaly, Korean Velvet lawns, and grafted orchards.",
    topDemandCategories: [
      "Township Avenue & Shade Trees",
      "IT Park Turf & Flowering Shrubs",
      "Lonavala & Mulshi Villa Landscaping",
    ],
    popularProjects: [
      "Hinjawadi, Kharadi & Baner Tech Parks",
      "Lonavala & Lavasa Resort Estates",
      "Pune Urban Villa Communities",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Pune | Hinjawadi & Lonavala Landscaping | Nandi Nursery",
    metaDesc:
      "Direct wholesale nursery supply to Pune, Hinjawadi, Kharadi & Lonavala in 20–24 hrs. Bulk avenue trees, palms, shrubs & lawn turf.",
    headline:
      "Reliable Bulk Nursery Deliveries Across Pune, Hinjawadi & Lonavala",
    narrative:
      "Trusted by Pune landscape contractors for on-schedule multi-axle tree drops into Hinjawadi IT hubs, Kharadi townships, and hill-station villa estates around Lonavala.",
    faqs: [
      {
        question:
          "Do you deliver full GST invoices and phytosanitary clearance for Maharashtra checkposts?",
        answer:
          "Yes, every interstate load carries GST tax invoices, e-way bills, and official transit phytosanitary certification.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-kochi",
    cityName: "Kochi & Kerala",
    state: "Kerala",
    region: "South",
    distanceKm: 1080,
    transitHours: "20 – 24 hrs (NH-544 Container Corridor)",
    highwayCorridor: "NH-16 → Salem → NH-544 Palakkad–Thrissur–Kochi",
    localClimateNote:
      "Kerala's tropical monsoon belt loves exotic fruit grafts (Thai Mango, Pink Guava, Rambutan-compatible beds), Heliconia, Areca, and Korean Velvet turf.",
    topDemandCategories: [
      "Tropical Resort Palms & Heliconia",
      "Dwarf Fruit Grafts & Home Orchards",
      "Korean Velvet & Mondo Shade Carpets",
    ],
    popularProjects: [
      "Fort Kochi & Kumarakom Backwater Resorts",
      "Kakkanad Infopark & Luxury Villas",
      "Traditional Nalukettu Courtyard Gardens",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Kochi & Kerala | Tropical Resort & Fruit Plants",
    metaDesc:
      "Direct wholesale tropical palms, flowering shrubs, grafted fruits & courtyard plants delivered across Kochi, Thrissur, Calicut & Trivandrum.",
    headline:
      "Tropical Resort Flora & Grafted Fruit Nursery Supply for Kerala",
    narrative:
      "Delivering lush tropical palms, courtyard Mondo Grass, and early-fruiting Thai Mango & Pink Guava grafts cleanly into Kochi, Thrissur, and Trivandrum.",
    faqs: [
      {
        question:
          "Which lawn grass handles Kerala shade and monsoon humidity cleanly?",
        answer:
          "Korean Velvet grass (sun/semi-shade) on sandy raised beds and Ophiopogon Mondo Grass under dense tree canopy perform best in Kerala.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-delhi-ncr",
    cityName: "Delhi NCR",
    state: "Delhi / Haryana / UP",
    region: "North",
    distanceKm: 1750,
    transitHours: "40 – 48 hrs (Long-Haul Racked Container)",
    highwayCorridor: "NH-16 → NH-44 Nagpur–Agra–Gurugram Express Corridor",
    localClimateNote:
      "Delhi NCR's seasonal 4°C winter to 46°C summer extremes require sun-hardened Neem, Pongamia, Bougainvillea, Terminalia, and indoor air-purifying plants.",
    topDemandCategories: [
      "Pollution-Scrubbing Avenue Trees",
      "Indoor Air-Purifying Office Flora",
      "Farmhouse Palms & Bermuda 419 Turf",
    ],
    popularProjects: [
      "Gurugram Golf Course Road Luxury Condos",
      "Noida & Greater Noida Expressway Estates",
      "Chhatarpur & Mehrauli Farmhouse Lawns",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Delhi NCR, Gurugram & Noida | Nandi Nursery",
    metaDesc:
      "Pan-India racked container dispatch to Delhi NCR, Gurugram, Noida & Faridabad. Pollution-tolerant avenue trees, palms & indoor air-purifying plants.",
    headline:
      "Extreme-Weather Hardened Plants & Air Purifiers for Delhi NCR",
    narrative:
      "Delivering full multi-axle container loads across North India for Gurugram luxury towers, Noida expressway medians, and Chhatarpur estate lawns.",
    faqs: [
      {
        question:
          "Can tropical palms survive North Indian winter fog in Gurugram and Noida?",
        answer:
          "Foxtail Palms, Royal Palms (mature trunked stock), Silver Bismarckia, and indoor air-purifiers adapt robustly across NCR when planted before peak January frost.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-kolkata",
    cityName: "Kolkata",
    state: "West Bengal",
    region: "East",
    distanceKm: 1090,
    transitHours: "22 – 26 hrs (NH-16 Golden Quadrilateral East)",
    highwayCorridor: "Direct NH-16 East Coast Highway Corridor",
    localClimateNote:
      "Kolkata's humid alluvial river plains align directly with our delta-grown stock—yielding near-zero transplant shock on avenues, palms, and seasonal hedges.",
    topDemandCategories: [
      "Avenue Trees & Flowering Bougainvillea",
      "Architectural Royal Palms",
      "Rajarhat Township Turf & Hedges",
    ],
    popularProjects: [
      "New Town & Rajarhat Smart City Projects",
      "Salt Lake Sector V IT Campuses",
      "Heritage Bungalow & Club Lawns",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Kolkata & Rajarhat | Nandi Nursery",
    metaDesc:
      "Direct NH-16 wholesale plant transport to Kolkata, Rajarhat New Town & Salt Lake in 22–26 hrs. Avenue trees, palms, shrubs & lawn carpets.",
    headline:
      "Direct NH-16 Wholesale Plant Freight to Kolkata & West Bengal",
    narrative:
      "Straight up the NH-16 expressway corridor, our racked trucks serve Rajarhat smart townships, Salt Lake corporate parks, and Eastern India landscaping projects.",
    faqs: [
      {
        question:
          "Why source delta-grown plants for Kolkata and Eastern India?",
        answer:
          "Alluvial river soil profiles and humid coastal climate adaptation closely match West Bengal conditions, resulting in rapid establishment.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-ahmedabad",
    cityName: "Ahmedabad",
    state: "Gujarat",
    region: "West",
    distanceKm: 1520,
    transitHours: "32 – 36 hrs (Covered Racked Freight)",
    highwayCorridor: "NH-65 → Pune → Surat → Ahmedabad Express Corridor",
    localClimateNote:
      "Gujarat's dry heat and alkaline soil pockets demand ultra-tough Neem, Pongamia, Bougainvillea, Tecoma, Silver Bismarckia, and Bermuda 419.",
    topDemandCategories: [
      "Drought-Hardy Highway Avenue Trees",
      "Bougainvillea & Tecoma Medians",
      "GIFT City & Farmhouse Specimen Palms",
    ],
    popularProjects: [
      "GIFT City Gandhinagar Landscapes",
      "SG Highway Corporate Developments",
      "Sanand Industrial & Villa Golf Estates",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Ahmedabad & Gandhinagar | Nandi Nursery",
    metaDesc:
      "Heat-hardened bulk landscaping plants delivered to Ahmedabad, GIFT City, Surat & Vadodara. Neem, Bougainvillea, Palms & Bermuda turf.",
    headline:
      "Arid-Tolerant Avenue Trees & Landscape Flora for Gujarat & GIFT City",
    narrative:
      "Engineered for high heat and water-wise landscapes across Ahmedabad, GIFT City Gandhinagar, Surat, and Vadodara.",
    faqs: [
      {
        question:
          "Which species thrive best in Ahmedabad summer temperatures above 44°C?",
        answer:
          "Azadirachta indica (Neem), Pongamia, Bougainvillea, Tecoma, Silver Bismarckia, and Bermuda 419 thrive in peak Gujarat heat.",
      },
    ],
  },
];

export function getCityBySlug(slug: string): CityCorridor | undefined {
  return cityCorridors.find((c) => c.slug === slug);
}
