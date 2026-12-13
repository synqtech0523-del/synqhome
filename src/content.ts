export const projects = [
  {
    slug: "admiralty", name: "Admiralty Estate", location: "Lekki, Lagos", heroLocation: "Lekki, Lagos, Nigeria", status: "Completed", image: "6d5722799ff06372.png",
    typeCount: "3 Property Types", from: "₦150,000,000",
    summary: "A coastal residential enclave featuring contemporary semi-detached and detached duplexes, serviced plots, paved internal roads, and 24-hour estate security.",
    homeSummary: "A contemporary coastal residential enclave offering serviced duplexes, paved internal roads, and 24-hour estate security.",
    eyebrow: "Development Overview", heading: "Coastal Urban Living Built on Solid Infrastructure",
    description: ["Positioned along the Lekki, Admiralty Estate combines contemporary coastal architecture with engineered flood-resilient drainage, reinforced piling foundations, and calm residential streets.", "Developed by SYNQ Estates and constructed by SYNQ Contractors, the community features 24-hour perimeter security, treated water supply, and dedicated facility management."],
    facts: [["Status", "Completed"], ["Location", "Lekki, Lagos"], ["Unit Types", "3 Categories"], ["Title", "Governor's Consent"]],
    amenities: [["24/7 Access Control", "670527071970d4a1.svg"], ["Dedicated Power Grid", "bfb881051768e7d9.svg"], ["Treated Water Plant", "da3cab72fccd86aa.svg"], ["Landscaped Green Walk", "62895483f41db265.svg"]],
    footer: "Admiralty Estate, Lekki, Lagos.",
  },
  {
    slug: "charity", name: "Charity Estate", location: "Guzape District, Abuja", heroLocation: "Guzape District, Abuja, Nigeria", status: "Ongoing", image: "846fdf90282b3ab6.png",
    typeCount: "3 Property Types", from: "₦60,000,000",
    summary: "A serene family-focused community combining 2-bedroom apartments, 3-bedroom terrace duplexes, and green pedestrian courtyards with Phase 2 nearing handover.",
    homeSummary: "Family-oriented terrace and semi-detached residences anchored by landscaped courtyards.",
    eyebrow: "Community Concept", heading: "Courtyard Living Designed for Growing Families",
    description: ["Set in the quiet hills of Guzape, Abuja, Charitay Estate centres around pedestrian-friendly green courtyards, shaded walkways, and generous terrace homes tailored for everyday family life.", "Phase 1 infrastructure is complete, and Phase 2 residential blocks are actively progressing under SYNQ Contractors' on-site supervision."],
    facts: [["Status", "Ongoing (Phase 2)"], ["Location", "Guzape, Abuja"], ["Unit Types", "3 Categories"], ["Title", "FCDA C of O"]],
    amenities: [["Central Courtyard Park", "7def91b4ef61fcbc.svg"], ["Solar Street Lighting", "c8f44354c249e6be.svg"], ["Recreation Pavilion", "aece1fa9ad8bc0fb.svg"], ["Gated Security Post", "599d2f06b067236d.svg"]],
    footer: "Charity Estate, Guzape District.",
  },
  {
    slug: "hilltop", name: "Hilltop Estate", location: "Maitama Extension, Abuja", heroLocation: "Maitama Extension, Abuja, Nigeria", status: "Completed", image: "d4e3fcfd8959c770.png",
    typeCount: "2 Luxury Villa Types", from: "₦500,000,000",
    summary: "Elevated luxury detached villas perched on a landscaped ridge, offering expansive terraces, private gardens, and panoramic views over Abuja.",
    homeSummary: "Elevated detached villas designed for privacy, natural cross-ventilation, and panoramic views.",
    eyebrow: "Elevated Luxury", heading: "Panoramic Ridge Living With Architectural Privacy",
    description: ["Perched along an elevated natural ridge in Maitama Extension, Hilltop Estate comprises low-density detached villas with generous setbacks, private landscaped gardens, and sweeping views across the capital."],
    facts: [["Status", "Completed"], ["Plot Sizes", "450 – 650 sqm"], ["Residence Style", "Detached Villas"], ["Security", "Biometric Gate"]],
    amenities: [],
    footer: "Hilltop Estate, Maitama Extension.",
  },
]
export type Project = typeof projects[number]

