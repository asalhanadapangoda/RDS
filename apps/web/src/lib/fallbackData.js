/**
 * Verified Static Data + Real Google Drive Media Manifest (42 verified site photos + 2 site videos).
 * Grounded 100% in data/rds-company-profile.json, data/avlora-interior-solutions.json,
 * and data/rds-projects-drive.json.
 * Live API data from MongoDB always takes precedence at runtime when available.
 */
import { DRIVE_PROJECT_MEDIA, getMediaForDriveSlugs } from './projectMediaManifest.js';

const img = (slug, idx = 0) => DRIVE_PROJECT_MEDIA[slug]?.images?.[idx] || null;
const vid = (slug, idx = 0) => DRIVE_PROJECT_MEDIA[slug]?.videos?.[idx] || null;

export const FALLBACK_SITE_SETTINGS = {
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
    heroMedia: img('b-35-ranna', 0),
    heroSlides: [
      {
        ...img('b-35-ranna', 0),
        projectLabel: 'DPMC Lanka Storage Complex (B35) · Ranna, Hambantota',
        projectSlug: 'dpmc-lanka-storage-ranna',
      },
      {
        ...img('magna-wealth-nugegoda', 0),
        projectLabel: 'Magna Wealth Commercial Steel Building · Nugegoda / Colombo 05',
        projectSlug: 'magna-wealth-steel-building-nugegoda',
      },
      {
        ...img('amagi-hotel-tangalle', 0),
        projectLabel: 'Amagi Secret Tangalle · Coastal Hospitality Steel Structure',
        projectSlug: 'amagi-hotel-tangalle',
      },
    ].filter((s) => s?.secureUrl),
    heroReelVideo: vid('wattala-hunupitiya', 0),
  },
  verifiedStats: [
    {
      key: 'projects_delivered',
      label: 'Projects delivered',
      value: 40,
      prefix: '',
      suffix: '+',
      visible: true,
    },
    {
      key: 'years_experience',
      label: 'Years of experience',
      value: 30,
      prefix: '',
      suffix: '+',
      visible: true,
    },
    {
      key: 'team_members',
      label: 'Team members',
      value: 1500,
      prefix: '',
      suffix: '+',
      visible: true,
    },
    {
      key: 'plant_machinery',
      label: 'Plant & machinery (LKR)',
      value: 2350,
      prefix: 'LKR ',
      suffix: ' M',
      visible: true,
    },
  ],
  globalContact: {
    registeredOffice: 'No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka',
    workshopAddress: 'No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka',
    phone: '077 2177729',
    phoneE164: '+94772177729',
    email: 'rdsconstructionpvt@gmail.com',
    aveloraPhone: '071 9843413 / 077 2177729',
    aveloraEmail: 'rdsyashodha@gmail.com',
  },
  aeoFaqs: [
    {
      question: 'What services does RDS provide?',
      answer:
        'RDS Group delivers six core engineering capabilities through RDS Building Constructors—Pre-Engineered Steel Buildings, Structural Steel Fabrication, Roofing and Wall Cladding, Mezzanine Floors and Staircases, Civil and Turnkey Construction, and Crane, Erection and Logistics—alongside RDS Roofing, RDS Heavy Solutions, and Avelora Interior Solutions.',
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
        'RDS follows an 8-stage project delivery process: (1) Client consultation & site inspection, (2) Engineering design & estimation, (3) Material procurement, (4) Steel fabrication, (5) Surface preparation & painting, (6) Quality inspection, (7) Transportation & site erection, and (8) Final inspection & handover.',
    },
    {
      question: 'What services does Avelora provide?',
      answer:
        'Avelora Interior Solutions is RDS Group’s dedicated interior design studio specializing in residential, office, hotel, resort, restaurant, showroom, hospital, and auditorium interiors, 3D visualizations, turnkey implementation, and bespoke custom furniture.',
    },
  ],
};

export const FALLBACK_PARTNERS = [
  { name: 'John Keells Logistics', role: 'Client' },
  { name: 'DPMC Lanka', role: 'Client' },
  { name: 'RG Brothers', role: 'Client' },
  { name: 'Magna Wealth', role: 'Client' },
  { name: 'Amagi Secret Tangalle', role: 'Client' },
  { name: 'United Lanka Dairies', role: 'Client' },
  { name: 'CLEF Consultants', role: 'Consultant' },
  { name: 'Synergo Consultants', role: 'Consultant' },
  { name: 'Thilaka Engineering', role: 'Consultant' },
  { name: 'Hatton National Bank', role: 'Banking Partner' },
  { name: 'Sampath Bank', role: 'Banking Partner' },
];

