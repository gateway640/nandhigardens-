export interface CityCorridor {
  slug: string;
  cityName: string;
  cityAliases: string[];
  state: string;
  region: "Coastal AP" | "South" | "West" | "North" | "East";
  distanceKm: number;
  transitHours: string;
  highwayCorridor: string;
  geo: { latitude: number; longitude: number };
  localSoilType: string;
  localitiesServed: string[];
  localClimateNote: string;
  topDemandCategories: string[];
  popularProjects: string[];
  keywords: string[];
  metaTitle: string;
  metaDesc: string;
  headline: string;
  narrative: string;
  faqs: { question: string; answer: string }[];
}

export const cityCorridors: CityCorridor[] = [
  {
    slug: "best-gardens-plant-nursery-visakhapatnam-vizag",
    cityName: "Visakhapatnam (Vizag)",
    cityAliases: ["Vizag", "Visakhapatnam", "Waltair"],
    state: "Andhra Pradesh",
    region: "Coastal AP",
    distanceKm: 195,
    transitHours: "3.5 – 4.5 hrs (Same-Day Coastal NH-16 Express)",
    highwayCorridor: "NH-16 East Coast Corridor (Tuni – Anakapalli – Vizag)",
    geo: { latitude: 17.6868, longitude: 83.2185 },
    localSoilType: "Coastal red laterite & sandy loam pockets",
    localitiesServed: [
      "MVP Colony",
      "Madhurawada",
      "Rushikonda",
      "Bheemili",
      "Seethammadhara",
      "Gajuwaka",
      "Anakapalli",
      "Pendurthi",
      "Yendada",
    ],
    localClimateNote:
      "Vizag's coastal sea breeze, salt spray, and tropical humidity favor Royal Palms, Foxtail Palms, Dwarf Tender Coconut, Pongamia, Bougainvillea, Hibiscus, and plush Korean Velvet villa lawns.",
    topDemandCategories: [
      "Coastal Villa Lawns & Korean Velvet Turf",
      "Beachfront Royal & Foxtail Palms",
      "Sea-Breeze Hardy Hibiscus & Bougainvillea",
      "Terrace Grafted Mango & Guava Pots",
    ],
    popularProjects: [
      "Rushikonda & Bheemili Beachfront Villas",
      "Madhurawada & Yendada Apartments & Terraces",
      "Vizag Smart City Avenues & Pharma SEZs",
    ],
    keywords: [
      "best gardens in vizag",
      "plant nursery in vizag",
      "best nursery in visakhapatnam",
      "nearest plant nursery vizag",
      "garden landscaping visakhapatnam",
      "lawn grass vizag",
    ],
    metaTitle:
      "Best Gardens & Plant Nursery in Vizag (Visakhapatnam) | Nandi Nursery & Gardens",
    metaDesc:
      "Looking for the best gardens and plant nursery in Vizag (Visakhapatnam)? Nandi Nursery & Gardens delivers direct farm-gate trees, palms, flowering shrubs, Korean lawn grass & turnkey villa/terrace gardens to MVP Colony, Madhurawada, Rushikonda & Gajuwaka in 4 hrs.",
    headline:
      "Best gardens, nursery plants & landscaping in Visakhapatnam (Vizag)",
    narrative:
      "Serving Visakhapatnam in just 3.5 to 4.5 hours along NH-16, Nandi Nursery & Gardens supplies coastal-hardened palms, salt-tolerant avenue trees, flowering terrace plants, fresh dawn-cut lawn turf, and turnkey villa garden setup across MVP Colony, Rushikonda, Madhurawada, and Bheemili.",
    faqs: [
      {
        question:
          "How fast does Nandi Nursery deliver plants and lawn grass to Vizag?",
        answer:
          "Direct NH-16 vans and racked trucks reach Visakhapatnam, Anakapalli, Madhurawada, and Bheemili in 3.5 to 4.5 hours—so fresh lawn carpets and potted garden plants arrive crisp the same day.",
      },
      {
        question:
          "Which plants perform best in Vizag coastal breeze and red laterite soil?",
        answer:
          "Cuban Royal Palm, Foxtail Palm, Pongamia, Dwarf Tender Coconut, Bougainvillea, Hibiscus, Golden Bamboo, and Korean Velvet Grass flourish along Vizag's coastal belt.",
      },
    ],
  },
  {
    slug: "best-gardens-plant-nursery-vijayawada",
    cityName: "Vijayawada",
    cityAliases: ["Vijayawada", "Bezawada", "Krishna Delta"],
    state: "Andhra Pradesh",
    region: "Coastal AP",
    distanceKm: 190,
    transitHours: "3 – 4 hrs (Direct NH-16 Express)",
    highwayCorridor: "NH-16 Eluru – Gannavaram – Vijayawada Corridor",
    geo: { latitude: 16.5062, longitude: 80.648 },
    localSoilType: "Fertile Krishna delta alluvial clay-loam & red earth blends",
    localitiesServed: [
      "Benz Circle",
      "Poranki",
      "Tadepalli",
      "Kanuru",
      "Gollapudi",
      "Gannavaram",
      "Mangalagiri",
      "Patamata",
      "Gunadala",
    ],
    localClimateNote:
      "Vijayawada's sunny river-basin summers (up to 44°C) reward open-sun hardened Neem, Peltophorum, Tabebuia Rosea, All-Time Thai Mango, Taiwan Pink Guava, Bougainvillea, and Bermuda 419 lawns.",
    topDemandCategories: [
      "Villa Lawns & Farmhouse Gardens",
      "Grafted Thai Mango & Pink Guava Orchards",
      "Highway & Commercial Avenue Trees",
      "Balcony Flowering & Indoor Purifier Packs",
    ],
    popularProjects: [
      "Poranki, Tadepalli & Mangalagiri Villa Estates",
      "Gannavaram & Autonagar Commercial Campuses",
      "Benz Circle & Patamata Rooftop Gardens",
    ],
    keywords: [
      "best gardens in vijayawada",
      "plant nursery in vijayawada",
      "nearest nursery vijayawada",
      "garden design vijayawada",
      "lawn grass supplier vijayawada",
      "fruit plants nursery vijayawada",
    ],
    metaTitle:
      "Best Gardens & Plant Nursery in Vijayawada | Direct Supply | Nandi Nursery",
    metaDesc:
      "Discover the best gardens, flowering plants, grafted fruit saplings, lawn turf & wholesale landscaping trees in Vijayawada. 3–4 hr express delivery to Benz Circle, Poranki, Tadepalli, Kanuru & Mangalagiri.",
    headline:
      "Best gardens, wholesale nursery plants & lawn design in Vijayawada",
    narrative:
      "Only 3 to 4 hours via NH-16, Nandi Nursery & Gardens is Vijayawada's direct-grower partner for lush residential lawns, Poranki & Tadepalli farmhouses, grafted mango-guava orchards, and full commercial avenues across the Vijayawada–Guntur capital belt.",
    faqs: [
      {
        question:
          "Do you install natural Korean Velvet or Bermuda 419 lawns in Vijayawada?",
        answer:
          "Yes! Our team delivers freshly harvested lawn turf rolls to Vijayawada within 4 hours of cutting and provides full soil leveling and turf installation across Benz Circle, Poranki, Tadepalli, and Mangalagiri.",
      },
      {
        question:
          "Which shade and flowering trees handle Vijayawada peak summer heat best?",
        answer:
          "Sun-hardened Neem, Peltophorum, Tabebuia Rosea, Cassia Fistula (Amaltas), Bougainvillea, and Tecoma Stans thrive effortlessly in Vijayawada's summer sunshine.",
      },
    ],
  },
  {
    slug: "plant-nursery-gardens-rajahmundry-kadiyam",
    cityName: "Rajahmundry & Kadiyam",
    cityAliases: ["Rajahmundry", "Kadiyam", "Kadiyapuvalasa", "East Godavari"],
    state: "Andhra Pradesh",
    region: "Coastal AP",
    distanceKm: 15,
    transitHours: "30 – 60 mins (Direct Yard Pickup & Local Drop)",
    highwayCorridor: "NH-16 Kadiyam – Dowleswaram – Rajahmundry Belt",
    geo: { latitude: 16.9891, longitude: 81.784 },
    localSoilType: "Pure Godavari alluvial silt loam (pH 6.5–7.2)",
    localitiesServed: [
      "Kadiyam",
      "Kadiyapuvalasa",
      "Danavaipeta",
      "Morampudi",
      "Diwancheruvu",
      "Dowleswaram",
      "Rajanagaram",
    ],
    localClimateNote:
      "Heart of India's Godavari alluvial horticulture zone—ideal year-round growing weather for all 150+ outdoor, fruit, turf, and shade-house botanical varieties.",
    topDemandCategories: [
      "Direct Yard Inspection & Mixed Container Loading",
      "Wholesale Avenue Trees & Palms",
      "Home Garden & Terrace Combo Packs",
      "Turnkey Godavari Villa Landscaping",
    ],
    popularProjects: [
      "Rajahmundry & Diwancheruvu Residential Villas",
      "Pan-India Consolidated B2B Nursery Dispatches",
      "East Godavari Resorts & Farm Estates",
    ],
    keywords: [
      "best nursery in rajahmundry",
      "kadiyam nursery wholesale",
      "plant nursery near me rajahmundry",
      "gardens in rajahmundry",
    ],
    metaTitle:
      "Plant Nursery & Gardens in Rajahmundry & Kadiyam | Nandi Nursery",
    metaDesc:
      "Visit or order direct from Nandi Nursery & Gardens in the Kadiyam–Rajahmundry horticulture belt. Direct farm-gate wholesale plants, fruit grafts, palms & home garden setups.",
    headline:
      "Direct nursery yards & curated gardens in Rajahmundry and Kadiyam",
    narrative:
      "Situated right inside India's fertile East Godavari horticulture corridor, Nandi Nursery & Gardens welcomes Rajahmundry homeowners, orchard farmers, and visiting national contractors for on-site block inspection and same-day delivery.",
    faqs: [
      {
        question:
          "Can visitors inspect plants in person before booking bulk or garden orders?",
        answer:
          "Yes, landscapers, architects, and homeowners are welcome daily from 7 AM to 7 PM to walk our growing blocks or request a live video tour.",
      },
    ],
  },
  {
    slug: "plant-nursery-gardens-kakinada",
    cityName: "Kakinada",
    cityAliases: ["Kakinada", "Samarlakota", "Peddapuram"],
    state: "Andhra Pradesh",
    region: "Coastal AP",
    distanceKm: 60,
    transitHours: "1.5 hrs (Same-Day Coastal Van)",
    highwayCorridor: "NH-216 / ADB Road Kadiyam–Kakinada Corridor",
    geo: { latitude: 16.9891, longitude: 82.2475 },
    localSoilType: "Coastal alluvial & sandy loam",
    localitiesServed: [
      "Sarpavaram",
      "Jagannaickpur",
      "Suryaraopeta",
      "Vakalapudi",
      "Samarlakota",
      "Peddapuram",
    ],
    localClimateNote:
      "Coastal humidity and saline soil belts flourish with Pongamia, Royal Palms, Dwarf Tender Coconut, Areca Palms, Hibiscus, and Korean Velvet turf.",
    topDemandCategories: [
      "Salt-Tolerant Avenue & Port Greening Trees",
      "Villa Lawns & Courtyard Palms",
      "Coconut & Mango Home Fruit Saplings",
    ],
    popularProjects: [
      "Kakinada Smart City & Beach Road Parks",
      "Sarpavaram & Vakalapudi Villa Lawns",
      "Kakinada Port & Industrial Green Belts",
    ],
    keywords: [
      "plant nursery in kakinada",
      "best gardens in kakinada",
      "lawn grass kakinada",
      "garden design kakinada",
    ],
    metaTitle:
      "Best Gardens & Plant Nursery in Kakinada | Direct Supply | Nandi Nursery",
    metaDesc:
      "1.5-hour direct plant and garden supply to Kakinada, Sarpavaram & Samarlakota. Coastal palms, fruit saplings, lawn turf rolls & turnkey garden design.",
    headline: "Coastal plant nursery & garden setups across Kakinada",
    narrative:
      "Serving Kakinada within 90 minutes via ADB Road, we deliver fresh lawn turf, salt-hardy avenues, flowering ornamentals, and residential garden designs tailored for coastal East Godavari homes.",
    faqs: [
      {
        question: "Do you supply single-home garden packages to Kakinada?",
        answer:
          "Yes, Kakinada homeowners receive same-day delivery for lawn carpets, balcony flowering packs, indoor purifiers, and grafted fruit trees.",
      },
    ],
  },
  {
    slug: "plant-nursery-gardens-guntur-amaravati",
    cityName: "Guntur & Amaravati",
    cityAliases: ["Guntur", "Amaravati", "Tenali", "Mangalagiri"],
    state: "Andhra Pradesh",
    region: "Coastal AP",
    distanceKm: 225,
    transitHours: "4 – 5 hrs (NH-16 Capital Region Express)",
    highwayCorridor: "NH-16 Vijayawada – Amaravati – Guntur Corridor",
    geo: { latitude: 16.3067, longitude: 80.4365 },
    localSoilType: "Black cotton soil & sandy red earth garden fills",
    localitiesServed: [
      "Brodipet",
      "Lakshmipuram",
      "Pattabhipuram",
      "Gorantla",
      "Amaravati Capital Region",
      "Tenali",
    ],
    localClimateNote:
      "Black cotton soils benefit from raised porous sandy-loam beds paired with hardy Neem, Terminalia Mantaly, Bougainvillea, Tecoma, and Bermuda 419 lawns.",
    topDemandCategories: [
      "Capital Region Avenue & Institutional Trees",
      "Raised-Bed Fruit Grafts (Mango, Guava, Lime)",
      "Villa Lawns & Compound Privacy Bamboo",
    ],
    popularProjects: [
      "Amaravati Institutional & University Campuses",
      "Guntur Gorantla & Lakshmipuram Villa Gardens",
      "Tenali & Prathipadu Farmhouse Orchards",
    ],
    keywords: [
      "plant nursery in guntur",
      "best gardens in guntur",
      "amaravati wholesale plants supplier",
      "garden design guntur",
    ],
    metaTitle:
      "Plant Nursery & Gardens in Guntur & Amaravati | Nandi Nursery",
    metaDesc:
      "Direct 4-hour delivery of avenue trees, villa lawns, fruit grafts & turnkey garden landscapes across Guntur, Amaravati, Mangalagiri & Tenali.",
    headline:
      "Plant nursery & landscape supply for Guntur and Amaravati",
    narrative:
      "Delivering sun-hardened institutional avenues, campus turf, and custom residential gardens across Guntur, Brodipet, Amaravati, and Tenali within 4 to 5 hours.",
    faqs: [
      {
        question: "How do you prepare lawns on Guntur black cotton soil?",
        answer:
          "We recommend a 3-to-4 inch topsoil layer of red earth, river sand, and organic compost for crisp drainage under Korean Velvet or Bermuda 419 sod rolls.",
      },
    ],
  },
  {
    slug: "plant-nursery-gardens-tirupati",
    cityName: "Tirupati",
    cityAliases: ["Tirupati", "Tirumala", "Renigunta", "Chittoor"],
    state: "Andhra Pradesh",
    region: "South",
    distanceKm: 560,
    transitHours: "9 – 11 hrs (Overnight Express)",
    highwayCorridor: "NH-16 → NH-716 Nayudupeta – Renigunta – Tirupati",
    geo: { latitude: 13.6288, longitude: 79.4192 },
    localSoilType: "Rayalaseema red sandy loam & rocky foothills soil",
    localitiesServed: [
      "Alipiri",
      "Tiruchanur",
      "Renigunta",
      "Chandragiri",
      "MR Palli",
      "Padmavathi Puram",
    ],
    localClimateNote:
      "Warm foothill sunshine suits sacred flowering varieties (Hibiscus, Jasmine, Cassia Fistula), Neem, Pongamia, drought-hardy Bougainvillea, and grafted orchards.",
    topDemandCategories: [
      "Temple & Heritage Flowering Shrubs",
      "Drought-Hardy Avenue & Shade Trees",
      "Hospitality & Guest-House Lawn Carpets",
    ],
    popularProjects: [
      "Tirupati Hospitality Resorts & Ashrams",
      "Renigunta Airport & Industrial Corridors",
      "SVU & Educational Campus Greening",
    ],
    keywords: [
      "plant nursery in tirupati",
      "best gardens in tirupati",
      "temple garden plants supplier",
      "landscaping tirupati",
    ],
    metaTitle:
      "Best Gardens & Plant Nursery in Tirupati | Wholesale & Retail | Nandi Nursery",
    metaDesc:
      "Overnight direct nursery delivery to Tirupati, Renigunta & Tiruchanur. Flowering shrubs, heritage shade trees, lawn grass & fruit grafts from Nandi Nursery & Gardens.",
    headline:
      "Heritage flowering plants & wholesale nursery supply for Tirupati",
    narrative:
      "Supplying Rayalaseema resorts, temple gardens, educational campuses, and homes around Tirupati with drought-hardy avenues, vibrant hibiscus/bougainvillea, and fresh lawn turf overnight.",
    faqs: [
      {
        question:
          "Which flowering plants thrive in Tirupati's warm sunny foothills?",
        answer:
          "Hibiscus, Bougainvillea, Dwarf Ixora, Cassia Fistula (Amaltas), Tecoma, and Korean Velvet or Bermuda lawns perform reliably year-round.",
      },
    ],
  },
  {
    slug: "plant-nursery-gardens-nellore",
    cityName: "Nellore",
    cityAliases: ["Nellore", "Gudur", "Kavali"],
    state: "Andhra Pradesh",
    region: "Coastal AP",
    distanceKm: 445,
    transitHours: "7.5 – 9 hrs (NH-16 Direct)",
    highwayCorridor: "Direct NH-16 Grand Trunk Corridor",
    geo: { latitude: 14.4426, longitude: 79.9865 },
    localSoilType: "Red sandy loam & coastal Pennar alluvium",
    localitiesServed: [
      "Magunta Layout",
      "Pogathota",
      "Mini Bypass",
      "Kovur",
      "Gudur",
      "Kavali",
    ],
    localClimateNote:
      "Warm coastal summers favor grafted Thai Mango, Taiwan Pink Guava, Kagzi Lime, Tender Coconut, Neem, and Bougainvillea medians.",
    topDemandCategories: [
      "Commercial Citrus & Mango Orchard Grafts",
      "Highway & Port Industrial Trees",
      "Villa Gardens & Lawn Turf Rolls",
    ],
    popularProjects: [
      "Nellore & Krishnapatnam Port Green Belts",
      "Magunta Layout Villa Lawns",
      "Gudur & Kavali Commercial Orchards",
    ],
    keywords: [
      "plant nursery in nellore",
      "best gardens in nellore",
      "fruit saplings nellore",
    ],
    metaTitle:
      "Plant Nursery & Gardens in Nellore | Fruit Grafts & Lawns | Nandi Nursery",
    metaDesc:
      "Direct NH-16 delivery to Nellore, Gudur & Kavali in 8 hours. Citrus, mango & guava grafts, avenue trees, coastal palms & villa lawn carpets.",
    headline: "Orchard saplings, avenues & villa gardens for Nellore",
    narrative:
      "Running straight down NH-16 into Nellore in 8 hours, Nandi Nursery supplies commercial orchards, Krishnapatnam industrial buffers, and urban villa gardens.",
    faqs: [
      {
        question: "Do you supply bulk Kagzi Lime and Mango grafts to Nellore?",
        answer:
          "Yes, Nellore and Gudur orchard growers regularly source full loads of Seedless Kagzi Lime, All-Time Thai Mango, and Taiwan Pink Guava directly from our mother blocks.",
      },
    ],
  },
  {
    slug: "plant-nursery-gardens-warangal",
    cityName: "Warangal & Hanamkonda",
    cityAliases: ["Warangal", "Hanamkonda", "Kazipet"],
    state: "Telangana",
    region: "South",
    distanceKm: 410,
    transitHours: "7.5 – 9 hrs (NH-163 Express)",
    highwayCorridor: "Khammam – Suryapet – Warangal Corridor",
    geo: { latitude: 17.9689, longitude: 79.5941 },
    localSoilType: "Deccan red chalka & sandy clay loam",
    localitiesServed: [
      "Hanamkonda",
      "Kazipet",
      "Subedari",
      "Nakkalagutta",
      "Hunter Road",
    ],
    localClimateNote:
      "Dry Deccan sun rewards tough Azadirachta indica, Peltophorum, Terminalia Mantaly, Bougainvillea, and high-density fruit saplings.",
    topDemandCategories: [
      "Smart City & University Avenue Trees",
      "Orchard Fruit Grafts",
      "Residential Villa Lawns & Hedges",
    ],
    popularProjects: [
      "Warangal Smart City Roads & Parks",
      "Hanamkonda & Kazipet Home Gardens",
      "District Agro & Farmhouse Plantations",
    ],
    keywords: [
      "plant nursery in warangal",
      "best gardens in hanamkonda",
      "wholesale plants warangal",
    ],
    metaTitle:
      "Plant Nursery & Gardens in Warangal & Hanamkonda | Nandi Nursery",
    metaDesc:
      "Overnight plant delivery to Warangal, Hanamkonda & Kazipet. Avenue trees, villa lawn grass, grafted mangoes & flowering shrubs from Nandi Nursery & Gardens.",
    headline:
      "Wholesale plants & home gardens for Warangal and Hanamkonda",
    narrative:
      "Serving Warangal, Hanamkonda, and Kazipet overnight with sun-hardened shade trees, residential lawn turf, and productive fruit orchard grafts.",
    faqs: [
      {
        question: "Can Warangal homeowners order turf rolls and garden trees?",
        answer:
          "Yes, consolidated overnight carriers deliver fresh lawn turf rolls and garden packs directly into Hanamkonda and Warangal.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-bangalore",
    cityName: "Bengaluru",
    cityAliases: ["Bengaluru", "Bangalore", "Devanahalli", "Whitefield"],
    state: "Karnataka",
    region: "South",
    distanceKm: 790,
    transitHours: "14 – 16 hrs (Overnight Racked Truck)",
    highwayCorridor: "NH-16 → NH-44 Anantapur–Devanahalli Freight Corridor",
    geo: { latitude: 12.9716, longitude: 77.5946 },
    localSoilType: "Deccan red loam",
    localitiesServed: [
      "Whitefield",
      "Sarjapur Road",
      "Devanahalli",
      "Electronic City",
      "Yelahanka",
      "Hebbal",
      "Indiranagar",
    ],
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
    keywords: [
      "wholesale plants supplier bangalore",
      "best gardens in bangalore",
      "korean velvet grass bangalore",
      "tabebuia rosea nursery bengaluru",
    ],
    metaTitle:
      "Best Gardens & Wholesale Plants Supplier in Bengaluru | Nandi Nursery",
    metaDesc:
      "Direct farm-gate wholesale plants & garden supply to Bengaluru & Karnataka in 14–16 hrs. Avenue trees, Tabebuia Rosea, Korean Velvet turf & terrace garden plants.",
    headline:
      "Direct farm-gate wholesale & garden plants across Bengaluru",
    narrative:
      "From Sarjapur Road villa townships and Whitefield IT SEZs to Hebbal residential terrace gardens, Nandi Nursery & Gardens dispatches overnight racked consignments arriving fresh before dawn—eliminating urban middleman markups.",
    faqs: [
      {
        question:
          "How fast can wholesale plants or lawn turf reach Bengaluru sites?",
        answer:
          "Freshly cut lawn turf and racked plant consignments arrive in Bengaluru within 14 to 16 hours overnight, ensuring turf roots within 7 days.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-hyderabad",
    cityName: "Hyderabad",
    cityAliases: ["Hyderabad", "Secunderabad", "Kokapet", "Gachibowli"],
    state: "Telangana",
    region: "South",
    distanceKm: 425,
    transitHours: "8 – 10 hrs (Same-Night Dispatch)",
    highwayCorridor: "NH-16 → NH-65 Vijayawada–Suryapet–ORR Express Corridor",
    geo: { latitude: 17.385, longitude: 78.4867 },
    localSoilType: "Deccan red granite chalka soil",
    localitiesServed: [
      "Kokapet",
      "Gachibowli",
      "HITEC City",
      "Jubilee Hills",
      "Shankarpally",
      "Shamshabad",
      "Kompally",
    ],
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
    keywords: [
      "wholesale plants supplier hyderabad",
      "best gardens in hyderabad",
      "plant nursery hyderabad orr",
      "bermuda lawn grass hyderabad",
    ],
    metaTitle:
      "Best Gardens & Wholesale Plants Supplier in Hyderabad | Nandi Nursery",
    metaDesc:
      "Same-night wholesale plants & garden delivery to Hyderabad & Telangana (8–10 hrs). Bulk avenue trees, palms, Bermuda turf & farmhouse fruit grafts.",
    headline:
      "8–10 hour express plant & garden supply to Hyderabad",
    narrative:
      "Our primary highway link connects directly into Hyderabad's Outer Ring Road in under 10 hours—serving Kokapet sky-villas, Shankarpally farmhouses, and HMDA greening contractors.",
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
    cityAliases: ["Chennai", "OMR", "ECR", "Tambaram"],
    state: "Tamil Nadu",
    region: "South",
    distanceKm: 615,
    transitHours: "11 – 13 hrs (Coastal NH-16 Express)",
    highwayCorridor: "NH-16 East Coast Freight Expressway",
    geo: { latitude: 13.0827, longitude: 80.2707 },
    localSoilType: "Coastal sandy loam & red earth mixes",
    localitiesServed: [
      "OMR",
      "ECR",
      "Adyar",
      "Anna Nagar",
      "Velachery",
      "Sriperumbudur",
      "Oragadam",
    ],
    localClimateNote:
      "Chennai's coastal humidity and saline sea breeze favor salt-tolerant Pongamia, Royal Palms, Dwarf Tender Coconut, Hibiscus, and Korean Velvet turf.",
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
    keywords: [
      "wholesale plants supplier chennai",
      "best gardens in chennai",
      "ecr villa landscaping plants",
    ],
    metaTitle:
      "Best Gardens & Wholesale Plants Supplier in Chennai | Nandi Nursery",
    metaDesc:
      "11–13 hr coastal freight delivery to Chennai, ECR & OMR. Salt-tolerant avenue trees, Royal Palms, coconut grafts & fresh lawn carpets from Nandi Nursery & Gardens.",
    headline:
      "Coastal-hardened nursery stock & gardens for Chennai & ECR",
    narrative:
      "Plants grown in humid coastal delta air adapt instantaneously to Chennai's ECR villas, OMR IT campuses, and Oragadam industrial belts without climate shock.",
    faqs: [
      {
        question:
          "Which trees and palms survive Chennai coastal salt breeze best?",
        answer:
          "Pongamia pinnata, Peltophorum, Cuban Royal Palm, Dwarf Coconut, Bougainvillea, and Wedelia thrive vigorously along ECR and coastal Chennai.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-coimbatore",
    cityName: "Coimbatore",
    cityAliases: ["Coimbatore", "Pollachi", "Tiruppur"],
    state: "Tamil Nadu",
    region: "South",
    distanceKm: 930,
    transitHours: "16 – 19 hrs (Night Climate-Racked Fleet)",
    highwayCorridor: "NH-16 → NH-44 Salem–Avinashi–Coimbatore Corridor",
    geo: { latitude: 11.0168, longitude: 76.9558 },
    localSoilType: "Red calcareous & black alluvial loam",
    localitiesServed: [
      "Race Course",
      "Saravanampatti",
      "Pollachi",
      "Peelamedu",
      "RS Puram",
    ],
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
    keywords: [
      "wholesale plants supplier coimbatore",
      "best gardens in coimbatore",
      "grafted fruit nursery pollachi",
    ],
    metaTitle:
      "Best Gardens & Wholesale Plants Supplier in Coimbatore | Nandi Nursery",
    metaDesc:
      "Supplying bulk fruit grafts, palms, flowering shrubs & lawn turf directly to Coimbatore, Pollachi, Tiruppur & Erode.",
    headline:
      "Direct nursery supply for Coimbatore, Pollachi & Western TN",
    narrative:
      "Serving Coimbatore's farmstay estates, Pollachi groves, and contemporary villa gardens with true-to-type grafted fruit saplings and ornamental flora.",
    faqs: [
      {
        question:
          "Can Coimbatore orchard owners order mixed truckloads of Mango, Guava, and Coconut grafts?",
        answer:
          "Yes! Combine multiple grafted fruit varieties alongside border bamboo or flowering shrubs in a single consolidated delivery.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-mumbai",
    cityName: "Mumbai MMR",
    cityAliases: ["Mumbai", "Navi Mumbai", "Thane", "Alibaug"],
    state: "Maharashtra",
    region: "West",
    distanceKm: 1180,
    transitHours: "24 – 28 hrs (Multi-Axle Covered Container)",
    highwayCorridor: "NH-65 → Pune Expressway → Navi Mumbai / MMR Corridor",
    geo: { latitude: 19.076, longitude: 72.8777 },
    localSoilType: "Coastal basalt & raised podium planter mix",
    localitiesServed: [
      "Thane",
      "Navi Mumbai",
      "Panvel",
      "Alibaug",
      "BKC",
      "Powai",
    ],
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
    keywords: [
      "wholesale plants supplier mumbai",
      "landscaping plants navi mumbai",
      "alibaug villa palm supplier",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Mumbai & Navi Mumbai | Nandi Nursery",
    metaDesc:
      "Multi-tier container wholesale plants delivery to Mumbai, Thane, Navi Mumbai & Alibaug. Royal palms, podium shrubs & terrace garden plants.",
    headline:
      "Climate-racked container plant supply for Mumbai & Alibaug",
    narrative:
      "Horizontal steel-racked containers protect tall architectural palms and indoor foliage across the 24–28 hr journey to Thane townships, BKC towers, and Alibaug villas.",
    faqs: [
      {
        question:
          "How are plants protected during 24+ hour transit to Mumbai and Alibaug?",
        answer:
          "Every consignment receives anti-transpirant organic moisture sealing, multi-tier wooden/steel decking, and closed tarpaulin wind protection.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-pune",
    cityName: "Pune",
    cityAliases: ["Pune", "Hinjawadi", "Lonavala", "Kharadi"],
    state: "Maharashtra",
    region: "West",
    distanceKm: 1030,
    transitHours: "20 – 24 hrs (Express Container Fleet)",
    highwayCorridor: "NH-65 Solapur–Pune Freight Express",
    geo: { latitude: 18.5204, longitude: 73.8567 },
    localSoilType: "Sahyadri red earth & dark loam",
    localitiesServed: [
      "Hinjawadi",
      "Kharadi",
      "Baner",
      "Koregaon Park",
      "Lonavala",
      "Mulshi",
    ],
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
    keywords: [
      "wholesale plants supplier pune",
      "hinjawadi landscape nursery",
      "lonavala villa garden plants",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Pune | Hinjawadi & Lonavala | Nandi Nursery",
    metaDesc:
      "Direct wholesale nursery supply to Pune, Hinjawadi, Kharadi & Lonavala in 20–24 hrs. Bulk avenue trees, palms, shrubs & lawn turf.",
    headline:
      "Reliable bulk nursery deliveries across Pune & Lonavala",
    narrative:
      "Trusted by Pune landscape contractors for scheduled multi-axle tree drops into Hinjawadi IT hubs, Kharadi townships, and hill-station estates around Lonavala.",
    faqs: [
      {
        question:
          "Do you deliver full GST invoices and phytosanitary clearance for Maharashtra?",
        answer:
          "Yes, every interstate load carries GST tax invoices, e-way bills, and official transit phytosanitary certification.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-kochi",
    cityName: "Kochi & Kerala",
    cityAliases: ["Kochi", "Ernakulam", "Thrissur", "Trivandrum"],
    state: "Kerala",
    region: "South",
    distanceKm: 1080,
    transitHours: "20 – 24 hrs (NH-544 Container Corridor)",
    highwayCorridor: "NH-16 → Salem → NH-544 Palakkad–Thrissur–Kochi",
    geo: { latitude: 9.9312, longitude: 76.2673 },
    localSoilType: "Tropical laterite & coastal alluvial loam",
    localitiesServed: [
      "Kakkanad",
      "Edappally",
      "Fort Kochi",
      "Thrissur",
      "Kumarakom",
    ],
    localClimateNote:
      "Kerala's tropical monsoon belt loves exotic fruit grafts, Heliconia, Areca, and Korean Velvet turf on sandy raised beds.",
    topDemandCategories: [
      "Tropical Resort Palms & Foliage",
      "Dwarf Fruit Grafts & Home Orchards",
      "Korean Velvet & Mondo Shade Carpets",
    ],
    popularProjects: [
      "Fort Kochi & Kumarakom Backwater Resorts",
      "Kakkanad Infopark & Luxury Villas",
      "Traditional Nalukettu Courtyard Gardens",
    ],
    keywords: [
      "wholesale plants supplier kochi",
      "kerala tropical garden nursery",
      "mango guava grafts kerala",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Kochi & Kerala | Resorts & Fruits | Nandi Nursery",
    metaDesc:
      "Direct wholesale tropical palms, flowering shrubs, grafted fruits & courtyard plants delivered across Kochi, Thrissur & Trivandrum.",
    headline:
      "Tropical resort flora & fruit nursery supply for Kerala",
    narrative:
      "Delivering lush tropical palms, courtyard Mondo Grass, and early-fruiting Thai Mango & Pink Guava grafts cleanly into Kochi, Thrissur, and Trivandrum.",
    faqs: [
      {
        question:
          "Which lawn grass handles Kerala shade and monsoon humidity cleanly?",
        answer:
          "Korean Velvet grass on sandy raised beds and Ophiopogon Mondo Grass under dense tree canopy perform best in Kerala.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-delhi-ncr",
    cityName: "Delhi NCR",
    cityAliases: ["Delhi", "Gurugram", "Noida", "Faridabad"],
    state: "Delhi / Haryana / UP",
    region: "North",
    distanceKm: 1750,
    transitHours: "40 – 48 hrs (Long-Haul Racked Container)",
    highwayCorridor: "NH-16 → NH-44 Nagpur–Agra–Gurugram Express Corridor",
    geo: { latitude: 28.6139, longitude: 77.209 },
    localSoilType: "Indo-Gangetic sandy loam",
    localitiesServed: [
      "Gurugram",
      "Noida",
      "Greater Noida",
      "Chhatarpur",
      "Faridabad",
    ],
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
    keywords: [
      "wholesale plants supplier delhi ncr",
      "gurugram landscaping plant supplier",
      "chhatarpur farmhouse palm trees",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Delhi NCR, Gurugram & Noida | Nandi Nursery",
    metaDesc:
      "Pan-India racked container dispatch to Delhi NCR, Gurugram, Noida & Faridabad. Pollution-tolerant avenue trees, palms & indoor air-purifying plants.",
    headline:
      "Weather-hardened plants & air purifiers for Delhi NCR",
    narrative:
      "Delivering multi-axle container loads across North India for Gurugram luxury towers, Noida expressway medians, and Chhatarpur estate lawns.",
    faqs: [
      {
        question:
          "Can tropical palms survive North Indian winter fog in Gurugram and Noida?",
        answer:
          "Foxtail Palms, mature Royal Palms, Silver Bismarckia, and indoor air-purifiers adapt robustly across NCR when planted outside peak January frost.",
      },
    ],
  },
  {
    slug: "wholesale-plants-supplier-kolkata",
    cityName: "Kolkata",
    cityAliases: ["Kolkata", "Rajarhat", "Salt Lake", "Howrah"],
    state: "West Bengal",
    region: "East",
    distanceKm: 1090,
    transitHours: "22 – 26 hrs (NH-16 Golden Quadrilateral East)",
    highwayCorridor: "Direct NH-16 East Coast Highway Corridor",
    geo: { latitude: 22.5726, longitude: 88.3639 },
    localSoilType: "Gangetic alluvial clay loam",
    localitiesServed: [
      "New Town",
      "Rajarhat",
      "Salt Lake",
      "Ballygunge",
      "Alipore",
    ],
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
    keywords: [
      "wholesale plants supplier kolkata",
      "rajarhat landscaping nursery",
      "avenue trees west bengal",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Kolkata & Rajarhat | Nandi Nursery",
    metaDesc:
      "Direct NH-16 wholesale plant transport to Kolkata, Rajarhat New Town & Salt Lake in 22–26 hrs. Avenue trees, palms, shrubs & lawn carpets.",
    headline:
      "Direct NH-16 wholesale plant freight to Kolkata & West Bengal",
    narrative:
      "Straight up NH-16, our racked trucks serve Rajarhat smart townships, Salt Lake corporate parks, and Eastern India landscaping projects.",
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
    cityAliases: ["Ahmedabad", "Gandhinagar", "GIFT City", "Surat"],
    state: "Gujarat",
    region: "West",
    distanceKm: 1520,
    transitHours: "32 – 36 hrs (Covered Racked Freight)",
    highwayCorridor: "NH-65 → Pune → Surat → Ahmedabad Express Corridor",
    geo: { latitude: 23.0225, longitude: 72.5714 },
    localSoilType: "Arid sandy loam & alkaline pockets",
    localitiesServed: [
      "GIFT City",
      "SG Highway",
      "Bopal",
      "Sanand",
      "Gandhinagar",
    ],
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
    keywords: [
      "wholesale plants supplier ahmedabad",
      "gift city gandhinagar nursery supplier",
      "drought tolerant landscaping plants gujarat",
    ],
    metaTitle:
      "Wholesale Plants Supplier in Ahmedabad & Gandhinagar | Nandi Nursery",
    metaDesc:
      "Heat-hardened bulk landscaping plants delivered to Ahmedabad, GIFT City, Surat & Vadodara. Neem, Bougainvillea, Palms & Bermuda turf.",
    headline:
      "Arid-tolerant avenue trees & landscape flora for Gujarat",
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
