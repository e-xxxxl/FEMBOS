import { Slide, Stat, Service, Industry, ProcessStep, Testimonial } from './types';

export const HERO_SLIDES: Slide[] = [
  {
    id: 1,
    title: "Reliable Sourcing. Global Export Standards.",
    subtitle: "FEMBOS GLOBAL SERVICES LIMITED",
    description: "A premier Nigerian enterprise leading with integrity and professional scale in solid minerals, agricultural exports, oil & gas marketing, and corporate procurement.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783420969/chuttersnap-9cCeS9Sg6nU-unsplash_f81w5y.jpg",
    primaryCtaText: "Explore Services",
    secondaryCtaText: "Get in Touch",
    link: "services"
  },
  {
    id: 2,
    title: "Sourcing & Sifting Solid Minerals.",
    subtitle: "SOLID MINERALS & MINING",
    description: "Partnering with licensed local mining concessions to source, assay, and export high-grade minerals such as Coal, Lithium Ore, Lead-Zinc, and Iron Ore.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783421505/albert-hyseni-Sy_8KuxLwBI-unsplash_dkbdl1.jpg",
    primaryCtaText: "Minerals Portfolio",
    secondaryCtaText: "Contact Trading Desk",
    link: "services"
  },
  {
    id: 3,
    title: "Premium Grade Agricultural Commodities.",
    subtitle: "AGRICULTURAL COMMODITIES EXPORT",
    description: "Connecting local farming clusters to global buyers. We process and export quality Hardwood Charcoal, Split Ginger, Sesame Seeds, Cashew Nuts, and Cocoa Beans.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=85",
    primaryCtaText: "Commodities List",
    secondaryCtaText: "Request Quote",
    link: "services"
  },
  {
    id: 4,
    title: "Downstream Energy Distribution.",
    subtitle: "OIL & GAS DOWNSTREAM",
    description: "Marketing and wholesale distribution of refined petroleum products (AGO/Diesel, PMS, DPK, and industrial lubricants) to factories and commercial outlets.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783421379/chris-leboutillier-TUJud0AWAPI-unsplash_rbzrtr.jpg",
    primaryCtaText: "Energy Products",
    secondaryCtaText: "Speak with Sales",
    link: "services"
  }
];

export const STATISTICS: Stat[] = [
  {
    id: 1,
    value: 3,
    suffix: "+",
    label: "Years of Integrity",
    description: "A proven track record of reliable service delivery and professional compliance."
  },
  {
    id: 2,
    value: 150,
    suffix: "K+",
    label: "Metric Tons Shipped",
    description: "Consistent volume delivery of mineral and agricultural products to global ports."
  },
  {
    id: 3,
    value: 40,
    suffix: "+",
    label: "Local Farming & Mining Clusters",
    description: "Direct partnership with verified cooperatives and concession holders."
  },
  {
    id: 4,
    value: 10,
    suffix: "+",
    label: "Corporate Clients",
    description: "Serving leading manufacturing plants, refineries, and international buyers."
  }
];

