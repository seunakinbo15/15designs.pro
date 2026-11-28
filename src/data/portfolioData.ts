export type PortfolioCategory =
  | 'Brand Identity'
  | 'Websites'
  | 'Logos'
  | 'Flyers & Social'
  | 'AI Videos';

export interface PortfolioItem {
  /** Unique URL-safe identifier (used for modal state & deep links) */
  id: string;
  /** Project display title */
  title: string;
  /** Client or brand name */
  client: string;
  /** Category used by the Work page filter tabs */
  category: PortfolioCategory;
  /** Set to true to feature in the Selected Work section on the Homepage (max 4 shown) */
  featuredOnHome: boolean;
  /** 2–3 concise sentences describing the business problem & creative execution */
  summary: string;
  /** Optional French summary (falls back to `summary` if omitted) */
  summary_fr?: string;
  /** List of concrete deliverables shown in the Case Study modal */
  deliverables: string[];
  /** Optional French deliverables list (falls back to `deliverables` if omitted) */
  deliverables_fr?: string[];
  /** Optional hex color codes rendered as interactive swatches in the modal */
  brandColors?: string[];
  /**
   * Local cover image path stored in `/public/portfolio/`
   * Example: '/portfolio/kennykay-01-hero.jpg'
   */
  thumbnail: string;
  /**
   * Optional array of local image paths in `/public/portfolio/` for multi-slide case studies
   * (e.g., brand guideline spreads, flyer sets, or desktop/mobile website screens)
   */
  gallery?: string[];
  /**
   * Optional live website URL (renders a prominent "Visit Live Site" button in the modal)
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
 * How to update or add projects:
 * 1. Drop your JPG/PNG/WebP images into `public/portfolio/`
 * 2. Reference them below as `/portfolio/your-filename.jpg`
 * 3. For Website projects, add `liveUrl: 'https://...'`
 * 4. For AI Video projects, paste the YouTube video ID into `youtubeId: '...'`
 * 5. Set `featuredOnHome: true` on up to 3–4 flagship projects for the Homepage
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
    summary:
      "Replaced legacy freight clip-art with a geometric 'Aerodynamic Velocity K' monogram engineered around four multimodal freight pillars. Built an executive visual system pairing Deep Obsidian Navy (#060425) and Pure White (#FFFFFF) with Signal Crimson (#E62E2D) and Intermodal Cobalt Blue (#0029CC), standardised on Open Sans across fleet wraps, customs waybills, and digital portals.",
    summary_fr:
      "Remplacement des anciens visuels fret par un monogramme géométrique « Aerodynamic Velocity K » articulé autour de quatre piliers multimodaux. Système visuel institutionnel associant Bleu Nuit Obsidienne (#060425) et Blanc Pur (#FFFFFF) au Rouge Signal (#E62E2D) et Bleu Cobalt (#0029CC), standardisé sur Open Sans pour la flotte, les bordereaux douaniers et les portails digitaux.",
    deliverables: [
      'Custom Monogram & Lockup System',
      '4-Colour & Open Sans Typography System',
      '30-Page Brand Identity Guidelines',
      'Fleet & Signage Applications',
    ],
    deliverables_fr: [
      'Monogramme sur Mesure & Déclinaisons Logo',
      'Système 4 Couleurs & Typographie Open Sans',
      'Charte Graphique Complète (30 Pages)',
      'Habillage de Flotte & Signalétique',
    ],
    brandColors: ['#060425', '#0029CC', '#E62E2D', '#FFFFFF'],
    liveUrl: 'https://kennykaylogistics.net',
    // Upload your 5 KennyKay images into `public/portfolio/` with these filenames:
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
    summary:
      'Designed, built, and deployed a high-converting corporate web platform engineered for cross-border freight inquiries, customs clearance credibility, and instant WhatsApp quotation routing. Configured custom domain DNS, mobile-first performance, and clear service architecture.',
    summary_fr:
      "Conception, développement et déploiement d'un site corporate à forte conversion pour les demandes de fret international, la crédibilité douanière et les devis instantanés via WhatsApp, avec nom de domaine personnalisé et performances mobiles optimisées.",
    deliverables: [
      'Mobile-Responsive Corporate Website',
      'Custom Domain & SSL Deployment',
      'Freight Service & Inquiry Architecture',
      'WhatsApp Direct Lead Conversion',
    ],
    deliverables_fr: [
      'Site Corporate Mobile-First',
      'Configuration Domaine & Déploiement SSL',
      'Architecture des Services Fret & Devis',
      'Conversion Directe via WhatsApp',
    ],
    brandColors: ['#060425', '#0029CC', '#E62E2D', '#FFFFFF'],
    liveUrl: 'https://kennykaylogistics.net',
    // Swap with your desktop/mobile website mockup placed in `public/portfolio/`:
    thumbnail: '/portfolio/kennykay-web.jpg',
    gallery: ['/portfolio/kennykay-web.jpg'],
  },

  // --------------------------------------------------------------------------
  // 3. STARTER TEMPLATE: AI VIDEOS (Paste your YouTube Video ID in `youtubeId`)
  // --------------------------------------------------------------------------
  {
    id: 'ai-commercial-video-showcase',
    title: '30-Second Commercial Brand Spot',
    client: 'Commercial AI Film Production',
    category: 'AI Videos',
    featuredOnHome: true,
    summary:
      'Directed and produced a scroll-stopping 30-second AI commercial video ad engineered for paid social and flagship product launches. Crafted with realistic environments, authentic representation, and bilingual voiceover pacing—delivered in days without studio shoot overhead.',
    summary_fr:
      "Réalisation et production d'un spot commercial IA de 30 secondes conçu pour les campagnes sociales payantes et lancements produits, avec décors réalistes, représentation authentique et rythme voix off bilingue.",
    deliverables: [
      '30-Second Master Commercial Spot',
      '16:9 Widescreen & 9:16 Reels Cuts',
      'Commercial Script & Storyboard',
      'Sound Design & Voiceover Mastering',
    ],
    deliverables_fr: [
      'Spot Commercial Principal 30 Secondes',
      'Formats 16:9 Paysage & 9:16 Vertical',
      'Scénario Commercial & Storyboard',
      'Design Sonore & Mixage Voix Off',
    ],
    // Replace with your local video cover image in `public/portfolio/`:
    thumbnail: '/portfolio/ai-video-01-thumb.jpg',
    gallery: ['/portfolio/ai-video-01-thumb.jpg'],
    // PASTE YOUR YOUTUBE VIDEO ID BELOW (e.g., 'abc123XYZ00' from https://youtu.be/abc123XYZ00):
    youtubeId: '',
  },

  // --------------------------------------------------------------------------
  // 4. STARTER TEMPLATE: LOGOS (Replace text, colors & image paths anytime)
  // --------------------------------------------------------------------------
  {
    id: 'geometric-logo-monogram-suite',
    title: 'Geometric Logo & Monogram Suite',
    client: 'Executive Brand Marks',
    category: 'Logos',
    featuredOnHome: false,
    summary:
      'Custom-constructed geometric brand marks engineered on mathematical grids for razor-sharp legibility across signage, corporate stationery, packaging, and digital favicons. Zero generic templates or stock icons.',
    summary_fr:
      "Création de marques et monogrammes géométriques construits sur grilles mathématiques pour une lisibilité irréprochable sur la signalétique, la papeterie, le packaging et les supports digitaux.",
    deliverables: [
      'Primary Geometric Mark & Wordmark',
      'Monochrome & Reversed Lockups',
      'Grid Construction & Clear-Space Rules',
      'Vector Print & Web Master Files (SVG, EPS, PNG)',
    ],
    deliverables_fr: [
      'Marque Géométrique & Logotype Principal',
      'Versions Monochrome & Négatif',
      'Grille de Construction & Zones de Protection',
      'Fichiers Maîtres Vectoriels Print & Web',
    ],
    brandColors: ['#0B0B0D', '#FFF000', '#F8F8F6'],
    // Drop your logo showcase image into `public/portfolio/` and update the path below:
    thumbnail: '/portfolio/logo-showcase-01.jpg',
    gallery: ['/portfolio/logo-showcase-01.jpg'],
  },

  // --------------------------------------------------------------------------
  // 5. STARTER TEMPLATE: FLYERS & SOCIAL (Replace text & gallery paths anytime)
  // --------------------------------------------------------------------------
  {
    id: 'promotional-flyers-social-campaign',
    title: 'Promotional Flyers & Social Campaign Suite',
    client: 'Campaign & Growth Retainer',
    category: 'Flyers & Social',
    featuredOnHome: false,
    summary:
      'High-contrast promotional print flyers, product launch carousels, and cohesive social media campaign graphics built to clarify commercial offers and turn feed impressions into direct WhatsApp inquiries.',
    summary_fr:
      "Flyers promotionnels print et digitaux à fort contraste, carrousels de lancement produit et visuels de campagnes sociales conçus pour clarifier l'offre commerciale et convertir l'audience.",
    deliverables: [
      'Print-Ready Promotional Flyers (A5 / A4)',
      'Instagram, LinkedIn & WhatsApp Status Graphics',
      'Product Offer & Pricing Layouts',
      'Monthly Visual Feed Direction',
    ],
    deliverables_fr: [
      'Flyers Promotionnels Prêts pour Impression',
      'Visuels Instagram, LinkedIn & Statuts WhatsApp',
      'Mises en Page Offres & Tarifs Produits',
      'Direction Visuelle Mensuelle de Flux',
    ],
    brandColors: ['#0E0E11', '#FFF000', '#222227', '#FFFFFF'],
    // Drop your flyer / social campaign images into `public/portfolio/` and update below:
    thumbnail: '/portfolio/flyers-social-01.jpg',
    gallery: [
      '/portfolio/flyers-social-01.jpg',
      '/portfolio/flyers-social-02.jpg',
    ],
  },
];
