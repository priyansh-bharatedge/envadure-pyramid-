/* ==========================================================================
   PYRAMID WATERPROOFING SERVICES & ENVADURE™
   Unified Content Store, Technical Specifications & Project Catalog
   ========================================================================== */

// --- DEFAULT SYSTEM DATA (Factory Presets) ---

const DEFAULT_SERVICES_DATA = [
  {
    "id": "basement",
    "surfaceNumber": "Surface 01",
    "title": "Complex Underground Structures & Basements",
    "description": "Waterproofing barrier protection for UG structures with pre-applied and post applied solutions combined with integral structural protection or with drainage systems designed for specific project risk profiles with either fully bonded or loosely laid systems suiting structural requirements for durable protection",
    "img": "extracted_assets/images/image12.png"
  },
  {
    "id": "podium",
    "surfaceNumber": "Surface 02",
    "title": "Podium / Driveways / Landscape / Basement Top",
    "description": "Dynamic crack bridging capability and root resistant waterproofing systems designed for mixed-use podiums with interface detailing to accommodate complex transitions from Planters to softscape to hardscaped pathways to fire tender movement areas to water bodies with integration of expansion joint solutions for comprehensive protection to the structure",
    "img": "extracted_assets/images/image13.png"
  },
  {
    "id": "wetareas",
    "surfaceNumber": "Surface 03",
    "title": "Toilet / Kitchens",
    "description": "Waterproofing catering to designated wet areas with specific solutions that fit sunken or non-sunken areas and dry-walls, accommodating shower areas and multiple plumbing penetrations that need suitable detailing while maintaining compatibility to oncoming tiled finishes installed with adhesives, all the while ensuring door threshold treatments retain water within the wet area",
    "img": "extracted_assets/images/image14.png"
  },
  {
    "id": "pools",
    "surfaceNumber": "Surface 04",
    "title": "Water Bodies / Pools",
    "description": "Fit for purpose aquatic waterproofing withstanding continuous positive water head, chlorinated water, and compatibility with tile adhesives.",
    "img": "extracted_assets/images/image15.png"
  },
  {
    "id": "balconies",
    "surfaceNumber": "Surface 05",
    "title": "Balconies / Refuges",
    "description": "These are often cantilevered and function as mini roofs bearing the brunt of rains so demand flexible but robust under tile waterproofing systems that can accommodate expected structural movements with detailing at railing fixings, fenestration thresholds and downtakes",
    "img": "extracted_assets/images/image16.jpeg"
  },
  {
    "id": "tanks",
    "surfaceNumber": "Surface 06",
    "title": "Water retaining structures",
    "description": "Whether it's a potable water tank or a STP tank , an OH tank or an UG tank, a high performance solution is needed that withstands hydrolysis and retains mechanical properties under long term hydrostatic pressure while being certified for potable water contact in case of water tanks or possessing chemical resistant properties in case of STP/Grey water tanks",
    "img": "extracted_assets/images/image17.png"
  },
  {
    "id": "terrace",
    "surfaceNumber": "Surface 07",
    "title": "Terrace & Parapet",
    "description": "Roofs being exposed to the brunt of the vagaries of the monsoon and seasonal variations need robust waterproofing systems engineered for solar UV degradation, diurnal temperature variations depending upon the size, type of construction, expected usage, maintenance criteria , exposure conditions and the presence of various MEP/HVAC utilities",
    "img": "extracted_assets/images/image18.png"
  },
  {
    "id": "facade",
    "surfaceNumber": "Surface 08",
    "title": "External Walls",
    "description": "Fit for purpose vertical envelope weather barriers stopping wind-driven rain from spoiling interior finishes.",
    "img": "extracted_assets/images/image11.png"
  }
];