export const FALLBACK_COMPANIES = [
  {
    _id: 'cmp-rds-bc',
    name: 'RDS Building Constructors',
    legalName: 'RDS Building Constructors',
    slug: 'rds-building-constructors',
    tagline: 'Engineering Strength. Building Excellence.',
    themeKey: 'rds-corporate',
    heroMedia: img('wattala-hunupitiya', 0),
    shortDescription:
      'Customised structural steel, pre-engineered steel buildings, civil construction, roofing, and turnkey execution in Sri Lanka.',
    overview:
      'RDS Building Constructors provides customised structural steel, pre-engineered building, civil construction, roofing and cladding solutions in Sri Lanka. From concept and design through fabrication, erection and handover, we focus on quality, cost efficiency and dependable project execution.',
    vision:
      'To become a trusted leader in innovative steel building and engineering solutions in Sri Lanka.',
    mission:
      'To deliver high-quality, cost-effective construction solutions through professional engineering, efficient fabrication and responsible project management.',
    coreValues: [
      'Quality excellence',
      'Integrity',
      'Safety',
      'Innovation',
      'Timely delivery',
      'Customer satisfaction',
    ],
    contact: {
      address: 'No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka',
      phones: ['077 2177729'],
      email: 'rdsconstructionpvt@gmail.com',
    },
    registration: {
      bankingPartners: ['Hatton National Bank', 'Sampath Bank'],
    },
  },
  {
    _id: 'cmp-rds-roofing',
    name: 'RDS Roofing',
    legalName: 'RDS Roofing — Division of RDS Group',
    slug: 'rds-roofing',
    tagline: 'Precision Roofing, Wall Cladding & Building Envelope Systems',
    themeKey: 'rds-corporate',
    heroMedia: {
      _id: 'rds-roofing-hero',
      secureUrl: '/media/heroes/pillar-roofing.jpg',
      resourceType: 'image',
      altText: 'RDS Roofing — colour-coated zinc-aluminium standing-seam roofing and architectural wall cladding',
    },
    shortDescription:
      'Colour-coated zinc aluminium sheets, insulated roofing & wall panels, purlins, gutters, downpipes, ridge capping, and flashings.',
    overview:
      'RDS Roofing delivers weather-engineered industrial and commercial building envelopes using colour-coated zinc aluminium sheets, insulated thermal panels, and precision-formed rainwater accessories.',
    contact: {
      address: 'No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka',
      phones: ['077 2177729'],
      email: 'rdsconstructionpvt@gmail.com',
    },
  },
  {
    _id: 'cmp-rds-heavy',
    name: 'RDS Heavy Solutions',
    legalName: 'RDS Heavy Solutions — Division of RDS Group',
    slug: 'rds-heavy-solutions',
    tagline: 'Heavy Machinery, Lifting, Transport & Structural Erection Logistics',
    themeKey: 'rds-corporate',
    heroMedia: {
      _id: 'rds-heavy-solutions-hero',
      secureUrl: '/media/heroes/rds-heavy-solutions.jpg',
      resourceType: 'image',
      altText: 'RDS Heavy Solutions — mobile hydraulic crane hoisting a structural steel girder on site',
    },
    shortDescription:
      'Heavy lifting equipment, specialized transport vehicles, chain blocks, and on-site structural steel erection teams.',
    overview:
      'RDS Heavy Solutions executes complex structural hoisting, workshop-to-site logistics, and multi-storey steel erection backed by formal lifting plans and site risk assessments.',
    contact: {
      address: 'No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka',
      phones: ['077 2177729'],
      email: 'rdsconstructionpvt@gmail.com',
    },
  },
  {
    _id: 'cmp-avelora',
    name: 'Avelora Interior Solutions',
    legalName: 'Avelora Interior Solutions — RDS Group',
    alternateNames: ['Avlora Interior Solutions'],
    slug: 'avelora',
    tagline: 'Premium, Affordable, & Hassle-Free Interior Design',
    themeKey: 'avelora-luxury',
    heroMedia: {
      _id: 'avelora-interior-hero',
      secureUrl: '/media/heroes/avelora-interior.jpg',
      resourceType: 'image',
      altText: 'Avelora Interior Solutions — modern luxury walnut and travertine living and dining space',
    },
    shortDescription:
      'Residential and commercial interior architecture, space planning, 3D visualization, turnkey implementation, and bespoke custom furniture.',
    overview:
      'At Avelora Interior Solutions, we believe exceptional interior design should be accessible, affordable, and effortless. Specializing in both residential and commercial interiors, our team unites creative vision, expert craftsmanship, and innovative technology to transform spaces into timeless environments.',
    philosophy:
      'We believe in designing more than just spaces — we craft experiences that blend aesthetics, functionality, and comfort to elevate everyday living.',
    approach:
      'We combine your vision with our expertise to create tailored, functional, and beautiful spaces. From understanding your needs to seamless execution, we ensure transparency, quality, and timely delivery at every step.',
    coreValues: ['Focused', 'Competent', 'Inspired'],
    highlights: [
      'Free Consultation',
      'Quick Deals',
      'Affordable Pricing',
      'Hassle-Free Service',
      '24/7 Support',
      'Satisfaction Guaranteed',
    ],
    contact: {
      address: '10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka',
      phones: ['071 9843413', '077 2177729'],
      email: 'rdsyashodha@gmail.com',
    },
    metadata: {
      designStatement:
        'Our opportunity as designers is not to shy away from complexity, but to embrace it, understand it, and transform it into simplicity. Because the true art of design lies in making the complicated feel effortless.',
      whyChooseUs: [
        {
          number: 1,
          title: 'Reliable Sourcing',
          description:
            'Our purchase team liaises directly with quality material vendors to plan, track, and deliver top-grade interior finishes and accessories.',
        },
        {
          number: 2,
          title: 'Project Management',
          description:
            'Architects and designers work together in-house so planning, coordination, and execution stay strictly faithful to the approved design concept.',
        },
        {
          number: 3,
          title: 'Single Point of Contact',
          description:
            'No need to coordinate separately with designers, decorators, architects, and vendors — Avelora manages every discipline under one roof.',
        },
        {
          number: 4,
          title: 'Customized Solutions',
          description:
            'Every project is tailored to your lifestyle or brand, completed on schedule and within agreed budget with durable, timeless craftsmanship.',
        },
      ],
      designStyles: [
        {
          slug: 'luxury-residence',
          name: 'Luxury Residence Interior Design',
          coverMedia: {
            secureUrl: '/media/avelora/style-luxury-residence.jpg',
            altText: 'Luxury Residence Interior Design — modern tropical-luxury master suite with walnut slatted wall and travertine accents',
          },
          description:
            'Sophisticated modern residences featuring spacious bedrooms, refined layouts, curated materials, and effortless contemporary luxury.',
        },
        {
          slug: 'modern-classic',
          name: 'Modern Classic Interior Design',
          coverMedia: {
            secureUrl: '/media/avelora/style-modern-classic.jpg',
            altText: 'Modern Classic Interior Design — serene ivory paneled living room with boucle seating and brass chandelier',
          },
          description:
            'Timeless architectural balance pairing refined detailing, warm finishes, and serene spatial harmony.',
        },
        {
          slug: 'modern-and-elegant',
          name: 'Modern & Elegant Interior Design',
          coverMedia: {
            secureUrl: '/media/avelora/style-modern-and-elegant.jpg',
            altText: 'Modern & Elegant Interior Design — boutique hospitality lounge and walnut dining suite with marble and brass partition',
          },
          description:
            'Thoughtfully composed living and hospitality environments where understated elegance meets everyday functionality.',
        },
        {
          slug: 'modern-contemporary',
          name: 'Modern Contemporary Interior Design',
          coverMedia: {
            secureUrl: '/media/avelora/style-modern-contemporary.jpg',
            altText: 'Modern Contemporary Interior Design — sunlit open-plan living and kitchen with floating timber staircase and travertine island',
          },
          description:
            'Clean architectural lines designed to maximize natural light, spatial flow, and tactile warmth.',
        },
        {
          slug: 'modern-minimalist',
          name: 'Modern Minimalist Interior Design',
          coverMedia: {
            secureUrl: '/media/avelora/style-modern-minimalist.jpg',
            altText: 'Modern Minimalist Interior Design — calm limewash and natural oak living sanctuary with soft diffused daylight',
          },
          description:
            'Calm, uncluttered interiors celebrating natural wood textures, neutral palettes, and purposeful proportion.',
        },
      ],
      serviceCatalog: {
        projectAnalysis: [
          'Design Concept',
          'Design Development',
          '3D Visuals',
          'Design Implementation',
          'Schedule Design Work',
        ],
        interiorDesign: [
          'Home Design',
          'Office Design',
          'Restaurant Design',
          'Hotel Design',
          'Resort Design',
          'Hospital Design',
          'Showroom Design',
          'Auditorium Design',
        ],
        customFurniture: [
          'Custom Sofa',
          'Custom Bed',
          'Custom Chair',
          'Custom Kitchen',
          'Custom Cabinet',
          'Custom Table',
          'Custom Reception',
          'Custom Door',
          'Custom Workstation',
        ],
      },
    },
  },
];

