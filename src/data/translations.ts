export type Language = 'en' | 'fr';

export const WHATSAPP_NUMBER = '2348129449689';
export const WHATSAPP_DISPLAY = '+234 812 944 9689';
export const CONTACT_EMAIL = 'info@15designs.com';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const translations = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      cta: 'Start a Project',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      langSwitch: 'Switch language',
    },
    whatsappDefaultMessage:
      'Hello 15Designs, I would like to discuss a brand identity, campaign, or AI video project for my business.',
    home: {
      badge: 'Bilingual Strategic Partner · English & French',
      headline: 'Visual clarity built for commercial growth.',
      positioning:
        'Strategic brand identity, commercial design, and AI-powered video campaigns built to earn trust and turn attention into growth.',
      primaryCta: 'Start on WhatsApp',
      secondaryCta: 'Explore Work',
      heroImageAlt:
        '15Designs creative direction desk with Swiss grid layouts, typography sheets, drafting tools, and electric yellow color swatch',
      heroCaption: 'Brand Architecture · Commercial Design · AI Film',
      pillarsEyebrow: 'Capabilities',
      pillarsHeading: 'Four disciplined pillars. One commercial objective.',
      pillarsSubheading:
        'Every engagement is engineered to strengthen market credibility, clarify your offer, and accelerate buyer decisions.',
      viewServices: 'Explore All Services',
      workEyebrow: 'Selected Work',
      workHeading: 'Commercial problems solved through design.',
      workSubheading:
        'A curated look at brand systems, launch campaigns, and AI commercial films built for ambitious organizations.',
      viewAllWork: 'View All Work',
      bannerEyebrow: 'Start a Conversation',
      bannerHeading: 'Ready to sharpen how the market sees your business?',
      bannerCopy:
        'Whether you are launching a new brand, refreshing corporate collateral, or deploying high-converting AI video ads, let us scope your next move.',
      bannerWhatsapp: 'Message on WhatsApp',
      bannerContact: 'Project Brief Form',
    },
    pillars: [
      {
        number: '01.',
        slug: 'corporate-brand-identity',
        title: 'Corporate Brand Identity',
        shortDesc:
          'Custom geometric logo systems, typography architecture, and brand guidelines engineered for institutional trust.',
        outcome: 'Command authority from the first touchpoint.',
        deliverables: [
          'Brand strategy & positioning framework',
          'Custom geometric logo & monogram systems',
          'Typography & colour architecture',
          'Comprehensive EN/FR brand guidelines',
          'Corporate stationery & identity collateral',
        ],
      },
      {
        number: '02.',
        slug: 'marketing-campaign-graphics',
        title: 'Marketing & Campaign Graphics',
        shortDesc:
          'Commercial flyers, product showcases, print and digital assets, and executive pitch decks that close deals.',
        outcome: 'Turn complex offers into immediate buyer clarity.',
        deliverables: [
          'Commercial flyers & print promotional suites',
          'Product showcases & packaging visuals',
          'Digital campaign & paid-ad static assets',
          'Executive & investor pitch decks',
          'Trade, retail, and point-of-sale collateral',
        ],
      },
      {
        number: '03.',
        slug: 'ai-video-production',
        title: 'AI Video Production & Brand Ads',
        shortDesc:
          'High-converting 30-second commercial spots, product promos, and social video ads with authentic representation.',
        outcome: 'Studio-grade commercial motion in days, not months.',
        deliverables: [
          '30-second commercial brand spots',
          'Product showcase & promotional films',
          'Social video ads (16:9, 9:16, 1:1 formats)',
          'Authentic representation & realistic environments',
          'Bilingual EN/FR script, voiceover & supers',
        ],
      },
      {
        number: '04.',
        slug: 'social-media-management',
        title: 'Social Media Management',
        shortDesc:
          'Monthly content strategy, bilingual (EN/FR) visual calendars, persuasive copywriting, and structured brand growth.',
        outcome: 'Consistent executive presence that compounds trust.',
        deliverables: [
          'Monthly commercial content strategy',
          'Bilingual (EN/FR) visual content calendars',
          'Persuasive editorial & campaign copywriting',
          'Cohesive art-directed grid architecture',
          'Structured reporting & iterative brand growth',
        ],
      },
    ],
    services: {
      eyebrow: 'Services',
      headline: 'Strategic design systems built to win business.',
      intro:
        'We partner with founders, marketing directors, and corporate teams across English- and French-speaking markets to turn visual discipline into measurable commercial momentum.',
      deliverablesLabel: 'Key Deliverables',
      outcomeLabel: 'Commercial Outcome',
      discussService: 'Discuss this service',
      processEyebrow: 'How We Work',
      processHeading: 'A clear three-stage execution model.',
      processSteps: [
        {
          number: '01.',
          title: 'Discovery & Brand Audit',
          description:
            'We audit your current market positioning, visual touchpoints, and buyer objections to pinpoint exactly where clarity is being lost.',
        },
        {
          number: '02.',
          title: 'Strategic Creative Direction',
          description:
            'We craft custom geometric brand systems, commercial campaign assets, or AI video scripts anchored in commercial goals—never generic templates.',
        },
        {
          number: '03.',
          title: 'Launch & Commercial Growth',
          description:
            'We deliver production-ready assets in English and French, equipped for immediate deployment across print, web, sales decks, and paid social.',
        },
      ],
      ctaHeading: 'Need a tailored scope for your team?',
      ctaCopy:
        'Share your objectives directly on WhatsApp or via our brief form. We respond promptly with clear timelines and next steps.',
    },
    work: {
      eyebrow: 'Portfolio',
      headline: 'Work built around real business problems.',
      intro:
        'Selected identity systems, commercial campaigns, and AI video productions designed to clarify positioning and accelerate growth.',
      filters: {
        all: 'All',
        'Brand Identity': 'Brand Identity',
        'Campaigns & Social': 'Campaigns & Social',
        'AI Video Ads': 'AI Video Ads',
      },
      viewCaseStudy: 'Read Case Study',
      emptyState: 'No projects currently listed in this category.',
      ndaTitle: 'Private & Institutional Archive',
      ndaText:
        'Additional corporate, financial, and institutional case studies are available privately upon request due to non-disclosure agreements.',
      ndaCta: 'Request private credentials',
    },
    caseStudy: {
      backToWork: 'Work',
      client: 'Client',
      sector: 'Sector',
      category: 'Discipline',
      deliverables: 'Deliverables',
      challengeHeading: '01. The Business Challenge',
      solutionHeading: '02. 15Designs Strategic Solution',
      galleryHeading: '03. Gallery & Additional Visuals',
      videoCaption: '30-Second Commercial Production Preview',
      ctaTitle: 'Need a similar outcome for your business?',
      ctaCopy:
        'Tell us what you are building or repositioning. We will outline a clear creative roadmap tailored to your commercial goals.',
      ctaWhatsapp: 'Discuss on WhatsApp',
      ctaContact: 'Submit Project Brief',
      previousProject: 'Previous Project',
      nextProject: 'Next Project',
      notFoundTitle: 'Case study not found',
      notFoundCopy:
        'The project you requested could not be located. Explore our full portfolio below.',
      notFoundCta: 'Return to Work',
      closeLightbox: 'Close preview',
    },
    about: {
      eyebrow: 'About 15Designs Limited',
      headline: 'A bilingual strategic creative partner for ambitious businesses.',
      lead: '15Designs Limited helps growing companies and established institutions bridge the gap between the quality of their work and how the market perceives them—in both English and French.',
      storyParagraph1:
        'Too many capable businesses lose enterprise contracts, investor confidence, or customer attention because their visual presence looks improvised. We exist to eliminate that gap with disciplined design craft and commercial thinking.',
      storyParagraph2:
        'Operating seamlessly across English- and French-speaking markets, we combine custom geometric brand architecture, sharp marketing collateral, and agile AI-powered video production into one cohesive partner.',
      principlesEyebrow: 'Core Principles',
      principlesHeading: 'How we maintain standards on every brief.',
      principles: [
        {
          number: '01.',
          title: 'Custom Geometric Craftsmanship',
          description:
            'Zero generic templates or recycled stock marks. Every logo, grid, and visual identity is engineered from first geometric principles so it remains unmistakable at any scale.',
        },
        {
          number: '02.',
          title: 'Commercial Clarity First',
          description:
            'Design is not decoration. Every layout, headline hierarchy, and commercial film is structured to earn immediate trust and guide decision-makers to act.',
        },
        {
          number: '03.',
          title: 'Fast Digital Execution',
          description:
            'Modern businesses cannot wait quarters for creative turnaround. We pair lean decision-making with modern production workflows to ship agency-grade work at speed.',
        },
      ],
      advisoryTitle: 'Founder & Corporate Formation Advisory',
      advisoryText:
        'Alongside our core creative and brand practice, 15Designs Limited discreetly provides corporate business registration and statutory compliance advisory for founders establishing new ventures.',
      ctaHeading: 'Looking for a long-term creative partner?',
      ctaButton: 'Start a Conversation',
    },
    contact: {
      eyebrow: 'Contact',
      headline: 'Start a direct, focused conversation.',
      intro:
        'Reach us directly on WhatsApp for rapid scoping, send an email, or complete the brief below to generate a structured project summary.',
      whatsappCardTitle: 'Direct WhatsApp',
      whatsappCardDesc:
        'Fastest route for new project inquiries, brand audits, and AI video timelines. Message opens pre-filled in English.',
      whatsappCardCta: 'Open WhatsApp Chat',
      emailCardTitle: 'Direct Email',
      emailCardDesc:
        'Ideal for formal RFPs, corporate credentials requests, and NDA-protected briefs.',
      emailCardCta: 'Send Email',
      copyEmail: 'Copy Email',
      emailCopied: 'Copied',
      formHeading: 'Project Intake Brief',
      formSubheading:
        'Complete the fields below to launch a structured brief directly via WhatsApp or your email client—zero third-party tracking or form database storage.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex Morgan',
      companyLabel: 'Company / Brand',
      companyPlaceholder: 'Acme Holdings',
      servicesLabel: 'Service Needed',
      briefLabel: 'Project Brief & Timeline',
      briefPlaceholder:
        'Briefly describe your goals, deliverables, or target launch window...',
      sendWhatsapp: 'Send Brief via WhatsApp',
      sendEmail: 'Send Brief via Email',
      errorName: 'Please enter your name.',
      errorBrief: 'Please share a short summary of your project brief.',
      launchedFeedback:
        'Your structured brief has been formatted and opened. If your app did not launch automatically, use the direct WhatsApp or Email cards above.',
      serviceOptions: [
        'Corporate Brand Identity',
        'Marketing & Campaign Graphics',
        'AI Video Production & Brand Ads',
        'Social Media Management',
      ],
    },
    footer: {
      tagline:
        'Bilingual strategic brand identity, commercial design, and AI-powered video campaigns.',
      navigation: 'Navigation',
      direct: 'Direct Contact',
      rights: 'All rights reserved.',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      work: 'Projets',
      about: 'À propos',
      contact: 'Contact',
      cta: 'Démarrer un projet',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      themeToLight: 'Passer en mode clair',
      themeToDark: 'Passer en mode sombre',
      langSwitch: 'Changer de langue',
    },
    whatsappDefaultMessage:
      "Bonjour 15Designs, je souhaite discuter d'un projet d'identité de marque, de campagne commerciale ou de vidéo publicitaire IA pour mon entreprise.",
    home: {
      badge: 'Partenaire Stratégique Bilingue · Français & Anglais',
      headline: 'La clarté visuelle au service de votre croissance.',
      positioning:
        "Identité de marque stratégique, design commercial et campagnes vidéo IA conçus pour inspirer confiance et transformer l'attention en croissance.",
      primaryCta: 'Démarrer sur WhatsApp',
      secondaryCta: 'Voir nos projets',
      heroImageAlt:
        'Bureau de direction créative 15Designs avec grilles typographiques suisses, outils de dessin géométrique et nuancier jaune électrique',
      heroCaption: 'Architecture de Marque · Design Commercial · Film IA',
      pillarsEyebrow: 'Expertises',
      pillarsHeading: 'Quatre piliers maîtrisés. Un objectif commercial.',
      pillarsSubheading:
        'Chaque mission est pensée pour renforcer votre crédibilité sur le marché, clarifier votre offre et accélérer la décision client.',
      viewServices: 'Découvrir nos services',
      workEyebrow: 'Projets Sélectionnés',
      workHeading: 'Des enjeux commerciaux résolus par le design.',
      workSubheading:
        "Sélection de systèmes d'identité, campagnes de lancement et films publicitaires IA réalisés pour des entreprises ambitieuses.",
      viewAllWork: 'Voir tous les projets',
      bannerEyebrow: 'Parlons de votre projet',
      bannerHeading: 'Prêt à élever la perception de votre entreprise ?',
      bannerCopy:
        "Qu'il s'agisse de créer une identité corporate, structurer vos supports commerciaux ou lancer des spots vidéo IA performants, définissons votre prochaine étape.",
      bannerWhatsapp: 'Écrire sur WhatsApp',
      bannerContact: 'Formulaire de brief',
    },
    pillars: [
      {
        number: '01.',
        slug: 'corporate-brand-identity',
        title: 'Identité de Marque Corporate',
        shortDesc:
          'Systèmes de logos géométriques sur mesure, architecture typographique et chartes conçues pour la crédibilité.',
        outcome: 'Imposer votre autorité dès le premier contact.',
        deliverables: [
          'Stratégie de marque & architecture de positionnement',
          'Systèmes de logos et monogrammes géométriques',
          'Architecture typographique et chromatique',
          'Chartes graphiques complètes EN/FR',
          'Papeterie corporate & supports institutionnels',
        ],
      },
      {
        number: '02.',
        slug: 'marketing-campaign-graphics',
        title: 'Design Marketing & Campagnes',
        shortDesc:
          'Flyers commerciaux, mises en valeur produits, supports print et digitaux, et pitch decks de direction.',
        outcome: 'Transformer des offres complexes en évidence commerciale.',
        deliverables: [
          'Flyers commerciaux & supports promotionnels print',
          'Mises en scène produits & visuels packaging',
          'Visuels de campagnes digitales & publicités',
          'Pitch decks de direction et investisseurs',
          'Supports salons, retail et points de vente',
        ],
      },
      {
        number: '03.',
        slug: 'ai-video-production',
        title: 'Production Vidéo IA & Spots Pub',
        shortDesc:
          'Spots commerciaux 30 secondes à forte conversion, promos produits et vidéos sociales au réalisme authentique.',
        outcome: 'Un rendu commercial studio en quelques jours.',
        deliverables: [
          'Spots commerciaux de marque (30 secondes)',
          'Films promotionnels & lancements produits',
          'Vidéos sociales (formats 16:9, 9:16 et 1:1)',
          'Représentation authentique & décors réalistes',
          'Scénario, voix off et titrages bilingues EN/FR',
        ],
      },
      {
        number: '04.',
        slug: 'social-media-management',
        title: 'Gestion des Réseaux Sociaux',
        shortDesc:
          'Stratégie éditoriale mensuelle, calendriers visuels bilingues (EN/FR), rédaction persuasive et croissance structurée.',
        outcome: 'Une présence régulière qui capitalise la confiance.',
        deliverables: [
          'Stratégie éditoriale commerciale mensuelle',
          'Calendriers visuels bilingues (EN/FR)',
          'Rédaction persuasive et orientée conversion',
          'Direction artistique cohérente des flux sociaux',
          'Suivi structuré et croissance continue de marque',
        ],
      },
    ],
    services: {
      eyebrow: 'Services',
      headline: 'Des systèmes créatifs conçus pour convaincre.',
      intro:
        "Nous accompagnons les dirigeants, directions marketing et équipes corporate sur les marchés francophones et anglophones pour transformer la rigueur visuelle en performance commerciale.",
      deliverablesLabel: 'Livrables Clés',
      outcomeLabel: 'Impact Commercial',
      discussService: 'Discuter de ce service',
      processEyebrow: 'Méthode',
      processHeading: 'Un processus clair en trois étapes.',
      processSteps: [
        {
          number: '01.',
          title: 'Audit & Diagnostic de Marque',
          description:
            "Nous analysons votre positionnement, vos points de contact visuels et les freins de vos acheteurs afin d'identifier où la clarté fait défaut.",
        },
        {
          number: '02.',
          title: 'Direction Créative Stratégique',
          description:
            'Nous concevons des systèmes géométriques sur mesure, des supports commerciaux et des scénarios vidéo IA alignés sur vos objectifs—sans modèles génériques.',
        },
        {
          number: '03.',
          title: 'Lancement & Croissance Commerciale',
          description:
            'Nous livrons des fichiers prêts pour la production en français et en anglais, immédiatement déployables sur le print, le web, vos présentations et les campagnes sociales.',
        },
      ],
      ctaHeading: 'Besoin d’un périmètre sur mesure pour votre équipe ?',
      ctaCopy:
        'Partagez vos objectifs directement sur WhatsApp ou via notre formulaire de brief. Nous répondons rapidement avec un calendrier clair.',
    },
    work: {
      eyebrow: 'Portfolio',
      headline: 'Des réalisations guidées par de vrais enjeux.',
      intro:
        "Sélection d'identités de marque, campagnes commerciales et productions vidéo IA conçues pour clarifier votre offre et accélérer votre croissance.",
      filters: {
        all: 'Tous',
        'Brand Identity': 'Identité de Marque',
        'Campaigns & Social': 'Campagnes & Social',
        'AI Video Ads': 'Vidéo Pub IA',
      },
      viewCaseStudy: "Voir l'étude de cas",
      emptyState: 'Aucun projet répertorié dans cette catégorie pour le moment.',
      ndaTitle: 'Archives Privées & Institutionnelles',
      ndaText:
        "Des études de cas corporate et institutionnelles supplémentaires sont disponibles en privé sur demande en raison d'accords de confidentialité (NDA).",
      ndaCta: 'Demander un dossier privé',
    },
    caseStudy: {
      backToWork: 'Projets',
      client: 'Client',
      sector: 'Secteur',
      category: 'Discipline',
      deliverables: 'Livrables',
      challengeHeading: '01. Le Défi Commercial',
      solutionHeading: '02. Solution Stratégique 15Designs',
      galleryHeading: '03. Galerie & Visuels Complémentaires',
      videoCaption: 'Aperçu de la Production Commerciale 30s',
      ctaTitle: "Besoin d'un résultat similaire pour votre entreprise ?",
      ctaCopy:
        'Présentez-nous votre projet ou votre repositionnement. Nous vous proposerons une feuille de route créative alignée sur vos objectifs.',
      ctaWhatsapp: 'Discuter sur WhatsApp',
      ctaContact: 'Envoyer un brief',
      previousProject: 'Projet précédent',
      nextProject: 'Projet suivant',
      notFoundTitle: 'Étude de cas introuvable',
      notFoundCopy:
        "Le projet demandé n'a pas pu être trouvé. Découvrez l'ensemble de notre portfolio ci-dessous.",
      notFoundCta: 'Retour aux projets',
      closeLightbox: "Fermer l'aperçu",
    },
    about: {
      eyebrow: 'À propos de 15Designs Limited',
      headline: 'Un partenaire créatif stratégique et bilingue pour les entreprises ambitieuses.',
      lead: "15Designs Limited accompagne les entreprises en croissance et les institutions pour aligner la qualité réelle de leur expertise avec la perception qu'en a le marché—en français comme en anglais.",
      storyParagraph1:
        "Trop d'entreprises solides perdent des contrats majeurs, la confiance d'investisseurs ou l'attention de leurs prospects à cause d'une image visuelle improvisée. Nous supprimons cet écart grâce à une exigence de design rigoureuse et une lecture commerciale claire.",
      storyParagraph2:
        "Opérant naturellement sur les marchés francophones et anglophones, nous réunissons l'architecture d'identité géométrique, le design de campagnes commerciales et la production vidéo IA au sein d'un seul partenaire agile.",
      principlesEyebrow: 'Principes Fondamentaux',
      principlesHeading: 'Notre niveau d’exigence sur chaque mandat.',
      principles: [
        {
          number: '01.',
          title: 'Maîtrise Géométrique sur Mesure',
          description:
            'Aucun modèle générique ni signe recyclé. Chaque logo, grille et système visuel est construit à partir de principes géométriques purs afin de rester reconnaissable à toute échelle.',
        },
        {
          number: '02.',
          title: 'Clarté Commerciale Avant Tout',
          description:
            "Le design n'est pas un ornement. Chaque mise en page, hiérarchie éditoriale et film commercial est structuré pour instaurer une confiance immédiate et déclencher l'action.",
        },
        {
          number: '03.',
          title: 'Exécution Digitale Rapide',
          description:
            'Les entreprises modernes ne peuvent pas attendre des trimestres pour déployer une campagne. Nous allions décisions directes et flux de production agiles pour livrer rapidement au plus haut niveau.',
        },
      ],
      advisoryTitle: "Conseil en Constitution & Conformité d'Entreprise",
      advisoryText:
        "En complément de notre activité créative, 15Designs Limited propose avec discrétion un accompagnement en immatriculation d'entreprise et conseil en conformité statutaire pour les fondateurs lançant de nouvelles structures.",
      ctaHeading: 'Vous recherchez un partenaire créatif durable ?',
      ctaButton: 'Démarrer une conversation',
    },
    contact: {
      eyebrow: 'Contact',
      headline: 'Engageons une conversation directe et efficace.',
      intro:
        'Contactez-nous sur WhatsApp pour un cadrage rapide, écrivez-nous par e-mail ou remplissez le formulaire ci-dessous pour générer un brief structuré.',
      whatsappCardTitle: 'WhatsApp Direct',
      whatsappCardDesc:
        'La voie la plus rapide pour vos demandes de projet, audits de marque et délais vidéo IA. Le message s’ouvre pré-rempli en français.',
      whatsappCardCta: 'Ouvrir WhatsApp',
      emailCardTitle: 'E-mail Direct',
      emailCardDesc:
        'Idéal pour les appels d’offres formels, demandes de références privées et dossiers sous accord de confidentialité.',
      emailCardCta: 'Envoyer un e-mail',
      copyEmail: "Copier l'e-mail",
      emailCopied: 'Copié',
      formHeading: 'Formulaire de Brief Projet',
      formSubheading:
        'Complétez les champs ci-dessous pour transmettre un brief structuré directement via WhatsApp ou votre messagerie—sans base de données ni suivi tiers.',
      nameLabel: 'Votre Nom',
      namePlaceholder: 'Camille Laurent',
      companyLabel: 'Entreprise / Marque',
      companyPlaceholder: 'Groupe Horizon',
      servicesLabel: 'Service Souhaité',
      briefLabel: 'Présentation du Projet & Échéance',
      briefPlaceholder:
        'Décrivez brièvement vos objectifs, livrables attendus ou date de lancement souhaitée...',
      sendWhatsapp: 'Envoyer le brief via WhatsApp',
      sendEmail: 'Envoyer le brief par E-mail',
      errorName: 'Veuillez indiquer votre nom.',
      errorBrief: 'Veuillez décrire brièvement votre projet.',
      launchedFeedback:
        "Votre brief structuré a été préparé et ouvert. Si l'application ne s'est pas lancée automatiquement, utilisez les cartes WhatsApp ou E-mail ci-dessus.",
      serviceOptions: [
        'Identité de Marque Corporate',
        'Design Marketing & Campagnes',
        'Production Vidéo IA & Spots Pub',
        'Gestion des Réseaux Sociaux',
      ],
    },
    footer: {
      tagline:
        'Identité de marque stratégique bilingue, design commercial et campagnes vidéo IA.',
      navigation: 'Navigation',
      direct: 'Contact Direct',
      rights: 'Tous droits réservés.',
    },
  },
} as const;