export const companies = [
  {
    slug: "synq-contractors", name: "SYNQ Contractors", category: "Construction and Infrastructure", homeCategory: "Construction & Infrastructure",
    image: "629347ab50e2bdf6.png", homeImage: "b32444e8d4577738.png",
    summary: "SYNQ Contractors delivers construction expertise through careful planning, technical execution and a commitment to quality.",
    homeSummary: "A construction and infrastructure company focused on quality execution, building delivery and project development.",
    services: ["Building construction", "Civil engineering", "Project management", "Infrastructure development", "Construction supervision"],
    hero: "The construction and civil infrastructure arm of SYNQ HOME,delivering structural integrity, disciplined site management, and on-schedule project execution.",
    heading: "Precision Engineering Beneath Every Residence",
    description: "SYNQ Contractors executes residential developments, estate road networks, stormwater drainage systems, and commercial structures across Nigeria. By maintaining in-house engineering teams and vetted trade specialists, we eliminate the quality gaps common in fragmented contracting.",
    philosophyLabel: "Construction Philosophy", philosophy: "Measure Twice. Build for Decades.",
    philosophyText: "Every project begins with geotechnical validation, structural peer review, and material batch testing. We prioritise durable concrete mixes, weather-resistant exterior envelopes, and clean site safety practices.",
    capabilitiesLabel: "Capabilities", capabilitiesTitle: "Core Services & Execution Approach",
    capabilities: [
      ["engineering", "Building Construction", "Turnkey residential duplexes, terrace blocks, and low-rise apartment structures built to strict structural tolerances."],
      ["route", "Civil Engineering & Infrastructure", "Asphalt and interlocking estate roads, underground power ducts, water treatment, and perimeter drainage."],
      ["fact_check", "Project Management & Supervision", "Milestone scheduling, cost control, QA/QC inspections, and transparent progress reporting."],
    ],
    groupCategory: "Construction & Infrastructure", groupText: "Civil engineering, building construction, and technical supervision across every SYNQ HOME site.",
    cta: ["Partner with SYNQ Contractors", "Discuss civil works, residential contracting, or infrastructure delivery with our engineering team.", "Contact Construction Team"],
  },
  {
    slug: "synq-estates", name: "SYNQ Estates", category: "Real Estate and Property Development", homeCategory: "Real Estate & Property Development",
    image: "1e2c1893348cae47.png", homeImage: "a4b2edaf961f4788.png",
    summary: "SYNQ Estates focuses on residential property development, estate creation and connecting people with quality housing opportunities.",
    homeSummary: "A real estate and property development company focused on residential properties, estate management and property ownership opportunities.",
    services: ["Residential development", "Property sales", "Estate development", "Property management", "Real estate advisory"],
    hero: "The real estate development, sales, and estate management arm of SYNQ HOME,connecting individuals and families with thoughtfully planned residential communities.",
    heading: "Making Quality Homeownership Accessible",
    description: "SYNQ Estates oversees land acquisition, residential masterplanning, buyer advisory, and post-handover estate management. We work closely with homeowners, diaspora buyers, and institutional investors to ensure every transaction is clear, documented, and supported.",
    philosophyLabel: "Development Philosophy", philosophy: "Communities Designed to Endure",
    philosophyText: "A residence is only as strong as the neighbourhood around it. SYNQ Estates plans low-density layouts, green shared spaces, and reliable facility operations so residents experience calm, secure living from day one.",
    capabilitiesLabel: "Real Estate Services", capabilitiesTitle: "End-to-End Property Stewardship",
    capabilities: [
      ["home_work", "Residential Development & Sales", "Curated apartments, terrace duplexes, and detached homes with clear title documentation."],
      ["shield_with_heart", "Estate Management", "24-hour access control, common-area landscaping, waste management, and power coordination."],
      ["real_estate_agent", "Real Estate Advisory", "Guided site inspections, milestone payment structuring, and portfolio yield guidance."],
    ],
    groupCategory: "Real Estate & Advisory", groupText: "Residential development, property sales, and long-term estate management for homeowners and investors.",
    cta: ["Schedule a Private Estate Inspection", "Speak with a SYNQ Estates advisor about available units and flexible payment options.", "Enquire With SYNQ Estates"],
  },
]
export type Company = typeof companies[number]