export const FALLBACK_PILLARS = [
  {
    _id: 'svc-1',
    pillarNumber: 1,
    slug: 'pre-engineered-steel-buildings',
    title: 'Pre-Engineered Steel Buildings',
    category: 'Core Engineering Pillar',
    coverMedia: img('wattala-hunupitiya', 0),
    summary:
      'Custom-engineered clear-span and multi-bay steel buildings for factories, warehouses, logistics centres, and commercial complexes.',
    applications: 'Factories, warehouses, logistics facilities, and commercial buildings.',
    scope:
      'Structural framing, roof and wall systems, workshop fabrication, surface protection, and on-site steel erection.',
    deliverables: [
      'Structural design coordination & shop drawings',
      'Quantity take-offs & material schedules',
      'Primary and secondary steel frame fabrication',
      'Roofing, wall cladding & accessories installation',
      'Complete on-site steel erection & handover',
    ],
  },
  {
    _id: 'svc-2',
    pillarNumber: 2,
    slug: 'structural-steel-fabrication',
    title: 'Structural Steel Fabrication',
    category: 'Core Engineering Pillar',
    coverMedia: {
      _id: 'pillar-fabrication-cover',
      secureUrl: '/media/heroes/pillar-fabrication.jpg',
      resourceType: 'image',
      altText: 'RDS Structural Steel Fabrication — in-house MIG welding of heavy steel I-beam girders and gusset plates',
    },
    summary:
      'Precision in-house fabrication of columns, rafters, trusses, beams, industrial platforms, and multi-storey steel structures.',
    applications: 'Multi-storey commercial frames, hotel superstructures, industrial plants, and bespoke assemblies.',
    scope: 'Columns, rafters, trusses, beams, platforms, and multi-storey steel structures.',
    deliverables: [
      'Precision cutting, drilling, and hydraulic punching',
      'MIG and arc structural welding inside our 14,000 sq.ft workshop',
      'Surface preparation and anti-corrosive painting',
      'Pre-dispatch dimensional and weld quality inspection',
    ],
  },
  {
    _id: 'svc-3',
    pillarNumber: 3,
    slug: 'roofing-and-wall-cladding',
    title: 'Roofing and Wall Cladding',
    category: 'Core Engineering Pillar',
    coverMedia: {
      _id: 'pillar-roofing-cover',
      secureUrl: '/media/heroes/pillar-roofing.jpg',
      resourceType: 'image',
      altText: 'RDS Roofing & Wall Cladding — colour-coated zinc-aluminium roofing and architectural cladding panels',
    },
    summary:
      'Weatherproof zinc-aluminium roofing sheets, insulated panels, purlins, gutters, downpipes, ridge capping, and architectural flashings.',
    materials: 'Colour-coated zinc aluminium sheets, insulated roofing and wall panels.',
    accessories: 'Purlins, gutters, downpipes, ridge capping, flashings, and related accessories.',
    scope: 'Supply, detailing, thermal insulation integration, and watertight installation.',
    deliverables: [
      'Colour-coated zinc aluminium sheets',
      'Insulated thermal roof & wall panel systems',
      'Custom gutters, downpipes, ridge capping & flashings',
    ],
  },
  {
    _id: 'svc-4',
    pillarNumber: 4,
    slug: 'mezzanine-floors-and-staircases',
    title: 'Mezzanine Floors and Staircases',
    category: 'Core Engineering Pillar',
    coverMedia: {
      _id: 'pillar-mezzanine-cover',
      secureUrl: '/media/heroes/pillar-mezzanine.jpg',
      resourceType: 'image',
      altText: 'RDS Mezzanine Floors and Staircases — structural steel mezzanine deck, checkered steel treads, and industrial safety balustrade',
    },
    summary:
      'Space-maximizing structural steel mezzanine decks, industrial access platforms, and engineered steel staircases.',
    scope: 'Custom structural steel mezzanine floors, industrial platforms, handrails, and staircases.',
    deliverables: [
      'Load-calculated structural steel deck framing',
      'Custom steel staircases, landings & balustrades',
      'Integration with new or existing warehouse structures',
    ],
  },
  {
    _id: 'svc-5',
    pillarNumber: 5,
    slug: 'civil-and-turnkey-construction',
    title: 'Civil and Turnkey Construction',
    category: 'Core Engineering Pillar',
    coverMedia: img('b-35-ranna', 1),
    summary:
      'Integrated earthworks, reinforced concrete foundations, industrial floor slabs, masonry, and turnkey building execution.',
    scope: 'Earthworks, reinforced concrete foundations, floor slabs, masonry, and associated building works.',
    deliverables: [
      'Site preparation and earthworks',
      'Reinforced concrete foundations & anchor-bolt setting',
      'Industrial concrete floor slabs & masonry works',
      'Single-point turnkey construction management',
    ],
  },
  {
    _id: 'svc-6',
    pillarNumber: 6,
    slug: 'crane-erection-and-logistics',
    title: 'Crane, Erection and Logistics',
    category: 'Core Engineering Pillar',
    coverMedia: {
      _id: 'pillar-crane-cover',
      secureUrl: '/media/heroes/rds-heavy-solutions.jpg',
      resourceType: 'image',
      altText: 'RDS Crane, Erection & Logistics — heavy hydraulic crane hoisting structural steel girder',
    },
    summary:
      'Dedicated heavy lifting equipment, steel transport logistics, chain blocks, and safe on-site structural erection.',
    scope: 'Heavy lifting equipment, transport vehicles, chain blocks, and on-site steel erection services.',
    deliverables: [
      'Engineered lifting plans & site risk assessments',
      'Workshop-to-site heavy steel transportation',
      'Precision crane hoisting, alignment & structural bolting',
    ],
  },
  {
    pillarNumber: 7,
    slug: 'avelora-interior-solutions',
    customRoute: '/businesses/avelora',
    title: 'Avelora Interior Solutions',
    category: 'Interior Architecture & Furniture Pillar',
    coverMedia: {
      _id: 'avelora-interior-pillar',
      secureUrl: '/media/heroes/avelora-interior.jpg',
      resourceType: 'image',
      altText: 'Avelora Interior Solutions — modern luxury interior architecture and bespoke walnut furniture',
    },
    summary:
      'Residential and commercial interior architecture, space planning, 3D visualization, turnkey implementation, and bespoke custom furniture.',
    scope:
      'End-to-end residential, office, hospitality, and restaurant interior design, kitchen design, 3D visualization, and custom furniture crafting.',
    deliverables: [
      'Residential, commercial & hospitality interiors',
      'Space planning, 3D visualizations & turnkey execution',
      'Bespoke kitchens & custom-built furniture',
    ],
  },
];

