import { connectDatabase, disconnectDatabase } from "../config/database.js";
import { logger } from "../config/logger.js";
import { ROLE_PERMISSIONS } from "../middleware/auth.js";
import {
  BusinessModel,
  ClientModel,
  CorePillarModel,
  CoreValueModel,
  EquipmentModel,
  ExperienceStatModel,
  FacilityModel,
  IndustryModel,
  NavigationModel,
  ProjectModel,
  RoleModel,
  ServiceModel,
  SiteSettingsModel,
  TeamMemberModel,
  UserModel,
} from "../models/index.js";
import { hashPassword } from "../modules/auth/auth.service.js";

async function seed(): Promise<void> {
  await connectDatabase();

  // 1. Roles
  const roleDefs = [
    { name: "super_admin", displayName: "Super Admin", description: "Full system access" },
    { name: "group_admin", displayName: "Group Admin", description: "Manage group content, projects, businesses and core pillars" },
    { name: "business_manager", displayName: "Business Manager", description: "Manage content for assigned business divisions" },
    { name: "project_manager", displayName: "Project Manager", description: "Manage assigned projects and progress updates" },
    { name: "content_editor", displayName: "Content Editor", description: "Create and edit draft website content" },
    { name: "marketing_manager", displayName: "Marketing Manager", description: "Manage SEO, articles, inquiries and marketing content" },
  ] as const;

  const roleMap = new Map<string, string>();
  for (const r of roleDefs) {
    const doc = await RoleModel.findOneAndUpdate(
      { name: r.name },
      { ...r, permissions: [...ROLE_PERMISSIONS[r.name]] },
      { upsert: true, returnDocument: "after" }
    );
    roleMap.set(r.name, doc.id);
  }

  // 2. Initial Super Admin (only created if missing)
  const adminEmail = (process.env.SEED_ADMIN_EMAIL ?? "admin@rdsgroup.lk").toLowerCase();
  const existingAdmin = await UserModel.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const initialPassword = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe@RDS2026!";
    const passwordHash = await hashPassword(initialPassword);
    await UserModel.create({
      email: adminEmail,
      fullName: "RDS Group Super Admin",
      passwordHash,
      role: "super_admin",
      roleId: roleMap.get("super_admin"),
      isActive: true,
    });
    logger.info({ email: adminEmail }, "Created initial Super Admin account (rotate password in production)");
  }

  // 3. Four Business Divisions
  const businessDefs = [
    {
      name: "RDS Building Constructors",
      slug: "rds-building-constructors",
      tagline: "Engineering Strength. Building Excellence.",
      description: "Structural steel, pre-engineered buildings, mezzanine floors, and civil turnkey construction.",
      brandTheme: "rds-core",
      contactInformation: {
        address: "No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka",
        phones: ["+94772177729"],
        email: "rdsconstructionpvt@gmail.com",
      },
      displayOrder: 1,
      publicationStatus: "published",
    },
    {
      name: "RDS Roofing",
      slug: "rds-roofing",
      tagline: "Precision Industrial & Commercial Building Envelopes",
      description: "Colour-coated zinc aluminium roofing, insulated roof and wall cladding panels, purlins, gutters, and accessories.",
      brandTheme: "rds-roofing",
      contactInformation: {
        address: "No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka",
        phones: ["+94772177729"],
        email: "rdsconstructionpvt@gmail.com",
      },
      displayOrder: 2,
      publicationStatus: "published",
    },
    {
      name: "RDS Heavy Solutions",
      slug: "rds-heavy-solutions",
      tagline: "Heavy Machinery, Lifting & Erection Logistics",
      description: "Heavy lifting equipment, crane services, structural steel erection, and construction transport logistics.",
      brandTheme: "rds-heavy",
      contactInformation: {
        address: "No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka",
        phones: ["+94772177729"],
        email: "rdsconstructionpvt@gmail.com",
      },
      displayOrder: 3,
      publicationStatus: "published",
    },
    {
      name: "Avelora Interior Solutions",
      slug: "avelora",
      tagline: "Exceptional Spaces. Thoughtfully Designed.",
      description: "A member of RDS Group specializing in residential & commercial interior architecture, 3D visualization, and custom furniture.",
      brandTheme: "avelora-warm",
      contactInformation: {
        address: "10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka",
        phones: ["+94719843413", "+94772177729"],
        email: "rdsyashodha@gmail.com",
      },
      displayOrder: 4,
      publicationStatus: "published",
    },
  ] as const;

  const businessMap = new Map<string, string>();
  for (const b of businessDefs) {
    const doc = await BusinessModel.findOneAndUpdate({ slug: b.slug }, b, {
      upsert: true,
      returnDocument: "after",
    });
    businessMap.set(b.slug, doc.id);
  }

  // 4. Seven Core Business Pillars
  const pillarDefs = [
    {
      pillarNumber: "01",
      name: "Pre-Engineered Steel Buildings",
      slug: "pre-engineered-steel-buildings",
      shortDescription: "Factories, warehouses, logistics hubs, and commercial prefabricated steel structures engineered for clear-span efficiency.",
      fullDescription: "Complete pre-engineered steel building (PEB) solutions from structural framing, roof and wall systems to workshop fabrication and site erection across Sri Lanka.",
      businessIds: [businessMap.get("rds-building-constructors")],
      capabilities: ["Industrial steel buildings", "Warehouses & logistics facilities", "Factories & manufacturing plants", "Commercial prefabricated structures", "Complete structural framing & erection"],
      themeVariant: "rds-dark",
      layoutVariant: "peb-diagram",
      displayOrder: 1,
    },
    {
      pillarNumber: "02",
      name: "Structural Steel Fabrication",
      slug: "structural-steel-fabrication",
      shortDescription: "Precision fabrication of steel columns, beams, rafters, trusses, and multi-storey steel frameworks at our 14,000 sq.ft Thalagala workshop.",
      fullDescription: "Dedicated in-house steel fabrication covering cutting, drilling, MIG welding, grinding, surface preparation, protective painting, and dimensional quality inspection.",
      businessIds: [businessMap.get("rds-building-constructors")],
      capabilities: ["Columns, beams, rafters & trusses", "Multi-storey steel superstructures", "Cutting, drilling & MIG welding", "Surface preparation & protective coating", "Custom structural steel fabrication"],
      themeVariant: "rds-dark",
      layoutVariant: "fabrication-journey",
      displayOrder: 2,
    },
    {
      pillarNumber: "03",
      name: "Roofing & Wall Cladding",
      slug: "roofing-and-wall-cladding",
      shortDescription: "Industrial and commercial colour-coated zinc aluminium roofing, insulated panels, purlins, gutters, and custom flashings.",
      fullDescription: "Engineered building envelope systems delivered through RDS Roofing for weather resilience, thermal performance, and clean architectural finishes.",
      businessIds: [businessMap.get("rds-roofing")],
      capabilities: ["Industrial & commercial roofing systems", "Wall cladding systems", "Colour-coated zinc aluminium sheets", "Insulated roofing panels", "Purlins, gutters, downpipes & flashings"],
      themeVariant: "rds-light",
      layoutVariant: "roofing-catalog",
      displayOrder: 3,
    },
    {
      pillarNumber: "04",
      name: "Mezzanine Floors & Staircases",
      slug: "mezzanine-floors-and-staircases",
      shortDescription: "Custom structural steel mezzanine levels, industrial access platforms, and engineered staircases to maximize vertical space.",
      fullDescription: "Space-optimizing multi-level steel structures fabricated and installed for warehouses, factories, showrooms, and commercial facilities.",
      businessIds: [businessMap.get("rds-building-constructors")],
      capabilities: ["Industrial mezzanine floors", "Commercial mezzanine structures", "Architectural & industrial steel staircases", "Access platforms & walkways", "Vertical space optimization"],
      themeVariant: "rds-light",
      layoutVariant: "mezzanine-section",
      displayOrder: 4,
    },
    {
      pillarNumber: "05",
      name: "Civil & Turnkey Construction",
      slug: "civil-and-turnkey-construction",
      shortDescription: "Integrated concept-to-handover execution covering earthworks, reinforced concrete foundations, floor slabs, masonry, and commercial buildings.",
      fullDescription: "Single-source turnkey project delivery combining civil engineering works with structural steel construction under unified project management.",
      businessIds: [businessMap.get("rds-building-constructors")],
      capabilities: ["Earthworks & site preparation", "Reinforced concrete foundations", "Industrial floor slabs", "Masonry & building finishes", "Concept-to-handover turnkey execution"],
      themeVariant: "rds-dark",
      layoutVariant: "civil-lifecycle",
      displayOrder: 5,
    },
    {
      pillarNumber: "06",
      name: "Crane, Erection & Logistics",
      slug: "crane-erection-and-logistics",
      shortDescription: "Safe heavy lifting, mobile crane operations, steel structure erection, and specialized construction transport via RDS Heavy Solutions.",
      fullDescription: "Dedicated site lifting, steel erection crews, transport vehicles, and rigorous lifting plans ensuring safe, on-schedule structural assembly.",
      businessIds: [businessMap.get("rds-heavy-solutions")],
      capabilities: ["Heavy lifting & crane operations", "Steel structure erection", "Construction & steel logistics", "Machinery transportation", "Engineered lifting plans & site safety"],
      themeVariant: "rds-dark",
      layoutVariant: "heavy-machinery",
      displayOrder: 6,
    },
    {
      pillarNumber: "07",
      name: "Interior Design",
      slug: "interior-design",
      shortDescription: "Premium residential & commercial interior architecture, 3D visualization, space planning, and bespoke furniture by Avelora Interior Solutions.",
      fullDescription: "Delivered by Avelora Interior Solutions (a member of RDS Group), transforming homes, offices, hotels, resorts, restaurants, showrooms, and auditoriums into refined spaces.",
      businessIds: [businessMap.get("avelora")],
      capabilities: ["Residential & luxury duplex interiors", "Commercial, office, hotel & resort interiors", "Restaurant, showroom & hospital design", "Custom sofas, kitchens, cabinets & workstations", "Space planning & 3D visualization"],
      themeVariant: "avelora-warm",
      layoutVariant: "avelora-microsite",
      displayOrder: 7,
    },
  ] as const;

  const pillarMap = new Map<string, string>();
  for (const p of pillarDefs) {
    const doc = await CorePillarModel.findOneAndUpdate(
      { slug: p.slug },
      { ...p, publicationStatus: "published" },
      { upsert: true, returnDocument: "after" }
    );
    pillarMap.set(p.slug, doc.id);
  }

  // Link pillars back to divisions
  await BusinessModel.updateOne(
    { slug: "rds-building-constructors" },
    {
      corePillarIds: [
        pillarMap.get("pre-engineered-steel-buildings"),
        pillarMap.get("structural-steel-fabrication"),
        pillarMap.get("mezzanine-floors-and-staircases"),
        pillarMap.get("civil-and-turnkey-construction"),
      ],
    }
  );
  await BusinessModel.updateOne(
    { slug: "rds-roofing" },
    { corePillarIds: [pillarMap.get("roofing-and-wall-cladding")] }
  );
  await BusinessModel.updateOne(
    { slug: "rds-heavy-solutions" },
    { corePillarIds: [pillarMap.get("crane-erection-and-logistics")] }
  );
  await BusinessModel.updateOne(
    { slug: "avelora" },
    { corePillarIds: [pillarMap.get("interior-design")] }
  );

  // 5. Industries
  const industryDefs = [
    { name: "Industrial", slug: "industrial", description: "Heavy industrial structures and factory environments.", displayOrder: 1 },
    { name: "Warehousing & Logistics", slug: "warehousing-and-logistics", description: "Large clear-span warehouses, vehicle storage, and logistics hubs.", displayOrder: 2 },
    { name: "Commercial", slug: "commercial", description: "Multi-storey office buildings, showrooms, and retail spaces.", displayOrder: 3 },
    { name: "Manufacturing", slug: "manufacturing", description: "Purpose-built steel production facilities and food storage plants.", displayOrder: 4 },
    { name: "Hospitality", slug: "hospitality", description: "Boutique hotels, resorts, villas, and exclusive dining spaces.", displayOrder: 5 },
    { name: "Residential", slug: "residential", description: "Luxury modern residences and bespoke duplex interiors via Avelora.", displayOrder: 6 },
    { name: "Infrastructure", slug: "infrastructure", description: "Control buildings and utility steel structures.", displayOrder: 7 },
    { name: "Agriculture", slug: "agriculture", description: "Modern dairy farm facilities and agricultural steel buildings.", displayOrder: 8 },
  ];
  const industryMap = new Map<string, string>();
  for (const ind of industryDefs) {
    const doc = await IndustryModel.findOneAndUpdate(
      { slug: ind.slug },
      { ...ind, publicationStatus: "published" },
      { upsert: true, returnDocument: "after" }
    );
    industryMap.set(ind.slug, doc.id);
  }

  // 6. Clients (approvedForPublicDisplay defaults to true for named corporate profile clients)
  const clientDefs = [
    { name: "RG Brothers", slug: "rg-brothers", sector: "Warehousing & Food Storage", approvedForPublicDisplay: true, displayOrder: 1 },
    { name: "David Pieris Motor Company (Lanka) Ltd", slug: "dpmc-lanka", sector: "Automotive & Logistics", approvedForPublicDisplay: true, displayOrder: 2 },
    { name: "John Keells Logistics", slug: "john-keells-logistics", sector: "Logistics", approvedForPublicDisplay: true, displayOrder: 3 },
    { name: "ABANS", slug: "abans", sector: "Commercial & Automotive Retail", approvedForPublicDisplay: true, displayOrder: 4 },
    { name: "Amagi Secret Tangalle (Pvt) Ltd", slug: "amagi-secret-tangalle", sector: "Hospitality", approvedForPublicDisplay: true, displayOrder: 5 },
    { name: "Magna Wealth (Pvt) Ltd", slug: "magna-wealth", sector: "Commercial", approvedForPublicDisplay: true, displayOrder: 6 },
    { name: "United Lanka Dairies", slug: "united-lanka-dairies", sector: "Agriculture & Dairy", approvedForPublicDisplay: true, displayOrder: 7 },
    { name: "Thilaka Engineering (Pvt) Ltd", slug: "thilaka-engineering", sector: "Engineering", approvedForPublicDisplay: true, displayOrder: 8 },
    { name: "SIEM (Pvt) Ltd", slug: "siem", sector: "Hospitality", approvedForPublicDisplay: true, displayOrder: 9 },
    { name: "Senura Engineering", slug: "senura-engineering", sector: "Hospitality & Engineering", approvedForPublicDisplay: true, displayOrder: 10 },
  ];
  const clientMap = new Map<string, string>();
  for (const c of clientDefs) {
    const doc = await ClientModel.findOneAndUpdate({ slug: c.slug }, c, {
      upsert: true,
      returnDocument: "after",
    });
    clientMap.set(c.slug, doc.id);
  }

  // 7. Experience Stats (Verified Oct 2026 Tender Statement)
  const verificationDate = new Date("2026-10-02T00:00:00Z");
  const stats = [
    { key: "total-contract-value", label: "Reported Contract Value (12 Projects)", value: "LKR 679M", numericValue: 679000000, unit: "LKR", reportingPeriod: "12-Month Statement (as of 02 Oct 2026)", verificationDate, sourceDocument: "Project Experience & Contract Value Statement (02-Oct-2026)", displayOrder: 1 },
    { key: "completed-projects-count", label: "Completed Major Projects", value: "9", numericValue: 9, reportingPeriod: "Last 12 Months (as of 02 Oct 2026)", verificationDate, sourceDocument: "Project Experience & Contract Value Statement (02-Oct-2026)", displayOrder: 2 },
    { key: "completed-projects-value", label: "Completed Project Contract Value", value: "LKR 538M", numericValue: 538000000, unit: "LKR", reportingPeriod: "Last 12 Months (as of 02 Oct 2026)", verificationDate, sourceDocument: "Project Experience & Contract Value Statement (02-Oct-2026)", displayOrder: 3 },
    { key: "ongoing-projects-count", label: "Reported Ongoing Projects", value: "3", numericValue: 3, reportingPeriod: "As of 02 Oct 2026", verificationDate, sourceDocument: "Project Experience & Contract Value Statement (02-Oct-2026)", displayOrder: 4 },
    { key: "ongoing-projects-value", label: "Ongoing Project Contract Value", value: "LKR 141M", numericValue: 141000000, unit: "LKR", reportingPeriod: "As of 02 Oct 2026", verificationDate, sourceDocument: "Project Experience & Contract Value Statement (02-Oct-2026)", displayOrder: 5 },
    { key: "workshop-area", label: "Fabrication Workshop Area (Thalagala)", value: "14,000 sq.ft", numericValue: 14000, unit: "sq.ft", reportingPeriod: "Corporate Profile (2026)", verificationDate, sourceDocument: "RDS Corporate Profile p.11", displayOrder: 6 },
  ];
  for (const s of stats) {
    await ExperienceStatModel.findOneAndUpdate({ key: s.key }, s, { upsert: true, returnDocument: "after" });
  }

  // 8. Core Values, Leadership, Facilities & Equipment
  const values = [
    { title: "Quality Excellence", slug: "quality-excellence", description: "Rigorous material verification, dimensional checks, welding inspections, and coating controls on every structure.", displayOrder: 1 },
    { title: "Integrity", slug: "integrity", description: "Transparent engineering estimation, accountable execution, and long-term client trust.", displayOrder: 2 },
    { title: "Safety", slug: "safety", description: "Zero-compromise site risk assessments, PPE compliance, engineered lifting plans, and safe work supervision.", displayOrder: 3 },
    { title: "Innovation", slug: "innovation", description: "Modern pre-engineered steel methodologies, fabrication precision, and contemporary interior architecture.", displayOrder: 4 },
    { title: "Timely Delivery", slug: "timely-delivery", description: "Disciplined procurement, workshop fabrication schedules, and dependable site handover.", displayOrder: 5 },
    { title: "Customer Satisfaction", slug: "customer-satisfaction", description: "Every successful project starts with a clear understanding of our client's operational and architectural goals.", displayOrder: 6 },
  ];
  for (const v of values) {
    await CoreValueModel.findOneAndUpdate(
      { slug: v.slug },
      { ...v, publicationStatus: "published" },
      { upsert: true, returnDocument: "after" }
    );
  }

  await TeamMemberModel.findOneAndUpdate(
    { fullName: "Mr. Dimantha Chanu Ruwan" },
    {
      fullName: "Mr. Dimantha Chanu Ruwan",
      title: "Managing Director",
      division: "RDS Group of Companies",
      message:
        "We believe that every successful building begins with a clear understanding of our client's needs. Our aim is to provide reliable engineering and construction services through technical expertise, teamwork and attention to quality.",
      isLeadership: true,
      displayOrder: 1,
      publicationStatus: "published",
    },
    { upsert: true, returnDocument: "after" }
  );

  await FacilityModel.findOneAndUpdate(
    { slug: "thalagala-steel-fabrication-workshop" },
    {
      name: "RDS Steel Fabrication Workshop — Thalagala",
      slug: "thalagala-steel-fabrication-workshop",
      address: "No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka",
      areaSqFt: 14000,
      description: "Dedicated 14,000 sq.ft structural steel fabrication and surface treatment facility.",
      processes: ["Cutting", "Drilling", "Welding", "Grinding", "Surface preparation", "Painting"],
      publicationStatus: "published",
    },
    { upsert: true, returnDocument: "after" }
  );

  const equipmentDefs = [
    { name: "Welding Plants", category: "workshop" },
    { name: "MIG Welding Systems", category: "workshop" },
    { name: "Gas Cutters", category: "workshop" },
    { name: "Industrial Grinders", category: "workshop" },
    { name: "Magnetic Drills", category: "workshop" },
    { name: "Hydraulic Punching Equipment", category: "workshop" },
    { name: "Heavy Lifting Equipment & Cranes", category: "site_lifting" },
    { name: "Heavy Transport Vehicles", category: "transport" },
    { name: "Chain Blocks & Rigging Gear", category: "erection" },
    { name: "Steel Erection Tools", category: "erection" },
  ] as const;
  for (const eq of equipmentDefs) {
    await EquipmentModel.findOneAndUpdate(
      { name: eq.name },
      { ...eq, publicationStatus: "published" },
      { upsert: true, returnDocument: "after" }
    );
  }

  // 9. Services
  const serviceDefs = [
    { name: "Pre-Engineered Steel Buildings", slug: "pre-engineered-steel-buildings-service", category: "Steel Buildings", summary: "Factories, warehouses, logistics facilities and commercial buildings.", corePillarId: pillarMap.get("pre-engineered-steel-buildings"), businessId: businessMap.get("rds-building-constructors"), displayOrder: 1 },
    { name: "Structural Steel Fabrication", slug: "structural-steel-fabrication-service", category: "Construction", summary: "Columns, rafters, trusses, beams, platforms and multi-storey steel structures.", corePillarId: pillarMap.get("structural-steel-fabrication"), businessId: businessMap.get("rds-building-constructors"), displayOrder: 2 },
    { name: "Roofing & Wall Cladding Systems", slug: "roofing-and-wall-cladding-service", category: "Building Envelope", summary: "Colour-coated zinc aluminium sheets, insulated panels, purlins, gutters, and flashings.", corePillarId: pillarMap.get("roofing-and-wall-cladding"), businessId: businessMap.get("rds-roofing"), displayOrder: 3 },
    { name: "Mezzanine Floors & Staircases", slug: "mezzanine-floors-service", category: "Structural Steel", summary: "Industrial and commercial mezzanine floors, access platforms, and steel staircases.", corePillarId: pillarMap.get("mezzanine-floors-and-staircases"), businessId: businessMap.get("rds-building-constructors"), displayOrder: 4 },
    { name: "Civil & Turnkey Construction", slug: "civil-turnkey-service", category: "Construction", summary: "Earthworks, reinforced concrete foundations, floor slabs, masonry, and turnkey execution.", corePillarId: pillarMap.get("civil-and-turnkey-construction"), businessId: businessMap.get("rds-building-constructors"), displayOrder: 5 },
    { name: "Crane, Erection & Logistics", slug: "crane-erection-logistics-service", category: "Heavy Solutions", summary: "Heavy lifting, steel erection, transport vehicles, and site lifting supervision.", corePillarId: pillarMap.get("crane-erection-and-logistics"), businessId: businessMap.get("rds-heavy-solutions"), displayOrder: 6 },
    { name: "Interior Project Analysis & 3D Visuals", slug: "avelora-project-analysis", category: "Interior Design", summary: "Design concept, design development, 3D visuals, scheduling, and implementation.", corePillarId: pillarMap.get("interior-design"), businessId: businessMap.get("avelora"), displayOrder: 7 },
    { name: "Residential & Commercial Interior Design", slug: "avelora-interior-design", category: "Interior Design", summary: "Home, office, restaurant, hotel, resort, hospital, showroom, and auditorium interior design.", corePillarId: pillarMap.get("interior-design"), businessId: businessMap.get("avelora"), displayOrder: 8 },
    { name: "Bespoke Custom Furniture", slug: "avelora-custom-furniture", category: "Interior Design", summary: "Custom sofas, beds, chairs, kitchens, cabinets, tables, reception counters, doors, and workstations.", corePillarId: pillarMap.get("interior-design"), businessId: businessMap.get("avelora"), displayOrder: 9 },
  ];
  for (const svc of serviceDefs) {
    await ServiceModel.findOneAndUpdate(
      { slug: svc.slug },
      { ...svc, publicationStatus: "published" },
      { upsert: true, returnDocument: "after" }
    );
  }

  // 10. Verified Projects (showContractValue defaults to false until admin approves public display)
  const rdsBuildingId = businessMap.get("rds-building-constructors")!;
  const projectDefs = [
    {
      title: "RG Brothers Warehouse Complex — Hunupitiya",
      slug: "rg-brothers-warehouse-hunupitiya",
      summary: "35,000 sq.ft. pre-engineered steel warehouse complex completed in 8 months in Hunupitiya, Wattala.",
      description: "Full structural steel fabrication, pre-engineered warehouse framing, roofing and wall cladding, and crane erection for RG Brothers in Hunupitiya, Wattala.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("pre-engineered-steel-buildings"), pillarMap.get("structural-steel-fabrication"), pillarMap.get("roofing-and-wall-cladding"), pillarMap.get("crane-erection-and-logistics")],
      industryIds: [industryMap.get("warehousing-and-logistics"), industryMap.get("industrial")],
      clientId: clientMap.get("rg-brothers"),
      consultant: "Mr. D.T. Rajasekaran",
      location: "Hunupitiya, Wattala",
      status: "completed",
      publicationStatus: "published",
      areaSqFt: 35000,
      durationMonths: 8,
      contractValueLKR: 140000000,
      showContractValue: false,
      featured: true,
      homepageVisibility: true,
      displayOrder: 1,
      driveProjectSlug: "wattala-hunupitiya",
      sourceReferences: [{ document: "Tender Statement 02-Oct-2026 & Corporate Profile p.15", conflictFlag: false }],
    },
    {
      title: "DPMC Lanka Crate & Vehicle Storage Buildings — Ranna (B35, B34 & B02)",
      slug: "dpmc-lanka-warehouse-ranna",
      summary: "44,500 sq.ft. multi-building steel storage complex (B35, B34, B02) for David Pieris Motor Company (Lanka) Ltd in Ranna, Hambantota.",
      description: "Three major prefabricated steel warehouse structures (B35, B34, and B02) delivered for David Pieris Motor Company (Lanka) Ltd in Ranna, Hambantota.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("pre-engineered-steel-buildings"), pillarMap.get("structural-steel-fabrication"), pillarMap.get("roofing-and-wall-cladding")],
      industryIds: [industryMap.get("warehousing-and-logistics"), industryMap.get("industrial")],
      clientId: clientMap.get("dpmc-lanka"),
      consultant: "Mr. L.S. Perera",
      location: "Ranna, Hambantota",
      status: "completed",
      publicationStatus: "published",
      areaSqFt: 44500,
      durationMonths: 6,
      contractValueLKR: 185000000,
      showContractValue: false,
      featured: true,
      homepageVisibility: true,
      displayOrder: 2,
      driveProjectSlug: "b-35-ranna",
      sourceReferences: [{ document: "Tender Statement 02-Oct-2026 (B35: 100M, B34: 50M, B02: 35M) & Corporate Profile p.15", conflictFlag: false }],
    },
    {
      title: "RG Brothers Food Storage Facility — Elakanda",
      slug: "rg-brothers-warehouse-elakanda",
      summary: "Prefabricated steel food storage warehouse building completed in 3 months in Elakanda, Wattala.",
      description: "Engineered steel warehouse built for food storage operations in Elakanda, Wattala, including structural framing, roofing, and cladding.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("pre-engineered-steel-buildings"), pillarMap.get("roofing-and-wall-cladding")],
      industryIds: [industryMap.get("warehousing-and-logistics"), industryMap.get("manufacturing")],
      clientId: clientMap.get("rg-brothers"),
      consultant: "Mr. Kiribaran",
      location: "Elakanda, Wattala",
      status: "completed",
      publicationStatus: "published",
      durationMonths: 3,
      contractValueLKR: 56000000,
      showContractValue: false,
      featured: true,
      homepageVisibility: true,
      displayOrder: 3,
      driveProjectSlug: "elakanda-warehouse",
      sourceReferences: [{ document: "Tender Statement 02-Oct-2026 & Corporate Profile p.17", conflictFlag: false }],
    },
    {
      title: "John Keells Logistics Prefabricated Steel Building — Seeduwa",
      slug: "john-keells-logistics-seeduwa",
      summary: "15,000 sq.ft. prefabricated steel logistics building in Seeduwa.",
      description: "Clear-span prefabricated structural steel logistics facility delivered for John Keells Logistics in Seeduwa.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("pre-engineered-steel-buildings"), pillarMap.get("structural-steel-fabrication")],
      industryIds: [industryMap.get("warehousing-and-logistics")],
      clientId: clientMap.get("john-keells-logistics"),
      location: "Seeduwa",
      status: "completed",
      publicationStatus: "published",
      areaSqFt: 15000,
      showContractValue: false,
      featured: true,
      homepageVisibility: true,
      displayOrder: 4,
      sourceReferences: [{ document: "Corporate Profile p.15", conflictFlag: false }],
    },
    {
      title: "Ella Laksala Building",
      slug: "ella-laksala-building",
      summary: "Commercial structural steel building delivered in 5 months in Ella for Thilaka Engineering.",
      description: "Steel structure fabrication and erection for the Ella Laksala commercial building project.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("structural-steel-fabrication"), pillarMap.get("civil-and-turnkey-construction")],
      industryIds: [industryMap.get("commercial")],
      clientId: clientMap.get("thilaka-engineering"),
      consultant: "Thilaka Engineering (Pvt) Ltd",
      location: "Ella",
      status: "completed",
      publicationStatus: "published",
      durationMonths: 5,
      contractValueLKR: 32000000,
      showContractValue: false,
      featured: false,
      homepageVisibility: false,
      displayOrder: 5,
      driveProjectSlug: "laksala",
      sourceReferences: [{ document: "Tender Statement 02-Oct-2026", conflictFlag: false }],
    },
    {
      title: "ABANS GAC Car Showroom",
      slug: "abans-gac-car-showroom",
      summary: "Commercial automotive showroom steel structure delivered in 6 months for ABANS.",
      description: "Structural steel construction for the ABANS GAC Car Showroom, engineered for modern commercial retail presentation.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("pre-engineered-steel-buildings"), pillarMap.get("civil-and-turnkey-construction")],
      industryIds: [industryMap.get("commercial")],
      clientId: clientMap.get("abans"),
      consultant: "Prasanna Peiris",
      location: "Colombo",
      status: "completed",
      publicationStatus: "published",
      durationMonths: 6,
      contractValueLKR: 35000000,
      showContractValue: false,
      featured: true,
      homepageVisibility: true,
      displayOrder: 6,
      sourceReferences: [{ document: "Tender Statement 02-Oct-2026", conflictFlag: false }],
    },
    {
      title: "United Lanka Dairies Modern Dairy Farm Facilities — Pattipola",
      slug: "united-lanka-dairies-pattipola",
      summary: "Prefabricated steel building engineered for modern dairy farm facilities in Pattipola.",
      description: "Structural steel fabrication and erection for modern agricultural dairy farm buildings in Pattipola.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("pre-engineered-steel-buildings"), pillarMap.get("structural-steel-fabrication")],
      industryIds: [industryMap.get("agriculture"), industryMap.get("industrial")],
      clientId: clientMap.get("united-lanka-dairies"),
      location: "Pattipola",
      status: "completed",
      publicationStatus: "published",
      showContractValue: false,
      featured: false,
      homepageVisibility: false,
      displayOrder: 7,
      driveProjectSlug: "pattipola",
      sourceReferences: [{ document: "Corporate Profile p.17", conflictFlag: false }],
    },
    {
      title: "Uma Oya Control Building",
      slug: "uma-oya-control-building",
      summary: "Prefabricated structural steel control building for the Uma Oya infrastructure project.",
      description: "Custom structural steel roofing and prefabricated building framework delivered for the Uma Oya Control Building.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("structural-steel-fabrication"), pillarMap.get("roofing-and-wall-cladding")],
      industryIds: [industryMap.get("infrastructure")],
      location: "Uma Oya",
      status: "completed",
      publicationStatus: "published",
      showContractValue: false,
      featured: false,
      homepageVisibility: false,
      displayOrder: 8,
      sourceReferences: [{ document: "Corporate Profile p.17", conflictFlag: false }],
    },
    {
      title: "Amagi Secret Boutique Villas — Tangalle",
      slug: "amagi-secret-tangalle",
      summary: "Ongoing fabrication and erection of boutique hospitality steel buildings in Tangalle for Amagi Secret Tangalle (Pvt) Ltd.",
      description: "Ongoing steel building fabrication, structural framing, and erection for Proposed Boutique Villas in Tangalle.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("structural-steel-fabrication"), pillarMap.get("roofing-and-wall-cladding"), pillarMap.get("crane-erection-and-logistics")],
      industryIds: [industryMap.get("hospitality")],
      clientId: clientMap.get("amagi-secret-tangalle"),
      consultant: "Synergo Consultants (Pvt) Ltd",
      location: "Tangalle",
      status: "ongoing",
      publicationStatus: "published",
      durationMonths: 6,
      contractValueLKR: 40152760.2,
      showContractValue: false,
      startedAt: new Date("2026-03-28"),
      expectedCompletionAt: new Date("2026-12-31"),
      featured: true,
      homepageVisibility: true,
      displayOrder: 9,
      driveProjectSlug: "amagi-hotel-tangalle",
      sourceReferences: [
        { document: "Ongoing Project Details #01 (Rs. 40,152,760.20)", conflictFlag: true, note: "CF-03: Tender statement rounds to LKR 40,000,000" },
      ],
    },
    {
      title: "Magna Wealth 4-Storey Steel Superstructure — Colombo 05 / Nugegoda",
      slug: "magna-wealth-steel-building",
      summary: "Ongoing 4-storey prefabricated steel commercial superstructure at No. 04, Jayasinghe Road.",
      description: "Multi-storey steel superstructure fabrication, crane lifting, and erection for Magna Wealth (Pvt) Ltd at No. 04, Jayasinghe Road.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("structural-steel-fabrication"), pillarMap.get("mezzanine-floors-and-staircases"), pillarMap.get("crane-erection-and-logistics")],
      industryIds: [industryMap.get("commercial")],
      clientId: clientMap.get("magna-wealth"),
      consultant: "Mr. Wasantha",
      location: "No. 04, Jayasinghe Road, Colombo 05 / Nugegoda",
      status: "ongoing",
      publicationStatus: "published",
      durationMonths: 3,
      contractValueLKR: 68979596.07,
      showContractValue: false,
      startedAt: new Date("2026-07-31"),
      expectedCompletionAt: new Date("2026-12-31"),
      featured: true,
      homepageVisibility: true,
      displayOrder: 10,
      driveProjectSlug: "magna-wealth-nugegoda",
      sourceReferences: [
        { document: "Ongoing Project Details #02 (Rs. 68,979,596.07) vs Tender Statement (LKR 81M)", conflictFlag: true, note: "CF-02: Verify canonical value & Colombo 05 vs Nugegoda label" },
      ],
    },
    {
      title: "Colombo 01 Boutique Hotel — Mudalige Mawatha",
      slug: "colombo-hotel-project",
      summary: "Ongoing 4-storey prefabricated steel boutique hotel superstructure at Mudalige Mawatha, Colombo 01.",
      description: "Multi-storey structural steel fabrication and erection for a proposed boutique hotel in Colombo 01.",
      businessId: rdsBuildingId,
      corePillarIds: [pillarMap.get("structural-steel-fabrication"), pillarMap.get("crane-erection-and-logistics")],
      industryIds: [industryMap.get("hospitality"), industryMap.get("commercial")],
      consultant: "CLEF Consultants (Pvt) Ltd",
      location: "Mudalige Mawatha, Colombo 01",
      status: "ongoing",
      publicationStatus: "published",
      contractValueLKR: 86000000,
      showContractValue: false,
      startedAt: new Date("2025-07-01"),
      expectedCompletionAt: new Date("2026-12-30"),
      featured: true,
      homepageVisibility: true,
      displayOrder: 11,
      driveProjectSlug: "colombo-hotel-project",
      sourceReferences: [
        { document: "Ongoing Project Details #03 (Rs. 86M) vs Tender Completed #9 (Senura Engineering, 45M)", conflictFlag: true, note: "CF-01: Verify relationship with completed Colombo 01 hotel contract" },
      ],
    },
  ];

  for (const proj of projectDefs) {
    await ProjectModel.findOneAndUpdate({ slug: proj.slug }, proj, {
      upsert: true,
      returnDocument: "after",
    });
  }

  // 11. Site Settings & Navigation
  await SiteSettingsModel.findOneAndUpdate(
    { key: "global" },
    {
      key: "global",
      companyName: "RDS Building Constructors (Pvt) Ltd",
      groupName: "RDS Group of Companies",
      registeredOffice: "No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka",
      workshopAddress: "No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka",
      phone: "+94772177729",
      email: "rdsconstructionpvt@gmail.com",
      registrationNumber: "PV 00213594",
      taxRegistrationNumber: "103097215-7000",
      bankingPartners: ["Hatton National Bank", "Sampath Bank"],
      defaultSeoTitle: "RDS Group | Engineering Strength. Building Excellence.",
      defaultSeoDescription:
        "Sri Lanka's integrated steel engineering, pre-engineered buildings, roofing, heavy lifting, civil turnkey construction, and Avelora Interior Solutions group.",
    },
    { upsert: true, returnDocument: "after" }
  );

  await NavigationModel.findOneAndUpdate(
    { location: "header" },
    {
      location: "header",
      items: [
        { label: "Home", href: "/", order: 1, visible: true },
        { label: "About Us", href: "/about", order: 2, visible: true },
        { label: "Our Businesses", href: "/businesses", order: 3, hasMegaMenu: true, megaMenuType: "businesses", visible: true },
        { label: "Core Pillars", href: "/core-pillars", order: 4, hasMegaMenu: true, megaMenuType: "pillars", visible: true },
        { label: "Projects", href: "/projects", order: 5, visible: true },
        { label: "Experience", href: "/experience", order: 6, visible: true },
        { label: "Insights", href: "/insights", order: 7, visible: true },
        { label: "Contact Us", href: "/contact", order: 8, visible: true },
      ],
    },
    { upsert: true, returnDocument: "after" }
  );

  logger.info("MongoDB seed completed successfully");
  await disconnectDatabase();
}

seed().catch(async (err) => {
  logger.error({ err }, "Seed script failed");
  await disconnectDatabase();
  process.exit(1);
});