const DEFAULT_PROJECTS_DATA = [
  // --- RESIDENTIAL PROJECTS (Slide 30) ---
  {
    id: 'oberoi-360-west',
    name: 'Oberoi 360 West',
    city: 'Mumbai',
    category: 'residential',
    categoryLabel: 'Residential',
    img: 'extracted_assets/images/image20.png',
    scope: 'Subterranean Basements, Sky Decks & Podiums',
    specs: 'Pre-applied fully bonded HDPE membranes & multi-tier elastomeric protection',
    summary: 'Ultra-luxury twin tower skyscraper in Worli, Mumbai. One of the tallest and most prestigious residential addresses in India, demanding zero-leakage subterranean basement envelopes and waterproofing of exposed deck areas.'
  },
  {
    id: 'lodha-park',
    name: 'Lodha Park',
    city: 'Mumbai',
    category: 'residential',
    categoryLabel: 'Residential',
    img: 'extracted_assets/images/image21.png',
    scope: '17-Acre Master Podium & Deep Basements',
    specs: 'Heavy-duty root-resistant podium landscape membranes & water retaining systems',
    summary: 'Sprawling master-planned residential enclave with active multi-level car parks and extensive elevated green podium gardens requiring fit-for-purpose waterproofing and root barrier shields.'
  },
  {
    id: 'godrej-planet',
    name: 'Godrej Planet',
    city: 'Mumbai',
    category: 'residential',
    categoryLabel: 'Residential',
    img: 'extracted_assets/images/image22.png',
    scope: 'High-Rise Envelopes, Terraces & Wet Areas',
    specs: 'Crack-bridging high-elasticity polymer modified coatings',
    summary: 'Award-winning high-rise residential towers in Mahalaxmi, Mumbai, engineered with specialized envelope systems to withstand high coastal wind, intense monsoon humidity, and thermal expansion cycles.'
  },
  {
    id: 'aparna-sarovar',
    name: 'Aparna Sarovar',
    city: 'Hyderabad',
    category: 'residential',
    categoryLabel: 'Residential',
    img: 'extracted_assets/images/image23.png',
    scope: 'Basements, Driveways & Lake-Adjacent Foundations',
    specs: 'Subterranean hydrostatic barriers and drainage composites',
    summary: 'High-density luxury gated community located adjacent to Nallagandla Lake, requiring engineered subterranean water barriers resistant to fluctuating water tables and soil moisture.'
  },
  {
    id: 'lodha-world-one',
    name: 'Lodha World One',
    city: 'Mumbai',
    category: 'residential',
    categoryLabel: 'Residential',
    img: 'extracted_assets/images/image24.png',
    scope: 'Supertall Tower Basements, Parapets & Wet Areas',
    specs: 'Type A & Type B multi-tier redundant barrier protection',
    summary: 'Iconic 280+ meter supertall skyscraper in Central Mumbai, requiring advanced structural joint waterproofing, expansion joint seals, and high-altitude terrace barrier technologies.'
  },

  // --- COMMERCIAL PROJECTS (Slide 31 & 32) ---
  {
    id: 'surat-diamond-bourse',
    name: 'Surat Diamond Bourse (SDB)',
    city: 'Surat',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image33.png',
    scope: '35-Acre Subterranean Basement , Energy Efficient Roof Systems & Interconnected Landscaped Podiums',
    specs: 'Heavy-duty synthetic fully bonded polymer membranes & monolithic joint seals',
    summary: 'The world\'s largest office building complex spanning over 35 acres and 7 million sq ft. Required an unprecedented scale of engineered basement waterproofing and interconnecting podium driveways.'
  },
  {
    id: 'amazon-hyd',
    name: 'Amazon Global HQ Campus',
    city: 'Hyderabad',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image32.png',
    scope: 'Mission-Critical Basements, Data Rooms & Roof Envelopes',
    specs: 'Grade 3 Habitable Dry-Envelope barrier and cold-applied spray elastomeric membranes',
    summary: 'Amazon\'s largest company-owned campus in the world, housing mission-critical server vaults, deep underground parking, and modern architectural terraces with zero water ingress tolerance.'
  },
  {
    id: 'godrej-bkc',
    name: 'Godrej BKC',
    city: 'Mumbai',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image28.png',
    scope: 'Multi-Tier Coastal Basements & Roof Plazas',
    specs: 'Sulfate/chloride resistant membranes & high solar reflective coatings',
    summary: 'Premier LEED Platinum corporate headquarters at Bandra-Kurla Complex with high saline groundwater dynamics and rigorous energy-saving cool roof requirements.'
  },
  {
    id: 'tcs-hinjewadi',
    name: 'TCS Tech Hub Hinjewadi',
    city: 'Pune',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image27.png',
    scope: 'Multi-Phase Basements, Retaining Walls & Wet Utilities',
    specs: 'Crystalline admixtures, preformed PVC waterstops & spray membranes',
    summary: 'Expansive multi-phase IT campus with heavy retaining walls, extensive underground service networks, and multi-deck vehicular driveways.'
  },
  {
    id: 'mindspace-hyd',
    name: 'Mindspace Cyberabad IT Park',
    city: 'Hyderabad',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image30.png',
    scope: 'Integrated Basements, Walkways & Sky Bridges',
    specs: 'Elastomeric liquid membranes & trafficable podium coatings',
    summary: 'Major corporate IT agglomeration comprising multiple high-rise tech towers, deep basement carparks, and high-load commercial vehicle circulation plazas.'
  },
  {
    id: 'mindspace-mumbai',
    name: 'Mindspace Airoli & Malad',
    city: 'Mumbai',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image29.png',
    scope: 'Coastal Subterranean Basements & Podiums',
    specs: 'High chemical resistance subterranean sheet membranes',
    summary: 'Large-scale commercial tech parks situated along the creek zone in Mumbai MMR, engineered to combat extreme perched water tables and saline soil conditions.'
  },
  {
    id: 'inorbit-malls',
    name: 'Inorbit Malls (Malad & Vashi)',
    city: 'Mumbai',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image31.png',
    scope: 'Retail Terraces, Food Court Wet Areas & Basements',
    specs: 'Multi-layer polyurethane liquid membranes & anti-slip waterproofing',
    summary: 'Premier retail and entertainment hubs with massive continuous footfalls, extensive food court plumbing, and high-span roof structures.'
  },
  {
    id: 'candor-techspace',
    name: 'Candor Techspace',
    city: 'Kolkata',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image34.png',
    scope: 'Deep Subterranean Foundations & Water Reservoirs',
    specs: 'Subterranean bonded membranes with high alluvial chemical resistance',
    summary: 'Major IT/ITES Special Economic Zone campus in New Town, Kolkata, engineered for high groundwater levels and expansive clay soil profiles.'
  },
  {
    id: 'ongc-delhi',
    name: 'ONGC Corporate Headquarters',
    city: 'New Delhi',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image36.png',
    scope: '50-Year Structural Lifespan Basements & Terrace Gardens',
    specs: 'Fully bonded composite waterproofing conforming to BIS standards',
    summary: 'Flagship green corporate building for India\'s premier energy PSU, designed for 50+ year design longevity with zero structural remediation requirements.'
  },
  {
    id: 'brigade-magnum',
    name: 'Brigade Magnum',
    city: 'Bengaluru',
    category: 'commercial',
    categoryLabel: 'Commercial',
    img: 'extracted_assets/images/image35.png',
    scope: 'Multi-Level Basements & High-Exposure Terraces',
    specs: 'LEED-compliant VOC-free waterproofing systems',
    summary: 'Grade-A tech commercial landmark in Hebbal, Bengaluru, engineered to balance rapid construction sequencing with long-term dry performance.'
  },

  // --- HOTEL / HOSPITALITY PROJECTS (Slide 33) ---
  {
    id: 'itc-grand-chola',
    name: 'ITC Grand Chola',
    city: 'Chennai',
    category: 'hotel',
    categoryLabel: 'Hotel',
    img: 'extracted_assets/images/image38.png',
    scope: 'Basements with utility and car park areas, Insulated Roofs, Swimming Pools, Water Bodies, Extensive internal Wet areas and Luxury Spas',
    specs: 'Integral concrete protection , Polyurethan liquid membranes and flexible coating systems.',
    summary: 'One of the world\'s largest LEED Zero Carbon luxury hotels. Encompasses opulent outdoor water pavilions, high-capacity banquet facilities, and subterranean services.'
  },
  {
    id: 'oberoi-trident',
    name: 'The Oberoi Trident',
    city: 'Mumbai',
    category: 'hotel',
    categoryLabel: 'Hotel',
    img: 'extracted_assets/images/image40.png',
    scope: 'Seafront Basements, Marine Facades & Terraces',
    specs: 'High-salinity marine barrier membranes & elastomeric facade sealants',
    summary: 'Legendary seafront luxury hotel at Marine Drive/Nariman Point, continuously exposed to aggressive Arabian Sea salt sprays, tidal surges, and monsoonal winds.'
  },
  {
    id: 'jw-marriott',
    name: 'JW Marriott Juhu',
    city: 'Mumbai',
    category: 'hotel',
    categoryLabel: 'Hotel',
    img: 'extracted_assets/images/image39.png',
    scope: 'Beachfront Pools, Wet Envelopes & Basement Infrastructure',
    specs: 'Advanced waterborne liquid rubber & flexible cementitious coatings',
    summary: 'Iconic 5-star beachfront resort in Juhu, demanding resilient waterproofing solutions for multi-level lagoon pools, beachside gardens, and kitchen operations.'
  },
  {
    id: 'westin-powai',
    name: 'The Westin Powai Lake',
    city: 'Mumbai',
    category: 'hotel',
    categoryLabel: 'Hotel',
    img: 'extracted_assets/images/image37.png',
    scope: 'Lakeside Podiums, Landscaped Waterways & Ballrooms',
    specs: 'Root barrier drainage composites & continuous membrane waterproofing',
    summary: 'Sprawling lakeside resort hotel featuring complex outdoor tiered landscape podiums, water features, and large underground event banquets.'
  },
  {
    id: 'itc-one-colombo',
    name: 'ITC One & Ratnadipa',
    city: 'Colombo, Sri Lanka',
    category: 'hotel',
    categoryLabel: 'Hotel',
    img: 'extracted_assets/images/image41.png',
    scope: 'Oceanfront High-Rise Basements, Sky Pools & Podiums',
    specs: 'International specification grade membranes engineered for Indian Ocean conditions',
    summary: 'Landmark twin-tower overseas luxury hospitality project on Galle Face Green, Colombo, featuring high-wind elevated infinity pools and deep seaside subterranean foundations.'
  },

  // --- HEALTHCARE PROJECTS (Slide 34) ---
  {
    id: 'medanta-patna',
    name: 'Medanta Hospital',
    city: 'Patna',
    category: 'healthcare',
    categoryLabel: 'Healthcare',
    img: 'extracted_assets/images/image45.png',
    scope: 'Zero-Tolerance Diagnostic Bunkers & Critical OT Terraces',
    specs: 'Grade 3 dry-envelope barrier specification with triple redundancy',
    summary: 'Super-specialty medical institute with high-sensitivity linear accelerator bunkers, radiology suites, and ICUs located subterranean where even vapor transmission is prohibited.'
  },
  {
    id: 'medanta-lucknow',
    name: 'Medanta Hospital',
    city: 'Lucknow',
    category: 'healthcare',
    categoryLabel: 'Healthcare',
    img: 'extracted_assets/images/image42.png',
    scope: '1000-Bed Medical Campus Basements, Helipad & Service Trenches',
    specs: 'Crack-bridging trafficable coatings & fully bonded foundation barriers',
    summary: 'Large 1000-bed hospital complex with heavy MEP service trenches, emergency ambulance bays, and rooftop helipad requiring specialized waterproofing.'
  },
  {
    id: 'kokilaben-ambani',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    city: 'Mumbai',
    category: 'healthcare',
    categoryLabel: 'Healthcare',
    img: 'extracted_assets/images/image43.png',
    scope: 'Medical Basements, Sterile Suites & Roof Envelopes',
    specs: 'Anti-microbial waterproofing membranes and hygienic joint treatments',
    summary: 'World-class healthcare facility in Andheri, Mumbai, engineered for continuous leak-free hospital operations across sterile operating theatres and subterranean imaging centers.'
  },
  {
    id: 'hinduja-hospital',
    name: 'P.D. Hinduja National Hospital',
    city: 'Mumbai',
    category: 'healthcare',
    categoryLabel: 'Healthcare',
    img: 'extracted_assets/images/image44.png',
    scope: 'Coastal Medical Wing Basements & High-Humidity Wet Utilities',
    specs: 'Salt-resistant crystalline systems and high-build elastomeric coatings',
    summary: 'Pioneering healthcare campus located near the Mahim seashore, demanding high chemical and moisture resistance to preserve critical diagnostic equipment.'
  },
  {
    id: 'jupiter-hospital',
    name: 'Jupiter Hospital',
    city: 'Pune',
    category: 'healthcare',
    categoryLabel: 'Healthcare',
    img: 'extracted_assets/images/image46.png',
    scope: 'Diagnostic Basements, Terraces & Central Utility Tanks',
    specs: 'Potable water certified tank coatings & basement moisture barriers',
    summary: 'Multi-specialty tertiary care hospital with deep underground diagnostic floors, sterile pharmaceutical storage, and central hospital water reservoirs.'
  },

  // --- INDUSTRIAL PROJECTS (Slide 35) ---
  {
    id: 'serum-institute',
    name: 'Serum Institute of India',
    city: 'Pune',
    category: 'industrial',
    categoryLabel: 'Industrial',
    img: 'extracted_assets/images/image51.png',
    scope: 'Vaccine Production Facilities, Cold Rooms & Effluent Tanks',
    specs: 'High chemical resistance coatings & seamless cleanroom moisture barriers',
    summary: 'The world\'s largest vaccine manufacturer by volume. Demanded zero contamination risk, seamless hygiene waterproofing, and chemical-resistant industrial drainage.'
  },
  {
    id: 'biocon-bengaluru',
    name: 'Biocon Park & Research Labs',
    city: 'Bengaluru',
    category: 'industrial',
    categoryLabel: 'Industrial',
    img: 'extracted_assets/images/image49.png',
    scope: 'Biopharmaceutical Cleanrooms, Terraces & Secondary Containment',
    specs: 'Heavy-duty polyurea and epoxy resin containment liners',
    summary: 'State-of-the-art biopharmaceutical manufacturing and research center requiring strict VOC compliance, chemical barrier resistance, and sterile environment protection.'
  },
  {
    id: 'samsung-ncr',
    name: 'Samsung Mobile Megaplant',
    city: 'Noida / NCR',
    category: 'industrial',
    categoryLabel: 'Industrial',
    img: 'extracted_assets/images/image50.png',
    scope: 'Massive Industrial Single-Ply Roofs & Vibration-Damped Floors',
    specs: 'Mechanically fastened TPO/PVC membranes & industrial joint systems',
    summary: 'The world\'s largest mobile phone manufacturing facility, demanding rapid installation of extensive industrial roofs and subterranean vibration-isolated foundations.'
  },
  {
    id: 'tata-motors',
    name: 'Tata Motors Manufacturing Plants',
    city: 'Multiple Locations',
    category: 'industrial',
    categoryLabel: 'Industrial',
    img: 'extracted_assets/images/image47.png',
    scope: 'Vehicle Testing Pits, Paint Shop Basements & Assembly Roofs',
    specs: 'Heavy-duty oil-resistant coatings and expansion joint sealants',
    summary: 'Major automotive manufacturing plants across India requiring heavy-duty floor waterproofing, paint shop water-containment trenches, and robust industrial roof drainage.'
  },
  {
    id: 'tata-cummins',
    name: 'Tata Cummins Engine Plant',
    city: 'Pune',
    category: 'industrial',
    categoryLabel: 'Industrial',
    img: 'extracted_assets/images/image52.png',
    scope: 'Engine Testing Trenches, Foundations & Roof Envelopes',
    specs: 'Chemical-resistant crystalline and elastomeric protective coatings',
    summary: 'Precision engine manufacturing plant requiring specialized foundation barriers against hydrocarbon ingress, industrial vibration, and roof water egress.'
  },
  {
    id: 'usv-ltd',
    name: 'USV Pharma Facilities',
    city: 'Multiple Locations',
    category: 'industrial',
    categoryLabel: 'Industrial',
    img: 'extracted_assets/images/image48.png',
    scope: 'USFDA-Compliant Cleanrooms & Sterile Production Floors',
    specs: 'Solvent-free non-toxic membranes and cleanroom wall waterproofing',
    summary: 'Pharmaceutical manufacturing plants adhering to stringent international USFDA/WHO cGMP hygiene standards for zero moisture migration and fungal resistance.'
  },

  // --- SPORTS FACILITIES (Slide 36) ---
  {
    id: 'mca-stadium',
    name: 'MCA International Cricket Stadium',
    city: 'Pune',
    category: 'sports',
    categoryLabel: 'Sports facilities',
    img: 'extracted_assets/images/image53.png',
    scope: '37,000-Seat Grandstand Tiers, Player Tunnels & Corporate Boxes',
    specs: 'UV-resistant trafficable elastomeric coatings & movement joint systems',
    summary: 'World-class international cricket stadium with curved grandstand tiers, subterranean player tunnels, and expansive hospitality boxes exposed to extreme seasonal weathering.'
  },
  {
    id: 'mcgm-pool',
    name: 'MCGM Olympic Swimming Complex',
    city: 'Mumbai',
    category: 'sports',
    categoryLabel: 'Sports facilities',
    img: 'extracted_assets/images/image54.png',
    scope: 'Olympic Swimming Pools, Diving Wells & Plant Rooms',
    specs: 'High-build continuous crystalline and chemical-resistant flexible membranes',
    summary: 'Public Olympic-standard aquatic center holding millions of liters of treated chlorinated water under continuous hydrostatic head.'
  },

  // --- EDUCATIONAL PROJECTS (Slide 36) ---
  {
    id: 'iim-nagpur',
    name: 'IIM Nagpur Academic Campus',
    city: 'Nagpur',
    category: 'educational',
    categoryLabel: 'Educational',
    img: 'extracted_assets/images/image55.png',
    scope: '132-Acre Academic Complex, Hostels & Central Library',
    specs: 'Cool-roof reflective thermal membranes & structural podium waterproofing',
    summary: 'National institute campus situated in Central India\'s extreme 48°C heat zone, engineered with thermal synergy cool-roof coatings and sustainable groundwater protection.'
  },
  {
    id: 'iit-hyderabad',
    name: 'IIT Hyderabad Campus',
    city: 'Hyderabad',
    category: 'educational',
    categoryLabel: 'Educational',
    img: 'extracted_assets/images/image56.png',
    scope: 'Futuristic Academic Blocks, Laboratories & Deep Basements',
    specs: 'Pre-applied bonded membranes and elastomeric expansion joint seals',
    summary: 'Nationally acclaimed campus known for its avant-garde architecture, requiring tailored waterproofing details for complex geometrical cantilevers and underground research halls.'
  }
];