export const FALLBACK_STAGES = [
  {
    stageNumber: 1,
    slug: 'client-consultation-and-site-inspection',
    title: 'Client Consultation and Site Inspection',
    summary: 'Understanding operational requirements, site geometry, access constraints, and schedule targets.',
    mediaId: img('laksala', 0),
    deliverables: ['Site measurement brief', 'Span & clearance requirements', 'Preliminary project roadmap'],
    qualityCheckpoints: ['Site access & crane positioning assessment'],
  },
  {
    stageNumber: 2,
    slug: 'engineering-design-and-estimation',
    title: 'Engineering Design and Estimation',
    summary: 'Structural design coordination, detailed fabrication shop drawings, quantity take-offs, and estimation.',
    mediaId: img('magna-wealth-nugegoda', 1),
    deliverables: ['General arrangement & shop drawings', 'Material schedules & BOQ', 'Approved engineering proposal'],
    qualityCheckpoints: ['Consultant drawing approval sign-off'],
  },
  {
    stageNumber: 3,
    slug: 'material-procurement',
    title: 'Material Procurement',
    summary: 'Sourcing verified structural steel sections, plates, high-strength fasteners, and cladding materials.',
    mediaId: img('b-02-ranna', 0),
    deliverables: ['Material batch verification', 'Fabrication production schedule'],
    qualityCheckpoints: ['Incoming steel section & sheet verification'],
  },
  {
    stageNumber: 4,
    slug: 'steel-fabrication',
    title: 'Steel Fabrication',
    summary: 'Precision cutting, drilling, hydraulic punching, fitting, and MIG/arc welding at our 14,000 sq.ft Thalagala workshop.',
    mediaId: img('magna-wealth-nugegoda', 0),
    deliverables: ['Primary & secondary fabricated assemblies', 'Workshop fit-up checks'],
    qualityCheckpoints: ['Dimensional tolerance & weld inspection'],
  },
  {
    stageNumber: 5,
    slug: 'surface-preparation-and-painting',
    title: 'Surface Preparation and Painting',
    summary: 'Grinding, surface cleaning, anti-corrosive priming, and specified industrial top-coat application.',
    mediaId: img('amagi-hotel-tangalle', 1),
    deliverables: ['Coated, tagged steel members staged for dispatch'],
    qualityCheckpoints: ['Surface cleanliness & coating thickness checks'],
  },
  {
    stageNumber: 6,
    slug: 'quality-inspection',
    title: 'Quality Inspection',
    summary: 'Pre-dispatch engineering inspection of dimensions, welds, bolt-hole alignment, and finishes.',
    mediaId: img('b-34-ranna', 0),
    deliverables: ['Pre-dispatch QA sign-off', 'Sequenced site loading manifest'],
    qualityCheckpoints: ['Mandatory workshop QA release gate'],
  },
  {
    stageNumber: 7,
    slug: 'transportation-and-site-erection',
    title: 'Transportation and Site Erection',
    summary: 'Coordinated delivery, crane lifting, structural alignment, bolting, and roof/wall cladding installation.',
    mediaId: img('colombo-hotel-project', 0),
    deliverables: ['Erected structural frame', 'Completed roofing & cladding envelope'],
    qualityCheckpoints: ['Plumbness, bolt tension & lifting safety verification'],
  },
  {
    stageNumber: 8,
    slug: 'final-inspection-and-handover',
    title: 'Final Inspection and Handover',
    summary: 'Joint client-consultant inspection, snag clearance, and formal project handover.',
    mediaId: img('b-35-ranna', 0),
    deliverables: ['Joint inspection clearance', 'Completed building handover'],
    qualityCheckpoints: ['Client & consultant handover acceptance'],
  },
];