export const values = [
  ["verified", "Quality", "Maintaining high standards throughout planning and development."],
  ["handshake", "Integrity", "Building relationships through transparency and accountability."],
  ["architecture", "Innovation", "Embracing better approaches to design and development."],
  ["groups", "Community", "Creating spaces that encourage comfortable living and connection."],
]
export const principles = [
  ["visibility", "Our Vision", "To be Nigeria's most trusted property development group, known for residential communities that retain their architectural integrity and value across generations."],
  ["flag", "Our Mission", "To design, construct, and manage thoughtfully planned homes with transparent processes, reliable infrastructure, and accessible ownership pathways."],
  ["compass_calibration", "Our Philosophy", "Great homes begin beneath the surface. We invest first in drainage, road networks, power readiness, and structural durability before a single facade is finished."],
]
export const stages = [
  ["Feasibility & Title Verification", "Comprehensive due diligence, soil investigation, and regulatory approvals prior to groundbreak."],
  ["Infrastructure-First Engineering", "Stormwater drainage, paved roads, and underground utilities installed ahead of residential superstructures."],
  ["Architectural Execution", "Climate-responsive layouts maximizing natural light, cross-ventilation, and functional living zones."],
  ["Estate Stewardship", "Dedicated facility management, security coordination, and asset maintenance post-handover."],
]
export const story = [
  "SYNQ HOME was founded by a multidisciplinary team of Nigerian civil engineers, urban planners, and real estate advisors who saw a persistent gap in urban housing: developments were either well-built but out of reach, or hastily constructed without lasting infrastructure.",
  "By uniting construction execution and residential estate management under one group structure, SYNQ HOME gained full control over every stage of delivery—from geotechnical testing and drainage design to final handover and long-term facility stewardship.",
  "Today, our portfolio spans three signature residential developments across Lagos and Abuja, supported by two dedicated operating companies: SYNQ Contractors and SYNQ Estates.",
]

export type Listing = { id: string; title: string; type: string; beds: number; details: string; price: number; image: string; status: string }
const listing = (id: string, title: string, type: string, beds: number, details: string, price: number, image: string, status = "Available"): Listing =>
  ({ id, title, type, beds, details, price, image, status })
export const inventory: Record<string, Listing[]> = {
  admiralty: [
    listing("SYNQ-ADM-408", "4-Bedroom Fully Detached Duplex", "Fully Detached Duplex", 4, "Admiralty Estate · 4 Beds · 5 Baths · 410 sqm", 328000000, "2e6e024054457f14.png", "Reserved"),
    listing("SYNQ-ADM-402", "4-Bedroom Semi-Detached Duplex", "Semi-Detached Duplex", 7, "Admiralty Estate · 7 Beds · 9 Baths · 320 sqm", 385000000, "1519a04e493703ee.png"),
    listing("SYNQ-ADM-304", "3-Bedroom Terrace Duplex", "Terrace Duplex", 3, "Admiralty Estate · 3 Beds · 4 Baths · 260 sqm", 172000000, "78973e67166e181c.png"),
    listing("SYNQ-ADM-201", "2-Bedroom Contemporary Apartment", "Apartment", 3, "Admiralty Estate · 3 Beds · 2 Baths · 145 sqm", 298000000, "8f9c00dd02a23359.png"),
  ],
  charity: [
    listing("SYNQ-CHR-305", "4-Bedroom Semi-Detached Duplex", "Semi-Detached Duplex", 4, "4 Beds · 5 Baths · 310 sqm", 92000000, "2b4c621acd72db87.png", "Off-Plan"),
    listing("SYNQ-CHR-212", "3-Bedroom Terrace Duplex", "Terrace Duplex", 3, "3 Beds · 4 Baths · 245 sqm", 68500000, "46b3aa4c56b77d12.png"),
    listing("SYNQ-CHR-104", "2-Bedroom Courtyard Apartment", "Apartment", 3, "3 Beds · 2 Baths · 135 sqm", 76000000, "848fba10115f5a84.png"),
  ],
  hilltop: [
    listing("SYNQ-HLT-401", "12-Bedroom Fully Detached Villa", "Fully Detached Villa", 12, "12 Beds · 24 Baths · 4500 sqm Plot", 1135000000, "9df03eb511400909.png"),
    listing("SYNQ-HLT-501", "5-Bedroom Luxury Detached Villa", "Luxury Detached Villa", 5, "5 Beds · 6 Baths · 620 sqm Plot", 565000000, "2b8692793147548a.png"),
  ],
}
export const homeListings = [
  listing("Admiralty Estate", "4-Bedroom Semi-Detached Duplex", "Semi-Detached Duplex", 4, "4 Beds · Semi-Detached Duplex · 320 sqm", 85000000, "f560e0669c6fcf40.png"),
  listing("Charity Estate", "3-Bedroom Terrace Duplex", "Terrace Duplex", 3, "3 Beds · Terrace Duplex · 245 sqm", 68500000, "605b8a92784556ae.png"),
  listing("Hilltop Estate", "5-Bedroom Luxury Detached Duplex", "Detached Duplex", 5, "5 Beds · Detached Duplex · 520 sqm", 165000000, "de9b67b45f26456d.png"),
]
export const gallery = [
  ["bead59e763a9b3b5.png", "Double-height living space"],
  ["511adbf8c8423aeb.png", "Glass-fronted interior and terrace"],
  ["1eef6e8ae5642cb2.png", "Living room finishes"],
]

