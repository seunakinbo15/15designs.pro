import kennykayImg from '../assets/images/case_kennykay_logistics_1796985956520.jpg';
import fynsakeImg from '../assets/images/case_fynsake_consultancy_1796986044855.jpg';
import trinityImg from '../assets/images/case_trinity_keystone_1796986064668.jpg';
import pufImg from '../assets/images/case_puf_foundation_1796985781725.jpg';

export type Language = 'en' | 'fr';

export type WorkFilterKey =
  | 'all'
  | 'brand-engineering'
  | 'digital-platforms'
  | 'institutional';

export interface BrandSwatch {
  name: string;
  hex: string;
}

export interface GalleryPlate {
  index: string;
  caption: string;
  detail: string;
  replacementPath: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  sector: string;
  year: string;
  categories: Exclude<WorkFilterKey, 'all'>[];
  liveUrl: string | null;
  statusLabel: string;
  deliverables: string[];
  typographySystem: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  swatches: BrandSwatch[];
  diagnosis: string;
  shift: string;
  execution: string;
  galleryPlates: GalleryPlate[];
  seoTitle: string;
  seoDescription: string;
}

export interface MotionVideoItem {
  id: string;
  index: string;
  title: string;
  src: string;
  client: string;
  objective: string;
  hook: string;
  format: string;
  isUploaded?: boolean;
}

export interface CapabilityPillar {
  number: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface ArchiveRow {
  client: string;
  scope: string;
  year: string;
}

export interface ConsultancyCopy {
  meta: {
    home: { title: string; description: string };
    work: { title: string; description: string };
    motionLab: { title: string; description: string };
    capabilities: { title: string; description: string };
    philosophy: { title: string; description: string };
    contact: { title: string; description: string };
  };
  nav: {
    work: string;
    motionLab: string;
    capabilities: string;
    philosophy: string;
    startProject: string;
    menuOpen: string;
    menuClose: string;
  };
  footer: {
    kicker: string;
    headline: string;
    cta: string;
    navTitle: string;
    directTitle: string;
    homeLink: string;
    contactLink: string;
    languagesLabel: string;
    contactStrip: string;
    copyright: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    meta: {
      practiceLabel: string;
      practiceValue: string;
      languagesLabel: string;
      languagesValue: string;
      sectorsLabel: string;
      sectorsValue: string;
    };
  };
  homeSections: {
    workIndexCta: string;
    capabilitiesCta: string;
    motionTeaserKicker: string;
    motionTeaserHeadline: string;
    motionTeaserBody: string;
    motionTeaserClient: string;
    motionTeaserCta: string;
    philosophyCta: string;
  };
  work: {
    kicker: string;
    subhead: string;
    liveSite: string;
    visitLiveSite: string;
    readCaseStudy: string;
    filters: Record<WorkFilterKey, string>;
    emptyFilter: string;
    casePage: {
      backToWork: string;
      clientLabel: string;
      sectorLabel: string;
      deliverablesLabel: string;
      liveUrlLabel: string;
      typographyLabel: string;
      diagnosis: string;
      shift: string;
      execution: string;
      colorSystem: string;
      galleryTitle: string;
      nextCaseStudy: string;
      initiateSimilar: string;
    };
    cases: CaseStudy[];
  };
  motionLab: {
    kicker: string;
    headline: string;
    subtext: string;
    uploadButton: string;
    uploadHint: string;
    livePreviewTag: string;
    posterPendingLabel: string;
    posterPendingSub: string;
    labels: {
      client: string;
      objective: string;
      hook: string;
      editDetails: string;
      doneEditing: string;
      removeClip: string;
      titleField: string;
      clientField: string;
      objectiveField: string;
      hookField: string;
    };
    defaultVideos: MotionVideoItem[];
  };
  capabilities: {
    kicker: string;
    headline: string;
    intro: string;
    pillars: CapabilityPillar[];
    ninePartKicker: string;
    ninePartTitle: string;
    ninePartIntro: string;
    ninePartItems: { number: string; title: string }[];
    marketEntryLabel: string;
    marketEntryTitle: string;
    marketEntryCopy: string;
    marketEntryCta: string;
    archiveTitle: string;
    archiveColumns: {
      client: string;
      mandate: string;
      year: string;
    };
    archive: ArchiveRow[];
  };
  philosophy: {
    kicker: string;
    headline: string;
    body: string;
    attribution: string;
    essayLead: string;
    essayColumns: {
      title: string;
      paragraphs: string[];
    }[];
    leadership: {
      kicker: string;
      name: string;
      role: string;
      credentials: string[];
      bio: string[];
    };
    ctaHeadline: string;
    ctaButton: string;
  };
  contact: {
    kicker: string;
    headline: string;
    subtext: string;
    directDetails: {
      emailLabel: string;
      webLabel: string;
      languagesLabel: string;
      languagesValue: string;
      responseLabel: string;
      responseValue: string;
    };
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      organisation: string;
      organisationPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      scope: string;
      scopePlaceholder: string;
      scopeOptions: string[];
      investment: string;
      investmentPlaceholder: string;
      investmentOptions: string[];
      objectives: string;
      objectivesPlaceholder: string;
    };
    submitLabel: string;
    submittingLabel: string;
    validation: {
      requiredName: string;
      requiredOrg: string;
      invalidEmail: string;
      requiredObjectives: string;
      genericError: string;
    };
    success: {
      kicker: string;
      headline: string;
      body: string;
      fallbackPrompt: string;
      submitAnother: string;
    };
  };
}

export const WORK_FILTER_ORDER: WorkFilterKey[] = [
  'all',
  'brand-engineering',
  'digital-platforms',
  'institutional',
];

