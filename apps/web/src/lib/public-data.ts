import type { ProjectStatus } from "@rds/shared-types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export interface PublicBusiness {
  _id: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  fullDescription?: string;
  brandTheme: "rds-core" | "rds-roofing" | "rds-heavy" | "avelora-warm";
  contactInformation?: {
    address?: string;
    phones?: string[];
    email?: string;
  };
  corePillarIds?: Array<{ _id: string; name: string; slug: string; pillarNumber: string; shortDescription?: string }>;
  projects?: PublicProject[];
}

export interface PublicPillar {
  _id: string;
  pillarNumber: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  capabilities: string[];
  themeVariant: "rds-dark" | "rds-light" | "avelora-warm";
  layoutVariant: string;
  businessIds?: Array<{ _id: string; name: string; slug: string; brandTheme?: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  completedProjects?: PublicProject[];
  ongoingProjects?: PublicProject[];
}

export interface PublicProject {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  location: string;
  status: ProjectStatus;
  areaSqFt?: number;
  durationMonths?: number;
  contractValueLKR?: number;
  consultant?: string;
  startedAt?: string;
  expectedCompletionAt?: string;
  completedAt?: string;
  featured: boolean;
  homepageVisibility?: boolean;
  scope?: string[];
  businessId?: { _id: string; name: string; slug: string };
  corePillarIds?: Array<{ _id: string; name: string; slug: string; pillarNumber?: string }>;
  industryIds?: Array<{ _id: string; name: string; slug: string }>;
  clientId?: { _id: string; name: string; slug: string; approvedForPublicDisplay?: boolean };
  coverImageId?: { secureUrl: string; alt: string; width?: number; height?: number };
  galleryIds?: Array<{ _id?: string; secureUrl: string; alt: string; width?: number; height?: number; caption?: string }>;
  relatedProjects?: PublicProject[];
}

export interface PublicProjectUpdate {
  _id: string;
  title: string;
  description: string;
  date: string;
  constructionStage: string;
  verifiedProgressPercent?: number;
}

export interface PublicExperienceBundle {
  stats: Array<{
    _id: string;
    key: string;
    label: string;
    value: string;
    reportingPeriod: string;
    verificationDate: string;
  }>;
  coreValues: Array<{ _id: string; title: string; slug: string; description: string }>;
  leadership: Array<{ _id: string; fullName: string; title: string; division?: string; message?: string }>;
  facilities: Array<{ _id: string; name: string; slug: string; address: string; areaSqFt?: number; description: string; processes: string[] }>;
  equipment: Array<{ _id: string; name: string; category: string; description?: string }>;
  clients: Array<{ _id: string; name: string; slug: string; sector?: string }>;
}

export const FALLBACK_DIVISIONS: PublicBusiness[] = [
  {
    _id: "biz-1",
    name: "RDS Building Constructors",
    slug: "rds-building-constructors",
    tagline: "Engineering Strength. Building Excellence.",
    description: "Pre-engineered steel buildings, structural steel fabrication, mezzanine structures, and turnkey civil construction.",
    brandTheme: "rds-core",
    contactInformation: {
      address: "No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka",
      phones: ["+94 77 217 7729"],
      email: "rdsconstructionpvt@gmail.com",
    },
  },
  {
    _id: "biz-2",
    name: "RDS Roofing",
    slug: "rds-roofing",
    tagline: "Precision Industrial & Commercial Building Envelopes",
    description: "Colour-coated zinc aluminium roofing sheets, insulated roof and wall cladding panels, purlins, gutters, and flashings.",
    brandTheme: "rds-roofing",
    contactInformation: {
      address: "No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka",
      phones: ["+94 77 217 7729"],
      email: "rdsconstructionpvt@gmail.com",
    },
  },
  {
    _id: "biz-3",
    name: "RDS Heavy Solutions",
    slug: "rds-heavy-solutions",
    tagline: "Heavy Machinery, Lifting & Erection Logistics",
    description: "Dedicated crane services, heavy lifting operations, structural steel erection, and construction transport logistics.",
    brandTheme: "rds-heavy",
    contactInformation: {
      address: "No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka",
      phones: ["+94 77 217 7729"],
      email: "rdsconstructionpvt@gmail.com",
    },
  },
  {
    _id: "biz-4",
    name: "Avelora Interior Solutions",
    slug: "avelora",
    tagline: "Exceptional Spaces. Thoughtfully Designed.",
    description: "A member of RDS Group delivering luxury residential & commercial interiors, space planning, 3D visuals, and bespoke furniture.",
    brandTheme: "avelora-warm",
    contactInformation: {
      address: "10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka",
      phones: ["+94 71 984 3413", "+94 77 217 7729"],
      email: "rdsyashodha@gmail.com",
    },
  },
];

export const FALLBACK_PILLARS: PublicPillar[] = [
  {
    _id: "pil-1",
    pillarNumber: "01",
    name: "Pre-Engineered Steel Buildings",
    slug: "pre-engineered-steel-buildings",
    shortDescription: "Industrial warehouses, factories, logistics facilities, and commercial prefabricated steel structures.",
    fullDescription: "Complete pre-engineered steel building (PEB) solutions from structural framing, roof and wall systems to in-house workshop fabrication and site erection across Sri Lanka.",
    capabilities: ["Industrial steel buildings", "Warehouses & logistics hubs", "Factories & manufacturing plants", "Commercial prefabricated structures", "Clear-span structural framing"],
    themeVariant: "rds-dark",
    layoutVariant: "peb-diagram",
  },
  {
    _id: "pil-2",
    pillarNumber: "02",
    name: "Structural Steel Fabrication",
    slug: "structural-steel-fabrication",
    shortDescription: "Precision steel columns, beams, rafters, trusses, and multi-storey steel frameworks at our 14,000 sq.ft Thalagala workshop.",
    fullDescription: "In-house structural steel fabrication covering cutting, drilling, MIG welding, grinding, surface preparation, protective painting, and dimensional quality inspection.",
    capabilities: ["Columns, beams, rafters & trusses", "Multi-storey steel superstructures", "Cutting, drilling & MIG welding", "Surface preparation & protective coating", "Custom structural fabrication"],
    themeVariant: "rds-dark",
    layoutVariant: "fabrication-journey",
  },
  {
    _id: "pil-3",
    pillarNumber: "03",
    name: "Roofing & Wall Cladding",
    slug: "roofing-and-wall-cladding",
    shortDescription: "Colour-coated zinc aluminium roofing, insulated panels, wall cladding, purlins, gutters, and custom flashings.",
    fullDescription: "Engineered industrial and commercial building envelope systems delivered through RDS Roofing for weather resilience and clean architectural finishes.",
    capabilities: ["Industrial & commercial roofing systems", "Wall cladding systems", "Colour-coated zinc aluminium sheets", "Insulated roofing panels", "Purlins, gutters, downpipes & flashings"],
    themeVariant: "rds-light",
    layoutVariant: "roofing-catalog",
  },
  {
    _id: "pil-4",
    pillarNumber: "04",
    name: "Mezzanine Floors & Staircases",
    slug: "mezzanine-floors-and-staircases",
    shortDescription: "Custom structural steel mezzanine levels, industrial access platforms, and engineered staircases to optimize vertical space.",
    fullDescription: "Multi-level structural steel mezzanine floors, access platforms, and staircases fabricated for warehouses, factories, showrooms, and commercial facilities.",
    capabilities: ["Industrial mezzanine floors", "Commercial mezzanine structures", "Steel staircases & railings", "Access platforms & walkways", "Vertical space optimization"],
    themeVariant: "rds-light",
    layoutVariant: "mezzanine-section",
  },
  {
    _id: "pil-5",
    pillarNumber: "05",
    name: "Civil & Turnkey Construction",
    slug: "civil-and-turnkey-construction",
    shortDescription: "Integrated concept-to-handover execution covering earthworks, reinforced concrete foundations, floor slabs, and masonry.",
    fullDescription: "Complete building construction combining civil engineering foundations, industrial floor slabs, masonry, and structural steel erection under single-source management.",
    capabilities: ["Earthworks & site preparation", "Reinforced concrete foundations", "Industrial floor slabs", "Masonry & commercial finishes", "Concept-to-handover turnkey delivery"],
    themeVariant: "rds-dark",
    layoutVariant: "civil-lifecycle",
  },
  {
    _id: "pil-6",
    pillarNumber: "06",
    name: "Crane, Erection & Logistics",
    slug: "crane-erection-and-logistics",
    shortDescription: "Heavy lifting, crane operations, steel structure erection, and construction transport via RDS Heavy Solutions.",
    fullDescription: "Dedicated site lifting, steel erection crews, transport vehicles, chain blocks, and engineered lifting plans for safe, on-schedule structural assembly.",
    capabilities: ["Heavy lifting & crane operations", "Steel structure erection", "Construction & steel logistics", "Machinery transportation", "Site risk assessments & lifting plans"],
    themeVariant: "rds-dark",
    layoutVariant: "heavy-machinery",
  },
  {
    _id: "pil-7",
    pillarNumber: "07",
    name: "Interior Design",
    slug: "interior-design",
    shortDescription: "Residential & commercial interiors, space planning, 3D visualization, and custom furniture by Avelora Interior Solutions.",
    fullDescription: "Represented by Avelora Interior Solutions (a member of RDS Group), crafting refined residential duplexes, offices, hotels, resorts, restaurants, showrooms, and bespoke furniture.",
    capabilities: ["Residential & luxury duplex interiors", "Commercial, office, hotel & resort interiors", "Restaurant, showroom & hospital design", "Custom sofas, kitchens, cabinets & workstations", "Space planning & 3D visualization"],
    themeVariant: "avelora-warm",
    layoutVariant: "avelora-microsite",
  },
];

export const FALLBACK_PROJECTS: PublicProject[] = [
  {
    _id: "proj-1",
    title: "RG Brothers Warehouse Complex — Hunupitiya",
    slug: "rg-brothers-warehouse-hunupitiya",
    summary: "35,000 sq.ft. pre-engineered steel warehouse complex completed in 8 months in Hunupitiya, Wattala.",
    description: "Full structural steel fabrication, pre-engineered warehouse framing, roofing and wall cladding, and crane erection for RG Brothers in Hunupitiya, Wattala.",
    location: "Hunupitiya, Wattala",
    status: "completed",
    areaSqFt: 35000,
    durationMonths: 8,
    consultant: "Mr. D.T. Rajasekaran",
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [
      { _id: "pil-1", name: "Pre-Engineered Steel Buildings", slug: "pre-engineered-steel-buildings", pillarNumber: "01" },
      { _id: "pil-2", name: "Structural Steel Fabrication", slug: "structural-steel-fabrication", pillarNumber: "02" },
      { _id: "pil-3", name: "Roofing & Wall Cladding", slug: "roofing-and-wall-cladding", pillarNumber: "03" },
    ],
    industryIds: [{ _id: "ind-2", name: "Warehousing & Logistics", slug: "warehousing-and-logistics" }],
    clientId: { _id: "cli-1", name: "RG Brothers", slug: "rg-brothers", approvedForPublicDisplay: true },
  },
  {
    _id: "proj-2",
    title: "DPMC Lanka Crate & Vehicle Storage Buildings — Ranna (B35, B34 & B02)",
    slug: "dpmc-lanka-warehouse-ranna",
    summary: "44,500 sq.ft. multi-building steel storage complex (B35, B34, B02) for David Pieris Motor Company (Lanka) Ltd in Ranna, Hambantota.",
    description: "Three major prefabricated steel warehouse structures (B35, B34, and B02) delivered for David Pieris Motor Company (Lanka) Ltd in Ranna, Hambantota.",
    location: "Ranna, Hambantota",
    status: "completed",
    areaSqFt: 44500,
    durationMonths: 6,
    consultant: "Mr. L.S. Perera",
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [
      { _id: "pil-1", name: "Pre-Engineered Steel Buildings", slug: "pre-engineered-steel-buildings", pillarNumber: "01" },
      { _id: "pil-2", name: "Structural Steel Fabrication", slug: "structural-steel-fabrication", pillarNumber: "02" },
    ],
    industryIds: [{ _id: "ind-2", name: "Warehousing & Logistics", slug: "warehousing-and-logistics" }],
    clientId: { _id: "cli-2", name: "David Pieris Motor Company (Lanka) Ltd", slug: "dpmc-lanka", approvedForPublicDisplay: true },
  },
  {
    _id: "proj-3",
    title: "RG Brothers Food Storage Facility — Elakanda",
    slug: "rg-brothers-warehouse-elakanda",
    summary: "Prefabricated steel food storage warehouse building completed in 3 months in Elakanda, Wattala.",
    description: "Engineered steel warehouse built for food storage operations in Elakanda, Wattala, including structural framing, roofing, and cladding.",
    location: "Elakanda, Wattala",
    status: "completed",
    durationMonths: 3,
    consultant: "Mr. Kiribaran",
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [
      { _id: "pil-1", name: "Pre-Engineered Steel Buildings", slug: "pre-engineered-steel-buildings", pillarNumber: "01" },
      { _id: "pil-3", name: "Roofing & Wall Cladding", slug: "roofing-and-wall-cladding", pillarNumber: "03" },
    ],
    industryIds: [{ _id: "ind-4", name: "Manufacturing", slug: "manufacturing" }],
    clientId: { _id: "cli-1", name: "RG Brothers", slug: "rg-brothers", approvedForPublicDisplay: true },
  },
  {
    _id: "proj-4",
    title: "John Keells Logistics Prefabricated Steel Building — Seeduwa",
    slug: "john-keells-logistics-seeduwa",
    summary: "15,000 sq.ft. prefabricated steel logistics building in Seeduwa.",
    description: "Clear-span prefabricated structural steel logistics facility delivered for John Keells Logistics in Seeduwa.",
    location: "Seeduwa",
    status: "completed",
    areaSqFt: 15000,
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [{ _id: "pil-1", name: "Pre-Engineered Steel Buildings", slug: "pre-engineered-steel-buildings", pillarNumber: "01" }],
    industryIds: [{ _id: "ind-2", name: "Warehousing & Logistics", slug: "warehousing-and-logistics" }],
    clientId: { _id: "cli-3", name: "John Keells Logistics", slug: "john-keells-logistics", approvedForPublicDisplay: true },
  },
  {
    _id: "proj-5",
    title: "ABANS GAC Car Showroom",
    slug: "abans-gac-car-showroom",
    summary: "Commercial automotive showroom steel structure delivered in 6 months for ABANS.",
    description: "Structural steel construction for the ABANS GAC Car Showroom, engineered for modern commercial retail presentation.",
    location: "Colombo",
    status: "completed",
    durationMonths: 6,
    consultant: "Prasanna Peiris",
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [
      { _id: "pil-1", name: "Pre-Engineered Steel Buildings", slug: "pre-engineered-steel-buildings", pillarNumber: "01" },
      { _id: "pil-5", name: "Civil & Turnkey Construction", slug: "civil-and-turnkey-construction", pillarNumber: "05" },
    ],
    industryIds: [{ _id: "ind-3", name: "Commercial", slug: "commercial" }],
    clientId: { _id: "cli-4", name: "ABANS", slug: "abans", approvedForPublicDisplay: true },
  },
  {
    _id: "proj-6",
    title: "Amagi Secret Boutique Villas — Tangalle",
    slug: "amagi-secret-tangalle",
    summary: "Ongoing fabrication and erection of boutique hospitality steel buildings in Tangalle for Amagi Secret Tangalle (Pvt) Ltd.",
    description: "Ongoing steel building fabrication, structural framing, and erection for Proposed Boutique Villas in Tangalle.",
    location: "Tangalle",
    status: "ongoing",
    durationMonths: 6,
    consultant: "Synergo Consultants (Pvt) Ltd",
    startedAt: "2026-03-28",
    expectedCompletionAt: "2026-12-31",
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [
      { _id: "pil-2", name: "Structural Steel Fabrication", slug: "structural-steel-fabrication", pillarNumber: "02" },
      { _id: "pil-3", name: "Roofing & Wall Cladding", slug: "roofing-and-wall-cladding", pillarNumber: "03" },
      { _id: "pil-6", name: "Crane, Erection & Logistics", slug: "crane-erection-and-logistics", pillarNumber: "06" },
    ],
    industryIds: [{ _id: "ind-5", name: "Hospitality", slug: "hospitality" }],
    clientId: { _id: "cli-5", name: "Amagi Secret Tangalle (Pvt) Ltd", slug: "amagi-secret-tangalle", approvedForPublicDisplay: true },
  },
  {
    _id: "proj-7",
    title: "Magna Wealth 4-Storey Steel Superstructure — Colombo 05 / Nugegoda",
    slug: "magna-wealth-steel-building",
    summary: "Ongoing 4-storey prefabricated steel commercial superstructure at No. 04, Jayasinghe Road.",
    description: "Multi-storey steel superstructure fabrication, crane lifting, and erection for Magna Wealth (Pvt) Ltd at No. 04, Jayasinghe Road.",
    location: "No. 04, Jayasinghe Road, Colombo 05 / Nugegoda",
    status: "ongoing",
    durationMonths: 3,
    consultant: "Mr. Wasantha",
    startedAt: "2026-07-31",
    expectedCompletionAt: "2026-12-31",
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [
      { _id: "pil-2", name: "Structural Steel Fabrication", slug: "structural-steel-fabrication", pillarNumber: "02" },
      { _id: "pil-4", name: "Mezzanine Floors & Staircases", slug: "mezzanine-floors-and-staircases", pillarNumber: "04" },
      { _id: "pil-6", name: "Crane, Erection & Logistics", slug: "crane-erection-and-logistics", pillarNumber: "06" },
    ],
    industryIds: [{ _id: "ind-3", name: "Commercial", slug: "commercial" }],
    clientId: { _id: "cli-6", name: "Magna Wealth (Pvt) Ltd", slug: "magna-wealth", approvedForPublicDisplay: true },
  },
  {
    _id: "proj-8",
    title: "Colombo 01 Boutique Hotel — Mudalige Mawatha",
    slug: "colombo-hotel-project",
    summary: "Ongoing 4-storey prefabricated steel boutique hotel superstructure at Mudalige Mawatha, Colombo 01.",
    description: "Multi-storey structural steel fabrication and erection for a proposed boutique hotel in Colombo 01.",
    location: "Mudalige Mawatha, Colombo 01",
    status: "ongoing",
    consultant: "CLEF Consultants (Pvt) Ltd",
    startedAt: "2025-07-01",
    expectedCompletionAt: "2026-12-30",
    featured: true,
    homepageVisibility: true,
    businessId: { _id: "biz-1", name: "RDS Building Constructors", slug: "rds-building-constructors" },
    corePillarIds: [
      { _id: "pil-2", name: "Structural Steel Fabrication", slug: "structural-steel-fabrication", pillarNumber: "02" },
      { _id: "pil-6", name: "Crane, Erection & Logistics", slug: "crane-erection-and-logistics", pillarNumber: "06" },
    ],
    industryIds: [{ _id: "ind-5", name: "Hospitality", slug: "hospitality" }],
  },
];

export const FALLBACK_EXPERIENCE: PublicExperienceBundle = {
  stats: [
    { _id: "s1", key: "total-contract-value", label: "Reported Contract Value (12 Projects)", value: "LKR 679M", reportingPeriod: "12-Month Statement (02 Oct 2026)", verificationDate: "2026-10-02" },
    { _id: "s2", key: "completed-projects-count", label: "Completed Major Projects", value: "9", reportingPeriod: "Last 12 Months (02 Oct 2026)", verificationDate: "2026-10-02" },
    { _id: "s3", key: "completed-projects-value", label: "Completed Contract Value", value: "LKR 538M", reportingPeriod: "Last 12 Months (02 Oct 2026)", verificationDate: "2026-10-02" },
    { _id: "s4", key: "ongoing-projects-count", label: "Reported Ongoing Projects", value: "3", reportingPeriod: "As of 02 Oct 2026", verificationDate: "2026-10-02" },
    { _id: "s5", key: "ongoing-projects-value", label: "Ongoing Contract Value", value: "LKR 141M", reportingPeriod: "As of 02 Oct 2026", verificationDate: "2026-10-02" },
    { _id: "s6", key: "workshop-area", label: "Thalagala Fabrication Workshop", value: "14,000 sq.ft", reportingPeriod: "Corporate Profile (2026)", verificationDate: "2026-10-02" },
  ],
  coreValues: [
    { _id: "v1", title: "Quality Excellence", slug: "quality-excellence", description: "Rigorous material verification, dimensional checks, welding inspections, and coating controls on every structure." },
    { _id: "v2", title: "Integrity", slug: "integrity", description: "Transparent engineering estimation, accountable execution, and long-term client trust." },
    { _id: "v3", title: "Safety", slug: "safety", description: "Zero-compromise site risk assessments, PPE compliance, engineered lifting plans, and safe work supervision." },
    { _id: "v4", title: "Innovation", slug: "innovation", description: "Modern pre-engineered steel methodologies, fabrication precision, and contemporary interior architecture." },
    { _id: "v5", title: "Timely Delivery", slug: "timely-delivery", description: "Disciplined procurement, workshop fabrication schedules, and dependable site handover." },
    { _id: "v6", title: "Customer Satisfaction", slug: "customer-satisfaction", description: "Every successful building begins with a clear understanding of our client's operational and architectural needs." },
  ],
  leadership: [
    {
      _id: "l1",
      fullName: "Mr. Dimantha Chanu Ruwan",
      title: "Managing Director",
      division: "RDS Group of Companies",
      message:
        "We believe that every successful building begins with a clear understanding of our client's needs. Our aim is to provide reliable engineering and construction services through technical expertise, teamwork and attention to quality.",
    },
  ],
  facilities: [
    {
      _id: "f1",
      name: "RDS Steel Fabrication Workshop — Thalagala",
      slug: "thalagala-steel-fabrication-workshop",
      address: "No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka",
      areaSqFt: 14000,
      description: "Dedicated 14,000 sq.ft structural steel fabrication and surface treatment facility.",
      processes: ["Cutting", "Drilling", "Welding", "Grinding", "Surface preparation", "Painting"],
    },
  ],
  equipment: [
    { _id: "e1", name: "Welding Plants & MIG Welding Systems", category: "workshop" },
    { _id: "e2", name: "Gas Cutters, Grinders & Magnetic Drills", category: "workshop" },
    { _id: "e3", name: "Hydraulic Punching Equipment", category: "workshop" },
    { _id: "e4", name: "Heavy Lifting Cranes & Site Rigging", category: "site_lifting" },
    { _id: "e5", name: "Heavy Transport Vehicles & Logistics Fleet", category: "transport" },
    { _id: "e6", name: "Chain Blocks & Structural Erection Tools", category: "erection" },
  ],
  clients: [
    { _id: "c1", name: "RG Brothers", slug: "rg-brothers", sector: "Warehousing & Food Storage" },
    { _id: "c2", name: "David Pieris Motor Company (Lanka) Ltd", slug: "dpmc-lanka", sector: "Automotive & Logistics" },
    { _id: "c3", name: "John Keells Logistics", slug: "john-keells-logistics", sector: "Logistics" },
    { _id: "c4", name: "ABANS", slug: "abans", sector: "Commercial & Automotive Retail" },
    { _id: "c5", name: "Amagi Secret Tangalle (Pvt) Ltd", slug: "amagi-secret-tangalle", sector: "Hospitality" },
    { _id: "c6", name: "Magna Wealth (Pvt) Ltd", slug: "magna-wealth", sector: "Commercial" },
    { _id: "c7", name: "United Lanka Dairies", slug: "united-lanka-dairies", sector: "Agriculture & Dairy" },
    { _id: "c8", name: "Thilaka Engineering (Pvt) Ltd", slug: "thilaka-engineering", sector: "Engineering" },
  ],
};

async function fetchPublicJson<T>(path: string): Promise<T | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate: 300 },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const json = (await res.json()) as { success?: boolean; data?: T };
    return json.success && json.data ? json.data : null;
  } catch {
    return null;
  }
}