const DEFAULT_BLOGS_DATA = [
  {
    "id": "pre-tender-boq-leakages",
    "title": "Why 93% of Building Leakages Originate in Pre-Tender BOQs Rather Than Product Failure",
    "category": "Pre-Tender Governance",
    "categorySlug": "pre-tender",
    "author": "Mehul Parikh",
    "date": "Coming Soon",
    "status": "Drafting In Progress",
    "readTime": "6 min read",
    "excerpt": "An empirical review of pre-construction tender oversights, generic copy-paste clauses, and how upfront specification audits eliminate contractor variations.",
    "content": "Comprehensive analysis translating 30+ years of building envelope forensics and forensic audit data from over 150 failed structural envelopes. Why generic tender clauses and lack of interface detailing create inherent failure mechanisms before construction begins.",
    "img": "extracted_assets/images/image2.png"
  },
  {
    "id": "deep-basements-high-water-tables",
    "title": "Deep Basements in High Water Tables: Pre-Applied vs. Post-Applied Membranes",
    "category": "Basement Engineering",
    "categorySlug": "basements",
    "author": "Mehul Parikh",
    "date": "Coming Soon",
    "status": "Drafting In Progress",
    "readTime": "8 min read",
    "excerpt": "Evaluating hydrostatic pressure heads, blind-side diaphragm wall construction joints, and chemical aggression in sub-soil water conditions.",
    "content": "Deep subterranean structures in coastal and alluvial soils demand specialized Type A, B, and C barrier combinations. This technical paper reviews pre-applied fully bonded membranes, waterstops, and injection re-grouting protocols under active water heads.",
    "img": "extracted_assets/images/image12.png"
  },
  {
    "id": "mixed-use-podiums-expansion-joints",
    "title": "Large Mixed-Use Podiums: Coordinating Vehicular Loads, Landscaping & Expansion Joints",
    "category": "Podiums & Expansion Joints",
    "categorySlug": "podiums",
    "author": "Mehul Parikh",
    "date": "Coming Soon",
    "status": "Drafting In Progress",
    "readTime": "7 min read",
    "excerpt": "Detailed detailing strategies to accommodate root penetration resistance, multi-level drainage slopes, and fire tender movement over occupied basements.",
    "content": "Podium decks function as complex horizontal envelopes balancing living soil weights, root systems, heavy vehicle axel loads, and continuous thermal contraction/expansion cycles over occupied structures below.",
    "img": "extracted_assets/images/image13.png"
  },
  {
    "id": "failure-forensics-150-projects",
    "title": "150-Project Failure Study: The Seven Dimensional Matrix for Structural Durability",
    "category": "Failure Forensics",
    "categorySlug": "forensics",
    "author": "Mehul Parikh",
    "date": "Coming Soon",
    "status": "Published Preview",
    "readTime": "10 min read",
    "excerpt": "Synthesizing decades of forensic investigation into a predictive seven-dimensional specification matrix that syncs building science with environmental realities.",
    "content": "Forensic breakdown of systemic envelope breakdown causes: why products fail when divorced from substrate physics, thermal gradients, and construction sequence realities.",
    "img": "extracted_assets/images/image4.png"
  }
];

