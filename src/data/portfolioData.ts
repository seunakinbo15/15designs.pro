export type PortfolioCategory =
  | 'Brand Identity'
  | 'Websites'
  | 'Logos'
  | 'Flyers & Social'
  | 'AI Videos';

export interface PortfolioItem {
  /** Unique URL-safe identifier (used for modal state & deep links like /work/<id>) */
  id: string;
  /** Project display title */
  title: string;
  /** Client or brand name */
  client: string;
  /** Category used by the Work page filter tabs */
  category: PortfolioCategory;
  /** Set to true to feature in the Selected Work preview on the Homepage (up to 3–4 shown) */
  featuredOnHome: boolean;
  /** Optional 1–2 sentences outlining the business or positioning problem */
  challenge?: string;
  /** Optional French translation of `challenge` */
  challenge_fr?: string;
  /** Optional 1–2 sentences explaining the creative strategy behind the solution */
  strategy?: string;
  /** Optional French translation of `strategy` */
  strategy_fr?: string;
  /** 2–3 concise sentences describing the execution and deliverables */
  summary: string;
  /** Optional French translation of `summary` (falls back to `summary` if omitted) */
  summary_fr?: string;
  /** List of concrete deliverables rendered as pills in the Case Study modal */
  deliverables: string[];
  /** Optional French deliverables list (falls back to `deliverables` if omitted) */
  deliverables_fr?: string[];
  /** Optional hex color codes rendered as clickable swatches in the modal */
  brandColors?: string[];
  /**
   * Local cover image path stored in `/public/portfolio/`
   * Example: '/portfolio/kennykay-01-hero.jpg'
   */
  thumbnail: string;
  /**
   * Optional array of local image paths in `/public/portfolio/` for multi-slide case studies
   * (e.g., brand guidelines, curated flyer collections, or website desktop/mobile screens)
   */
  gallery?: string[];
  /**
   * Optional live website URL (renders a prominent "Visit Live Site ↗" button in the modal)
   */
  liveUrl?: string;
  /**
   * Optional YouTube video ID for AI Video projects (rendered via privacy-enhanced youtube-nocookie.com)
   * Example: for https://youtu.be/dQw4w9WgXcQ -> use 'dQw4w9WgXcQ'
   */
  youtubeId?: string;
}

export const PORTFOLIO_CATEGORIES: readonly ('All' | PortfolioCategory)[] = [
  'All',
  'Brand Identity',
  'Websites',
  'Logos',
  'Flyers & Social',
  'AI Videos',
] as const;

/**
 * ============================================================================
 * 15DESIGNS PORTFOLIO DATABASE
 * ============================================================================
 * How to update or add new projects without touching any component layout:
 * 1. Drop compressed JPG/WebP/AVIF images into `public/portfolio/`
 * 2. Reference them below as `/portfolio/your-filename.jpg`
 * 3. Fill in `challenge`, `strategy`, and `summary` for full strategy-led modals
 * 4. For Website projects, add `liveUrl: 'https://...'`
 * 5. For AI Video projects, paste the YouTube video ID into `youtubeId: '...'`
 * 6. Set `featuredOnHome: true` on up to 3–4 flagship projects for the Homepage
 * ============================================================================
 */