function attachProjectMedia(project, driveSlugs = [], beforeAfterPairs = []) {
  const { coverMedia, gallery, videos } = getMediaForDriveSlugs(driveSlugs);
  return {
    ...project,
    coverMedia,
    gallery,
    videos,
    beforeAfterPairs,
  };
}

export const FALLBACK_PROJECTS = [
  attachProjectMedia(
    {
      _id: 'proj-1',
      title: 'RG Brothers Warehouse Complex — Hunupitiya',
      slug: 'rg-brothers-warehouse-hunupitiya',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Warehousing', slug: 'warehousing' },
        { name: 'Industrial', slug: 'industrial' },
      ],
      clientName: 'RG Brothers',
      location: 'Hunupitiya, Wattala',
      country: 'Sri Lanka',
      buildingAreaSqFt: 35000,
      areaDisplay: '35,000 sq.ft',
      projectState: 'completed',
      projectDate: 'Completed (8 Months)',
      consultant: 'Mr. D.T. Rajasekaran',
      overview:
        'A 35,000 sq.ft pre-engineered industrial warehouse complex fabricated and erected in Hunupitiya, Wattala for RG Brothers, delivering clear-span storage efficiency and complete roof/wall envelope protection.',
      scope: [
        'Pre-engineered structural steel framing fabrication & erection',
        'Roofing, wall cladding, gutters & rainwater accessories',
        'Heavy crane lifting & site erection logistics',
      ],
      engineeringDetails: {
        structuralSystem: 'Pre-Engineered Structural Steel Frame',
        cladding: 'Colour-coated zinc aluminium roofing & wall cladding',
      },
      featured: true,
    },
    ['wattala-hunupitiya'],
    img('wattala-hunupitiya', 1) && img('wattala-hunupitiya', 0)
      ? [
          {
            label: 'Wattala Hunupitiya — Structural Framing vs. Completed 35,000 sq.ft Interior Hall',
            beforeMedia: img('wattala-hunupitiya', 2),
            afterMedia: img('wattala-hunupitiya', 0),
          },
        ]
      : []
  ),
  attachProjectMedia(
    {
      _id: 'proj-2',
      title: 'DPMC Lanka Ltd — B 35 Crate & Vehicle Storage Building',
      slug: 'dpmc-lanka-storage-ranna',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Warehousing', slug: 'warehousing' },
        { name: 'Industrial', slug: 'industrial' },
      ],
      clientName: 'David Pieris Motor Company (Lanka) Ltd',
      location: 'Ranna, Hambantota',
      country: 'Sri Lanka',
      buildingAreaSqFt: 44500,
      areaDisplay: '44,500 sq.ft (Complex)',
      projectState: 'completed',
      projectDate: 'Completed (6 Months)',
      consultant: 'Mr. L.S. Perera',
      overview:
        'Flagship Block B 35 crate and vehicle storage steel building within the 44,500 sq.ft Ranna complex in Hambantota for David Pieris Motor Company (Lanka) Ltd.',
      scope: [
        'Primary portal-frame structural steel fabrication for Block B 35',
        'Regional transport logistics & on-site erection in Hambantota',
        'Complete industrial roofing and ventilated wall cladding envelope',
      ],
      engineeringDetails: {
        structuralSystem: 'Pre-Engineered Wide-Span Steel Storage Building (Block B 35)',
        cladding: 'Industrial zinc-aluminium roofing & ventilated wall cladding',
      },
      featured: true,
    },
    ['b-35-ranna'],
    img('b-34-ranna', 0) && img('b-35-ranna', 0)
      ? [
          {
            label: 'Ranna Storage Complex — Phase Comparison (B34 & B35 Completed Span)',
            beforeMedia: img('b-34-ranna', 0),
            afterMedia: img('b-35-ranna', 0),
          },
        ]
      : []
  ),
  attachProjectMedia(
    {
      _id: 'proj-12',
      title: 'DPMC Lanka Ltd — B 34 Storage Building',
      slug: 'dpmc-lanka-b34-ranna',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Warehousing', slug: 'warehousing' },
        { name: 'Industrial', slug: 'industrial' },
      ],
      clientName: 'David Pieris Motor Company (Lanka) Ltd',
      location: 'Ranna, Hambantota',
      country: 'Sri Lanka',
      areaDisplay: 'Ranna Block B 34',
      projectState: 'completed',
      projectDate: 'Completed (6 Months)',
      consultant: 'Mr. L.S. Perera',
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
      featured: false,
    },
    ['b-34-ranna']
  ),
  attachProjectMedia(
    {
      _id: 'proj-13',
      title: 'DPMC Lanka Ltd — B 02 Storage Building',
      slug: 'dpmc-lanka-b02-ranna',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Warehousing', slug: 'warehousing' },
        { name: 'Industrial', slug: 'industrial' },
      ],
      clientName: 'David Pieris Motor Company (Lanka) Ltd',
      location: 'Ranna, Hambantota',
      country: 'Sri Lanka',
      areaDisplay: 'Ranna Block B 02',
      projectState: 'completed',
      projectDate: 'Completed (4 Months)',
      consultant: 'Mr. L.S. Perera',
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
      featured: false,
    },
    ['b-02-ranna']
  ),
  attachProjectMedia(
    {
      _id: 'proj-3',
      title: 'John Keells Logistics — Prefabricated Steel Building',
      slug: 'john-keells-logistics-seeduwa',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Warehousing', slug: 'warehousing' },
        { name: 'Industrial', slug: 'industrial' },
      ],
      clientName: 'John Keells Logistics',
      location: 'Seeduwa',
      country: 'Sri Lanka',
      buildingAreaSqFt: 15000,
      areaDisplay: '15,000 sq.ft',
      projectState: 'completed',
      projectDate: 'Completed',
      overview:
        'A 15,000 sq.ft prefabricated steel logistics facility engineered and erected in Seeduwa for John Keells Logistics.',
      scope: ['Prefabricated steel framing', 'Protective coating & on-site erection'],
      featured: false,
    },
    []
  ),
  attachProjectMedia(
    {
      _id: 'proj-4',
      title: 'Colombo Hotel Project — 4-Storey Steel Superstructure',
      slug: 'colombo-hotel-project-colombo-01',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Hospitality', slug: 'hospitality' },
        { name: 'Commercial', slug: 'commercial' },
      ],
      clientName: 'Mr. Rohan Paulas',
      location: 'Fort, Colombo 01',
      country: 'Sri Lanka',
      storeys: 4,
      areaDisplay: '4-Storey Steel Building',
      projectState: 'ongoing',
      projectDate: '2025 – 2026 (Ongoing)',
      consultant: 'CLEF Consultants (Pvt) Ltd',
      overview:
        'Prefabricated four-storey structural steel boutique hotel building in Colombo 01 engineered for dense urban erection with precision hoisting.',
      scope: ['4-storey structural steel frame', 'Urban crane lifting & structural coordination'],
      engineeringDetails: {
        structuralSystem: '4-Storey Multi-Level Structural Steel Frame',
      },
      featured: true,
    },
    ['colombo-hotel-project']
  ),
  attachProjectMedia(
    {
      _id: 'proj-5',
      title: 'Magna Wealth Commercial Steel Building',
      slug: 'magna-wealth-steel-building-nugegoda',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [{ name: 'Commercial', slug: 'commercial' }],
      clientName: 'Magna Wealth (Pvt) Ltd',
      location: 'Nugegoda, Colombo 05',
      country: 'Sri Lanka',
      storeys: 4,
      areaDisplay: '4-Storey Steel Superstructure',
      projectState: 'ongoing',
      projectDate: '2026 (Ongoing)',
      consultant: 'Mr. Wasantha',
      overview:
        'Prefabricated four-storey commercial steel superstructure engineered for rapid vertical construction in Colombo 05 / Nugegoda.',
      scope: ['4-storey steel superstructure fabrication', 'Multi-level erection & bolting'],
      engineeringDetails: {
        structuralSystem: '4-Storey Commercial Structural Steel Superstructure',
      },
      featured: true,
    },
    ['magna-wealth-nugegoda']
  ),
  attachProjectMedia(
    {
      _id: 'proj-6',
      title: 'Amagi Secret Tangalle — Hospitality Steel Structures',
      slug: 'amagi-hotel-tangalle',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [{ name: 'Hospitality', slug: 'hospitality' }],
      clientName: 'Amagi Secret Tangalle (Pvt) Ltd',
      location: 'Tangalle',
      country: 'Sri Lanka',
      areaDisplay: 'Boutique Hospitality Complex',
      projectState: 'ongoing',
      projectDate: '2026 (Ongoing)',
      consultant: 'Synergo Consultants (Pvt) Ltd',
      overview:
        'Steel building fabrication and coastal-grade structural erection for boutique hospitality villas in Tangalle.',
      scope: ['Hospitality steel fabrication', 'Anti-corrosive coating & site erection'],
      engineeringDetails: {
        structuralSystem: 'Architectural Coastal Structural Steel Roof & Frame',
      },
      featured: true,
    },
    ['amagi-hotel-tangalle']
  ),
  attachProjectMedia(
    {
      _id: 'proj-7',
      title: 'United Lanka Dairies — Modern Dairy Farm Facilities',
      slug: 'united-lanka-dairies-pattipola',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Dairy and Agricultural', slug: 'dairy-and-agricultural' },
        { name: 'Industrial', slug: 'industrial' },
      ],
      clientName: 'United Lanka Dairies',
      location: 'Pattipola',
      country: 'Sri Lanka',
      areaDisplay: 'Agricultural Steel Facility',
      projectState: 'completed',
      projectDate: 'Completed',
      overview:
        'Prefabricated structural steel buildings engineered for modern highland dairy farm operations in Pattipola.',
      scope: ['Highland agricultural steel framing', 'Cladding & site erection'],
      featured: true,
    },
    ['pattipola']
  ),
  attachProjectMedia(
    {
      _id: 'proj-8',
      title: 'Uma Oya Control Building',
      slug: 'uma-oya-control-building',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [{ name: 'Infrastructure', slug: 'infrastructure' }],
      clientName: 'Uma Oya Project',
      location: 'Uma Oya',
      country: 'Sri Lanka',
      areaDisplay: 'Infrastructure Control Facility',
      projectState: 'completed',
      projectDate: 'Completed',
      overview: 'Prefabricated structural steel control building for critical infrastructure operations at Uma Oya.',
      scope: ['Structural steel fabrication', 'Protective coating & erection'],
      featured: false,
    },
    []
  ),
  attachProjectMedia(
    {
      _id: 'proj-9',
      title: 'RG Brothers Food Storage Facility — Elakanda',
      slug: 'rg-brothers-food-storage-elakanda',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Warehousing', slug: 'warehousing' },
        { name: 'Manufacturing', slug: 'manufacturing' },
      ],
      clientName: 'RG Brothers',
      location: 'Elakanda, Wattala',
      country: 'Sri Lanka',
      areaDisplay: 'Food-Grade Steel Storage Facility',
      projectState: 'completed',
      projectDate: 'Completed (3 Months)',
      consultant: 'Mr. Kiribaran',
      overview:
        'Fast-track prefabricated steel building for food storage purposes in Elakanda, Wattala delivered within 3 months.',
      scope: ['Accelerated steel fabrication & erection', 'Enclosed roof & wall cladding'],
      featured: false,
    },
    ['elakanda-warehouse']
  ),
  attachProjectMedia(
    {
      _id: 'proj-10',
      title: 'Ella Laksala Building',
      slug: 'ella-laksala-building',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [{ name: 'Commercial', slug: 'commercial' }],
      clientName: 'Thilaka Engineering',
      location: 'Ella',
      country: 'Sri Lanka',
      areaDisplay: 'Commercial Steel Structure',
      projectState: 'completed',
      projectDate: 'Completed (5 Months)',
      consultant: 'Thilaka Engineering (Pvt) Ltd',
      overview:
        'Structural steel commercial building executed in Ella for Thilaka Engineering, navigating hillside logistics and architectural roofline detailing.',
      scope: ['Structural steel fabrication & hillside erection', 'Roofing and envelope cladding'],
      featured: false,
    },
    ['laksala']
  ),
  attachProjectMedia(
    {
      _id: 'proj-11',
      title: 'Elakanda Industrial Warehouse — Phase 02',
      slug: 'elakanda-warehouse-srimal',
      companyId: { name: 'RDS Building Constructors', slug: 'rds-building-constructors' },
      categoryIds: [
        { name: 'Warehousing', slug: 'warehousing' },
        { name: 'Industrial', slug: 'industrial' },
      ],
      clientName: 'Mr. Srimal',
      location: 'Elakanda, Wattala',
      country: 'Sri Lanka',
      areaDisplay: 'Industrial Warehouse',
      projectState: 'completed',
      projectDate: 'Completed (6 Months)',
      consultant: 'Mr. Thilina Karunachandra',
      overview:
        'Structural steel warehouse building fabricated and erected in Elakanda, Wattala under consultant supervision of Mr. Thilina Karunachandra.',
      scope: ['Steel frame fabrication, painting, transport, and site erection'],
      featured: false,
    },
    ['elakanda-warehouse-02']
  ),
];