const DEFAULT_EVENTS_DATA = [
  {
    "id": "bis-ced41-committee",
    "title": "Bureau of Indian Standards (BIS) CED41 Sectional Committee",
    "category": "National Committee",
    "categorySlug": "committee",
    "status": "Ongoing Engagement",
    "date": "Active 2026",
    "host": "BIS CED41 Committee",
    "location": "New Delhi / National Conventions",
    "description": "Active sectional committee contributions developing and refining Indian national standards, specification codes, and testing protocols for waterproofing.",
    "badge": "National Committee",
    "link": "contact.html?tab=event#inquirySection",
    "linkText": "Request Committee Details",
    "img": "extracted_assets/images/image6.png"
  },
  {
    "id": "ici-waterproofing-handbook",
    "title": "Indian Concrete Institute (ICI) Waterproofing Handbook",
    "category": "National Handbook",
    "categorySlug": "publications",
    "status": "Published Reference",
    "date": "Reference Edition",
    "host": "ICI National Chapter",
    "location": "Pan-India Distribution",
    "description": "Co-author of the landmark ICI Waterproofing Handbook, establishing reference standards and best-practice application guides for Indian concrete structures.",
    "badge": "National Handbook",
    "link": "contact.html?tab=event#inquirySection",
    "linkText": "View Handbook Reference",
    "img": "extracted_assets/images/image7.png"
  },
  {
    "id": "pmc-masterclass-durability",
    "title": "Industry Keynotes: Building Envelope Durability & Failure Pre-Emption",
    "category": "PMC Masterclass",
    "categorySlug": "keynotes",
    "status": "Symposia & Workshops",
    "date": "Quarterly 2026",
    "host": "Pan-India Symposia & CREDAI / BAI Chapters",
    "location": "Mumbai, Delhi, Bengaluru, Hyderabad",
    "description": "Technical symposia and customized executive masterclasses for real estate developer leadership, structural consultants, and project management teams.",
    "badge": "PMC Masterclass",
    "link": "contact.html?tab=event#inquirySection",
    "linkText": "Invite Mehul Parikh",
    "img": "extracted_assets/images/image8.png"
  },
  {
    "id": "waterproofing-summit-keynote",
    "title": "High-Rise Basements & Hydrostatic Risk Management Summit",
    "category": "Keynotes & Symposia",
    "categorySlug": "keynotes",
    "status": "Upcoming Keynote",
    "date": "Spring 2026",
    "host": "National Structural Engineers Guild",
    "location": "Grand Hyatt, Mumbai",
    "description": "Keynote presentation addressing deep subterranean water table fluctuations, diaphragm wall joints, and multi-tier waterproofing redundancy in coastal developments.",
    "badge": "Keynote",
    "link": "contact.html?tab=event#inquirySection",
    "linkText": "Reserve Workshop Seat",
    "img": "extracted_assets/images/image10.png"
  }
];