export async function getPublicBusinesses(): Promise<PublicBusiness[]> {
  return (await fetchPublicJson<PublicBusiness[]>("/businesses")) ?? FALLBACK_DIVISIONS;
}

export async function getPublicBusinessBySlug(slug: string): Promise<PublicBusiness | null> {
  const live = await fetchPublicJson<PublicBusiness>(`/businesses/${slug}`);
  if (live) return live;
  return FALLBACK_DIVISIONS.find((b) => b.slug === slug) ?? null;
}

export async function getPublicPillars(): Promise<PublicPillar[]> {
  return (await fetchPublicJson<PublicPillar[]>("/core-pillars")) ?? FALLBACK_PILLARS;
}

export async function getPublicPillarBySlug(slug: string): Promise<PublicPillar | null> {
  const live = await fetchPublicJson<PublicPillar>(`/core-pillars/${slug}`);
  if (live) return live;
  const fallback = FALLBACK_PILLARS.find((p) => p.slug === slug);
  if (!fallback) return null;
  return {
    ...fallback,
    completedProjects: FALLBACK_PROJECTS.filter(
      (pr) => pr.status === "completed" && pr.corePillarIds?.some((c) => c.slug === slug)
    ),
    ongoingProjects: FALLBACK_PROJECTS.filter(
      (pr) => pr.status === "ongoing" && pr.corePillarIds?.some((c) => c.slug === slug)
    ),
  };
}

export async function getPublicProjects(queryString = ""): Promise<PublicProject[]> {
  const live = await fetchPublicJson<PublicProject[]>(`/projects${queryString}`);
  return live ?? FALLBACK_PROJECTS;
}

export async function getPublicProjectBySlug(slug: string): Promise<PublicProject | null> {
  const live = await fetchPublicJson<PublicProject>(`/projects/${slug}`);
  if (live) return live;
  return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export async function getPublicProjectUpdates(slug: string): Promise<PublicProjectUpdate[]> {
  const live = await fetchPublicJson<{ updates: PublicProjectUpdate[] }>(
    `/projects/${slug}/updates`
  );
  return live?.updates ?? [];
}

export async function getPublicExperience(): Promise<PublicExperienceBundle> {
  return (await fetchPublicJson<PublicExperienceBundle>("/experience")) ?? FALLBACK_EXPERIENCE;
}