export const FALLBACK_FACILITIES = [
  {
    _id: 'fac-workshop',
    name: 'Thalagala Steel Fabrication Workshop',
    slug: 'thalagala-fabrication-workshop',
    type: 'workshop',
    address: 'No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka',
    areaSqFt: 14000,
    gallery: [
      {
        _id: 'workshop-enhanced-hero',
        secureUrl: '/media/heroes/workshop-enhanced.jpg',
        resourceType: 'image',
        altText: 'RDS 14,000 sq.ft Thalagala Steel Fabrication Workshop — enhanced structural steel frame',
      },
      img('b-34-ranna', 1),
    ].filter(Boolean),
    summary:
      'Dedicated 14,000 sq.ft in-house structural steel fabrication facility executing cutting, drilling, welding, grinding, surface preparation, and painting.',
    processes: [
      { order: 1, title: 'Cutting', description: 'Precision plate and structural section cutting to approved shop drawings.' },
      { order: 2, title: 'Drilling', description: 'Accurate bolt-hole layout via magnetic drills and hydraulic punching.' },
      { order: 3, title: 'Welding', description: 'Controlled workshop MIG and arc structural welding.' },
      { order: 4, title: 'Grinding', description: 'Weld dressing and edge conditioning for structural finish.' },
      { order: 5, title: 'Surface Preparation', description: 'Thorough cleaning and steel preparation prior to priming.' },
      { order: 6, title: 'Painting & Inspection', description: 'Protective primer & finish coating followed by QA checks.' },
    ],
    equipmentList: [
      { name: 'Welding plants', category: 'workshop' },
      { name: 'MIG welding', category: 'workshop' },
      { name: 'Gas cutters', category: 'workshop' },
      { name: 'Grinders', category: 'workshop' },
      { name: 'Magnetic drills', category: 'workshop' },
      { name: 'Hydraulic punching equipment', category: 'workshop' },
    ],
  },
  {
    _id: 'fac-site',
    name: 'Site Erection & Heavy Lifting Fleet',
    slug: 'site-erection-and-heavy-equipment',
    type: 'equipment',
    address: 'No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka',
    gallery: [img('colombo-hotel-project', 0)].filter(Boolean),
    summary: 'In-house lifting equipment, steel transport vehicles, chain blocks, and on-site erection tools.',
    equipmentList: [
      { name: 'Lifting equipment', category: 'site' },
      { name: 'Transport vehicles', category: 'transport' },
      { name: 'Chain blocks', category: 'site' },
      { name: 'Erection tools', category: 'site' },
    ],
  },
];