export const consultancyCopy: Record<Language, ConsultancyCopy> = {
  en: {
    meta: {
      home: {
        title: '15Designs — Brand Engineering, Creative Strategy & Digital Platforms',
        description:
          '15Designs is a multidisciplinary bilingual (EN/FR) brand and digital consultancy engineering institutional brand systems, corporate web flagships, and AI commercial video campaigns.',
      },
      work: {
        title: 'Selected Work & Archive — 15Designs',
        description:
          'Commercial positioning, geometric identity systems, and live digital flagships across multimodal freight, oil & gas procurement, executive consultancy, and institutional philanthropy.',
      },
      motionLab: {
        title: 'Motion & AI Commercial Lab — 15Designs',
        description:
          'Explore AI-directed commercial video campaigns engineered for policy trust, lower acquisition costs, and high-intent audience conversion.',
      },
      capabilities: {
        title: 'Capabilities & Market Entry — 15Designs',
        description:
          'Three integrated consultancy pillars: Creative Strategy & Positioning, Brand Engineering (9-part identity architecture), Digital Velocity & Motion, plus West Africa Market Entry Desk.',
      },
      philosophy: {
        title: 'Philosophy & Leadership — 15Designs',
        description:
          'Design is not decoration; it is commercial leverage. Learn about 15Designs’ systems-thinking methodology and Founder & Creative Director Seun Akinbo.',
      },
      contact: {
        title: 'Initiate a Project Brief — 15Designs',
        description:
          'Start a brand engineering, creative strategy, corporate web platform, or market entry mandate with 15Designs. Direct response within 24 hours.',
      },
    },
    nav: {
      work: 'Work',
      motionLab: 'Motion & AI Lab',
      capabilities: 'Capabilities',
      philosophy: 'Philosophy',
      startProject: 'Start a Project',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    footer: {
      kicker: 'INITIATE A MANDATE',
      headline: 'Ready to Engineer Your Next Market Leap?',
      cta: 'Initiate a Project Brief',
      navTitle: 'INDEX',
      directTitle: 'DIRECT DESK',
      homeLink: 'Home',
      contactLink: 'Contact',
      languagesLabel: 'English / Français',
      contactStrip: 'info@15designs.pro • www.15designs.pro • English / Français',
      copyright: '© 2026 15Designs Limited. All Rights Reserved.',
    },
    hero: {
      eyebrow:
        'BRAND ENGINEERING • CREATIVE STRATEGY • DIGITAL PLATFORMS (EN / FR)',
      headline: 'We Engineer Brands That Dominate Markets.',
      subheadline:
        '15Designs is a multidisciplinary brand and digital consultancy. We partner with ambitious organisations across logistics, energy, real estate, and institutional sectors to close the credibility gap between their operational capability and how the market perceives them.',
      primaryCta: 'Explore Selected Work',
      secondaryCta: 'Initiate a Project Brief',
      meta: {
        practiceLabel: 'PRACTICE',
        practiceValue: 'Brand Engineering, Creative Strategy & Web Flagships',
        languagesLabel: 'LANGUAGES',
        languagesValue: 'Bilingual Execution — English & Français',
        sectorsLabel: 'CLIENT SECTORS',
        sectorsValue: 'Logistics, Energy, Institutional & B2B Enterprise',
      },
    },
    homeSections: {
      workIndexCta: 'View Full Work Index & Archive',
      capabilitiesCta: 'Explore Full Capabilities & 9-Part System',
      motionTeaserKicker: '02 / MOTION & AI COMMERCIAL LAB',
      motionTeaserHeadline: 'Commercial Attention, Engineered at Speed.',
      motionTeaserBody:
        'See how our AI-directed commercial video series for Sterling Assurance translates policy trust and claim certainty into direct-response digital lead conversion.',
      motionTeaserClient: 'FEATURED REEL · STERLING ASSURANCE',
      motionTeaserCta: 'Enter Motion & AI Lab',
      philosophyCta: 'Read Our Philosophy & Leadership',
    },
    work: {
      kicker: '01 / SELECTED WORK',
      subhead:
        'Commercial Positioning, Identity Systems & Live Digital Flagships.',
      liveSite: 'Live Site',
      visitLiveSite: 'Visit Live Site',
      readCaseStudy: 'Read Case Study',
      filters: {
        all: 'All Projects',
        'brand-engineering': 'Brand Engineering',
        'digital-platforms': 'Digital Platforms',
        institutional: 'Institutional',
      },
      emptyFilter: 'No engagements match this category.',
      casePage: {
        backToWork: 'Back to Selected Work',
        clientLabel: 'CLIENT',
        sectorLabel: 'SECTOR',
        deliverablesLabel: 'DELIVERABLES',
        liveUrlLabel: 'LIVE PLATFORM',
        typographyLabel: 'TYPOGRAPHY SYSTEM',
        diagnosis: '01. Strategic Diagnosis',
        shift: '02. Strategic Shift',
        execution: '03. Architectural Execution',
        colorSystem: 'Chromatic Architecture',
        galleryTitle: 'Visual Architecture & Specification Plates',
        nextCaseStudy: 'Next Case Study',
        initiateSimilar: 'Initiate a Similar Mandate',
      },
      cases: [
        {
          id: 'kennykay-logistics',
          index: '01',
          client: 'KennyKay Logistics',
          sector: 'Multimodal Freight & Supply Chain',
          year: '2025',
          categories: ['brand-engineering', 'digital-platforms'],
          liveUrl: 'https://www.kennykaylogistics.net',
          statusLabel: 'Live Platform',
          deliverables: [
            'Aerodynamic Velocity K Monogram System',
            '30-Page Brand Identity Guideline',
            '11-Page Executive Corporate Profile',
            'Tender Collateral & Corporate Web Flagship',
          ],
          typographySystem: 'Open Sans (Tabular & Institutional Hierarchy)',
          headline: 'Engineering Institutional Trust for Multimodal Freight',
          summary:
            "Repositioned a Nigerian freight operator around 'Precision at Speed,' replacing a dated legacy mark with an aerodynamic monogram system, a 30-page brand manual, tender collateral, and a live web flagship.",
          image: kennykayImg,
          imageAlt:
            'KennyKay Logistics hardcover brand guideline manual, tender documentation, and container visual system',
          swatches: [
            { name: 'Obsidian Navy', hex: '#060425' },
            { name: 'Signal Crimson', hex: '#E62E2D' },
            { name: 'Cobalt Blue', hex: '#0029CC' },
            { name: 'Pure White', hex: '#FFFFFF' },
          ],
          diagnosis:
            'KennyKay Logistics possessed deep operational capability across Nigerian seaports, air cargo, and heavy project logistics, yet a low-resolution legacy ship mark and lack of a live website created friction during enterprise procurement bids in Oil & Gas and Manufacturing.',
          shift:
            'Anchored the brand around "Precision at Speed"—eliminating narrow sea-freight visual framing and positioning KennyKay as an institutional partner engineered to prevent costly port demurrage.',
          execution:
            'Constructed the "Aerodynamic Velocity K" monogram with four tapered speed wedges representing their core service pillars; established a disciplined four-colour palette (#060425 Obsidian Navy, #E62E2D Signal Crimson, #0029CC Cobalt Blue, #FFFFFF) and Open Sans tabular typography; delivered a 30-page Brand Guideline, an 11-page Corporate Profile, and deployed www.kennykaylogistics.net.',
          galleryPlates: [
            {
              index: 'PLATE 01',
              caption: 'Aerodynamic Velocity K Monogram & Four-Wedge Grid',
              detail:
                'Four tapered geometric wedges encoding Seaport Clearance, Air Freight, Heavy Haulage, and Customs Advisory.',
              replacementPath: '/public/images/kennykay-plate-01.jpg',
            },
            {
              index: 'PLATE 02',
              caption: '30-Page Brand Manual & 11-Page Procurement Profile',
              detail:
                'Tender-ready corporate documentation structured for Oil & Gas and Manufacturing vendor pre-qualification.',
              replacementPath: '/public/images/kennykay-plate-02.jpg',
            },
          ],
          seoTitle: 'KennyKay Logistics Case Study — 15Designs',
          seoDescription:
            'How 15Designs repositioned KennyKay Logistics around Precision at Speed with the Aerodynamic Velocity K monogram, a 30-page brand manual, and www.kennykaylogistics.net.',
        },
        {
          id: 'fynsake-international',
          index: '02',
          client: 'FYNSake International',
          sector: 'Executive Communication & Institutional Consultancy',
          year: '2025',
          categories: ['brand-engineering', 'digital-platforms', 'institutional'],
          liveUrl: 'https://fynsake.com',
          statusLabel: 'Live Platform',
          deliverables: [
            'Refined Corporate Identity Mark',
            '4 Institutional Client Track Architecture',
            '5 Structured Curriculum Pillar System',
            'Consultancy Web Platform (fynsake.com)',
          ],
          typographySystem: 'Editorial Sans & Executive Monograph System',
          headline:
            'Translating Broadcast Pedigree into an Institutional Consultancy Platform',
          summary:
            'Elevated a specialist speech and corporate communication practice into an authoritative consultancy serving government parastatals, aviation institutes, financial firms, and executive cohorts.',
          image: fynsakeImg,
          imageAlt:
            'FYNSake International executive curriculum workbook and digital consultancy platform',
          swatches: [
            { name: 'Editorial Obsidian', hex: '#0A0A0A' },
            { name: 'Warm Stone', hex: '#F5F5F3' },
            { name: 'Graphite Slate', hex: '#404040' },
            { name: 'Pure White', hex: '#FFFFFF' },
          ],
          diagnosis:
            'With over two decades of expertise in broadcast media and corporate diction, FYNSake needed a cohesive visual identity and digital platform capable of securing institutional training mandates while enrolling individual professionals into paid cohorts.',
          shift:
            'Replaced informal coaching tropes with an authoritative editorial consultancy model grounded in clear, intelligible executive communication.',
          execution:
            'Designed a refined corporate mark and architected fynsake.com around four institutional client tracks (government parastatals, aviation colleges, financial firms, schools) and five structured curriculum pillars, streamlining enterprise proposal requests, cohort enrolment, and digital workbook distribution.',
          galleryPlates: [
            {
              index: 'PLATE 01',
              caption: 'Four Institutional Client Tracks',
              detail:
                'Dedicated conversion architectures for government parastatals, aviation colleges, financial institutions, and academic boards.',
              replacementPath: '/public/images/fynsake-plate-01.jpg',
            },
            {
              index: 'PLATE 02',
              caption: 'Executive Curriculum & Digital Workbook System',
              detail:
                'Five structured curriculum pillars unified with print-grade editorial typography for cohort enrolment.',
              replacementPath: '/public/images/fynsake-plate-02.jpg',
            },
          ],
          seoTitle: 'FYNSake International Case Study — 15Designs',
          seoDescription:
            'Translating 20+ years of broadcast pedigree into an institutional executive communication consultancy identity and web platform at fynsake.com.',
        },
        {
          id: 'trinity-keystone-group',
          index: '03',
          client: 'Trinity Keystone Group',
          sector: 'Oil & Gas Procurement & Advisory',
          year: '2025',
          categories: ['brand-engineering', 'digital-platforms'],
          liveUrl: 'https://trinitykeystonegroup.com',
          statusLabel: 'Live Platform',
          deliverables: [
            'Three-Pillar Trapezoidal Keystone Emblem',
            'Industrial Colour & Nexa Typography System',
            'Executive Stationery & Governance Standards',
            'Corporate Web Platform (trinitykeystonegroup.com)',
          ],
          typographySystem: 'Nexa Bold & Nexa Light',
          headline: 'Corporate Authority for Global Oil & Gas Procurement',
          summary:
            'Developed a rigorous geometric identity, industrial colour system, executive documentation standards, and a live corporate platform for an asset-intensive procurement principal and advisory group.',
          image: trinityImg,
          imageAlt:
            'Trinity Keystone Group executive presentation binder and trapezoidal keystone stationery system',
          swatches: [
            { name: 'Warm Charcoal', hex: '#1A1A1A' },
            { name: 'Trinity Orange', hex: '#F5931E' },
            { name: 'Trinity Blue', hex: '#4A6DC8' },
            { name: 'Cotton White', hex: '#FFFFFF' },
          ],
          diagnosis:
            'Operating across Oil & Gas and asset-intensive industries as both procurement agent and principal, Trinity Keystone required a visual identity and web presence projecting ethical governance, commercial discipline, and supplier risk mastery.',
          shift:
            'Built every visual, verbal, and digital touchpoint around the promise: "Trust is the currency we deal in."',
          execution:
            'Constructed a three-pillar trapezoidal keystone emblem paired with Nexa Bold/Light typography, Trinity Orange (#F5931E), Trinity Blue (#4A6DC8), and Warm Charcoal (#1A1A1A); codified stationery standards; and deployed trinitykeystonegroup.com.',
          galleryPlates: [
            {
              index: 'PLATE 01',
              caption: 'Three-Pillar Trapezoidal Keystone Construction',
              detail:
                'Architectural emblem representing Principal Procurement, Technical Advisory, and Ethical Governance.',
              replacementPath: '/public/images/trinity-plate-01.jpg',
            },
            {
              index: 'PLATE 02',
              caption: 'Executive Stationery & Industrial Colour Discipline',
              detail:
                'Codified letterhead, bid cover sheets, and digital flagships calibrated in Warm Charcoal, Trinity Orange, and Trinity Blue.',
              replacementPath: '/public/images/trinity-plate-02.jpg',
            },
          ],
          seoTitle: 'Trinity Keystone Group Case Study — 15Designs',
          seoDescription:
            'Corporate identity engineering, trapezoidal keystone emblem, stationery standards, and web platform deployment for Trinity Keystone Group.',
        },
        {
          id: 'puf-foundation',
          index: '04',
          client: 'People Uniting Forces Foundation (PUF)',
          sector: 'Social Impact & Institutional Philanthropy',
          year: '2025',
          categories: ['brand-engineering', 'institutional'],
          liveUrl: null,
          statusLabel: 'Brand System & Manual',
          deliverables: [
            'Parent-and-Program Brand Architecture',
            'Modular Four-Part Geometric Symbol',
            '44-Page Institutional Design Manual',
            '60/30/10 Chromatic & 12-Column Grid System',
          ],
          typographySystem: 'Manrope across a 12-Column Editorial Grid',
          headline:
            'Designing Institutional Authority for Scalable Social Impact',
          summary:
            'Created a parent-and-program brand architecture, modular four-part geometric symbol, and 44-page design manual uniting grassroots food security and maternal health interventions with donor-grade governance.',
          image: pufImg,
          imageAlt:
            'People Uniting Forces Foundation 44-page modular brand manual and Midnight Navy chromatic system',
          swatches: [
            { name: 'Midnight Navy', hex: '#232642' },
            { name: 'Warm Ivory', hex: '#F5F5F3' },
            { name: 'Institutional Ochre', hex: '#D4AF37' },
            { name: 'Slate Blue', hex: '#5D7B93' },
          ],
          diagnosis:
            'Grassroots foundations often struggle to secure institutional grants when sub-programs appear fragmented or overly emotional rather than structurally accountable.',
          shift:
            'Positioned PUF around "Structured Compassion" and "Calm Authority," creating a master-brand hierarchy where initiatives (MamaSafe Initiative, Mobile Food Pantry, The Amber Project, WholesomePlates) inherit institutional credibility.',
          execution:
            'Engineered a four-part geometric mark symbolizing collective vision and foundational nourishment; defined a 60/30/10 colour system anchored in Midnight Navy (#232642) with functional program accents; standardized on Manrope typography across a 12-column editorial grid; and authored a 44-page design manual.',
          galleryPlates: [
            {
              index: 'PLATE 01',
              caption: 'Master-Brand & Sub-Program Hierarchy',
              detail:
                'Unified governance architecture linking MamaSafe Initiative, Mobile Food Pantry, The Amber Project, and WholesomePlates.',
              replacementPath: '/public/images/puf-plate-01.jpg',
            },
            {
              index: 'PLATE 02',
              caption: '44-Page Design Manual & 60/30/10 Chromatic Rule',
              detail:
                'Donor-grade specification handbook anchored in Midnight Navy (#232642) and Manrope typographic grids.',
              replacementPath: '/public/images/puf-plate-02.jpg',
            },
          ],
          seoTitle:
            'People Uniting Forces Foundation (PUF) Case Study — 15Designs',
          seoDescription:
            'Parent-and-program brand architecture, modular four-part geometric symbol, and 44-page institutional design manual for People Uniting Forces Foundation.',
        },
      ],
    },
    motionLab: {
      kicker: '02 / MOTION & AI COMMERCIAL LAB',
      headline: 'Commercial Attention, Engineered at Speed.',
      subtext:
        'Static identity builds trust; strategic motion captures demand. Explore AI-directed commercial video campaigns engineered to lower acquisition costs and convert high-intent audiences.',
      uploadButton: '+ Upload / Preview Video Ad',
      uploadHint:
        'Supports local .mp4 & .webm files for instant live client presentations',
      livePreviewTag: 'LIVE LOCAL PREVIEW',
      posterPendingLabel: 'STERLING ASSURANCE — COMMERCIAL REEL SLOT',
      posterPendingSub:
        'Drop /public/videos/sterling-ad-*.mp4 or upload a local .mp4 clip to preview immediately.',
      labels: {
        client: 'CLIENT',
        objective: 'CAMPAIGN OBJECTIVE',
        hook: 'STRATEGIC HOOK',
        editDetails: 'Edit Strategy Notes',
        doneEditing: 'Save Notes',
        removeClip: 'Remove Preview',
        titleField: 'Campaign Title',
        clientField: 'Client Name',
        objectiveField: 'Campaign Objective',
        hookField: 'Strategic Hook / Strategy Note',
      },
      defaultVideos: [
        {
          id: 'sterling-ad-1',
          index: 'CAMPAIGN 01',
          title: 'Sterling Assurance — Policy Trust Spot (16:9)',
          src: '/videos/sterling-ad-1.mp4',
          client: 'Sterling Assurance',
          objective: 'Policy Trust & Digital Lead Conversion',
          hook: 'Direct-response narrative addressing asset protection and claim reliability within the first 3 seconds.',
          format: 'MP4 · Commercial Spot 01',
        },
        {
          id: 'sterling-ad-2',
          index: 'CAMPAIGN 02',
          title: 'Sterling Assurance — Claims Certainty Spot (16:9)',
          src: '/videos/sterling-ad-2.mp4',
          client: 'Sterling Assurance',
          objective: 'Policy Trust & Digital Lead Conversion',
          hook: 'Direct-response narrative addressing asset protection and claim reliability within the first 3 seconds.',
          format: 'MP4 · Commercial Spot 02',
        },
      ],
    },
    capabilities: {
      kicker: '03 / CAPABILITIES',
      headline: 'Three Integrated Pillars. Zero Fluff.',
      intro:
        'We structure every consultancy mandate around commercial outcomes—uniting rigorous market positioning, mathematically disciplined brand engineering, and rapid web and video deployment.',
      pillars: [
        {
          number: '01',
          title: 'Creative Strategy & Positioning',
          description:
            'We diagnose commercial friction, sharpen market positioning, and architect messaging frameworks that turn attention into revenue.',
          bullets: [
            'Market & Funnel Conversion Audits',
            'Brand Positioning & Verbal Architecture',
            'Campaign & Ad Creative Direction',
            'Bilingual Strategy (English & French)',
          ],
        },
        {
          number: '02',
          title: 'Brand Engineering',
          description:
            'We construct timeless, mathematically disciplined visual identity systems built to command authority from a 16px favicon to a 40-foot container.',
          bullets: [
            'Primary Logo & Monogram Systems',
            'Comprehensive 9-Part Brand Guidelines',
            'Executive Corporate Profiles & Pitch Decks',
            'Stationery, Signage & Packaging Architecture',
          ],
        },
        {
          number: '03',
          title: 'Digital Velocity & Motion',
          description:
            'We design, build, and deploy fast, conversion-engineered web flagships and AI-assisted commercial video assets.',
          bullets: [
            'Brand-to-Web Corporate Platforms',
            'AI-Directed Commercial Video Ads',
            'SEO & Performance Architecture',
            'Ongoing Brand & Digital Retainers',
          ],
        },
      ],
      ninePartKicker: 'BRAND ENGINEERING STANDARD',
      ninePartTitle: 'Our 9-Part Identity System Architecture',
      ninePartIntro:
        'Every comprehensive Brand Guideline delivered by 15Designs is codified across nine non-negotiable architectural chapters so internal teams, printers, and web engineers execute with zero drift.',
      ninePartItems: [
        { number: '01', title: 'Tone & Mood' },
        { number: '02', title: 'Primary Logo' },
        { number: '03', title: 'Logo Mark' },
        { number: '04', title: 'Colour System' },
        { number: '05', title: 'Typography' },
        { number: '06', title: 'Brand Pattern' },
        { number: '07', title: 'Stationery Design' },
        { number: '08', title: 'Signage Design' },
        { number: '09', title: 'Brand Mockups' },
      ],
      marketEntryLabel: 'WEST AFRICA MARKET ENTRY & COMPLIANCE DESK',
      marketEntryTitle:
        'Accredited Corporate Registration & Statutory Foundation',
      marketEntryCopy:
        'Expanding operations into Nigeria or formalising a regional subsidiary? Alongside our core brand and digital practice, our accredited corporate advisory desk handles Nigerian entity incorporation (CAC), trademark filings, and statutory compliance setup for domestic and international organisations expanding into West Africa.',
      marketEntryCta: 'Inquire with the Market Entry Desk',
      archiveTitle: 'SELECTED ARCHIVE',
      archiveColumns: {
        client: 'ORGANISATION',
        mandate: 'MANDATE',
        year: 'YEAR',
      },
      archive: [
        {
          client: 'UrbanVale Realty',
          scope: 'Real Estate Positioning & Architectural Identity System',
          year: '2025',
        },
        {
          client: 'Sterling Assurance',
          scope: 'Digital Conversion Architecture & AI Commercial Video Series',
          year: '2026',
        },
        {
          client: 'House of Tool',
          scope: 'Menswear Creative Strategy & Content Funnel Restructuring',
          year: '2026',
        },
      ],
    },
    philosophy: {
      kicker: '04 / PHILOSOPHY',
      headline: 'Design Is Not Decoration. It Is Commercial Leverage.',
      body: 'Led by Creative Director Seun Akinbo, 15Designs operates at the intersection of strategic positioning, disciplined geometric design, and rapid web deployment. Working seamlessly in English and French, we help ambitious organisations close the credibility gap between their true operational capability and how the market perceives them.',
      attribution: 'SEUN AKINBO — FOUNDER & CREATIVE DIRECTOR, 15DESIGNS',
      essayLead:
        'In capital-intensive and institutional sectors, perception is evaluated long before a contract is signed. Organisations with superior operational capability routinely lose bids, grants, or enterprise mandates because their visual identity and digital presence signal informality.',
      essayColumns: [
        {
          title: 'Systems Thinking Over Surface Aesthetics',
          paragraphs: [
            'Most agencies treat design as ornament applied at the end of a business decision. At 15Designs, every engagement begins with a commercial diagnosis: identifying where procurement officers, investors, institutional donors, or high-intent buyers hesitate.',
            'From that diagnosis, we engineer disciplined systems—monograms constructed on mathematical grids, colour architectures calibrated for industrial and digital legibility, and web flagships stripped of visual clutter so value propositions read in seconds.',
          ],
        },
        {
          title: 'Bilingual Precision Across Borders (EN / FR)',
          paragraphs: [
            'Commerce across West Africa, Europe, and global trade corridors operates across linguistic boundaries. Our consultancy executes strategy, copy architecture, brand manuals, and live digital platforms natively in both English and French.',
            'The result is a single institutional standard that scales cleanly from domestic regulatory filings to international enterprise procurement rooms without losing nuance or authority.',
          ],
        },
      ],
      leadership: {
        kicker: 'PRACTICE LEADERSHIP',
        name: 'Seun Akinbo',
        role: 'Founder & Creative Director, 15Designs Limited',
        credentials: [
          'B.Ed. Arts',
          'Conference Manager — Tech Expo Africa',
          'Corporate Brand Architect & Creative Strategist',
        ],
        bio: [
          'Seun Akinbo leads 15Designs with a rare combination of formal design education (B.Ed. Arts), large-scale institutional event leadership as Conference Manager at Tech Expo Africa, and hands-on corporate brand architecture across logistics, energy, real estate, financial services, and philanthropy.',
          'Every mandate at 15Designs receives direct principal-level strategic oversight—ensuring that the positioning logic, visual precision, and final web or campaign deployment remain tightly aligned from first brief to market launch.',
        ],
      },
      ctaHeadline:
        'Ready to close the credibility gap between your operations and market perception?',
      ctaButton: 'Initiate a Project Brief',
    },
    contact: {
      kicker: '05 / PROJECT INTAKE & CONSULTATION',
      headline: 'Ready to Engineer Your Next Market Leap?',
      subtext:
        'Share your organisation, timeline, and commercial objectives. Direct principal review and response within 24 hours.',
      directDetails: {
        emailLabel: 'DIRECT EMAIL',
        webLabel: 'DIGITAL DESK',
        languagesLabel: 'WORKING LANGUAGES',
        languagesValue: 'English & Français (Bilingual Execution)',
        responseLabel: 'RESPONSE COMMITMENT',
        responseValue: 'Direct response within 24 business hours',
      },
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Dr. Adebayo Adeyemi',
        organisation: 'Organisation & Current Website URL',
        organisationPlaceholder: 'e.g. Meridian Energy — meridianenergy.com',
        email: 'Work Email Address',
        emailPlaceholder: 'name@organisation.com',
        scope: 'Primary Scope',
        scopePlaceholder: 'Select primary engagement scope',
        scopeOptions: [
          'Full Brand & Web Transformation',
          'Brand Engineering & Guidelines',
          'Web Platform Build',
          'Creative Strategy & Video Ads',
          'Market Entry & CAC Setup',
        ],
        investment: 'Estimated Investment Tier',
        investmentPlaceholder: 'Select estimated investment range',
        investmentOptions: [
          '$2,500 – $5,000',
          '$5,000 – $10,000',
          '$10,000+',
          'Custom Enterprise Scope',
        ],
        objectives: 'Commercial Objectives & Timeline',
        objectivesPlaceholder:
          'Outline your positioning goals, upcoming tenders or launch dates, and key deliverables...',
      },
      submitLabel: 'Transmit Project Brief',
      submittingLabel: 'Transmitting Brief...',
      validation: {
        requiredName: 'Please enter your full name.',
        requiredOrg: 'Please specify your organisation and website URL.',
        invalidEmail: 'Please provide a valid work email address.',
        requiredObjectives:
          'Please describe your commercial objectives and timeline.',
        genericError:
          'We could not transmit your brief right now. Please email info@15designs.pro directly.',
      },
      success: {
        kicker: 'TRANSMISSION CONFIRMED',
        headline:
          'Brief Received. Seun Akinbo will review your objectives and respond within 24 hours.',
        body: 'Thank you for considering 15Designs. If you wish to attach tender documents, RFP decks, or existing brand assets immediately, reply directly via email below.',
        fallbackPrompt: 'Direct Desk Email:',
        submitAnother: 'Submit Another Brief',
      },
    },
  },

  fr: {
    meta: {
      home: {
        title:
          '15Designs — Ingénierie de Marque, Stratégie Créative & Plateformes Digitales',
        description:
          '15Designs est un cabinet multidisciplinaire bilingue (EN/FR) de conseil en marque et plateformes digitales : systèmes identitaires, sites corporate et campagnes vidéo IA.',
      },
      work: {
        title: 'Projets Choisis & Archives — 15Designs',
        description:
          'Positionnement commercial, identités géométriques et plateformes web déployées en logistique multimodale, pétrole & gaz, conseil dirigeant et philanthropie institutionnelle.',
      },
      motionLab: {
        title: 'Labo Motion & IA Commerciale — 15Designs',
        description:
          'Découvrez nos campagnes vidéo commerciales assistées par IA conçues pour bâtir la confiance et convertir des audiences à forte intention.',
      },
      capabilities: {
        title: 'Expertises & Implantation Marché — 15Designs',
        description:
          'Trois piliers intégrés : Stratégie Créative & Positionnement, Ingénierie de Marque (système en 9 chapitres), Vélocité Digitale & Motion, et Bureau d’Implantation Afrique de l’Ouest.',
      },
      philosophy: {
        title: 'Philosophie & Direction — 15Designs',
        description:
          'Le design n’est pas de la décoration, c’est un levier commercial. Découvrez la méthodologie systémique de 15Designs et son Directeur de Création Seun Akinbo.',
      },
      contact: {
        title: 'Initier un Brief Projet — 15Designs',
        description:
          'Lancez un mandat d’ingénierie de marque, stratégie créative, plateforme web ou implantation CAC avec 15Designs. Réponse directe sous 24 heures.',
      },
    },
    nav: {
      work: 'Projets',
      motionLab: 'Labo Motion & IA',
      capabilities: 'Expertises',
      philosophy: 'Philosophie',
      startProject: 'Démarrer un Projet',
      menuOpen: 'Ouvrir le menu de navigation',
      menuClose: 'Fermer le menu de navigation',
    },
    footer: {
      kicker: 'INITIER UN MANDAT',
      headline: 'Prêt à Orchestrer Votre Prochain Bond sur le Marché ?',
      cta: 'Initier un Brief Projet',
      navTitle: 'INDEX',
      directTitle: 'BUREAU DIRECT',
      homeLink: 'Accueil',
      contactLink: 'Contact',
      languagesLabel: 'English / Français',
      contactStrip: 'info@15designs.pro • www.15designs.pro • English / Français',
      copyright: '© 2026 15Designs Limited. Tous droits réservés.',
    },
    hero: {
      eyebrow:
        'INGÉNIERIE DE MARQUE • STRATÉGIE CRÉATIVE • PLATEFORMES DIGITALES (EN / FR)',
      headline: 'Nous Concevons Des Marques Qui Dominent Leurs Marchés.',
      subheadline:
        '15Designs est un cabinet multidisciplinaire de conseil en marque et plateformes digitales. Nous accompagnons les organisations ambitieuses dans la logistique, l’énergie, l’immobilier et le secteur institutionnel pour combler l’écart de crédibilité entre leur capacité opérationnelle et leur perception sur le marché.',
      primaryCta: 'Explorer Les Projets Choisis',
      secondaryCta: 'Initier un Brief Projet',
      meta: {
        practiceLabel: 'PRATIQUE',
        practiceValue:
          'Ingénierie de Marque, Stratégie Créative & Plateformes Web',
        languagesLabel: 'LANGUES',
        languagesValue: 'Exécution Bilingue — English & Français',
        sectorsLabel: 'SECTEURS CLIENTS',
        sectorsValue: 'Logistique, Énergie, Institutionnel & Entreprises B2B',
      },
    },
    homeSections: {
      workIndexCta: 'Voir l’Index Complet des Projets & Archives',
      capabilitiesCta: 'Explorer Nos Expertises & Système en 9 Chapitres',
      motionTeaserKicker: '02 / LABO MOTION & IA COMMERCIALE',
      motionTeaserHeadline:
        'L’Attention Commerciale, Conçue à Haute Vélocité.',
      motionTeaserBody:
        'Découvrez comment notre série vidéo commerciale assistée par IA pour Sterling Assurance traduit la confiance d’indemnisation en conversion digitale mesurable.',
      motionTeaserClient: 'CAMPAGNE PHARE · STERLING ASSURANCE',
      motionTeaserCta: 'Accéder au Labo Motion & IA',
      philosophyCta: 'Lire Notre Philosophie & Direction',
    },
    work: {
      kicker: '01 / PROJETS CHOISIS',
      subhead:
        'Positionnement Commercial, Systèmes Identitaires & Plateformes Digitales Déployées.',
      liveSite: 'Site en Ligne',
      visitLiveSite: 'Visiter le Site',
      readCaseStudy: 'Lire l’Étude de Cas',
      filters: {
        all: 'Tous les Projets',
        'brand-engineering': 'Ingénierie de Marque',
        'digital-platforms': 'Plateformes Digitales',
        institutional: 'Institutionnel',
      },
      emptyFilter: 'Aucun mandat ne correspond à cette catégorie.',
      casePage: {
        backToWork: 'Retour aux Projets Choisis',
        clientLabel: 'CLIENT',
        sectorLabel: 'SECTEUR',
        deliverablesLabel: 'LIVRABLES',
        liveUrlLabel: 'PLATEFORME EN LIGNE',
        typographyLabel: 'SYSTÈME TYPOGRAPHIQUE',
        diagnosis: '01. Diagnostic Stratégique',
        shift: '02. Virage Stratégique',
        execution: '03. Exécution Architecturale',
        colorSystem: 'Architecture Chromatique',
        galleryTitle: 'Architecture Visuelle & Planches de Spécification',
        nextCaseStudy: 'Étude de Cas Suivante',
        initiateSimilar: 'Initier un Mandat Similaire',
      },
      cases: [
        {
          id: 'kennykay-logistics',
          index: '01',
          client: 'KennyKay Logistics',
          sector: 'Fret Multimodal & Chaîne Logistique',
          year: '2025',
          categories: ['brand-engineering', 'digital-platforms'],
          liveUrl: 'https://www.kennykaylogistics.net',
          statusLabel: 'Plateforme Active',
          deliverables: [
            'Système Monogramme K Vélocité Aérodynamique',
            'Manuel de Marque de 30 Pages',
            'Profil Corporate Dirigeant de 11 Pages',
            'Supports d’Appels d’Offres & Plateforme Web',
          ],
          typographySystem: 'Open Sans (Hiérarchie Tabulaire & Institutionnelle)',
          headline:
            'Bâtir la Crédibilité Institutionnelle du Fret Multimodal',
          summary:
            'Repositionnement d’un opérateur nigérian autour de « La Précision à Grande Vitesse » : remplacement d’un ancien emblème par un monogramme aérodynamique, un manuel de marque de 30 pages, des dossiers d’appels d’offres et une plateforme web active.',
          image: kennykayImg,
          imageAlt:
            'Manuel de marque relié, documentation d’appel d’offres et maquette de conteneur KennyKay Logistics',
          swatches: [
            { name: 'Bleu Marine Obsidienne', hex: '#060425' },
            { name: 'Cramoisi Signal', hex: '#E62E2D' },
            { name: 'Bleu Cobalt', hex: '#0029CC' },
            { name: 'Blanc Pur', hex: '#FFFFFF' },
          ],
          diagnosis:
            'KennyKay Logistics disposait d’une solide maîtrise opérationnelle dans les ports maritimes nigérians, le fret aérien et la logistique industrielle, mais un ancien logo naval basse résolution et l’absence de site web freinaient sa crédibilité lors des appels d’offres pétroliers et industriels.',
          shift:
            'Ancrage de la marque autour de « La Précision à Grande Vitesse » — abandon des codes maritimes restrictifs pour positionner KennyKay comme partenaire institutionnel conçu pour éviter les coûts de surestaries portuaires.',
          execution:
            'Construction du monogramme « K Vélocité Aérodynamique » composé de quatre vecteurs de vitesse représentant leurs piliers métier ; définition d’une palette rigoureuse en quatre teintes (#060425 Bleu Marine Obsidienne, #E62E2D Cramoisi Signal, #0029CC Bleu Cobalt, #FFFFFF) et d’une typographie tabulaire Open Sans ; livraison d’une charte de 30 pages, d’un profil d’entreprise de 11 pages et déploiement de www.kennykaylogistics.net.',
          galleryPlates: [
            {
              index: 'PLANCHE 01',
              caption: 'Monogramme K Vélocité Aérodynamique & Grille 4 Vecteurs',
              detail:
                'Quatre vecteurs géométriques incarnant le dédouanement portuaire, le fret aérien, le transport lourd et le conseil douanier.',
              replacementPath: '/public/images/kennykay-plate-01.jpg',
            },
            {
              index: 'PLANCHE 02',
              caption: 'Manuel de 30 Pages & Profil Corporate de 11 Pages',
              detail:
                'Documentation calibrée pour la pré-qualification des fournisseurs dans le pétrole, le gaz et l’industrie lourde.',
              replacementPath: '/public/images/kennykay-plate-02.jpg',
            },
          ],
          seoTitle: 'Étude de Cas KennyKay Logistics — 15Designs',
          seoDescription:
            'Repositionnement de KennyKay Logistics autour de La Précision à Grande Vitesse : monogramme aérodynamique, manuel de 30 pages et déploiement de www.kennykaylogistics.net.',
        },
        {
          id: 'fynsake-international',
          index: '02',
          client: 'FYNSake International',
          sector: 'Communication Dirigeante & Conseil Institutionnel',
          year: '2025',
          categories: ['brand-engineering', 'digital-platforms', 'institutional'],
          liveUrl: 'https://fynsake.com',
          statusLabel: 'Plateforme Active',
          deliverables: [
            'Emblème Corporate Épuré',
            'Architecture de 4 Parcours Clients Institutionnels',
            'Système Pédagogique en 5 Piliers',
            'Plateforme Web de Conseil (fynsake.com)',
          ],
          typographySystem: 'Système Sans Éditorial & Monographie Dirigeante',
          headline:
            'Traduire un Héritage Audiovisuel en Cabinet de Conseil Institutionnel',
          summary:
            'Élévation d’une pratique spécialisée en diction et communication corporate vers un cabinet de référence accompagnant agences publiques, instituts d’aviation, institutions financières et cohortes de dirigeants.',
          image: fynsakeImg,
          imageAlt:
            'Cahier pédagogique relié et plateforme de conseil institutionnel FYNSake International',
          swatches: [
            { name: 'Obsidienne Éditoriale', hex: '#0A0A0A' },
            { name: 'Pierre Chaude', hex: '#F5F5F3' },
            { name: 'Ardoise Graphite', hex: '#404040' },
            { name: 'Blanc Pur', hex: '#FFFFFF' },
          ],
          diagnosis:
            'Fort de plus de vingt ans d’expertise dans les médias audiovisuels et la diction corporate, FYNSake avait besoin d’une identité visuelle cohérente et d’une plateforme digitale capable de remporter des mandats publics tout en recrutant des professionnels en cohortes payantes.',
          shift:
            'Remplacement des codes informels du coaching par une posture de cabinet de conseil éditorial rigoureux, centré sur la clarté et l’intelligibilité de la prise de parole dirigeante.',
          execution:
            'Création d’un emblème institutionnel épuré et architecture de fynsake.com autour de quatre parcours clients institutionnels (agences publiques, écoles d’aviation, établissements financiers, écoles) et cinq piliers pédagogiques structurés, fluidifiant les demandes de propositions entreprises et l’inscription en cohortes.',
          galleryPlates: [
            {
              index: 'PLANCHE 01',
              caption: 'Quatre Parcours Clients Institutionnels',
              detail:
                'Parcours dédiés aux agences publiques, instituts d’aviation, banques et établissements académiques.',
              replacementPath: '/public/images/fynsake-plate-01.jpg',
            },
            {
              index: 'PLANCHE 02',
              caption: 'Curriculum Dirigeant & Manuels Numériques',
              detail:
                'Cinq piliers de formation unifiés par une typographie éditoriale rigoureuse pour l’enrôlement de cohortes.',
              replacementPath: '/public/images/fynsake-plate-02.jpg',
            },
          ],
          seoTitle: 'Étude de Cas FYNSake International — 15Designs',
          seoDescription:
            'Transformation de 20+ ans d’expertise audiovisuelle en cabinet de conseil institutionnel et plateforme digitale fynsake.com.',
        },
        {
          id: 'trinity-keystone-group',
          index: '03',
          client: 'Trinity Keystone Group',
          sector: 'Approvisionnement Pétrole & Gaz et Conseil',
          year: '2025',
          categories: ['brand-engineering', 'digital-platforms'],
          liveUrl: 'https://trinitykeystonegroup.com',
          statusLabel: 'Plateforme Active',
          deliverables: [
            'Emblème Trapézoïdal Clé de Voûte à Trois Piliers',
            'Système Chromatique Industriel & Typographie Nexa',
            'Standards de Papeterie & Gouvernance',
            'Plateforme Corporate (trinitykeystonegroup.com)',
          ],
          typographySystem: 'Nexa Bold & Nexa Light',
          headline:
            'Autorité Corporate pour l’Approvisionnement Pétrolier & Gazier Mondial',
          summary:
            'Conception d’une identité géométrique rigoureuse, d’un système chromatique industriel, de standards documentaires dirigeants et d’une plateforme corporate active pour un groupe principal d’approvisionnement et de conseil.',
          image: trinityImg,
          imageAlt:
            'Classeur dirigeant et papeterie géométrique Trinity Keystone Group',
          swatches: [
            { name: 'Anthracite Chaud', hex: '#1A1A1A' },
            { name: 'Orange Trinity', hex: '#F5931E' },
            { name: 'Bleu Trinity', hex: '#4A6DC8' },
            { name: 'Blanc Coton', hex: '#FFFFFF' },
          ],
          diagnosis:
            'Opérant dans le secteur pétrolier, gazier et les industries capitalistiques à la fois comme agent et mandant d’approvisionnement, Trinity Keystone devait projeter une gouvernance éthique, une discipline commerciale stricte et une maîtrise des risques fournisseurs.',
          shift:
            'Alignement de chaque point de contact visuel, verbal et digital autour d’une promesse centrale : « La confiance est la devise avec laquelle nous opérons. »',
          execution:
            'Élaboration d’un emblème trapézoïdal en clé de voûte à trois piliers associé à la typographie Nexa Bold/Light, aux teintes Orange Trinity (#F5931E), Bleu Trinity (#4A6DC8) et Anthracite Chaud (#1A1A1A) ; codification de la papeterie corporate ; déploiement de trinitykeystonegroup.com.',
          galleryPlates: [
            {
              index: 'PLANCHE 01',
              caption: 'Construction de la Clé de Voûte à Trois Piliers',
              detail:
                'Emblème architectural structurant l’Approvisionnement Principal, le Conseil Technique et la Gouvernance Éthique.',
              replacementPath: '/public/images/trinity-plate-01.jpg',
            },
            {
              index: 'PLANCHE 02',
              caption: 'Papeterie Dirigeante & Discipline Chromatique Industrielle',
              detail:
                'En-têtes codifiés, dossiers d’offres et plateforme calibrés en Anthracite Chaud, Orange Trinity et Bleu Trinity.',
              replacementPath: '/public/images/trinity-plate-02.jpg',
            },
          ],
          seoTitle: 'Étude de Cas Trinity Keystone Group — 15Designs',
          seoDescription:
            'Identité corporate géométrique, emblème en clé de voûte, papeterie dirigeante et déploiement de trinitykeystonegroup.com.',
        },
        {
          id: 'puf-foundation',
          index: '04',
          client: 'People Uniting Forces Foundation (PUF)',
          sector: 'Impact Social & Philanthropie Institutionnelle',
          year: '2025',
          categories: ['brand-engineering', 'institutional'],
          liveUrl: null,
          statusLabel: 'Système de Marque & Manuel',
          deliverables: [
            'Architecture de Marque Mère-Programmes',
            'Symbole Géométrique Modulaire en Quatre Parties',
            'Manuel de Design Institutionnel de 44 Pages',
            'Système Chromatique 60/30/10 & Grille 12 Colonnes',
          ],
          typographySystem: 'Manrope sur Grille Éditoriale 12 Colonnes',
          headline:
            'Concevoir l’Autorité Institutionnelle pour un Impact Social à Grande Échelle',
          summary:
            'Architecture de marque mère-programmes, symbole géométrique modulaire en quatre parties et manuel de 44 pages unissant sécurité alimentaire et santé maternelle sous une gouvernance de niveau bailleur.',
          image: pufImg,
          imageAlt:
            'Manuel de marque de 44 pages et grille chromatique Bleu Nuit pour la fondation PUF',
          swatches: [
            { name: 'Bleu Nuit', hex: '#232642' },
            { name: 'Ivoire Chaud', hex: '#F5F5F3' },
            { name: 'Ocre Institutionnel', hex: '#D4AF37' },
            { name: 'Bleu Ardoise', hex: '#5D7B93' },
          ],
          diagnosis:
            'Les fondations de terrain peinent souvent à sécuriser des subventions institutionnelles lorsque leurs programmes paraissent fragmentés ou uniquement émotionnels plutôt que structurellement redevables.',
          shift:
            'Positionnement de PUF autour de la « Compassion Structurée » et de « l’Autorité Calme », bâtissant une hiérarchie de marque mère où chaque initiative (MamaSafe Initiative, Mobile Food Pantry, The Amber Project, WholesomePlates) hérite d’une crédibilité institutionnelle.',
          execution:
            'Ingénierie d’un symbole géométrique en quatre segments incarnant la vision collective et la nutrition fondamentale ; définition d’un système chromatique 60/30/10 ancré dans le Bleu Nuit (#232642) avec accents programmatiques ; standardisation sur Manrope et une grille éditoriale 12 colonnes ; rédaction d’un manuel de 44 pages.',
          galleryPlates: [
            {
              index: 'PLANCHE 01',
              caption: 'Hiérarchie Marque Mère & Programmes',
              detail:
                'Gouvernance unifiée reliant MamaSafe Initiative, Mobile Food Pantry, The Amber Project et WholesomePlates.',
              replacementPath: '/public/images/puf-plate-01.jpg',
            },
            {
              index: 'PLANCHE 02',
              caption: 'Manuel de 44 Pages & Règle Chromatique 60/30/10',
              detail:
                'Guide de niveau bailleur ancré dans le Bleu Nuit (#232642) et les grilles typographiques Manrope.',
              replacementPath: '/public/images/puf-plate-02.jpg',
            },
          ],
          seoTitle: 'Étude de Cas People Uniting Forces (PUF) — 15Designs',
          seoDescription:
            'Architecture de marque mère-programmes, symbole géométrique modulaire et manuel de 44 pages pour la fondation People Uniting Forces.',
        },
      ],
    },
    motionLab: {
      kicker: '02 / LABO MOTION & IA COMMERCIALE',
      headline: 'L’Attention Commerciale, Conçue à Haute Vélocité.',
      subtext:
        'L’identité statique bâtit la confiance ; le mouvement stratégique capte la demande. Découvrez des campagnes vidéo commerciales assistées par IA conçues pour réduire les coûts d’acquisition et convertir des audiences qualifiées.',
      uploadButton: '+ Importer / Prévisualiser une Vidéo',
      uploadHint:
        'Prend en charge vos fichiers .mp4 et .webm locaux pour les présentations clients en direct',
      livePreviewTag: 'APERÇU LOCAL EN DIRECT',
      posterPendingLabel: 'STERLING ASSURANCE — EMPLACEMENT SPOT COMMERCIAL',
      posterPendingSub:
        'Déposez /public/videos/sterling-ad-*.mp4 ou importez un fichier .mp4 local pour prévisualiser immédiatement.',
      labels: {
        client: 'CLIENT',
        objective: 'OBJECTIF DE CAMPAGNE',
        hook: 'ACCROCHE STRATÉGIQUE',
        editDetails: 'Modifier les Notes Stratégiques',
        doneEditing: 'Enregistrer',
        removeClip: 'Retirer l’Aperçu',
        titleField: 'Titre de la Campagne',
        clientField: 'Nom du Client',
        objectiveField: 'Objectif de Campagne',
        hookField: 'Accroche / Note Stratégique',
      },
      defaultVideos: [
        {
          id: 'sterling-ad-1',
          index: 'CAMPAGNE 01',
          title: 'Sterling Assurance — Spot Confiance Police (16:9)',
          src: '/videos/sterling-ad-1.mp4',
          client: 'Sterling Assurance',
          objective: 'Confiance Police & Conversion de Leads Digitaux',
          hook: 'Narration à réponse directe traitant de la protection des actifs et de la fiabilité d’indemnisation dès les 3 premières secondes.',
          format: 'MP4 · Spot Commercial 01',
        },
        {
          id: 'sterling-ad-2',
          index: 'CAMPAGNE 02',
          title: 'Sterling Assurance — Spot Certitude Sinistres (16:9)',
          src: '/videos/sterling-ad-2.mp4',
          client: 'Sterling Assurance',
          objective: 'Confiance Police & Conversion de Leads Digitaux',
          hook: 'Narration à réponse directe traitant de la protection des actifs et de la fiabilité d’indemnisation dès les 3 premières secondes.',
          format: 'MP4 · Spot Commercial 02',
        },
      ],
    },
    capabilities: {
      kicker: '03 / EXPERTISES',
      headline: 'Trois Piliers Intégrés. Zéro Superflu.',
      intro:
        'Nous structurons chaque mandat de conseil autour de résultats commerciaux mesurables — en réunissant positionnement marché, ingénierie de marque rigoureuse et déploiement web et vidéo rapide.',
      pillars: [
        {
          number: '01',
          title: 'Stratégie Créative & Positionnement',
          description:
            'Nous diagnostiquons les frictions commerciales, affûtons le positionnement marché et structurons des messages conçus pour transformer l’attention en revenus.',
          bullets: [
            'Audits Marché & Conversion d’Entonnoir',
            'Positionnement de Marque & Architecture Verbale',
            'Direction Créative de Campagnes & Publicités',
            'Stratégie Bilingue (Anglais & Français)',
          ],
        },
        {
          number: '02',
          title: 'Ingénierie de Marque',
          description:
            'Nous construisons des systèmes identitaires intemporels et géométriquement rigoureux, pensés pour imposer l’autorité d’un favicon 16px jusqu’à un conteneur de 40 pieds.',
          bullets: [
            'Systèmes de Logos & Monogrammes Primaires',
            'Chartes Complètes en 9 Chapitres Structurés',
            'Profils Corporate Dirigeants & Pitch Decks',
            'Papeterie, Signalétique & Architecture Packaging',
          ],
        },
        {
          number: '03',
          title: 'Vélocité Digitale & Motion',
          description:
            'Nous concevons, développons et déployons des plateformes web rapides orientées conversion ainsi que des vidéos commerciales assistées par IA.',
          bullets: [
            'Plateformes Corporate Brand-to-Web',
            'Spots Vidéo Commerciaux Assistés par IA',
            'Architecture SEO & Haute Performance',
            'Accompagnement Marque & Digital Continu',
          ],
        },
      ],
      ninePartKicker: 'STANDARD D’INGÉNIERIE DE MARQUE',
      ninePartTitle: 'Notre Architecture Identitaire en 9 Chapitres',
      ninePartIntro:
        'Chaque manuel de marque complet livré par 15Designs est codifié autour de neuf chapitres architecturaux afin que vos équipes internes, imprimeurs et ingénieurs web exécutent sans dérive.',
      ninePartItems: [
        { number: '01', title: 'Ton & Atmosphère' },
        { number: '02', title: 'Logo Primaire' },
        { number: '03', title: 'Symbole / Monogramme' },
        { number: '04', title: 'Système Chromatique' },
        { number: '05', title: 'Typographie' },
        { number: '06', title: 'Motif de Marque' },
        { number: '07', title: 'Design Papeterie' },
        { number: '08', title: 'Design Signalétique' },
        { number: '09', title: 'Mises en Situation' },
      ],
      marketEntryLabel:
        'BUREAU D’IMPLANTATION & CONFORMITÉ AFRIQUE DE L’OUEST',
      marketEntryTitle:
        'Constitution de Société Accréditée & Conformité Réglementaire',
      marketEntryCopy:
        'Vous étendez vos activités au Nigeria ou formalisez une filiale régionale ? En complément de notre pratique marque et digitale, notre bureau de conseil corporate accrédité prend en charge la constitution de sociétés nigérianes (CAC), les dépôts de marques et la mise en conformité statutaire pour les organisations locales et internationales.',
      marketEntryCta: 'Contacter le Bureau d’Implantation',
      archiveTitle: 'ARCHIVES CHOISIES',
      archiveColumns: {
        client: 'ORGANISATION',
        mandate: 'MANDAT',
        year: 'ANNÉE',
      },
      archive: [
        {
          client: 'UrbanVale Realty',
          scope: 'Positionnement Immobilier & Système Identitaire Architectural',
          year: '2025',
        },
        {
          client: 'Sterling Assurance',
          scope: 'Architecture de Conversion Digitale & Série Vidéo IA Commerciale',
          year: '2026',
        },
        {
          client: 'House of Tool',
          scope: 'Stratégie Créative Mode Masculine & Restructuration d’Entonnoir',
          year: '2026',
        },
      ],
    },
    philosophy: {
      kicker: '04 / PHILOSOPHIE',
      headline:
        'Le Design N’Est Pas De La Décoration. C’Est Un Levier Commercial.',
      body: 'Dirigé par le Directeur de Création Seun Akinbo, 15Designs opère à l’intersection du positionnement stratégique, du design géométrique rigoureux et du déploiement web rapide. Travaillant couramment en anglais et en français, nous aidons les organisations ambitieuses à combler l’écart de crédibilité entre leur capacité opérationnelle réelle et la perception du marché.',
      attribution: 'SEUN AKINBO — FONDATEUR & DIRECTEUR DE CRÉATION, 15DESIGNS',
      essayLead:
        'Dans les secteurs capitalistiques et institutionnels, la perception est jugée bien avant la signature d’un contrat. Des organisations techniquement irréprochables perdent régulièrement des appels d’offres ou des subventions parce que leur identité visuelle et leur site web projettent l’informel.',
      essayColumns: [
        {
          title: 'La Pensée Systémique Plutôt Que l’Ornement',
          paragraphs: [
            'La plupart des agences traitent le design comme un vernis cosmétique appliqué en fin de parcours. Chez 15Designs, chaque mandat débute par un diagnostic commercial : identifier précisément où hésitent les directeurs achats, investisseurs, bailleurs ou acheteurs B2B.',
            'À partir de ce diagnostic, nous concevons des systèmes durables : monogrammes bâtis sur grilles mathématiques, palettes calibrées pour l’industrie et le numérique, et plateformes web dépouillées de tout superflu.',
          ],
        },
        {
          title: 'Précision Bilingue Sans Frontières (EN / FR)',
          paragraphs: [
            'Le commerce entre l’Afrique de l’Ouest, l’Europe et les corridors internationaux traverse les frontières linguistiques. Notre cabinet exécute la stratégie, l’architecture éditoriale, les manuels de marque et les plateformes web nativement en anglais et en français.',
            'Le résultat est un standard institutionnel unique qui se déploie sans friction des dépôts réglementaires locaux jusqu’aux salles d’appels d’offres internationaux.',
          ],
        },
      ],
      leadership: {
        kicker: 'DIRECTION DE LA PRATIQUE',
        name: 'Seun Akinbo',
        role: 'Fondateur & Directeur de Création, 15Designs Limited',
        credentials: [
          'B.Ed. Arts',
          'Conference Manager — Tech Expo Africa',
          'Architecte de Marque Corporate & Stratège Créatif',
        ],
        bio: [
          'Seun Akinbo dirige 15Designs avec une combinaison rare de formation académique en design (B.Ed. Arts), de leadership d’événements institutionnels d’envergure en tant que Conference Manager de Tech Expo Africa, et d’architecture de marque corporate dans la logistique, l’énergie, l’immobilier, l’assurance et la philanthropie.',
          'Chaque mandat confié à 15Designs bénéficie d’une supervision directe au niveau direction — garantissant l’alignement rigoureux entre logique de positionnement, précision géométrique et déploiement final.',
        ],
      },
      ctaHeadline:
        'Prêt à combler l’écart de crédibilité entre vos opérations et votre perception marché ?',
      ctaButton: 'Initier un Brief Projet',
    },
    contact: {
      kicker: '05 / BRIEF PROJET & CONSULTATION',
      headline: 'Prêt à Orchestrer Votre Prochain Bond sur le Marché ?',
      subtext:
        'Partagez votre organisation, vos échéances et vos objectifs commerciaux. Examen direct et réponse sous 24 heures.',
      directDetails: {
        emailLabel: 'E-MAIL DIRECT',
        webLabel: 'BUREAU DIGITAL',
        languagesLabel: 'LANGUES DE TRAVAIL',
        languagesValue: 'English & Français (Exécution Bilingue)',
        responseLabel: 'ENGAGEMENT DE RÉPONSE',
        responseValue: 'Réponse directe sous 24 heures ouvrées',
      },
      fields: {
        fullName: 'Nom Complet',
        fullNamePlaceholder: 'ex. Dr. Marc-Antoine Kouassi',
        organisation: 'Organisation & URL du Site Web Actuel',
        organisationPlaceholder: 'ex. Meridian Energy — meridianenergy.com',
        email: 'Adresse E-mail Professionnelle',
        emailPlaceholder: 'nom@organisation.com',
        scope: 'Périmètre Principal',
        scopePlaceholder: 'Sélectionner le périmètre principal',
        scopeOptions: [
          'Transformation Complète Marque & Web',
          'Ingénierie de Marque & Charte Graphique',
          'Développement de Plateforme Web',
          'Stratégie Créative & Spots Vidéo IA',
          'Implantation Marché & Enregistrement CAC',
        ],
        investment: 'Enveloppe d’Investissement Estimée',
        investmentPlaceholder: 'Sélectionner une tranche d’investissement',
        investmentOptions: [
          '2 500 $ – 5 000 $',
          '5 000 $ – 10 000 $',
          '10 000 $+',
          'Périmètre Entreprise Sur Mesure',
        ],
        objectives: 'Objectifs Commerciaux & Calendrier',
        objectivesPlaceholder:
          'Précisez vos enjeux de positionnement, appels d’offres à venir, dates de lancement et livrables clés...',
      },
      submitLabel: 'Transmettre le Brief Projet',
      submittingLabel: 'Transmission en cours...',
      validation: {
        requiredName: 'Veuillez indiquer votre nom complet.',
        requiredOrg: 'Veuillez préciser votre organisation et votre site web.',
        invalidEmail: 'Veuillez saisir une adresse e-mail professionnelle valide.',
        requiredObjectives:
          'Veuillez décrire vos objectifs commerciaux et votre calendrier.',
        genericError:
          'Impossible de transmettre votre brief pour le moment. Écrivez directement à info@15designs.pro.',
      },
      success: {
        kicker: 'TRANSMISSION CONFIRMÉE',
        headline:
          'Brief reçu. Seun Akinbo analysera vos objectifs et vous répondra sous 24 heures.',
        body: 'Merci pour votre confiance envers 15Designs. Pour joindre immédiatement un cahier des charges, un dossier d’appel d’offres ou vos supports actuels, écrivez directement à l’adresse ci-dessous.',
        fallbackPrompt: 'E-mail direct du cabinet :',
        submitAnother: 'Envoyer un Autre Brief',
      },
    },
  },
};