const SEVEN_D_MATRIX_DATA = [
  {
    id: 'dim-1',
    num: '1',
    title: 'Geography & Geotechnical Profile',
    scienceTitle: 'The Building Science',
    science: 'Analysis of where the structure is being built to assess impact of local climatic factors, study of actual site soil investigation reports to assess influence of geochemistry (pH levels, sulfate /chloride concentrations, etc ) and hydrological dynamics such as ground water table movements, hydrostatic water pressure and dynamic perched water tables.',
    specImpact: 'Choosing a waterproofing membrane that can withstand expected hydrostatic pressures and high chemical attacks without depolymerizing.'
  },
  {
    id: 'dim-2',
    num: '2',
    title: 'Structural & Asset Usage',
    scienceTitle: 'The Waterproofing Science',
    science: 'Tailoring the dry-envelope requirement based on interior usage classes (e.g., Grade 1 for basements with open parking structures vs. Grade 3 for hyper-sensitive data centers or habitable basements with offices or shops ).',
    specImpact: 'Designing multi-tier redundant barrier systems (Type A barrier + Type B integral + Type C drained protection) for critical zones.'
  },
  {
    id: 'dim-3',
    num: '3',
    title: 'Climate & Microclimate Dynamics',
    scienceTitle: 'The Waterproofing Science',
    science: 'Designing for solar exposure, UV degradation rates, temperature fluctuations, wind-driven rain vectors, and thermal expansion-contraction cycles.',
    specImpact: 'Specifying dynamic crack bridging reinforced liquid membranes in high thermal fluctuation zones and wind driven resistant external facade solutions in coastal zones'
  },
  {
    id: 'dim-4',
    num: '4',
    title: 'Energy Efficiency & Thermal Synergy',
    scienceTitle: 'The Waterproofing Science',
    science: 'Aligning and integrating the waterproofing barrier with over-deck thermal insulation to meet U value requirements with vapor control layers to prevent interstitial condensation with retained thermal efficiency.',
    specImpact: 'Specifying fully bonded spray applied waterproofing and insulation solutions that follow the roof profile, topped with cool-roof, high SRI foot trafficable coatings to lower building HVAC energy consumption and reduce UHI effects.'
  },
  {
    id: 'dim-5',
    num: '5',
    title: 'Value Engineering',
    scienceTitle: 'The Building Science',
    science: 'Optimizing initial capital expenditure versus long-term operational and remedial maintenance expenditures.',
    specImpact: 'Recommending a hybrid system - Invest in premium high-performance systems for inaccessible, critical below-grade areas while utilizing optimal cost-effective, easily repairable systems for above-grade podiums without complex landscaping.'
  },
  {
    id: 'dim-6',
    num: '6',
    title: 'Environmental Sustainability & Footprint',
    scienceTitle: 'The Building Science',
    science: 'Reducing VOC emissions, utilizing recycled polymer content, and optimizing the carbon footprint of the waterproofing system over its lifetime.',
    specImpact: 'Prioritizing solvent-free, non-toxic, and GREEN building supportive systems that can also aid in resource conservation during installation and in service life'
  },
  {
    id: 'dim-7',
    num: '7',
    title: 'Long-Term Durability Criteria',
    scienceTitle: 'The Waterproofing Science',
    science: 'Designing the waterproofing system with service life expectancy performance criteria to sync with design life of the structural concrete.',
    specImpact: 'Selecting material chemistries and product formulations that sustain hydrolysis, long term water immersion, demonstrate dynamic crack bridging and enhanced fatigue performance with capability to withstand expected service exposure conditions to prevent premature structural decay.'
  }
];