export const FALLBACK_TEAM = [
  {
    _id: 'team-md',
    name: 'Mr. Dimantha Chanu Ruwan',
    role: 'Managing Director',
    department: 'Executive Leadership',
    isLeadership: true,
    bio: 'Leading RDS Group of Companies across structural steel engineering, pre-engineered building systems, heavy erection logistics, and Avelora interior solutions.',
    messageQuote:
      "We believe that every successful building begins with a clear understanding of our client's needs. Our aim is to provide reliable engineering and construction services through technical expertise, teamwork and attention to quality.",
  },
];

export const FALLBACK_INSIGHTS = [
  {
    _id: 'ins-1',
    title: 'How Pre-Engineered Steel Buildings Accelerate Warehouse & Factory Delivery in Sri Lanka',
    slug: 'pre-engineered-steel-buildings-warehouse-delivery-sri-lanka',
    category: 'Structural Engineering',
    coverMedia: img('wattala-hunupitiya', 0),
    excerpt:
      'Why parallel workshop fabrication and civil foundation execution makes pre-engineered steel framing the benchmark for modern logistics and industrial facilities.',
    content:
      "Pre-engineered steel buildings (PEBs) allow structural columns, tapered rafters, purlins, and connection plates to be fabricated inside a controlled workshop while site earthworks and reinforced concrete foundations progress concurrently.\n\nAt RDS Building Constructors' 14,000 sq.ft Thalagala workshop, every member undergoes dimensional verification, welding checks, surface preparation, and anti-corrosive priming before reaching the job site.",
    authorName: 'RDS Engineering Team',
    readingTimeMinutes: 4,
    publishedAt: '2026-10-15T00:00:00Z',
    tags: ['PEB', 'Steel Buildings', 'Warehousing', 'Sri Lanka'],
  },
  {
    _id: 'ins-2',
    title: 'Inside the 8-Stage Structural Steel Fabrication and Site Erection Process',
    slug: 'eight-stage-steel-fabrication-and-erection-process',
    category: 'Project Delivery',
    coverMedia: img('colombo-hotel-project', 0),
    excerpt:
      'A transparent walkthrough of how RDS Group manages every phase from initial site inspection and shop drawings to lifting plans and final handover.',
    content:
      'Reliable structural steel delivery depends on disciplined handoffs between engineering, workshop fabrication, coating, and site erection.\n\nRDS Group follows an 8-stage execution sequence from consultation and shop drawings through Thalagala fabrication, QA release, crane erection, and formal client-consultant handover.',
    authorName: 'RDS Engineering Team',
    readingTimeMinutes: 5,
    publishedAt: '2026-11-02T00:00:00Z',
    tags: ['Project Management', 'Fabrication', 'Quality Assurance'],
  },
  {
    _id: 'ins-3',
    title: 'Designing Cohesive Residential and Commercial Interiors Under One Roof with Avelora',
    slug: 'turnkey-residential-commercial-interiors-avelora',
    category: 'Interior Architecture',
    coverMedia: null,
    excerpt:
      'How single-point project management, 3D visualization, reliable material sourcing, and bespoke furniture remove friction from interior transformations.',
    content:
      'Avelora Interior Solutions unifies project analysis, 3D visuals, reliable material sourcing, architectural coordination, and bespoke custom furniture under one dedicated point of contact—delivering cohesive residential, office, hospitality, and retail environments on schedule and within agreed budgets.',
    authorName: 'Avelora Design Studio',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-18T00:00:00Z',
    tags: ['Interior Design', 'Avelora', 'Custom Furniture'],
  },
];
