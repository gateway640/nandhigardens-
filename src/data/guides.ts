export interface GuideStep {
  title: string;
  detail: string;
}

export interface HorticulturalGuide {
  slug: string;
  title: string;
  subtitle: string;
  categoryBadge: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  authorName: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
  howToSteps: GuideStep[];
  relatedCategorySlugs: string[];
  relatedSpeciesSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const horticulturalGuides: HorticulturalGuide[] = [
  {
    slug: "how-to-buy-bulk-avenue-trees-highway-landscaping",
    title:
      "Complete Guide to Procuring NHAI & CPWD Compliant Avenue Trees in Bulk",
    subtitle:
      "A step-by-step technical checklist for landscape architects, infrastructure contractors, and township developers sourcing 6ft–16ft specimen trees.",
    categoryBadge: "B2B Procurement Guide",
    readTime: "7 min read",
    publishedDate: "2026-08-12",
    updatedDate: "2026-11-28",
    authorName: "Nandi Agronomy Directorate",
    authorRole: "Chief Commercial Horticulturist",
    image: "/images/avenue-shade-trees-palms-wholesale.jpg",
    imageAlt:
      "Bulk avenue trees lined up with uniform caliper size at Nandi Nursery",
    metaTitle:
      "How to Buy Bulk Avenue Trees for NHAI Highways & Townships | Guide",
    metaDesc:
      "Learn exact trunk caliper, poly-bag dimensions, root-ball checks, GST/phytosanitary compliance, and truckload economics before ordering bulk avenue trees.",
    keywords: [
      "how to buy bulk avenue trees india",
      "nhai plantation tree specifications",
      "wholesale tree trunk caliper guide",
      "cpwd horticulture procurement",
    ],
    keyTakeaways: [
      "Always specify trunk caliper (1.5–3 inches) alongside clear height (8–14 ft) rather than height alone.",
      "Inspect feeder root density inside 14–21 inch bags—avoid saplings whose taproot has punctured out and cracked.",
      "Pair tall avenue trees with horizontal steel/bamboo racking in 17ft–32ft containers to avoid apical leader snapping.",
    ],
    sections: [
      {
        heading: "1. Why Root-Ball Architecture Determines 98% Survival",
        body: "Many budget transit nurseries pot seedlings directly into sandy dust weeks before sale, leading to root-ball collapse on unloading. Field-hardened alluvial loam with stepped poly-bag pruning stimulates dense secondary fibrous roots that bind soil tightly inside burlap or heavy HDPE bags.",
      },
      {
        heading: "2. Top NHAI & Smart City Tree Species Selection",
        body: "Mix evergreen air-purifiers (Azadirachta indica, Pongamia pinnata) with architectural canopy trees (Peltophorum pterocarpum, Terminalia mantaly, Tabebuia rosea). Combining evergreen durability with seasonal bloom gives year-round cooling and visual landmark identity.",
      },
      {
        heading: "3. Optimizing Truckload Cost Per Plant",
        body: "Freight often accounts for 18%–30% of landed project cost. Using horizontal multi-tier wooden/steel racks inside a 22-foot or 32-foot container lets you stack medium shrubs underneath tall avenue crowns—reducing per-sapling landed freight by up to 35%.",
      },
    ],
    howToSteps: [
      {
        title: "Finalize Plant Schedule / BOQ",
        detail:
          "List species botanical names, target height, minimum bag size, and exact delivery corridor.",
      },
      {
        title: "Verify Farm Photos & Root Hardening",
        detail:
          "Request live yard photos or a video walkthrough of root collars and crown symmetry prior to loading.",
      },
      {
        title: "Coordinate Staggered Container Drops",
        detail:
          "Schedule truck arrival to match pit digging and pre-watering crews so trees go into ground within 24 hours of unloading.",
      },
    ],
    relatedCategorySlugs: ["avenue-shade-trees", "flowering-shrubs"],
    relatedSpeciesSlugs: [
      "peltophorum-copperpod-avenue-tree",
      "indian-neem-azadirachta-indica",
      "tabebuia-rosea-pink-trumpet-tree",
    ],
    faqs: [
      {
        question: "What pit size is ideal for 10ft–14ft avenue trees?",
        answer:
          "Excavate 2.5 x 2.5 x 2.5 ft (or 3 x 3 x 3 ft for specimen palms), backfilling with local topsoil blended 30% well-rotted farmyard compost + 250g neem cake.",
      },
    ],
  },
  {
    slug: "best-low-maintenance-plants-indian-home-terrace-gardens",
    title:
      "Best Low-Maintenance Flowering & Fruit Plants for Indian Home & Terrace Gardens",
    subtitle:
      "Transform balconies, villa lawns, and sunny rooftops into thriving sanctuaries using resilient native and grafted varieties.",
    categoryBadge: "Home & Terrace Garden",
    readTime: "6 min read",
    publishedDate: "2026-09-04",
    updatedDate: "2026-12-01",
    authorName: "Nandi Garden Design Studio",
    authorRole: "Lead Landscape Architect",
    image: "/images/flowering-shrubs-fruit-nursery-shadehouse.jpg",
    imageAlt:
      "Vibrant blooming Bougainvillea, Hibiscus, and Ixora plants for home gardens",
    metaTitle:
      "Best Low-Maintenance Plants for Indian Home & Terrace Gardens | Guide",
    metaDesc:
      "Discover sun-hardy flowering shrubs, compact privacy bamboo, air-purifiers, and dwarf grafted fruit plants ideal for Indian balconies, terraces, and bungalows.",
    keywords: [
      "best plants for indian home garden",
      "terrace garden fruit plants india",
      "low maintenance flowering plants india",
      "balcony privacy plants",
    ],
    keyTakeaways: [
      "Mix evergreen foliage anchors (Areca, Buddha Belly Bamboo) with heat-loving blooms (Bougainvillea, Dwarf Ixora, Hibiscus).",
      "Choose lightweight cocopeat + compost + perlite mixes on terraces to protect slab weight limits and retain moisture.",
      "Dwarf Thai All-Time Mango and Seedless Kagzi Lime thrive happily in 20-inch UV grow bags.",
    ],
    sections: [
      {
        heading: "1. Designing Layered Height on Terraces & Backyards",
        body: "Great gardens combine three tiers: tall perimeter framing (Buddha Belly Bamboo or Areca Palm), mid-level vibrant color (Hibiscus, Dwarf Ixora, Tecoma, Bougainvillea), and lush low edging (Mondo Grass or Wedelia).",
      },
      {
        heading: "2. Growing Real Organic Fruit at Home",
        body: "Unlike seed-grown trees that take 7+ years, dwarf veneer-grafted Taiwan Pink Guava, All-Time Thai Mango, and Balaji Kagzi Lime produce fruit within 10–14 months in sunny corners or 20-inch terrace planters.",
      },
    ],
    howToSteps: [
      {
        title: "Audit Daily Sunlight Hours",
        detail:
          "Full sun spots (5+ hrs) suit Bougainvillea, fruit grafts, and turf; shaded corners thrive with Areca, Snake Plant, ZZ, and Mondo Grass.",
      },
      {
        title: "Use Porous Lightweight Potting Media",
        detail:
          "Combine 40% red earth, 35% buffered cocopeat, and 25% vermicompost with crushed terracotta drainage at pot base.",
      },
      {
        title: "Set Simple Drip or Morning Watering",
        detail:
          "Morning watering before 9 AM reduces fungal mildew and boosts daily blossom retention.",
      },
    ],
    relatedCategorySlugs: [
      "flowering-shrubs",
      "grafted-fruit-plants",
      "indoor-office-foliage",
    ],
    relatedSpeciesSlugs: [
      "multi-graft-bougainvillea-shrubs",
      "all-time-thai-mango-grafted-plant",
      "dwarf-ixora-coccinea-flowering-shrub",
    ],
    faqs: [
      {
        question:
          "How big a pot is needed for terrace Mango and Guava fruit trees?",
        answer:
          "Use at least an 18-to-22 inch diameter planter or heavy-duty 350 GSM UV grow bag with 3 bottom drainage holes.",
      },
    ],
  },
  {
    slug: "korean-velvet-vs-bermuda-419-lawn-grass-guide",
    title:
      "Korean Velvet vs. Bermuda 419 vs. Selection 1: Choosing Your Ideal Lawn Turf",
    subtitle:
      "Compare mowing frequency, foot-traffic recovery, sun requirements, and square-foot installation pricing across India's top 3 natural grass carpets.",
    categoryBadge: "Lawn & Turf Engineering",
    readTime: "5 min read",
    publishedDate: "2026-09-20",
    updatedDate: "2026-12-03",
    authorName: "Nandi Turf Division",
    authorRole: "Turf Agronomist",
    image: "/images/natural-lawn-grass-turf-rolls.jpg",
    imageAlt:
      "Freshly harvested natural lawn grass turf carpet rolls at Nandi Nursery",
    metaTitle:
      "Korean Velvet vs Bermuda 419 vs Selection 1 Lawn Grass Guide | Nandi Nursery",
    metaDesc:
      "Side-by-side comparison of Korean Velvet Zoysia, Bermuda 419 Tifway, and Selection 1 natural lawn grass carpets for Indian villas, parks, and sports grounds.",
    keywords: [
      "korean velvet vs bermuda grass",
      "best lawn grass for indian homes",
      "natural lawn grass installation guide",
      "selection 1 grass care",
    ],
    keyTakeaways: [
      "Korean Velvet (Zoysia) offers plush barefoot softness and slower vertical growth—cutting mowing effort in half.",
      "Bermuda 419 recovers fastest after sports, pets, and lawn weddings under blazing sunlight.",
      "Proper 3-inch porous sand-topsoil bed preparation guarantees smooth laser-leveled drainage.",
    ],
    sections: [
      {
        heading: "1. Korean Velvet (Zoysia Japonica) — Luxury Courtyard Velvet",
        body: "Rich deep emerald color, dense cushion feel, and tolerates light afternoon tree shade better than Bermuda. Perfect for villa lawns, temple gardens, and serene terrace grass carpets.",
      },
      {
        heading: "2. Bermuda 419 (Tifway) — Stadium & High-Traffic Athlete",
        body: "Self-healing lateral runners quickly patch divots and withstand daily foot traffic across parks, wedding lawns, and resort lawns.",
      },
      {
        heading: "3. Selection-1 (Mexican Turf) — Rugged Value Performer",
        body: "Best price-to-coverage ratio for expansive public parks, industrial campuses, and weekend farmhouses.",
      },
    ],
    howToSteps: [
      {
        title: "Soil Grading & Weed Clearing",
        detail:
          "Till top 4 inches, clear stones/weeds, and mix 50% red earth + 35% river sand + 15% compost.",
      },
      {
        title: "Interlocking Sod Laying",
        detail:
          "Stagger freshly cut turf rolls like brickwork without gaps; gently roll with a garden roller.",
      },
      {
        title: "12-Day Root Locking",
        detail:
          "Keep turf visibly damp twice daily for 10–12 days until tug test confirms firm root anchoring.",
      },
    ],
    relatedCategorySlugs: ["lawn-grass-carpets", "ground-covers"],
    relatedSpeciesSlugs: [
      "korean-velvet-lawn-grass-carpet",
      "bermuda-419-tifway-sports-turf",
      "selection-1-mexican-lawn-grass-turf",
    ],
    faqs: [
      {
        question: "How long do fresh-cut sod rolls stay viable in transit?",
        answer:
          "Harvested at dawn and dispatched directly, turf rolls remain fresh and healthy for 48–60 hours in covered transport.",
      },
    ],
  },
  {
    slug: "how-grafted-fruit-orchards-deliver-12-month-fruiting",
    title:
      "High-Density Grafted Fruit Orchards: Varieties, Spacing & ROI Guide",
    subtitle:
      "Maximize yield per acre with true-to-type Thai Mango, Taiwan Pink Guava, Kagzi Lime, and Hybrid Dwarf Coconut planting blueprints.",
    categoryBadge: "Orchard Agronomy",
    readTime: "6 min read",
    publishedDate: "2026-10-08",
    updatedDate: "2026-11-30",
    authorName: "Nandi Orchard Research Wing",
    authorRole: "Fruit Grafting Specialist",
    image: "/images/grafted-fruit-saplings-mango-guava.jpg",
    imageAlt:
      "Commercial grafted mango and guava orchard saplings at Nandi Nursery",
    metaTitle:
      "High-Density Grafted Fruit Farming Guide | Mango & Guava | Nandi Nursery",
    metaDesc:
      "Plan high-density commercial fruit orchards with certified Thai Mango, Taiwan Pink Guava, Kagzi Lime, and Hybrid Coconut grafts from Nandi Nursery & Gardens.",
    keywords: [
      "high density fruit farming saplings",
      "thai mango orchard spacing",
      "taiwan pink guava yield per acre",
    ],
    keyTakeaways: [
      "High-density spacing (8x10 ft guava, 10x10 ft dwarf mango) accommodates 400–540 plants per acre vs 70 traditional trees.",
      "True-to-type veneer grafting preserves exact mother-tree sweetness, fruit size, and rapid year-1 fruiting.",
    ],
    sections: [
      {
        heading: "1. Precision Mother-Block Grafting Matters",
        body: "Always verify union-seam healing 6 inches above soil level and ensure zero wild rootstock suckers below the graft node.",
      },
      {
        heading: "2. Canopy Training for Easy Ground Harvest",
        body: "Head back central leaders at 2.5 ft after establishment to build 3–4 low lateral scaffold limbs—cutting ladder labor costs.",
      },
    ],
    howToSteps: [
      {
        title: "Test Soil pH & Drainage",
        detail:
          "Confirm pH 6.0–7.5; raise ridges 1 ft high if planting on heavy moisture-retaining black cotton soil.",
      },
      {
        title: "Install Inline Drip Emitters",
        detail:
          "Precision drip fertigation reduces water use by 55% and boosts fruit Brix sugar levels.",
      },
      {
        title: "De-blossom First 6 Months",
        detail:
          "Pinching premature blooms in the first 6 months channels energy into thick load-bearing stems.",
      },
    ],
    relatedCategorySlugs: ["grafted-fruit-plants"],
    relatedSpeciesSlugs: [
      "all-time-thai-mango-grafted-plant",
      "taiwan-pink-guava-grafted-plant",
      "hybrid-dwarf-tender-coconut-sapling",
    ],
    faqs: [
      {
        question: "Do you provide planting layout advisory for 1–50 acre orchards?",
        answer:
          "Yes! Our orchard team provides complimentary spacing maps and drip layout guidance with every bulk fruit sapling order.",
      },
    ],
  },
  {
    slug: "long-distance-live-plant-container-logistics-survival",
    title:
      "Inside Multi-Tier Racked Plant Freight: Achieving 98.4% Survival Pan-India",
    subtitle:
      "How engineered steel/timber container racks, root-ball gel hydration, and phytosanitary permits guarantee fresh arrivals across 2,000+ km.",
    categoryBadge: "Logistics & Transit Tech",
    readTime: "5 min read",
    publishedDate: "2026-10-19",
    updatedDate: "2026-12-02",
    authorName: "Nandi Dispatch Operations",
    authorRole: "Head of Agricultural Logistics",
    image: "/images/nandi-nursery-panoramic-grounds.jpg",
    imageAlt:
      "Nandi Nursery wholesale loading yard and multi-tier dispatch staging bays",
    metaTitle:
      "Long-Distance Plant Transportation & Container Logistics Protocol | Nandi Nursery",
    metaDesc:
      "Learn how Nandi Nursery & Gardens achieves 98.4% survival transporting bulk trees, palms & turf across 28 Indian states in multi-tier racked containers.",
    keywords: [
      "live plant transport container india",
      "how to transport nursery plants long distance",
      "phytosanitary clearance plants",
    ],
    keyTakeaways: [
      "Never pile heavy poly-bags directly atop living foliage; double/triple horizontal rack frames protect branches.",
      "Pre-dispatch foliar anti-transpirants + humic root dips keep plants hydrated for 5+ days in transit.",
    ],
    sections: [
      {
        heading: "1. Multi-Tier Horizontal Racking Architecture",
        body: "Custom timber and steel cross-frames split 17ft, 22ft, and 32ft container payloads into breathable strata—eliminating trunk snapping and bag crushing.",
      },
      {
        heading: "2. Full Interstate Compliance Paperwork",
        body: "Every dispatch carries 100% GST B2B tax invoices, portal-generated E-Way bills, and nursery phytosanitary health certificates for effortless checkpost transit.",
      },
    ],
    howToSteps: [
      {
        title: "Root Hydration Dip 12 Hrs Pre-Load",
        detail:
          "Each root ball absorbs organic seaweed + hydrogel slurry to cushion multi-day travel.",
      },
      {
        title: "Stratified Container Loading",
        detail:
          "Heavy palm root balls sit along floor bays while medium shrubs occupy padded upper rack tiers.",
      },
      {
        title: "Post-Unloading Shade Rest",
        detail:
          "Mist foliage with water upon site arrival and rest 12 hours before direct midday sun planting.",
      },
    ],
    relatedCategorySlugs: ["avenue-shade-trees", "tropical-palms"],
    relatedSpeciesSlugs: [
      "roystonea-regia-royal-palm",
      "foxtail-palm-wodyetia-bifurcata",
    ],
    faqs: [
      {
        question: "What happens if a plant suffers transit damage?",
        answer:
          "Verified unloading inspection notes are covered under our transparent replacement credit policy.",
      },
    ],
  },
  {
    slug: "biophilic-indoor-plants-air-purification-office-homes",
    title:
      "Biophilic Office & Home Atrium Design: Top Low-Light Plants & Care",
    subtitle:
      "Curate dust-scrubbing, stress-reducing indoor greenery using shade-acclimatized Fiddle Leaf Fig, ZZ Plant, Snake Plant, Monstera & Areca.",
    categoryBadge: "Biophilic Interiors",
    readTime: "5 min read",
    publishedDate: "2026-11-02",
    updatedDate: "2026-12-04",
    authorName: "Nandi Biophilic Studio",
    authorRole: "Indoor Plant Specialist",
    image: "/images/indoor-biophilic-foliage-greenhouse.jpg",
    imageAlt:
      "Indoor Fiddle Leaf Fig, Monstera, Snake Plant, and Areca Palm collection",
    metaTitle:
      "Biophilic Indoor Office & Home Air-Purifying Plants Guide | Nandi Nursery",
    metaDesc:
      "Discover shade-acclimatized low-light indoor plants (ZZ, Snake Plant, Fiddle Leaf Fig, Monstera, Areca) for Indian offices and apartments.",
    keywords: [
      "best indoor air purifying plants india",
      "low light office desk plants",
      "biophilic corporate greenery",
    ],
    keyTakeaways: [
      "Indoor plant yellowing usually comes from overwatering + unacclimatized direct-sun stock—not lack of fertilizer.",
      "ZZ Plant and Sansevieria thrive comfortably on desk corners 12+ ft away from windows.",
    ],
    sections: [
      {
        heading: "1. Why Shade-Net Acclimatization Matters",
        body: "Plants moved straight from harsh sun into AC rooms drop leaves immediately. Our greenhouse gradually steps light down under 75% shade cloth so indoor leaf stomata adapt before delivery.",
      },
      {
        heading: "2. Matching Plant to Room Illumination",
        body: "Bright window corners love Fiddle Leaf Fig and Monstera; low-light reception counters and bedrooms thrive with ZZ Plant and Snake Plant.",
      },
    ],
    howToSteps: [
      {
        title: "Use Cocopeat-Perlite Mixes",
        detail:
          "Soil-free airy blends stay light inside ceramic planters and prevent fungus gnats indoors.",
      },
      {
        title: "The Finger-Knuckle Moisture Check",
        detail:
          "Only water when the top 2 inches of media feel completely dry.",
      },
      {
        title: "Monthly Leaf Dust Wipe",
        detail:
          "Gently wipe broad leaves with a damp cloth so plant pores breathe cleanly.",
      },
    ],
    relatedCategorySlugs: ["indoor-office-foliage", "tropical-palms"],
    relatedSpeciesSlugs: [
      "ficus-lyrata-fiddle-leaf-fig-indoor",
      "zamioculcas-zamiifolia-zz-indoor-plant",
      "sansevieria-trifasciata-snake-plant",
      "monstera-deliciosa-swiss-cheese-plant",
    ],
    faqs: [
      {
        question: "Which indoor plants are safest and easiest for bedrooms?",
        answer:
          "Sansevieria (Snake Plant) releases oxygen overnight and stays sleek on bedside tables, while Areca Palm softens bedroom humidity.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): HorticulturalGuide | undefined {
  return horticulturalGuides.find((g) => g.slug === slug);
}