// --- CONTENT STORE & PERSISTENCE ENGINE ---
(function() {
  const STORAGE_KEY = 'envadure_site_content_v1';
  const rootScope = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {});
  const hasStorage = typeof localStorage !== 'undefined' && localStorage && typeof localStorage.getItem === 'function';

  function safeParse(jsonStr, fallback) {
    try {
      return jsonStr ? JSON.parse(jsonStr) : fallback;
    } catch (e) {
      console.warn('[ContentStore] Parsing error, falling back to defaults:', e);
      return fallback;
    }
  }

  const ContentStore = {
    STORAGE_KEY: STORAGE_KEY,

    // Initialize or load all data
    getAll: function() {
      const raw = hasStorage ? localStorage.getItem(STORAGE_KEY) : null;
      const data = safeParse(raw, null);
      if (!data) {
        return {
          services: JSON.parse(JSON.stringify(DEFAULT_SERVICES_DATA)),
          projects: JSON.parse(JSON.stringify(DEFAULT_PROJECTS_DATA)),
          blogs: JSON.parse(JSON.stringify(DEFAULT_BLOGS_DATA)),
          events: JSON.parse(JSON.stringify(DEFAULT_EVENTS_DATA))
        };
      }
      return {
        services: Array.isArray(data.services) && data.services.length > 0 ? data.services : JSON.parse(JSON.stringify(DEFAULT_SERVICES_DATA)),
        projects: Array.isArray(data.projects) && data.projects.length > 0 ? data.projects : JSON.parse(JSON.stringify(DEFAULT_PROJECTS_DATA)),
        blogs: Array.isArray(data.blogs) && data.blogs.length > 0 ? data.blogs : JSON.parse(JSON.stringify(DEFAULT_BLOGS_DATA)),
        events: Array.isArray(data.events) && data.events.length > 0 ? data.events : JSON.parse(JSON.stringify(DEFAULT_EVENTS_DATA))
      };
    },

    saveAll: function(data) {
      try {
        if (hasStorage) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }
        this._updateGlobals(data);
        return true;
      } catch (e) {
        console.error('[ContentStore] Error saving to localStorage:', e);
        return false;
      }
    },

    getServices: function() {
      return this.getAll().services;
    },

    saveServices: function(servicesList) {
      const data = this.getAll();
      data.services = servicesList;
      return this.saveAll(data);
    },

    getProjects: function() {
      return this.getAll().projects;
    },

    saveProjects: function(projectsList) {
      const data = this.getAll();
      data.projects = projectsList;
      return this.saveAll(data);
    },

    getBlogs: function() {
      return this.getAll().blogs;
    },

    saveBlogs: function(blogsList) {
      const data = this.getAll();
      data.blogs = blogsList;
      return this.saveAll(data);
    },

    getEvents: function() {
      return this.getAll().events;
    },

    saveEvents: function(eventsList) {
      const data = this.getAll();
      data.events = eventsList;
      return this.saveAll(data);
    },

    // Reset a section or everything
    resetToDefaults: function(section) {
      const current = this.getAll();
      if (!section || section === 'all') {
        if (hasStorage) {
          localStorage.removeItem(STORAGE_KEY);
        }
        const defaults = {
          services: JSON.parse(JSON.stringify(DEFAULT_SERVICES_DATA)),
          projects: JSON.parse(JSON.stringify(DEFAULT_PROJECTS_DATA)),
          blogs: JSON.parse(JSON.stringify(DEFAULT_BLOGS_DATA)),
          events: JSON.parse(JSON.stringify(DEFAULT_EVENTS_DATA))
        };
        this._updateGlobals(defaults);
        return defaults;
      }
      if (section === 'services') current.services = JSON.parse(JSON.stringify(DEFAULT_SERVICES_DATA));
      if (section === 'projects') current.projects = JSON.parse(JSON.stringify(DEFAULT_PROJECTS_DATA));
      if (section === 'blogs') current.blogs = JSON.parse(JSON.stringify(DEFAULT_BLOGS_DATA));
      if (section === 'events') current.events = JSON.parse(JSON.stringify(DEFAULT_EVENTS_DATA));
      this.saveAll(current);
      return current;
    },

    // Update global variables for backward compatibility
    _updateGlobals: function(data) {
      rootScope.SERVICES_DATA = data.services;
      rootScope.PROJECTS_DATA = data.projects;
      rootScope.BLOGS_DATA = data.blogs;
      rootScope.EVENTS_DATA = data.events;
    },

    // Export raw JSON
    exportJSON: function() {
      return JSON.stringify(this.getAll(), null, 2);
    },

    // Import from JSON string
    importJSON: function(jsonStr) {
      try {
        const parsed = JSON.parse(jsonStr);
        if (parsed.services || parsed.projects || parsed.blogs || parsed.events) {
          const merged = {
            services: Array.isArray(parsed.services) ? parsed.services : this.getServices(),
            projects: Array.isArray(parsed.projects) ? parsed.projects : this.getProjects(),
            blogs: Array.isArray(parsed.blogs) ? parsed.blogs : this.getBlogs(),
            events: Array.isArray(parsed.events) ? parsed.events : this.getEvents()
          };
          return this.saveAll(merged);
        }
        return false;
      } catch (e) {
        console.error('[ContentStore] Invalid JSON import:', e);
        return false;
      }
    },

    // Sync to Hostinger PHP server endpoint if available
    syncToServer: function(adminPassword) {
      const payload = {
        password: adminPassword || '',
        data: this.getAll()
      };
      return fetch('api/save.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function(res) {
        return res.json();
      });
    },

    // Fetch live content from Hostinger server if available
    fetchFromServer: function() {
      return fetch('api/load.php')
        .then(function(res) {
          if (!res.ok) return null;
          return res.json();
        })
        .then(function(serverData) {
          if (serverData && (serverData.services || serverData.projects)) {
            ContentStore.saveAll(serverData);
            return serverData;
          }
          return null;
        })
        .catch(function(e) {
          return null;
        });
    }
  };

  // Initialize globals on load
  const initial = ContentStore.getAll();
  rootScope.ContentStore = ContentStore;
  rootScope.SERVICES_DATA = initial.services;
  rootScope.PROJECTS_DATA = initial.projects;
  rootScope.BLOGS_DATA = initial.blogs;
  rootScope.EVENTS_DATA = initial.events;
  rootScope.SEVEN_D_MATRIX_DATA = SEVEN_D_MATRIX_DATA;
})();

// Legacy aliases for script scopes
var SERVICES_DATA = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {})).SERVICES_DATA;
var PROJECTS_DATA = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {})).PROJECTS_DATA;
var BLOGS_DATA = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {})).BLOGS_DATA;
var EVENTS_DATA = (typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : {})).EVENTS_DATA;
