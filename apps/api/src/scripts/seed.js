import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import {
  BUSINESS_UNIT_SLUGS,
  CANONICAL_PROJECT_CATEGORIES,
  CONTENT_STATUSES,
  PROJECT_STATES,
  THEME_KEYS,
  USER_ROLES,
} from '@rds/shared';
import { connectDatabase, disconnectDatabase } from '../config/database.js';
import env from '../config/env.js';
import logger from '../config/logger.js';
import {
  Certification,
  Company,
  Facility,
  Insight,
  Media,
  Project,
  ProjectCategory,
  ProjectStage,
  Service,
  SiteSetting,
  TeamMember,
  User,
} from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../../..');

async function readJson(relPath) {
  const raw = await fs.readFile(path.join(ROOT_DIR, relPath), 'utf8');
  return JSON.parse(raw);
}

export async function seedDatabase({ silent = false } = {}) {
  const rdsData = await readJson('data/rds-company-profile.json');
  const aveloraData = await readJson('data/avlora-interior-solutions.json');

  // 1. Seed Super Admin idempotently
  const existingAdmin = await User.findOne({ email: env.SEED_ADMIN_EMAIL.toLowerCase() });
  let adminUser = existingAdmin;
  if (!adminUser) {
    const passwordHash = await bcrypt.hash(env.SEED_ADMIN_PASSWORD, 12);
    adminUser = await User.create({
      name: env.SEED_ADMIN_NAME,
      email: env.SEED_ADMIN_EMAIL.toLowerCase(),
      passwordHash,
      role: USER_ROLES.SUPER_ADMIN,
      isActive: true,
    });
  }

  // 2. Seed 4 Business Units (Companies)
  const companiesPayload = [
    {
      name: 'RDS Building Constructors',
      legalName: rdsData.company.legalName,
      alternateNames: ['RDS Building Constructors', 'RDS Group of Companies'],
      slug: BUSINESS_UNIT_SLUGS.RDS_BUILDING_CONSTRUCTORS,
      tagline: 'Engineering Strength. Building Excellence.',
      themeKey: THEME_KEYS.RDS_CORPORATE,
      shortDescription: rdsData.company.overview.whoWeAre,
      overview: `${rdsData.company.overview.whoWeAre} ${rdsData.company.overview.ourApproach}`,
      vision: rdsData.company.purpose.vision,
      mission: rdsData.company.purpose.mission,
      coreValues: rdsData.company.purpose.coreValues,
      highlights: rdsData.company.pillars,
      contact: {
        address: rdsData.company.contact.registeredOffice,
        phones: [rdsData.company.contact.phone],
        email: rdsData.company.contact.email,
      },
      registration: {
        companyNumber: rdsData.company.registration.companyRegistrationNumber,
        taxNumber: rdsData.company.registration.taxRegistrationNumber,
        bankingPartners: rdsData.company.registration.bankingPartners,
      },
      displayOrder: 1,
      status: CONTENT_STATUSES.PUBLISHED,
      seo: {
        title: 'RDS Building Constructors | Pre-Engineered Steel & Civil Construction',
        description:
          'Customised structural steel fabrication, pre-engineered steel buildings, civil construction, and turnkey project delivery across Sri Lanka.',
      },
    },
    {
      name: 'RDS Roofing',
      legalName: 'RDS Roofing — Division of RDS Group',
      slug: BUSINESS_UNIT_SLUGS.RDS_ROOFING,
      tagline: 'Precision Roofing, Wall Cladding & Building Envelope Systems',
      themeKey: THEME_KEYS.RDS_CORPORATE,
      shortDescription: 'Roofing, wall cladding, insulated panels, purlins, gutters, and custom flashings.',
      overview:
        'RDS Roofing supplies and installs colour-coated zinc aluminium sheets, insulated roofing and wall cladding systems, purlins, gutters, downpipes, ridge capping, and custom flashings engineered for industrial, commercial, and warehousing structures.',
      coreValues: ['Weatherproof Durability', 'Precision Detailing', 'Quality Materials', 'Timely Installation'],
      contact: {
        address: rdsData.company.contact.registeredOffice,
        phones: [rdsData.company.contact.phone],
        email: rdsData.company.contact.email,
      },
      displayOrder: 2,
      status: CONTENT_STATUSES.PUBLISHED,
      seo: {
        title: 'RDS Roofing | Industrial Roofing, Wall Cladding & Accessories',
        description:
          'Colour-coated zinc aluminium roofing, insulated cladding panels, purlins, gutters, and architectural flashings by RDS Group.',
      },
    },
    {
      name: 'RDS Heavy Solutions',
      legalName: 'RDS Heavy Solutions — Division of RDS Group',
      slug: BUSINESS_UNIT_SLUGS.RDS_HEAVY_SOLUTIONS,
      tagline: 'Heavy Machinery, Lifting, Transport & Structural Erection Logistics',
      themeKey: THEME_KEYS.RDS_CORPORATE,
      shortDescription: 'Heavy machinery, lifting equipment, transport logistics, and on-site steel erection.',
      overview:
        'RDS Heavy Solutions supports complex structural steel installations with dedicated heavy lifting equipment, specialized transport vehicles, chain blocks, and experienced site erection teams operating under strict lifting plans and safety procedures.',
      coreValues: ['Lifting Safety', 'Operational Reliability', 'Engineered Rigging', 'On-Schedule Erection'],
      contact: {
        address: rdsData.company.workshop.address,
        phones: [rdsData.company.contact.phone],
        email: rdsData.company.contact.email,
      },
      displayOrder: 3,
      status: CONTENT_STATUSES.PUBLISHED,
      seo: {
        title: 'RDS Heavy Solutions | Crane, Lifting, Transport & Steel Erection',
        description:
          'Dedicated heavy lifting equipment, steel transport logistics, and safe on-site structural erection across Sri Lanka.',
      },
    },
    {
      name: 'Avelora Interior Solutions',
      legalName: 'Avelora Interior Solutions — RDS Group',
      alternateNames: ['Avlora Interior Solutions'],
      slug: BUSINESS_UNIT_SLUGS.AVELORA,
      tagline: aveloraData.brand.tagline,
      themeKey: THEME_KEYS.AVELORA_LUXURY,
      shortDescription:
        'Residential and commercial interior architecture, space planning, 3D visualization, turnkey implementation, and bespoke custom furniture.',
      overview: aveloraData.brand.about.join('\n\n'),
      philosophy: aveloraData.brand.philosophy,
      approach: aveloraData.brand.approach,
      coreValues: aveloraData.brand.pillars,
      highlights: aveloraData.brand.highlights,
      contact: {
        address: aveloraData.brand.contact.address,
        phones: aveloraData.brand.contact.phones,
        email: aveloraData.brand.contact.email,
      },
      metadata: {
        designStatement: aveloraData.brand.designStatement,
        whyChooseUs: aveloraData.whyChooseUs,
        designStyles: aveloraData.designStyles,
        serviceCatalog: aveloraData.services,
      },
      displayOrder: 4,
      status: CONTENT_STATUSES.PUBLISHED,
      seo: {
        title: 'Avelora Interior Solutions | Luxury Residential, Commercial & Custom Furniture',
        description:
          'Premium, tailored residential and commercial interior design, 3D visualizations, turnkey fit-outs, and bespoke furniture by Avelora Interior Solutions.',
      },
    },
  ];

  const companyBySlug = {};
  for (const item of companiesPayload) {
    const doc = await Company.findOneAndUpdate(
      { slug: item.slug },
      { $set: item },
      { upsert: true, returnDocument: 'after' }
    );
    companyBySlug[item.slug] = doc;
  }

  const rdsMain = companyBySlug[BUSINESS_UNIT_SLUGS.RDS_BUILDING_CONSTRUCTORS];
  const rdsRoofing = companyBySlug[BUSINESS_UNIT_SLUGS.RDS_ROOFING];
  const rdsHeavy = companyBySlug[BUSINESS_UNIT_SLUGS.RDS_HEAVY_SOLUTIONS];
  const avelora = companyBySlug[BUSINESS_UNIT_SLUGS.AVELORA];

  // 3. Seed 8 Canonical Project Categories
  const categoryBySlug = {};
  for (let i = 0; i < CANONICAL_PROJECT_CATEGORIES.length; i += 1) {
    const cat = CANONICAL_PROJECT_CATEGORIES[i];
    const applicableCompanyIds =
      cat.slug === 'interior-design' ? [avelora._id] : [rdsMain._id, rdsRoofing._id, rdsHeavy._id];
    const doc = await ProjectCategory.findOneAndUpdate(
      { slug: cat.slug },
      {
        $set: {
          name: cat.name,
          slug: cat.slug,
          applicableCompanyIds,
          displayOrder: i + 1,
          isActive: true,
        },
      },
      { upsert: true, returnDocument: 'after' }
    );
    categoryBySlug[cat.slug] = doc;
  }

  // 4. Seed Services (6 Core RDS Engineering Pillars + Division Services + Avelora Services)
  const servicesPayload = [
    {
      companyId: rdsMain._id,
      title: 'Pre-Engineered Steel Buildings',
      slug: 'pre-engineered-steel-buildings',
      category: 'Core Engineering Pillar',
      pillarNumber: 1,
      summary:
        'Custom-engineered clear-span and multi-bay steel buildings for factories, warehouses, logistics centres, and commercial complexes.',
      description:
        'RDS Building Constructors engineers, fabricates, and erects pre-engineered steel buildings tailored to operational clear spans, load criteria, ventilation, and site conditions across Sri Lanka.',
      applications: 'Factories, warehouses, logistics facilities, and commercial buildings.',
      scope:
        'Structural framing, roof and wall systems, workshop fabrication, surface protection, and site erection in accordance with approved project requirements.',
      deliverables: [
        'Structural design coordination & shop drawings',
        'Quantity take-offs & material schedules',
        'Primary and secondary steel frame fabrication',
        'Roofing, wall cladding & accessories installation',
        'Complete on-site steel erection & handover',
      ],
      faqItems: [
        {
          question: 'What building types can RDS construct using pre-engineered steel?',
          answer:
            'RDS constructs factories, large-span warehouses, logistics hubs, food storage facilities, agricultural buildings, and commercial structures tailored to approved engineering specifications.',
        },
      ],
      featured: true,
      displayOrder: 1,
    },
    {
      companyId: rdsMain._id,
      title: 'Structural Steel Fabrication',
      slug: 'structural-steel-fabrication',
      category: 'Core Engineering Pillar',
      pillarNumber: 2,
      summary:
        'Precision in-house fabrication of columns, rafters, trusses, beams, industrial platforms, and multi-storey steel structures.',
      description:
        'Executed inside our 14,000 sq.ft Thalagala fabrication workshop using MIG welding plants, gas cutters, magnetic drills, and hydraulic punching equipment with strict dimensional and weld inspections.',
      applications: 'Multi-storey commercial frames, hotel superstructures, industrial plants, and custom structural assemblies.',
      scope: 'Columns, rafters, trusses, beams, platforms, and multi-storey steel structures.',
      deliverables: [
        'Precision cutting, drilling, and hydraulic punching',
        'Certified MIG and arc structural welding',
        'Grinding, surface preparation, and protective coating',
        'Dimensional and weld quality verification prior to dispatch',
      ],
      featured: true,
      displayOrder: 2,
    },
    {
      companyId: rdsMain._id,
      title: 'Roofing and Wall Cladding',
      slug: 'roofing-and-wall-cladding',
      category: 'Core Engineering Pillar',
      pillarNumber: 3,
      summary:
        'Weatherproof zinc-aluminium roofing sheets, insulated panels, purlins, gutters, downpipes, ridge capping, and architectural flashings.',
      description:
        'Engineered building-envelope solutions delivered in coordination with RDS Roofing to protect industrial, logistics, and commercial investments against tropical rain and thermal loads.',
      materials: 'Colour-coated zinc aluminium sheets, insulated roofing and wall panels.',
      accessories: 'Purlins, gutters, downpipes, ridge capping, flashings, and related accessories.',
      scope: 'Supply, detailing, thermal insulation integration, and watertight installation.',
      deliverables: [
        'Colour-coated zinc aluminium roofing & cladding sheets',
        'Insulated thermal roof and wall panel assemblies',
        'Custom rainwater gutters, downpipes, and ridge capping',
        'Architectural flashings and weather-seal detailing',
      ],
      featured: true,
      displayOrder: 3,
    },
    {
      companyId: rdsMain._id,
      title: 'Mezzanine Floors and Staircases',
      slug: 'mezzanine-floors-and-staircases',
      category: 'Core Engineering Pillar',
      pillarNumber: 4,
      summary:
        'Space-maximizing structural steel mezzanine decks, industrial access platforms, and engineered steel staircases.',
      description:
        'Custom-designed mezzanine floors and heavy-duty steel staircases that unlock vertical usable area inside warehouses, showrooms, factories, and multi-level commercial spaces.',
      scope: 'Custom structural steel mezzanine floors, industrial platforms, handrails, and staircases.',
      deliverables: [
        'Load-calculated structural steel deck framing',
        'Custom steel staircases, landings, and safety balustrades',
        'Seamless integration with existing or new building frames',
      ],
      featured: true,
      displayOrder: 4,
    },
    {
      companyId: rdsMain._id,
      title: 'Civil and Turnkey Construction',
      slug: 'civil-and-turnkey-construction',
      category: 'Core Engineering Pillar',
      pillarNumber: 5,
      summary:
        'Integrated earthworks, reinforced concrete foundations, industrial floor slabs, masonry, and turnkey building execution.',
      description:
        'Single-point civil and structural coordination combining substructure works with steel superstructure erection to eliminate interface delays between civil and steel contractors.',
      scope: 'Earthworks, reinforced concrete foundations, floor slabs, masonry, and associated building works.',
      deliverables: [
        'Site preparation and earthworks',
        'Reinforced concrete pad/strip foundations & anchor bolts',
        'Industrial concrete floor slabs and masonry works',
        'End-to-end turnkey project coordination',
      ],
      featured: true,
      displayOrder: 5,
    },
    {
      companyId: rdsMain._id,
      title: 'Crane, Erection and Logistics',
      slug: 'crane-erection-and-logistics',
      category: 'Core Engineering Pillar',
      pillarNumber: 6,
      summary:
        'Dedicated heavy lifting equipment, steel transport logistics, chain blocks, and safe on-site structural erection.',
      description:
        'Supported by RDS Heavy Solutions, our site erection teams plan and execute heavy steel lifts, multi-storey framing assembly, and synchronized material transport under rigorous site safety protocols.',
      scope: 'Heavy lifting equipment, transport vehicles, chain blocks, and on-site steel erection services.',
      deliverables: [
        'Site lifting plans and risk assessments',
        'Heavy steel member transportation from Thalagala workshop',
        'Crane hoisting, alignment, bolting, and plumbing checks',
      ],
      featured: true,
      displayOrder: 6,
    },
    {
      companyId: rdsRoofing._id,
      title: 'Industrial Roofing & Cladding Systems',
      slug: 'rds-roofing-industrial-cladding-systems',
      category: 'Building Envelope',
      summary:
        'Complete supply and installation of colour-coated zinc aluminium sheets, insulated panels, and rainwater drainage accessories.',
      materials: 'Colour-coated zinc aluminium sheets, insulated roofing and wall panels.',
      accessories: 'Purlins, gutters, downpipes, ridge capping, and custom flashings.',
      displayOrder: 7,
    },
    {
      companyId: rdsHeavy._id,
      title: 'Heavy Lifting & Site Erection Services',
      slug: 'rds-heavy-solutions-lifting-and-erection',
      category: 'Heavy Solutions',
      summary:
        'Specialized lifting machinery, transport fleet coordination, and experienced structural erection crews.',
      scope: 'Lifting equipment, transport vehicles, chain blocks, and on-site erection tools.',
      displayOrder: 8,
    },
    // Avelora Interior Solutions Services
    {
      companyId: avelora._id,
      title: 'Residential & Luxury Home Interiors',
      slug: 'avelora-residential-interior-design',
      category: 'Interior Design',
      summary:
        'Bespoke residential interiors blending timeless elegance, natural textures, functional space planning, and effortless living.',
      description:
        'From luxury duplex residences and contemporary homes to modern minimalist spaces, Avelora manages every phase from initial concept and 3D visualization to turnkey execution.',
      deliverables: aveloraData.services.projectAnalysis,
      featured: true,
      displayOrder: 1,
    },
    {
      companyId: avelora._id,
      title: 'Commercial, Office & Hospitality Interiors',
      slug: 'avelora-commercial-hospitality-interiors',
      category: 'Interior Design',
      summary:
        'Elevated interior architecture for offices, hotels, resorts, restaurants, showrooms, hospitals, and auditoriums.',
      description:
        'Comprehensive commercial interior environments crafted for brand expression, acoustic and spatial flow, durability, and disciplined on-budget project management.',
      deliverables: aveloraData.services.interiorDesign,
      featured: true,
      displayOrder: 2,
    },
    {
      companyId: avelora._id,
      title: 'Bespoke Kitchens & Custom Furniture',
      slug: 'avelora-bespoke-custom-furniture',
      category: 'Custom Furniture',
      summary:
        'Tailored kitchens, custom sofas, beds, tables, cabinetry, reception counters, doors, and ergonomic workstations.',
      description:
        'Hand-selected materials and precision joinery crafted specifically for each client space, ensuring cohesive proportion, finish harmony, and lasting comfort.',
      deliverables: aveloraData.services.customFurniture,
      featured: true,
      displayOrder: 3,
    },
    {
      companyId: avelora._id,
      title: 'Space Planning, 3D Visualization & Turnkey Execution',
      slug: 'avelora-space-planning-and-3d-visualization',
      category: 'Project Analysis',
      summary:
        'End-to-end design concept development, photorealistic 3D visuals, reliable material sourcing, and single-point implementation.',
      description:
        'Our architects, designers, and procurement team act as a single point of contact from concept scheduling through vendor coordination and final styling.',
      deliverables: aveloraData.services.projectAnalysis,
      featured: false,
      displayOrder: 4,
    },
  ];

  for (const svc of servicesPayload) {
    await Service.findOneAndUpdate(
      { slug: svc.slug },
      { $set: { ...svc, status: CONTENT_STATUSES.PUBLISHED } },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // 5. Seed Facilities (14,000 sq.ft Thalagala Workshop + Equipment)
  const facilitiesPayload = [
    {
      companyId: rdsMain._id,
      name: 'Thalagala Steel Fabrication Workshop',
      slug: 'thalagala-fabrication-workshop',
      type: 'workshop',
      address: rdsData.company.workshop.address,
      areaSqFt: rdsData.company.workshop.areaSqFt,
      summary:
        'Dedicated 14,000 sq.ft in-house structural steel fabrication facility in Thalagala executing controlled cutting, drilling, welding, surface preparation, and painting.',
      description:
        'Our Thalagala fabrication plant enables tight dimensional tolerances, systematic quality inspections, and parallel fabrication while civil foundations progress on site—shortening total project timelines.',
      processes: [
        { order: 1, title: 'Cutting', description: 'Precision plate and structural section cutting to approved shop drawings.' },
        { order: 2, title: 'Drilling', description: 'Accurate bolt-hole layout using magnetic drills and hydraulic punching equipment.' },
        { order: 3, title: 'Welding', description: 'Structural MIG and arc welding performed under controlled workshop conditions.' },
        { order: 4, title: 'Grinding', description: 'Weld dressing and edge conditioning for structural finish and coating adhesion.' },
        { order: 5, title: 'Surface Preparation', description: 'Thorough cleaning and preparation prior to anti-corrosive priming.' },
        { order: 6, title: 'Painting & Inspection', description: 'Protective primer and finish coating followed by dimensional and coating QA checks.' },
      ],
      equipmentList: rdsData.capabilities.equipment.workshopEquipment.map((name) => ({
        name,
        category: 'workshop',
        description: `In-house ${name.toLowerCase()} deployed at the Thalagala fabrication workshop.`,
      })),
      displayOrder: 1,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      companyId: rdsHeavy._id,
      name: 'Site Erection & Heavy Lifting Fleet',
      slug: 'site-erection-and-heavy-equipment',
      type: 'equipment',
      address: rdsData.company.workshop.address,
      summary:
        'In-house lifting equipment, steel transport vehicles, chain blocks, and specialized on-site erection tooling.',
      description:
        'Coordinated through RDS Heavy Solutions, our field resources ensure safe loading, road transport, and precision steel erection across industrial, commercial, and regional project sites.',
      equipmentList: rdsData.capabilities.equipment.siteResources.map((name) => ({
        name,
        category: name.toLowerCase().includes('transport') ? 'transport' : 'site',
        description: `Field-deployed ${name.toLowerCase()} operated under formal site lifting and safety plans.`,
      })),
      displayOrder: 2,
      status: CONTENT_STATUSES.PUBLISHED,
    },
  ];

  for (const fac of facilitiesPayload) {
    await Facility.findOneAndUpdate({ slug: fac.slug }, { $set: fac }, { upsert: true, returnDocument: 'after' });
  }

  // 6. Seed 8-Stage Project Delivery Process
  const stageDetails = [
    {
      stageNumber: 1,
      title: 'Client Consultation and Site Inspection',
      slug: 'client-consultation-and-site-inspection',
      summary: 'Understanding operational requirements, site geometry, access constraints, and project milestones.',
      description:
        'Our engineering team meets directly with the client and consultants, conducts site measurements, assesses soil/access logistics, and defines clear functional requirements.',
      deliverables: ['Site measurement brief', 'Operational span & height requirements', 'Preliminary project roadmap'],
      qualityCheckpoints: ['Site access & crane positioning review'],
    },
    {
      stageNumber: 2,
      title: 'Engineering Design and Estimation',
      slug: 'engineering-design-and-estimation',
      summary: 'Structural design coordination, detailed shop drawings, quantity take-offs, and transparent estimation.',
      description:
        'We prepare coordinated structural concepts, detailed fabrication shop drawings, material schedules, and accurate cost estimates aligned with client consultants.',
      deliverables: ['General arrangement & shop drawings', 'Bill of quantities & material schedules', 'Approved engineering proposal'],
      qualityCheckpoints: ['Consultant drawing sign-off'],
    },
    {
      stageNumber: 3,
      title: 'Material Procurement',
      slug: 'material-procurement',
      summary: 'Sourcing verified structural steel sections, plates, fasteners, and cladding materials.',
      description:
        'All structural steel sections, high-strength bolts, welding consumables, and zinc-aluminium cladding materials are sourced from trusted suppliers and verified upon receipt.',
      deliverables: ['Material batch verification', 'Workshop fabrication schedule'],
      qualityCheckpoints: ['Incoming material specification & thickness checks'],
    },
    {
      stageNumber: 4,
      title: 'Steel Fabrication',
      slug: 'steel-fabrication',
      summary: 'Precision cutting, drilling, hydraulic punching, fitting, and MIG/arc welding at our 14,000 sq.ft Thalagala workshop.',
      description:
        'Columns, rafters, trusses, purlins, mezzanines, and connection plates are fabricated inside our controlled workshop to approved shop drawing tolerances.',
      deliverables: ['Fabricated primary & secondary steel assemblies', 'Trial fit-up verification where required'],
      qualityCheckpoints: ['Dimensional accuracy & weld visual inspection'],
    },
    {
      stageNumber: 5,
      title: 'Surface Preparation and Painting',
      slug: 'surface-preparation-and-painting',
      summary: 'Grinding, surface cleaning, anti-corrosive priming, and protective top-coat systems.',
      description:
        'Every fabricated member undergoes surface preparation to remove mill scale and weld spatter before receiving specified industrial primer and finish coats.',
      deliverables: ['Coated and tagged steel members ready for dispatch'],
      qualityCheckpoints: ['Surface cleanliness & coating coverage inspection'],
    },
    {
      stageNumber: 6,
      title: 'Quality Inspection',
      slug: 'quality-inspection',
      summary: 'Pre-dispatch verification of dimensions, welds, bolt-hole alignment, and protective coatings.',
      description:
        'Dedicated engineering quality checks verify every assembly against shop drawings before release for transportation, preventing costly site rework.',
      deliverables: ['Pre-dispatch QA sign-off', 'Sequenced loading & erection packing list'],
      qualityCheckpoints: ['Final workshop QA gate before loading'],
    },
    {
      stageNumber: 7,
      title: 'Transportation and Site Erection',
      slug: 'transportation-and-site-erection',
      summary: 'Coordinated steel delivery, crane lifting, frame alignment, bolting, and roof/wall cladding installation.',
      description:
        'Executed with RDS Heavy Solutions lifting plans, PPE enforcement, and safe work procedures to erect primary frames, bracing, mezzanines, and building envelopes safely on schedule.',
      deliverables: ['Erected structural frame & tightened connections', 'Installed roofing, cladding, gutters & flashings'],
      qualityCheckpoints: ['Plumbness, alignment, torque & safety compliance checks'],
    },
    {
      stageNumber: 8,
      title: 'Final Inspection and Handover',
      slug: 'final-inspection-and-handover',
      summary: 'Joint client-consultant walkthrough, snag resolution, and formal project handover.',
      description:
        'We conduct a thorough final inspection with the client and supervising consultant, confirm full compliance with approved scope, and complete formal handover.',
      deliverables: ['Joint final inspection clearance', 'Completed facility handover'],
      qualityCheckpoints: ['Client & consultant handover acceptance'],
    },
  ];

  for (const stage of stageDetails) {
    await ProjectStage.findOneAndUpdate(
      { companyId: rdsMain._id, stageNumber: stage.stageNumber },
      { $set: { ...stage, companyId: rdsMain._id, isActive: true } },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // 7. Seed Verified Projects (All 9 Core Documented Entries + Verified Tender Records)
  const projectsPayload = [
    {
      title: 'RG Brothers Warehouse Complex — Hunupitiya',
      slug: 'rg-brothers-warehouse-hunupitiya',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.warehousing._id, categoryBySlug.industrial._id],
      clientName: 'RG Brothers',
      showClientName: true,
      consultant: 'Mr. D.T. Rajasekaran',
      location: 'Hunupitiya, Wattala',
      country: 'Sri Lanka',
      buildingAreaSqFt: 35000,
      areaDisplay: '35,000 sq.ft',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed (8 Months)',
      durationMonths: 8,
      contractValueLKR: 140000000,
      showContractValue: false,
      overview:
        'A 35,000 sq.ft pre-engineered industrial warehouse complex fabricated and erected in Hunupitiya, Wattala for RG Brothers, delivering clear-span storage efficiency and full building-envelope protection.',
      scope: [
        'Pre-engineered structural steel framing fabrication and erection',
        'Roofing, wall cladding, gutters, and rainwater accessories',
        'Site lifting and crane erection logistics',
      ],
      engineeringDetails: {
        structuralSystem: 'Pre-Engineered Structural Steel Frame',
        cladding: 'Colour-coated zinc aluminium roofing and wall cladding',
        notes: 'Completed within an 8-month delivery schedule with 8 documented site photographs and 7 erection videos.',
      },
      driveProjectSlugs: ['wattala-hunupitiya'],
      sourceReferences: [
        'Corporate Profile: 35,000 sq.ft warehouse complex, Hunupitiya, Wattala',
        'Contract Value Statement (02-Oct-2026): Warehouse Building - Hunupitiya, Duration 8 Months, Consultant Mr. D.T. Rajasekaran',
      ],
      featured: true,
      displayOrder: 1,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'DPMC Lanka Ltd — B 35 Crate & Vehicle Storage Building',
      slug: 'dpmc-lanka-storage-ranna',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.warehousing._id, categoryBySlug.industrial._id],
      clientName: 'David Pieris Motor Company (Lanka) Ltd',
      showClientName: true,
      consultant: 'Mr. L.S. Perera',
      location: 'Ranna, Hambantota',
      country: 'Sri Lanka',
      buildingAreaSqFt: 44500,
      areaDisplay: '44,500 sq.ft (Complex)',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed (6 Months)',
      durationMonths: 6,
      contractValueLKR: 185000000,
      showContractValue: false,
      overview:
        'Flagship Block B 35 crate and vehicle storage steel building within the 44,500 sq.ft Ranna complex in Hambantota for David Pieris Motor Company (Lanka) Ltd.',
      scope: [
        'Primary portal-frame structural steel fabrication for Block B 35',
        'Heavy steel erection and regional transport logistics to Hambantota',
        'Complete industrial roofing and wall cladding envelopes',
      ],
      engineeringDetails: {
        structuralSystem: 'Pre-Engineered Wide-Span Steel Storage Building (Block B 35)',
        cladding: 'Industrial zinc-aluminium roofing and ventilated wall cladding',
        notes: 'Completed Ranna Block B 35 contract under Consultant Mr. L.S. Perera.',
      },
      driveProjectSlugs: ['b-35-ranna'],
      sourceReferences: [
        'Corporate Profile: 44,500 sq.ft B34, B35 & B02 Crate & Vehicle Storage Building at Ranna, Hambantota',
        'Contract Value Statement (02-Oct-2026): Ranna B35 (6m)',
      ],
      featured: true,
      displayOrder: 2,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'DPMC Lanka Ltd — B 34 Storage Building',
      slug: 'dpmc-lanka-b34-ranna',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.warehousing._id, categoryBySlug.industrial._id],
      clientName: 'David Pieris Motor Company (Lanka) Ltd',
      showClientName: true,
      consultant: 'Mr. L.S. Perera',
      location: 'Ranna, Hambantota',
      country: 'Sri Lanka',
      areaDisplay: 'Ranna Block B 34',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed (6 Months)',
      durationMonths: 6,
      overview:
        'Completed structural steel storage facility (Block B 34) at Ranna, Hambantota for David Pieris Motor Company (Lanka) Ltd, including full steel erection and roofing envelope.',
      scope: [
        'Structural steel fabrication and precision bolting for Block B 34',
        'On-site crane hoisting and alignment',
        'Roofing, ridge capping, gutters, and wall cladding',
      ],
      engineeringDetails: {
        structuralSystem: 'Pre-Engineered Steel Storage Structure (Block B 34)',
        cladding: 'Colour-coated zinc-aluminium roofing and wall cladding',
      },
      driveProjectSlugs: ['b-34-ranna'],
      sourceReferences: [
        'Contract Value Statement (02-Oct-2026): Ranna B34 (6m)',
        'Google Drive: RDS Project / Completed Projects / B 34 Ranna',
      ],
      featured: false,
      displayOrder: 12,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'DPMC Lanka Ltd — B 02 Storage Building',
      slug: 'dpmc-lanka-b02-ranna',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.warehousing._id, categoryBySlug.industrial._id],
      clientName: 'David Pieris Motor Company (Lanka) Ltd',
      showClientName: true,
      consultant: 'Mr. L.S. Perera',
      location: 'Ranna, Hambantota',
      country: 'Sri Lanka',
      areaDisplay: 'Ranna Block B 02',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed (4 Months)',
      durationMonths: 4,
      overview:
        'Completed Block B 02 industrial steel storage building at Ranna, Hambantota for David Pieris Motor Company (Lanka) Ltd, delivered within a 4-month schedule.',
      scope: [
        'Workshop fabrication and anti-corrosive coating for Block B 02',
        'Rapid 4-month site erection and steel framing',
        'Complete zinc-aluminium roofing and industrial cladding',
      ],
      engineeringDetails: {
        structuralSystem: 'Pre-Engineered Steel Storage Building (Block B 02)',
        cladding: 'Industrial zinc-aluminium roofing & flashing systems',
      },
      driveProjectSlugs: ['b-02-ranna'],
      sourceReferences: [
        'Contract Value Statement (02-Oct-2026): Ranna B-02 (4m)',
        'Google Drive: RDS Project / Completed Projects / B 02 Ranna',
      ],
      featured: false,
      displayOrder: 13,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'John Keells Logistics — Prefabricated Steel Building',
      slug: 'john-keells-logistics-seeduwa',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.warehousing._id, categoryBySlug.industrial._id],
      clientName: 'John Keells Logistics',
      showClientName: true,
      location: 'Seeduwa',
      country: 'Sri Lanka',
      buildingAreaSqFt: 15000,
      areaDisplay: '15,000 sq.ft',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed',
      showContractValue: false,
      overview:
        'A 15,000 sq.ft prefabricated steel logistics facility engineered and erected in Seeduwa for John Keells Logistics, designed for streamlined warehousing operations.',
      scope: [
        'Prefabricated structural steel frame engineering and fabrication',
        'Workshop surface treatment and protective coating',
        'On-site erection and roof/wall cladding',
      ],
      engineeringDetails: {
        structuralSystem: 'Prefabricated Steel Logistics Structure',
        notes: 'Approved project photography pending upload via Admin Media Library.',
      },
      driveProjectSlugs: [],
      sourceReferences: ['Corporate Profile: 15,000 sq.ft prefabricated steel building, Seeduwa'],
      featured: true,
      displayOrder: 3,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Colombo Hotel Project — 4-Storey Steel Superstructure',
      slug: 'colombo-hotel-project-colombo-01',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.hospitality._id, categoryBySlug.commercial._id],
      clientName: 'Mr. Rohan Paulas',
      showClientName: true,
      consultant: 'CLEF Consultants (Pvt) Ltd',
      location: 'Mudalige Mw, Colombo 01',
      country: 'Sri Lanka',
      storeys: 4,
      areaDisplay: '4-Storey Steel Building',
      projectState: PROJECT_STATES.ONGOING,
      projectDate: '2025 – 2026 (Ongoing)',
      commencementDate: '2025-07-01',
      completionDate: '2026-12-30',
      contractValueLKR: 86000000,
      showContractValue: false,
      overview:
        'Prefabricated four-storey structural steel boutique hotel building in Colombo 01, demonstrating high-precision multi-level steel framing in a dense urban footprint.',
      scope: [
        'Multi-storey structural steel columns, beams, and floor framing',
        'Urban site lifting coordination and precision steel erection',
        'Structural coordination with CLEF Consultants (Pvt) Ltd',
      ],
      engineeringDetails: {
        structuralSystem: '4-Storey Multi-Level Structural Steel Frame',
        notes: 'CF-01 Conflict Note preserved for admin review: Tender Statement also lists a completed Hotel Building - Colombo 01 (Senura Engineering).',
      },
      driveProjectSlugs: ['colombo-hotel-project'],
      sourceReferences: [
        'Ongoing Project Details #03: Proposed Boutique Hotel, Mr. Rohan Paulas, Mudalige Mw, Colombo 01, CLEF Consultants (Pvt) Ltd',
        'CF-01 Flag: Separate completed Colombo 01 Hotel record (Senura Engineering) preserved in CMS pending consolidation review.',
      ],
      featured: true,
      displayOrder: 4,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Magna Wealth Commercial Steel Building',
      slug: 'magna-wealth-steel-building-nugegoda',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.commercial._id],
      clientName: 'Magna Wealth (Pvt) Ltd',
      showClientName: true,
      consultant: 'Mr. Wasantha',
      location: 'No. 04, Jayasinghe Road, Colombo 05 / Nugegoda',
      country: 'Sri Lanka',
      storeys: 4,
      areaDisplay: '4-Storey Steel Superstructure',
      projectState: PROJECT_STATES.ONGOING,
      projectDate: '2026 (Ongoing)',
      commencementDate: '2026-07-31',
      completionDate: '2026-12-31',
      durationMonths: 3,
      contractValueLKR: 68979596.07,
      showContractValue: false,
      overview:
        'Construction of a prefabricated four-storey commercial steel superstructure at No. 04, Jayasinghe Road for Magna Wealth (Pvt) Ltd, engineered for rapid vertical construction.',
      scope: [
        '4-storey structural steel superstructure fabrication',
        'Multi-level beam-column connection detailing and erection',
        'Tight-schedule urban site execution',
      ],
      engineeringDetails: {
        structuralSystem: '4-Storey Commercial Structural Steel Superstructure',
        notes: 'CF-02 Conflict Note preserved: Tender Statement lists Nugegoda (LKR 81M); Individual Ongoing Details #02 lists Colombo 05 (LKR 68,979,596.07).',
      },
      driveProjectSlugs: ['magna-wealth-nugegoda'],
      sourceReferences: [
        'Ongoing Project Details #02: Construction of Steel Super Structure at No 04, Jayasinghe Rd, Colombo 05',
        'Corporate Profile p.16: Prefabricated 4-storey steel building, Nugegoda',
      ],
      featured: true,
      displayOrder: 5,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Amagi Secret Tangalle — Hospitality Steel Structures',
      slug: 'amagi-hotel-tangalle',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.hospitality._id],
      clientName: 'Amagi Secret Tangalle (Pvt) Ltd',
      showClientName: true,
      consultant: 'Synergo Consultants (Pvt) Ltd',
      location: 'Tangalle',
      country: 'Sri Lanka',
      areaDisplay: 'Boutique Hospitality Complex',
      projectState: PROJECT_STATES.ONGOING,
      projectDate: '2026 (Ongoing)',
      commencementDate: '2026-03-28',
      completionDate: '2026-12-31',
      durationMonths: 6,
      contractValueLKR: 40152760.2,
      showContractValue: false,
      overview:
        'Steel building fabrication and coastal-grade structural erection for proposed boutique villas and hospitality buildings at Amagi Secret Tangalle.',
      scope: [
        'Architectural structural steel fabrication for boutique hospitality buildings',
        'Protective anti-corrosive surface preparation and coating systems',
        'Regional transportation and site erection in Tangalle',
      ],
      engineeringDetails: {
        structuralSystem: 'Hospitality Structural Steel Framing',
        notes: 'CF-03 Conflict Note preserved: Tender Statement rounds contract value to LKR 40M; Ongoing Details #01 specifies LKR 40,152,760.20.',
      },
      driveProjectSlugs: ['amagi-hotel-tangalle'],
      sourceReferences: [
        'Ongoing Project Details #01: Proposed Boutique Villas, Amagi Secret Tangalle (PVT) Ltd, Synergo Consultants (PVT) Ltd',
      ],
      featured: true,
      displayOrder: 6,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'United Lanka Dairies — Modern Dairy Farm Facilities',
      slug: 'united-lanka-dairies-pattipola',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug['dairy-and-agricultural']._id, categoryBySlug.industrial._id],
      clientName: 'United Lanka Dairies',
      showClientName: true,
      location: 'Pattipola',
      country: 'Sri Lanka',
      areaDisplay: 'Agricultural Steel Facility',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed',
      showContractValue: false,
      overview:
        'Prefabricated structural steel buildings engineered for modern dairy farm operations in the high-altitude climate of Pattipola for United Lanka Dairies.',
      scope: [
        'Prefabricated agricultural steel structures designed for highland weather',
        'Corrosion-resistant steel fabrication and roof sheeting',
        'Highland logistics and on-site structural erection',
      ],
      engineeringDetails: {
        structuralSystem: 'Prefabricated Agricultural Steel Building',
        notes: 'Supported by 10 documented site photographs in the Pattipola archive.',
      },
      driveProjectSlugs: ['pattipola'],
      sourceReferences: ['Corporate Profile: Prefabricated steel building for modern dairy farm facilities, Pattipola'],
      featured: false,
      displayOrder: 7,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Uma Oya Control Building',
      slug: 'uma-oya-control-building',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.infrastructure._id],
      clientName: 'Uma Oya Project',
      showClientName: true,
      location: 'Uma Oya',
      country: 'Sri Lanka',
      areaDisplay: 'Infrastructure Control Facility',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed',
      showContractValue: false,
      overview:
        'Prefabricated structural steel control building fabricated and erected for critical infrastructure operations at Uma Oya.',
      scope: [
        'Structural steel frame fabrication to infrastructure project specifications',
        'Protective surface coating and site erection',
      ],
      engineeringDetails: {
        structuralSystem: 'Prefabricated Steel Infrastructure Control Building',
        notes: 'Approved project photography pending upload via Admin Media Library.',
      },
      driveProjectSlugs: [],
      sourceReferences: ['Corporate Profile: Uma Oya Control Building — Prefabricated steel building'],
      featured: false,
      displayOrder: 8,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'RG Brothers Food Storage Facility — Elakanda',
      slug: 'rg-brothers-food-storage-elakanda',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.warehousing._id, categoryBySlug.manufacturing._id],
      clientName: 'RG Brothers',
      showClientName: true,
      consultant: 'Mr. Kiribaran',
      location: 'Elakanda, Wattala',
      country: 'Sri Lanka',
      areaDisplay: 'Food-Grade Steel Storage Facility',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed (3 Months)',
      durationMonths: 3,
      contractValueLKR: 56000000,
      showContractValue: false,
      overview:
        'Fast-track prefabricated steel building for food storage operations in Elakanda, Wattala, delivered for RG Brothers within 3 months.',
      scope: [
        'Rapid fabrication and erection of food storage steel building',
        'Hygienic enclosed roof and wall cladding system',
      ],
      engineeringDetails: {
        structuralSystem: 'Prefabricated Food Storage Steel Building',
        notes: 'Delivered on an accelerated 3-month schedule under Consultant Mr. Kiribaran.',
      },
      driveProjectSlugs: ['elakanda-warehouse'],
      sourceReferences: [
        'Corporate Profile: Prefabricated steel building for food storage purposes, Elakanda, Wattala',
        'Contract Value Statement (02-Oct-2026): Warehouse Building - Elakanda, RG Brothers, 3 Months',
      ],
      featured: false,
      displayOrder: 9,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Ella Laksala Building',
      slug: 'ella-laksala-building',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.commercial._id],
      clientName: 'Thilaka Engineering',
      showClientName: true,
      consultant: 'Thilaka Engineering (Pvt) Ltd',
      location: 'Ella',
      country: 'Sri Lanka',
      areaDisplay: 'Commercial Steel Structure',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed (5 Months)',
      durationMonths: 5,
      contractValueLKR: 32000000,
      showContractValue: false,
      overview:
        'Structural steel commercial building executed in Ella for Thilaka Engineering, navigating hillside logistics and architectural roofline detailing.',
      scope: ['Structural steel fabrication and hillside site erection', 'Roofing and envelope cladding'],
      driveProjectSlugs: ['laksala'],
      sourceReferences: ['Contract Value Statement (02-Oct-2026): Ella Laksala Building, 5 Months'],
      featured: false,
      displayOrder: 10,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Elakanda Industrial Warehouse — Phase 02',
      slug: 'elakanda-warehouse-srimal',
      companyId: rdsMain._id,
      categoryIds: [categoryBySlug.warehousing._id, categoryBySlug.industrial._id],
      clientName: 'Mr. Srimal',
      showClientName: true,
      consultant: 'Mr. Thilina Karunachandra',
      location: 'Elakanda, Wattala',
      country: 'Sri Lanka',
      areaDisplay: 'Industrial Warehouse',
      projectState: PROJECT_STATES.COMPLETED,
      projectDate: 'Completed (6 Months)',
      durationMonths: 6,
      contractValueLKR: 45000000,
      showContractValue: false,
      overview:
        'Structural steel warehouse building fabricated and erected in Elakanda, Wattala under consultant supervision of Mr. Thilina Karunachandra.',
      scope: ['Steel frame fabrication, painting, transport, and site erection'],
      driveProjectSlugs: ['elakanda-warehouse-02'],
      sourceReferences: ['Contract Value Statement (02-Oct-2026): Warehouse Building - Elakanda, Mr. Srimal, 6 Months'],
      featured: false,
      displayOrder: 11,
      status: CONTENT_STATUSES.PUBLISHED,
    },
  ];

  for (const proj of projectsPayload) {
    await Project.findOneAndUpdate(
      { slug: proj.slug },
      { $set: { ...proj, createdBy: adminUser._id, updatedBy: adminUser._id } },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // 8. Seed Verified Leadership Team
  await TeamMember.findOneAndUpdate(
    { name: rdsData.company.leadership.managingDirector.name, companyId: rdsMain._id },
    {
      $set: {
        companyId: rdsMain._id,
        name: rdsData.company.leadership.managingDirector.name,
        role: rdsData.company.leadership.managingDirector.title,
        department: 'Executive Leadership',
        bio: 'Leading RDS Group of Companies across structural steel engineering, pre-engineered building systems, heavy erection logistics, and turnkey interior architecture in Sri Lanka.',
        messageQuote: rdsData.company.leadership.managingDirector.message,
        isLeadership: true,
        displayOrder: 1,
        status: CONTENT_STATUSES.PUBLISHED,
      },
    },
    { upsert: true, returnDocument: 'after' }
  );

  // 9. Seed Strictly Verified QA & Safety Frameworks (Public registration/tax numbers omitted per policy)
  const certificationsPayload = [
    {
      companyId: rdsMain._id,
      title: 'Workshop & Site Quality Assurance Protocol',
      type: 'quality',
      identifier: 'RDS-QA-STD',
      issuingBody: 'RDS Engineering Quality Assurance',
      description: rdsData.capabilities.qualityAndSafety.qualityAssurance,
      verified: true,
      displayOrder: 1,
    },
    {
      companyId: rdsMain._id,
      title: 'Site Safety & Lifting Management Framework',
      type: 'safety',
      identifier: 'RDS-HSE-STD',
      issuingBody: 'RDS Site Safety Supervision',
      description: rdsData.capabilities.qualityAndSafety.safetyManagement,
      verified: true,
      displayOrder: 2,
    },
    {
      companyId: rdsMain._id,
      title: 'Engineering & Technical Coordination',
      type: 'quality',
      identifier: 'RDS-ENG-STD',
      issuingBody: 'RDS Technical Office',
      description: rdsData.capabilities.engineering.engineeringServices,
      verified: true,
      displayOrder: 3,
    },
    {
      companyId: rdsMain._id,
      title: 'Controlled In-House Fabrication Checks',
      type: 'quality',
      identifier: 'RDS-FAB-STD',
      issuingBody: 'Thalagala 14,000 sq.ft Workshop',
      description: rdsData.capabilities.engineering.technicalCoordination,
      verified: true,
      displayOrder: 4,
    },
  ];

  for (const cert of certificationsPayload) {
    await Certification.findOneAndUpdate(
      { companyId: cert.companyId, title: cert.title },
      { $set: { ...cert, status: CONTENT_STATUSES.PUBLISHED } },
      { upsert: true, returnDocument: 'after' }
    );
  }

  // 10. Seed Factual Engineering & Interior Insights (AEO/SEO Grounded Content)
  const insightsPayload = [
    {
      title: 'How Pre-Engineered Steel Buildings Accelerate Warehouse & Factory Delivery in Sri Lanka',
      slug: 'pre-engineered-steel-buildings-warehouse-delivery-sri-lanka',
      companyId: rdsMain._id,
      category: 'Structural Engineering',
      excerpt:
        'Why parallel workshop fabrication and civil foundation execution makes pre-engineered steel framing the benchmark for modern logistics and industrial facilities.',
      content:
        'Pre-engineered steel buildings (PEBs) allow structural columns, tapered rafters, purlins, and connection plates to be fabricated inside a controlled workshop while site earthworks and reinforced concrete foundations progress concurrently.\n\nAt RDS Building Constructors\' 14,000 sq.ft Thalagala workshop, every member undergoes dimensional verification, welding checks, surface preparation, and anti-corrosive priming before reaching the job site. This controlled sequence reduces site waste, supports wide clear spans for racking and vehicle movement, and enables dependable handovers—as demonstrated across major logistics and storage facilities in Wattala, Seeduwa, and Ranna.',
      authorId: adminUser._id,
      authorName: 'RDS Engineering Team',
      tags: ['PEB', 'Steel Buildings', 'Warehousing', 'Sri Lanka'],
      faqItems: [
        {
          question: 'Why choose a pre-engineered steel building over conventional construction for a warehouse?',
          answer:
            'Pre-engineered steel structures offer wider column-free spans, faster parallel workshop fabrication, predictable structural tolerances, and easier future expansion or mezzanine additions.',
        },
      ],
      readingTimeMinutes: 4,
      publishedAt: new Date('2026-10-15T00:00:00Z'),
      featured: true,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Inside the 8-Stage Structural Steel Fabrication and Site Erection Process',
      slug: 'eight-stage-steel-fabrication-and-erection-process',
      companyId: rdsMain._id,
      category: 'Project Delivery',
      excerpt:
        'A transparent walkthrough of how RDS Group manages every phase from initial site inspection and shop drawings to lifting plans and final handover.',
      content:
        'Reliable structural steel delivery depends on disciplined handoffs between engineering, workshop fabrication, coating, and site erection.\n\nRDS Group follows an 8-stage execution sequence: (1) Client consultation & site inspection, (2) Engineering design & estimation, (3) Material procurement, (4) In-house steel fabrication, (5) Surface preparation & painting, (6) Pre-dispatch quality inspection, (7) Transportation & crane-assisted site erection, and (8) Final inspection & handover. Every stage incorporates documented verification checks so consultant requirements and site safety standards remain aligned from day one.',
      authorId: adminUser._id,
      authorName: 'RDS Engineering Team',
      tags: ['Project Management', 'Fabrication', 'Quality Assurance', 'Safety'],
      readingTimeMinutes: 5,
      publishedAt: new Date('2026-11-02T00:00:00Z'),
      featured: true,
      status: CONTENT_STATUSES.PUBLISHED,
    },
    {
      title: 'Designing Cohesive Residential and Commercial Interiors Under One Roof with Avelora',
      slug: 'turnkey-residential-commercial-interiors-avelora',
      companyId: avelora._id,
      category: 'Interior Architecture',
      excerpt:
        'How single-point project management, 3D visualization, reliable material sourcing, and bespoke furniture remove friction from interior transformations.',
      content:
        'Executing an interior project often stalls when clients must separately coordinate architects, decorators, furniture workshops, and material suppliers.\n\nAvelora Interior Solutions unifies project analysis, 3D visuals, reliable material sourcing, architectural coordination, and bespoke custom furniture under one dedicated point of contact—delivering cohesive residential, office, hospitality, and retail environments on schedule and within agreed budgets.',
      authorId: adminUser._id,
      authorName: 'Avelora Design Studio',
      tags: ['Interior Design', 'Avelora', 'Custom Furniture', 'Space Planning'],
      readingTimeMinutes: 4,
      publishedAt: new Date('2026-11-18T00:00:00Z'),
      featured: false,
      status: CONTENT_STATUSES.PUBLISHED,
    },
  ];

  for (const post of insightsPayload) {
    await Insight.findOneAndUpdate({ slug: post.slug }, { $set: post }, { upsert: true, returnDocument: 'after' });
  }

  // 11. Seed Global Site Settings (Editable Verified Metrics + AEO FAQs)
  await SiteSetting.findOneAndUpdate(
    { key: 'global' },
    {
      $set: {
        key: 'global',
        siteName: 'RDS Group of Companies',
        defaultTagline: 'Engineering Strength. Building Excellence.',
        heroConfig: {
          eyebrow: 'RDS Group of Companies · Sri Lanka',
          headline: 'ENGINEERING STRENGTH.\nBUILDING EXCELLENCE.',
          subheadline:
            'Integrated engineering, steel construction and interior solutions, delivered with precision and purpose.',
          primaryCtaLabel: 'Explore Projects',
          primaryCtaHref: '/projects',
          secondaryCtaLabel: 'Request a Proposal',
          secondaryCtaHref: '/contact',
        },
        verifiedStats: [
          {
            key: 'projects_delivered',
            label: 'Projects delivered',
            value: 40,
            prefix: '',
            suffix: '+',
            visible: true,
            displayOrder: 1,
          },
          {
            key: 'years_experience',
            label: 'Years of experience',
            value: 30,
            prefix: '',
            suffix: '+',
            visible: true,
            displayOrder: 2,
          },
          {
            key: 'team_members',
            label: 'Team members',
            value: 1500,
            prefix: '',
            suffix: '+',
            visible: true,
            displayOrder: 3,
          },
          {
            key: 'plant_machinery',
            label: 'Plant & machinery (LKR)',
            value: 2350,
            prefix: 'LKR ',
            suffix: ' M',
            visible: true,
            displayOrder: 4,
          },
        ],
        globalContact: {
          registeredOffice: rdsData.company.contact.registeredOffice,
          workshopAddress: rdsData.company.workshop.address,
          phone: rdsData.company.contact.phone,
          phoneE164: rdsData.company.contact.phoneE164,
          email: rdsData.company.contact.email,
          aveloraPhone: aveloraData.brand.contact.phones.join(' / '),
          aveloraEmail: aveloraData.brand.contact.email,
        },
        aeoFaqs: [
          {
            question: 'What services does RDS provide?',
            answer:
              'RDS Group provides six core engineering capabilities through RDS Building Constructors—Pre-Engineered Steel Buildings, Structural Steel Fabrication, Roofing and Wall Cladding, Mezzanine Floors and Staircases, Civil and Turnkey Construction, and Crane, Erection and Logistics—alongside specialized units RDS Roofing, RDS Heavy Solutions, and Avelora Interior Solutions.',
          },
          {
            question: 'Does RDS construct prefabricated steel buildings?',
            answer:
              'Yes. RDS Building Constructors designs, fabricates, and erects prefabricated and pre-engineered steel buildings for warehouses, factories, logistics hubs, multi-storey commercial buildings, hotels, and agricultural facilities across Sri Lanka.',
          },
          {
            question: 'Where is the RDS workshop located?',
            answer:
              'The 14,000 sq.ft RDS steel fabrication workshop is located at No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka. The registered corporate office is at No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka.',
          },
          {
            question: 'What is the RDS project delivery process?',
            answer:
              'RDS executes every project through an 8-stage delivery process: (1) Client consultation & site inspection, (2) Engineering design & estimation, (3) Material procurement, (4) Steel fabrication, (5) Surface preparation & painting, (6) Quality inspection, (7) Transportation & site erection, and (8) Final inspection & handover.',
          },
          {
            question: 'What services does Avelora provide?',
            answer:
              'Avelora Interior Solutions is the dedicated interior design business of RDS Group, offering residential and commercial interior design (homes, offices, hotels, resorts, restaurants, showrooms, hospitals, and auditoriums), space planning, 3D visualization, turnkey implementation, and bespoke custom furniture.',
          },
        ],
        seoDefaults: {
          title: 'RDS Group | Engineering Strength. Building Excellence.',
          description:
            'RDS Group of Companies delivers pre-engineered steel buildings, structural steel fabrication, industrial roofing, heavy erection logistics, and Avelora luxury interior solutions in Sri Lanka.',
          keywords: [
            'RDS Group',
            'RDS Building Constructors',
            'Pre-Engineered Steel Buildings Sri Lanka',
            'Structural Steel Fabrication',
            'Avelora Interior Solutions',
          ],
        },
      },
    },
    { upsert: true, returnDocument: 'after' }
  );

  // 12. Link downloaded verified local project photography & videos into Media + Projects + Hero
  const localMediaRoot = path.join(ROOT_DIR, 'apps/web/public/media/projects');
  try {
    const slugDirs = await fs.readdir(localMediaRoot);
    const mediaByDriveSlug = {};

    for (const slugDir of slugDirs) {
      const fullDir = path.join(localMediaRoot, slugDir);
      const files = (await fs.readdir(fullDir)).sort();
      const images = [];
      const videos = [];

      for (const file of files) {
        const isVideo = /\.(mp4|webm|mov)$/i.test(file);
        const publicId = `rds-group/projects/${slugDir}/${file}`;
        const secureUrl = `/media/projects/${slugDir}/${file}`;
        const doc = await Media.findOneAndUpdate(
          { publicId },
          {
            $set: {
              publicId,
              secureUrl,
              resourceType: isVideo ? 'video' : 'image',
              folder: `rds-group/projects/${slugDir}`,
              originalFilename: file,
              format: path.extname(file).slice(1).toLowerCase(),
              altText: `${slugDir.replace(/-/g, ' ')} — RDS Group verified site ${isVideo ? 'video' : 'photograph'}`,
              tags: [slugDir, 'verified-drive'],
              companyId: rdsMain._id,
              uploadedBy: adminUser._id,
            },
          },
          { upsert: true, returnDocument: 'after' }
        );
        if (isVideo) videos.push(doc._id);
        else images.push(doc._id);
      }

      mediaByDriveSlug[slugDir] = { images, videos };
    }

    const allProjects = await Project.find({ driveProjectSlugs: { $exists: true, $ne: [] } });
    for (const proj of allProjects) {
      const gallery = [];
      const videos = [];
      for (const dSlug of proj.driveProjectSlugs || []) {
        const bucket = mediaByDriveSlug[dSlug];
        if (!bucket) continue;
        gallery.push(...bucket.images);
        videos.push(...bucket.videos);
      }
      if (gallery.length || videos.length) {
        proj.coverMedia = proj.coverMedia || gallery[0] || null;
        proj.gallery = gallery;
        proj.videos = videos;
        await proj.save();
      }
    }

    const heroMediaId = mediaByDriveSlug['b-35-ranna']?.images?.[0] || null;
    if (heroMediaId) {
      await SiteSetting.updateOne(
        { key: 'global', 'heroConfig.heroMedia': null },
        { $set: { 'heroConfig.heroMedia': heroMediaId } }
      );
      await Company.updateOne(
        { slug: BUSINESS_UNIT_SLUGS.RDS_BUILDING_CONSTRUCTORS, heroMedia: null },
        { $set: { heroMedia: heroMediaId } }
      );
    }
  } catch {
    // Skip local media linking if apps/web/public/media/projects is absent
  }

  if (!silent) {
    logger.info('Seed completed successfully with verified RDS Group and Avelora records.');
  }

  return { adminUser, companies: companyBySlug, categories: categoryBySlug };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  connectDatabase()
    .then(() => seedDatabase())
    .then(() => disconnectDatabase())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Seed script failed:', err);
      process.exit(1);
    });
}