export const portfolioData: PortfolioItem[] = [
  // --------------------------------------------------------------------------
  // 1. FLAGSHIP BRAND IDENTITY CASE STUDY
  // --------------------------------------------------------------------------
  {
    id: 'kennykay-brand-identity',
    title: 'KennyKay Logistics — Corporate Brand Identity',
    client: 'KennyKay Logistics',
    category: 'Brand Identity',
    featuredOnHome: true,
    challenge:
      'KennyKay Logistics relied on literal container-ship clip-art that limited client perception across air freight, customs brokerage, and inland haulage.',
    challenge_fr:
      "KennyKay Logistics s'appuyait sur des illustrations littérales de porte-conteneurs qui restreignaient la perception de son offre en fret aérien, courtage douanier et transport terrestre.",
    strategy:
      "Replaced literal vehicle imagery with an abstract, forward-leaning 'Aerodynamic Velocity K' monogram representing four unified freight pillars, backed by a high-contrast maritime navy, cobalt, and signal crimson colour system.",
    strategy_fr:
      "Remplacement des visuels littéraux par un monogramme abstrait et élancé « Aerodynamic Velocity K » symbolisant quatre piliers fret unifiés, soutenu par une palette à fort contraste bleu marine, cobalt et rouge signal.",
    summary:
      'Delivered a complete corporate rebrand and 30-page identity manual standardised on Open Sans for crystal-clear legibility across fleet wraps, customs waybills, and digital tracking portals.',
    summary_fr:
      "Livraison d'une refonte corporate complète et d'une charte graphique de 30 pages standardisée sur Open Sans pour une lisibilité irréprochable sur la flotte, les bordereaux douaniers et les portails digitaux.",
    deliverables: [
      'Brand Positioning & Visual Architecture',
      'Custom Monogram & Lockup System',
      '4-Colour & Open Sans Typography System',
      '30-Page Brand Identity Guidelines',
    ],
    deliverables_fr: [
      'Positionnement de Marque & Architecture Visuelle',
      'Monogramme sur Mesure & Système de Déclinaisons',
      'Système 4 Couleurs & Typographie Open Sans',
      'Charte Graphique Complète (30 Pages)',
    ],
    brandColors: ['#060425', '#0029CC', '#E62E2D', '#FFFFFF'],
    liveUrl: 'https://kennykaylogistics.net',
    // Swap with your final KennyKay images in `public/portfolio/`:
    thumbnail: '/portfolio/kennykay-01-hero.jpg',
    gallery: [
      '/portfolio/kennykay-01-hero.jpg',
      '/portfolio/kennykay-02-signage.jpg',
      '/portfolio/kennykay-03-grid.jpg',
      '/portfolio/kennykay-04-lockups.jpg',
      '/portfolio/kennykay-05-banners.jpg',
    ],
  },

  // --------------------------------------------------------------------------
  // 2. FLAGSHIP WEBSITE DEVELOPMENT PROJECT
  // --------------------------------------------------------------------------
  {
    id: 'kennykay-corporate-website',
    title: 'KennyKay Logistics — Corporate Website',
    client: 'KennyKay Logistics',
    category: 'Websites',
    featuredOnHome: true,
    challenge:
      'Prospective B2B shippers needed instant clarity on multimodal freight capabilities and a low-friction path to request shipment quotes from mobile devices.',
    challenge_fr:
      'Les chargeurs B2B avaient besoin de comprendre immédiatement les capacités multimodales et de demander un devis fret sans friction depuis mobile.',
    strategy:
      'Mapped a conversion-focused buyer journey pairing executive visual credibility with scannable service pillars, custom domain setup, and direct WhatsApp quotation routing.',
    strategy_fr:
      "Conception d'un parcours orienté conversion alliant crédibilité institutionnelle, présentation claire des services fret, nom de domaine personnalisé et devis direct sur WhatsApp.",
    summary:
      'Designed, developed, and deployed a mobile-responsive corporate web platform on kennykaylogistics.net with fast load speeds, SSL security, and clear service pathways.',
    summary_fr:
      'Conception, développement et déploiement du site corporate responsive kennykaylogistics.net avec chargement rapide, sécurité SSL et parcours client structuré.',
    deliverables: [
      'User-Journey Mapping & Copy Structure',
      'Mobile-Responsive Corporate Website',
      'Custom Domain, DNS & SSL Deployment',
      'WhatsApp & Quote Lead Conversion Flow',
    ],
    deliverables_fr: [
      'Parcours Utilisateur & Structure Éditoriale',
      'Site Corporate Mobile-First',
      'Configuration Domaine, DNS & Déploiement SSL',
      'Tunnel de Conversion Devis & WhatsApp',
    ],
    brandColors: ['#060425', '#0029CC', '#E62E2D', '#FFFFFF'],
    liveUrl: 'https://kennykaylogistics.net',
    // Swap with your desktop/mobile website mockup placed in `public/portfolio/`:
    thumbnail: '/portfolio/kennykay-web.jpg',
    gallery: ['/portfolio/kennykay-web.jpg'],
  },

  // --------------------------------------------------------------------------
  // 3. STARTER TEMPLATE: AI VIDEOS
  // Paste your YouTube video ID into `youtubeId` (e.g. 'abc123XYZ00')
  // --------------------------------------------------------------------------
  {
    id: 'ai-commercial-video-showcase',
    title: 'Performance AI Commercial Video Spot',
    client: 'AI Commercial Campaign',
    category: 'AI Videos',
    featuredOnHome: true,
    challenge:
      'Static product ads were hitting audience fatigue while traditional commercial film shoots demanded multi-week lead times and high location budgets.',
    challenge_fr:
      'Les publicités statiques perdaient en performance tandis que les tournages classiques exigeaient des délais longs et des budgets lourds.',
    strategy:
      'Engineered hook-driven 30-second AI commercial angles built around realistic environments, authentic representation, and crisp 3-second opening hooks for paid social testing.',
    strategy_fr:
      "Conception de spots commerciaux IA de 30 secondes centrés sur des accroches percutantes dès les 3 premières secondes, des décors réalistes et des angles de test créatif.",
    summary:
      'Produced a cinema-grade AI commercial video campaign delivered in widescreen (16:9) and vertical (9:16) cuts with commercial scripting, sound design, and bilingual voiceover.',
    summary_fr:
      'Production complète de spots publicitaires IA livrés en formats 16:9 et 9:16 avec scénario commercial, design sonore et voix off bilingue.',
    deliverables: [
      'Hook-Driven Commercial Script & Angles',
      '30-Second Master AI Commercial Film',
      '16:9 Widescreen & 9:16 Vertical Cuts',
      'Sound Design & Voiceover Mastering',
    ],
    deliverables_fr: [
      'Scénario Commercial & Angles Créatifs',
      'Spot Commercial IA Principal (30s)',
      'Déclinaisons 16:9 Paysage & 9:16 Vertical',
      'Design Sonore & Mixage Voix Off',
    ],
    // Replace with your local video cover image in `public/portfolio/`:
    thumbnail: '/portfolio/ai-video-01-thumb.jpg',
    gallery: ['/portfolio/ai-video-01-thumb.jpg'],
    // PASTE YOUR YOUTUBE VIDEO ID BELOW (from https://youtu.be/<VIDEO_ID>):
    youtubeId: '',
  },

  // --------------------------------------------------------------------------
  // 4. STARTER TEMPLATE: LOGOS
  // Replace title, client, challenge, strategy, colors & image paths anytime
  // --------------------------------------------------------------------------
  {
    id: 'geometric-logo-monogram-suite',
    title: 'Custom Geometric Logo & Monogram Collection',
    client: 'Selected Brand Marks',
    category: 'Logos',
    featuredOnHome: false,
    challenge:
      'Ambitious founders frequently outgrow generic template marks that fail to differentiate in competitive sectors or break down at small digital sizes.',
    challenge_fr:
      'Les entreprises en croissance dépassent vite les logos génériques qui manquent de distinction ou perdent en lisibilité sur mobile.',
    strategy:
      'Construct every mark from first geometric principles—anchoring each silhouette to a distinct strategic brand attribute and disciplined optical balance.',
    strategy_fr:
      'Construction de chaque marque sur grille géométrique sur mesure, reliant la silhouette visuelle à un axe de positionnement clair.',
    summary:
      'A curated suite of custom monograms, wordmarks, and monochrome lockups delivered as print-ready and web-ready vector master packages.',
    summary_fr:
      'Sélection de monogrammes, logotypes et déclinaisons monochromes livrés en packs vectoriels maîtres pour le print et le digital.',
    deliverables: [
      'Brand Positioning & Mark Exploration',
      'Custom Geometric Logo & Monogram',
      'Clear-Space & Monochrome Lockups',
      'Master Vector Files (SVG, EPS, PNG)',
    ],
    deliverables_fr: [
      'Exploration Stratégique & Positionnement',
      'Logo Géométrique & Monogramme sur Mesure',
      'Déclinaisons Monochrome & Zones de Protection',
      'Fichiers Vectoriels Maîtres (SVG, EPS, PNG)',
    ],
    brandColors: ['#0B0B0D', '#FFF000', '#F8F8F6'],
    // Drop your logo showcase image into `public/portfolio/` and update below:
    thumbnail: '/portfolio/logo-showcase-01.jpg',
    gallery: ['/portfolio/logo-showcase-01.jpg'],
  },

  // --------------------------------------------------------------------------
  // 5. STARTER TEMPLATE: FLYERS & SOCIAL
  // Structured for curated multi-brand flyer collections & social strategies
  // Add as many flyer/social slides as you like inside `gallery: [...]`
  // --------------------------------------------------------------------------
  {
    id: 'promotional-flyers-social-campaign',
    title: 'Curated Campaign Flyers & Social Strategy Collection',
    client: 'Multi-Brand Campaign Archive',
    category: 'Flyers & Social',
    featuredOnHome: false,
    challenge:
      'Disjointed promotional graphics and inconsistent posting calendars dilute brand recall and cause audiences to scroll past key offers.',
    challenge_fr:
      'Des visuels promotionnels disparates et des calendriers irréguliers affaiblissent la mémorisation de marque et freinent la conversion.',
    strategy:
      'Structured monthly content pillars and high-contrast visual hierarchies so every print flyer, carousel, and promotional graphic communicates one clear offer and direct CTA in under three seconds.',
    strategy_fr:
      "Structuration de piliers éditoriaux mensuels et de hiérarchies visuelles à fort contraste afin que chaque flyer et carrousel transmette une offre claire et un appel à l'action en moins de trois secondes.",
    summary:
      'A multi-brand collection of high-impact print/digital flyers, product showcase carousels, and cohesive social media feed systems built for consistent commercial growth.',
    summary_fr:
      'Collection multi-marques de flyers print et digitaux à fort impact, carrousels produits et grilles sociales cohérentes orientées croissance.',
    deliverables: [
      'Monthly Content Pillars & Campaign Roadmap',
      'High-Impact Print & Digital Flyers',
      'Conversion Carousels & Social Graphics',
      'Visual Feed Consistency & Page Stewardship',
    ],
    deliverables_fr: [
      'Piliers Éditoriaux & Feuille de Route Campagne',
      'Flyers Promotionnels Print & Digitaux',
      'Carrousels de Conversion & Visuels Sociaux',
      'Cohérence Visuelle & Gestion Mensuelle',
    ],
    brandColors: ['#0E0E11', '#FFF000', '#222227', '#FFFFFF'],
    // Drop your curated flyer / social campaign images into `public/portfolio/` and list them below:
    thumbnail: '/portfolio/flyers-social-01.jpg',
    gallery: [
      '/portfolio/flyers-social-01.jpg',
      '/portfolio/flyers-social-02.jpg',
    ],
  },
];