export const articles = [
  { slug: "integrated-residential-portfolio", category: "Company News", date: "14 Nov 2026", iso: "2026-11-14", title: "SYNQ HOME Expands Integrated Residential Portfolio Across Lagos and Abuja", description: "How coordinated engineering and estate stewardship are shaping our next phase of residential communities.", image: "51ef173be7faf3ce.png", homeImage: "ffad256856294a5e.png" },
  { slug: "charity-estate-infrastructure", category: "Project Updates", date: "02 Nov 2026", iso: "2026-11-02", title: "SYNQ Contractors Completes Primary Drainage and Road Network at Charity Estate", description: "Phase 2 residential blocks advance on schedule following full civil infrastructure sign-off in Guzape.", image: "da2925c0ca4bb7b0.png", homeImage: "0adb264db66003a6.png" },
  { slug: "climate-resilient-design", category: "Real Estate Insights", date: "19 Oct 2026", iso: "2026-10-19", title: "Designing for Climate Resilience and Long-Term Asset Value in Urban Nigeria", description: "Why orientation, cross-ventilation, and stormwater engineering matter for modern homeowners.", image: "e045b36960ba2c9d.png", homeImage: "4b97cab572a47bf1.png" },
  { slug: "admiralty-estate-inspection", category: "Events", date: "04 Oct 2026", iso: "2026-10-04", title: "Admiralty Estate Private Inspection Weekend Welcomes Prospective Buyers", description: "Guided architectural tours and advisory sessions hosted by SYNQ Estates in Lekki.", image: "6d5722799ff06372.png" },
  { slug: "hilltop-estate-handover", category: "Announcements", date: "18 Sep 2026", iso: "2026-09-18", title: "Hilltop Estate Final Villa Handover Schedule Confirmed for Q4", description: "Key collection and facility management onboarding details for Maitama Extension residents.", image: "d4e3fcfd8959c770.png" },
]
export type Article = typeof articles[number]
export const portfolioArticle = {
  intro: "By bringing construction execution and residential estate management under one group umbrella, SYNQ HOME continues to set a dependable standard for modern Nigerian housing.",
  paragraphs: [
    "Over the past year, SYNQ HOME has focused on strengthening the operational link between its two member companies,SYNQ Contractors and SYNQ Estates,to deliver residential communities that perform reliably long after handover.",
    "At Admiralty Estate in Lagos and Hilltop Estate in Abuja, completed infrastructure including stormwater drainage, internal paved roads, and dedicated power systems has enabled smooth resident onboarding. Meanwhile, Phase 2 construction at Charitay Estate in Guzape continues on schedule.",
  ],
  quote: '"Homebuyers deserve certainty," noted the SYNQ HOME development team in its quarterly portfolio review. "When civil engineering, architectural design, and post-handover estate management are coordinated by one group, quality is built into every stage."',
}