export const SERVICES: Service[] = [
  {
    id: "mining",
    title: "Solid Minerals & Mining",
    iconName: "Pickaxe",
    description: "Sourcing, processing, and exporting solid minerals such as Coal, Lithium, Lead-Zinc, and Iron Ore from certified local mines.",
    longDescription: "Our Mining Division is dedicated to bridging the gap between local extraction concessions and international buyers. We specialize in sourcing, grading, processing, and executing the cross-border logistical export of vital solid minerals. Fembos Global Services partners with licensed mining cooperatives in Nigeria, ensuring strict adherence to environmental regulations and mineral assay standards. We guarantee consistent quality grades by implementing strict testing protocols before shipment.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783421505/albert-hyseni-Sy_8KuxLwBI-unsplash_dkbdl1.jpg",
    features: [
      "Coal and Charcoal bulk sourcing",
      "Assay and mineral composition testing",
      "Joint-venture mining operations oversight",
      "Lead, Zinc, Lithium, and Iron Ore procurement",
      "Local transport and port clearance logistics"
    ]
  },
  {
    id: "agriculture",
    title: "Agricultural Exports",
    iconName: "Leaf",
    description: "Exporting premium agro-commodities including Hardwood Charcoal, Ginger, Sesame Seeds, Cashew Nuts, and Cocoa Beans.",
    longDescription: "Nigeria is rich in high-demand agricultural products, and Fembos Global Services is a trusted export channel. We source directly from extensive local agricultural networks, ensuring fair pricing and superior product quality. We clean, dry, pack, and export commodities including high-grade Hardwood Charcoal, Split Ginger, Sesame Seeds, raw Cashew Nuts, and Cocoa Beans to clients in Europe, Asia, and the Americas.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Export-grade Hardwood Charcoal supply",
      "Cleaning, sorting, and export-ready packaging",
      "Sesame Seeds and Split Ginger bulk trade",
      "Raw Cashew Nuts and Cocoa Beans sourcing",
      "Strict moisture control and quality clearance"
    ]
  },
  {
    id: "oil-gas",
    title: "Oil & Gas Downstream",
    iconName: "Droplet",
    description: "Wholesale distribution, logistics, and supply of refined petroleum products to factories and transport fleets.",
    longDescription: "Our Energy Division serves as a reliable fuel and logistics partner. We market and supply essential refined petroleum products, specializing in Automotive Gas Oil (AGO/Diesel), Premium Motor Spirit (PMS/Petrol), Dual Purpose Kerosene (DPK), and premium industrial lubricants. We cater directly to manufacturing plants, heavy machinery operations, and transport fleets, ensuring on-time delivery to prevent industrial downtime.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783421379/chris-leboutillier-TUJud0AWAPI-unsplash_rbzrtr.jpg",
    features: [
      "Automotive Gas Oil (AGO/Diesel) supply",
      "Premium Motor Spirit (PMS) marketing",
      "Industrial fuel supply and haulage fleet",
      "Lubricants and specialty petrochemicals trade",
      "National storage depot logistics"
    ]
  },
  {
    id: "real-estate",
    title: "Real Estate & Construction",
    iconName: "Building2",
    description: "Property development, facility management, and general construction contracting in Abuja and nationwide.",
    longDescription: "Based in Garki, Abuja, Fembos Global Services operates a growing real estate and construction portfolio. We focus on modern residential developments, commercial offices, and executive serviced suites. We also execute general construction contracts, offering high-quality structural engineering, interior renovations, and persistent property management solutions for corporate and private landowners.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Residential & commercial property development",
      "General construction contracting & renovation",
      "Property facility management in Abuja",
      "Serviced suite operations & corporate travel lease",
      "Real estate advisory and land procurement"
    ]
  },
  {
    id: "procurement",
    title: "General Contracts & Procurement",
    iconName: "Briefcase",
    description: "Sourcing and procuring industrial spares, building materials, corporate office setups, and government contract delivery.",
    longDescription: "As a diversified service partner, we specialize in high-efficiency procurement and supply chains. We work as general merchants and contractors, sourcing high-spec industrial machinery, premium building materials, office equipment, and safety gear. Our deep relations with international manufacturers allow us to fulfill public and private sector contracts with speed and budget precision.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783422265/cytonn-photography-vWchRczcQwM-unsplash_sxy2bn.jpg",
    features: [
      "Industrial parts and equipment sourcing",
      "Corporate supplies and technology integration",
      "Government contract procurement & execution",
      "B2B material supply chains",
      "Vendor verification and quality audits"
    ]
  },
  {
    id: "logistics",
    title: "Logistics & Haulage",
    iconName: "Truck",
    description: "Customs clearance, port forwarding, and heavy transport of minerals, commodities, and industrial goods.",
    longDescription: "Logistics is the lifeline of our commodity and trading divisions. We manage a robust logistics and heavy-duty haulage fleet to transport raw minerals and agricultural goods from fields and sites directly to sea terminals. Fembos also provides customs clearance and port forwarding services at major maritime hubs, ensuring paperwork is flawless.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783422346/frank-mckenna-tjX_sniNzgQ-unsplash_owwqsh.jpg",
    features: [
      "Heavy-duty mineral and commodity haulage",
      "Customs clearing and export documentation",
      "Warehousing and bulk inventory storage",
      "Multi-modal freight routing (Land & Sea)",
      "Real-time fleet tracking and transport safety"
    ]
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: "mining-sector",
    title: "Solid Minerals & Mining",
    description: "Overseeing mine production corridors, ore grading, bulk sourcing, and international export logistics.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783421505/albert-hyseni-Sy_8KuxLwBI-unsplash_dkbdl1.jpg",
    highlights: ["Lithium & Lead Ore", "Coal Sourcing", "Rigorous Assaying"]
  },
  {
    id: "agro-sector",
    title: "Agro-Commodity Export",
    description: "Aggregating premium agricultural products directly from farms and processing them for overseas buyers.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    highlights: ["Hardwood Charcoal", "Sesame & Ginger", "Cocoa & Cashews"]
  },
  {
    id: "energy",
    title: "Oil & Gas Downstream",
    description: "Bulk distribution of refined products to support power stations, factories, and commercial fleets.",
    image: "https://res.cloudinary.com/dhkzg2gfk/image/upload/v1783421379/chris-leboutillier-TUJud0AWAPI-unsplash_rbzrtr.jpg",
    highlights: ["Automotive Gas Oil", "PMS Fuel Marketing", "Haulage Fleet"]
  },
  {
    id: "realestate-sector",
    title: " Real Estate",
    description: "Executing modern commercial and residential structures, facility management, and executive leases.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    highlights: ["Property Development", "Corporate Suites", "Facility Management"]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Briefing & Consult",
    description: "We initiate the relationship by analyzing your precise commodity grade, pricing models, and logistical requirements."
  },
  {
    number: "02",
    title: "Sourcing & Verification",
    description: "Our field managers mobilize at verified mining concessions and agricultural clusters to secure and inspect materials."
  },
  {
    number: "03",
    title: "Assay & Quality Check",
    description: "Samples are certified by independent laboratories to verify composition, moisture, and export standards."
  },
  {
    number: "04",
    title: "Logistics & Clearance",
    description: "Our haulage trucks move the inventory to port terminals where our brokerage desk secures final export clearances."
  },
  {
    number: "05",
    title: "Secured Execution",
    description: "We ship and hand over shipping documents via safe trade finance structures, supporting your ongoing growth."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "Fembos Global Services has been our most consistent supplier of high-grade lithium ore. Their mining division is hands-on and delivers exactly what is specified.",
    author: "Alhaji Ibrahim Musa",
    role: "Managing Director",
    company: "Kaduna Minerals Depot",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80"
  },
  {
    id: 2,
    quote: "We rely on Fembos for consistent monthly supplies of premium hardwood charcoal. Their packaging is exceptional and logistics are always on schedule.",
    author: "Mr. Chi-Cheng Wu",
    role: "Procurement Director",
    company: "Sino-Commodities Ltd",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80"
  },
  {
    id: 3,
    quote: "Their team managed our facility renovation and property management in Abuja with perfect execution. They understand quality craftsmanship and timely delivery.",
    author: "Dr. Chioma Nwachukwu",
    role: "Executive Secretary",
    company: "Supreme Ventures Office",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80"
  }
];

export const PARTNER_LOGOS = [
  { id: 1, name: "NNPC Retail" },
  { id: 2, name: "Dangote Group" },
  { id: 3, name: "A.Y.M. Shafa" },
  { id: 4, name: "Julius Berger" },
  { id: 5, name: "Oando Plc" },
  { id: 6, name: "Matrix Energy" },
  { id: 7, name: "Nestoil" },
  { id: 8, name: "Bua Group" }
];
