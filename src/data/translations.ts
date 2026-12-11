export type Language = 'en' | 'fr';

export const WHATSAPP_NUMBER = '2348129449689';
export const WHATSAPP_DISPLAY = '+234 812 944 9689';
export const CONTACT_EMAIL = 'info@15designs.pro';
export const SITE_DOMAIN = '15designs.pro';
export const FACEBOOK_URL = 'https://www.facebook.com/share/1AQbqDz4Ye/';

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
      cta: 'Book Strategy Call',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      langSwitch: 'Switch language',
    },
    whatsappDefaultMessage:
      'Hello 15Designs, I would like to book a Brand & Creative Strategy Session to discuss our brand positioning, website, AI commercial video, or social media growth.',
    home: {
      badge: 'Creative Strategy & Brand Growth Agency · EN & FR',
      headline: 'Strategy-first design built for brand growth.',
      headlineLine1: 'Strategy-first design',
      headlineLine2: 'built for brand growth.',
      positioning:
        'Taking ambitious businesses from strategic brand positioning and visual identity through to high-converting websites, AI commercial video campaigns, and strategic social media management.',
      primaryCta: 'Book a Strategy Session',
      secondaryCta: 'Explore Selected Work',
      heroImageAlt:
        '15Designs creative strategy desk with Swiss grid layouts, typography sheets, drafting tools, and electric yellow color swatch',
      heroCaption: 'Creative Strategy · Brand Identity · Web · AI Video',
      pillarsEyebrow: 'Strategy-First 4-Stage Pipeline',
      pillarsHeading: 'Every visual asset anchored in commercial strategy.',
      pillarsSubheading:
        'We take businesses through a unified four-stage pipeline—from competitive brand positioning and identity systems to conversion websites, performance AI video campaigns, and ongoing brand stewardship.',
      viewServices: 'Explore Full Strategy Pipeline',
      strategyCta: 'Book Brand & Creative Strategy Session',
      emailCta: 'Email info@15designs.pro',
      workEyebrow: 'Selected Work',
      workHeading: 'Positioning challenges solved through strategic craft.',
      workSubheading:
        'Flagship corporate identities, high-converting websites, and performance campaigns engineered for real business growth.',
      viewAllWork: 'View All Work',
      bannerEyebrow: 'Brand & Creative Strategy Session',
      bannerHeading: 'Ready to align your brand strategy with commercial growth?',
      bannerCopy:
        'Whether you need sharper positioning and corporate identity, a high-converting website, hook-driven AI video ads, or monthly brand management, let us map your next move.',
      bannerWhatsapp: 'Book Strategy Session',
      bannerContact: 'Project Brief Form',
    },
    pillars: [
      {
        number: '01.',
        stage: 'Stage 01 · Positioning & Identity',
        slug: 'creative-strategy-brand-identity',
        title: 'Creative Strategy & Brand Identity',
        shortDesc:
          'Brand positioning, competitive audits, messaging architecture, custom logo systems, comprehensive brand guidelines, corporate profiles, and CAC business registration.',
        outcome: 'Own an unmistakable market position backed by institutional trust.',
        deliverables: [
          'Brand positioning, competitive audits & messaging architecture',
          'Custom geometric logo & monogram lockup systems',
          'Comprehensive brand identity guidelines & colour architecture',
          'Executive corporate profiles, stationery & fleet signage',
          'CAC business registration & corporate compliance foundation',
        ],
      },
      {
        number: '02.',
        stage: 'Stage 02 · Conversion Web',
        slug: 'conversion-focused-website-design-development',
        title: 'Conversion-Focused Website Design & Development',
        shortDesc:
          'User-journey mapping, persuasive copy structure, mobile-responsive corporate websites, landing pages, custom domain setup, and high-speed deployment.',
        outcome: 'Turn digital attention into qualified inquiries around the clock.',
        deliverables: [
          'User-journey mapping & persuasive copy structure',
          'Mobile-responsive corporate websites & landing pages',
          'Custom domain setup, DNS & SSL configuration',
          'Direct WhatsApp & structured brief conversion flows',
          'High-speed static & cloud performance deployment',
        ],
      },
      {
        number: '03.',
        stage: 'Stage 03 · Performance Creative',
        slug: 'performance-ai-commercial-videos-campaign-creative',
        title: 'Performance AI Commercial Videos & Campaign Creative',
        shortDesc:
          'Hook-driven AI commercial video ads, creative testing angles, product promos, social media graphics, and high-impact promotional flyers.',
        outcome: 'Stop the scroll and generate measurable campaign response fast.',
        deliverables: [
          'Hook-driven AI commercial video ads (16:9 & 9:16)',
          'Creative testing angles & commercial scriptwriting',
          'Product promos & seasonal launch campaign reels',
          'High-impact print & digital promotional flyers',
          'Cohesive social media graphics & conversion carousels',
        ],
      },
      {
        number: '04.',
        stage: 'Stage 04 · Brand Growth',
        slug: 'strategic-social-media-brand-management',
        title: 'Strategic Social Media & Brand Management',
        shortDesc:
          'Monthly content pillars, campaign roadmaps, visual feed consistency, and ongoing page & brand management retainers.',
        outcome: 'Compound market authority and brand recall month after month.',
        deliverables: [
          'Monthly content pillars & strategic campaign roadmaps',
          'Visual feed consistency & art-directed publishing calendars',
          'End-to-end promotional & seasonal campaign execution',
          'Ongoing social page & brand management retainers',
          'Structured performance tracking & creative iteration',
        ],
      },
    ],
    services: {
      eyebrow: 'Strategy-First Services',
      headline: 'A four-stage pipeline from positioning to sustained growth.',
      intro:
        'At 15Designs, design never starts with decoration. Every logo, website, AI commercial video, flyer, and monthly content calendar is rooted in commercial creative strategy built to win trust and convert buyers.',
      deliverablesLabel: 'Strategic & Creative Deliverables',
      outcomeLabel: 'Commercial Outcome',
      discussService: 'Book a Strategy Session for this stage',
      processEyebrow: 'How We Execute',
      processHeading: 'Strategy-led execution without agency drag.',
      processSteps: [
        {
          number: '01.',
          title: 'Competitive Audit & Positioning',
          description:
            'We audit your market category, buyer objections, and messaging gaps to establish a clear strategic angle before a single visual is drawn.',
        },
        {
          number: '02.',
          title: 'Creative Systems & Web Build',
          description:
            'We engineer custom geometric brand identities, conversion-focused websites, hook-driven AI video ads, and promotional flyers under one unified standard.',
        },
        {
          number: '03.',
          title: 'Launch & Growth Retainers',
          description:
            'We deploy your live digital presence, roll out campaign creative, and compound your market visibility through ongoing strategic brand management.',
        },
      ],
      ctaEyebrow: 'Book a Brand & Creative Strategy Session',
      ctaHeading: 'Ready to turn strategic clarity into commercial growth?',
      ctaCopy:
        'Book a Brand & Creative Strategy Session directly via WhatsApp or email info@15designs.pro—or explore our categorised Work showcase to inspect real case studies.',
      ctaStrategyButton: 'Book Brand & Creative Strategy Session',
      ctaWorkLink: 'Explore Our Work',
      ctaEmail: 'Email info@15designs.pro',
    },
    work: {
      eyebrow: 'Work Showcase',
      headline: 'Strategy-led brand, web, campaign & AI video work.',
      intro:
        'Explore our categorised agency output across corporate identities, live websites, custom logos, promotional flyer collections, and AI commercial films. Click any project to inspect the challenge, creative strategy, deliverables, and live previews.',
      filters: {
        All: 'All',
        'Brand Identity': 'Brand Identity',
        Websites: 'Websites',
        Logos: 'Logos',
        'Flyers & Social': 'Flyers & Social',
        'AI Videos': 'AI Videos',
      },
      viewCaseStudy: 'View Case Study',
      liveBadge: 'Live Site',
      emptyState: 'No projects currently listed in this category.',
      ndaTitle: 'Private & Institutional Archive',
      ndaText:
        'Additional corporate, financial, and institutional case studies are available privately upon request due to non-disclosure agreements.',
      ndaCta: 'Request private credentials',
      modal: {
        close: 'Close case study modal',
        challenge: 'The Challenge',
        strategy: 'Creative Strategy',
        executionSummary: 'Execution Summary',
        overview: 'Project Overview',
        deliverables: 'Key Deliverables',
        brandPalette: 'Brand Colour System',
        copyHex: 'Click to copy hex code',
        visitLiveSite: 'Visit Live Site',
        startSimilar: 'Book a Strategy & Project Call',
        ctaPrompt: 'Ready to bring strategy-led creative execution to your brand?',
        prevSlide: 'Previous visual',
        nextSlide: 'Next visual',
        slideLabel: 'View slide',
        videoSlotNote: 'AI Commercial Video Showcase',
      },
    },
    about: {
      eyebrow: 'About 15Designs Limited',
      headline: 'A Creative Strategy & Brand Growth Agency for ambitious businesses.',
      lead: '15Designs Limited bridges the gap between the real quality of your business and how the market perceives you—unifying strategic brand positioning, visual identity, conversion web development, AI commercial videos, and ongoing brand management in English and French.',
      storyParagraph1:
        'Too many capable businesses lose enterprise contracts, investor confidence, or customer attention because their brand positioning, website, and campaigns feel fragmented. We eliminate that gap by anchoring every design decision in commercial strategy.',
      storyParagraph2:
        'Operating across English- and French-speaking markets, we partner with founders and established companies from corporate registration and positioning audits all the way to live websites, hook-driven AI video ads, and monthly social retainers.',
      principlesEyebrow: 'Core Principles',
      principlesHeading: 'How we maintain standards on every brief.',
      principles: [
        {
          number: '01.',
          title: 'Strategy Before Aesthetics',
          description:
            'Every logo, website layout, and video hook starts with competitive positioning and buyer psychology—so visuals work hard commercially, not just decoratively.',
        },
        {
          number: '02.',
          title: 'Custom Geometric Craftsmanship',
          description:
            'Zero generic templates or recycled stock marks. Every brand system and digital touchpoint is built from first geometric principles to remain unmistakable at any scale.',
        },
        {
          number: '03.',
          title: 'Full-Funnel Execution Speed',
          description:
            'Ambitious teams cannot afford months lost between disconnected vendors. We combine lean strategy, modern web engineering, and agile AI video workflows to ship at speed.',
        },
      ],
      advisoryTitle: 'Corporate Foundation & CAC Registration Advisory',
      advisoryText:
        'As part of our Stage 01 Creative Strategy & Brand Identity pillar, 15Designs Limited supports founders with CAC business registration and statutory compliance advisory so new ventures launch on solid legal and brand footing.',
      ctaHeading: 'Ready for a strategic creative partner?',
      ctaButton: 'Book Strategy Session',
    },
    contact: {
      eyebrow: 'Contact',
      headline: 'Book a Brand & Creative Strategy Session.',
      intro:
        'Connect directly on WhatsApp for rapid scoping, email info@15designs.pro, follow our updates on Facebook, or complete the brief below to send a structured project summary.',
      whatsappCardTitle: 'Direct WhatsApp',
      whatsappCardDesc:
        'Fastest route to book a Brand & Creative Strategy Session, scope a website build, or plan an AI commercial video campaign. Message opens pre-filled in English.',
      whatsappCardCta: 'Open WhatsApp Chat',
      emailCardTitle: 'Direct Email',
      emailCardDesc:
        'Ideal for formal RFPs, corporate credentials requests, and NDA-protected strategy briefs.',
      emailCardCta: 'Send Email',
      copyEmail: 'Copy Email',
      emailCopied: 'Copied',
      socialTitle: 'Official Social Channel',
      facebookLabel: 'Follow 15Designs on Facebook',
      facebookDesc: 'Latest brand launches, creative strategy insights, and campaign highlights.',
      facebookCta: 'Visit Facebook Page',
      formHeading: 'Strategy & Project Intake Brief',
      formSubheading:
        'Complete the fields below to launch a structured brief directly via WhatsApp or your email client—zero third-party tracking or form database storage.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex Morgan',
      companyLabel: 'Company / Brand',
      companyPlaceholder: 'Acme Holdings',
      servicesLabel: 'Service Needed',
      briefLabel: 'Project Brief & Goals',
      briefPlaceholder:
        'Briefly describe your positioning goals, deliverables needed, or target launch window...',
      sendWhatsapp: 'Send Brief via WhatsApp',
      sendEmail: 'Send Brief via Email',
      errorName: 'Please enter your name.',
      errorBrief: 'Please share a short summary of your project brief.',
      launchedFeedback:
        'Your structured brief has been formatted and opened. If your app did not launch automatically, use the direct WhatsApp or Email cards above.',
      serviceOptions: [
        'Creative Strategy & Brand Identity',
        'Conversion-Focused Website Design & Development',
        'Performance AI Commercial Videos & Campaign Creative',
        'Strategic Social Media & Brand Management',
      ],
    },
    footer: {
      tagline:
        'Creative Strategy & Brand Growth Agency—brand positioning, visual identity, conversion websites, AI commercial videos, and strategic social media management.',
      navigation: 'Navigation',
      direct: 'Direct & Social',
      facebook: 'Facebook · 15Designs',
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
      cta: 'Session Stratégie',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
      themeToLight: 'Passer en mode clair',
      themeToDark: 'Passer en mode sombre',
      langSwitch: 'Changer de langue',
    },
    whatsappDefaultMessage:
      "Bonjour 15Designs, je souhaite réserver une Session de Stratégie de Marque & Création pour discuter de notre positionnement, site web, vidéo commerciale IA ou gestion sociale.",
    home: {
      badge: 'Agence Stratégie Créative & Croissance de Marque · FR & EN',
      headline: 'La stratégie créative au service de votre croissance.',
      headlineLine1: 'La stratégie créative',
      headlineLine2: 'au service de votre croissance.',
      positioning:
        "Nous accompagnons les entreprises ambitieuses du positionnement stratégique et de l'identité visuelle jusqu'aux sites web à forte conversion, campagnes vidéo IA et gestion stratégique des réseaux sociaux.",
      primaryCta: 'Réserver une session',
      secondaryCta: 'Explorer nos projets',
      heroImageAlt:
        'Bureau de stratégie créative 15Designs avec grilles typographiques suisses, outils de dessin géométrique et nuancier jaune électrique',
      heroCaption: 'Stratégie Créative · Identité · Web · Vidéo IA',
      pillarsEyebrow: 'Pipeline Stratégique en 4 Étapes',
      pillarsHeading: 'Chaque livrable visuel ancré dans une stratégie commerciale.',
      pillarsSubheading:
        'Un parcours intégré en quatre étapes—du positionnement concurrentiel et de l’identité visuelle jusqu’aux sites orientés conversion, campagnes vidéo IA et gestion continue de marque.',
      viewServices: 'Découvrir nos 4 étapes',
      strategyCta: 'Réserver une Session Stratégie & Création',
      emailCta: 'Écrire à info@15designs.pro',
      workEyebrow: 'Projets Sélectionnés',
      workHeading: 'Des défis de positionnement résolus par la stratégie.',
      workSubheading:
        "Identités corporate, sites web performants et campagnes créatives conçus pour générer une croissance mesurable.",
      viewAllWork: 'Voir tous les projets',
      bannerEyebrow: 'Session de Stratégie de Marque & Création',
      bannerHeading: 'Prêt à aligner votre stratégie de marque sur votre croissance ?',
      bannerCopy:
        "Qu'il s'agisse de clarifier votre positionnement, lancer un site web performant, produire des spots vidéo IA percutants ou structurer vos réseaux sociaux, définissons votre feuille de route.",
      bannerWhatsapp: 'Réserver sur WhatsApp',
      bannerContact: 'Formulaire de brief',
    },
    pillars: [
      {
        number: '01.',
        stage: 'Étape 01 · Positionnement & Identité',
        slug: 'creative-strategy-brand-identity',
        title: 'Stratégie Créative & Identité de Marque',
        shortDesc:
          "Positionnement de marque, audits concurrentiels, architecture de message, systèmes de logos sur mesure, chartes graphiques complètes, profils corporate et immatriculation CAC.",
        outcome: 'Occuper une position claire et crédible dès le premier contact.',
        deliverables: [
          'Positionnement de marque, audit concurrentiel & messages clés',
          'Systèmes de logos et monogrammes géométriques sur mesure',
          'Chartes graphiques complètes et systèmes chromatiques',
          "Profils corporate, papeterie de direction & signalétique flotte",
          'Immatriculation CAC et fondation de conformité entreprise',
        ],
      },
      {
        number: '02.',
        stage: 'Étape 02 · Web Orienté Conversion',
        slug: 'conversion-focused-website-design-development',
        title: 'Design & Développement Web Orienté Conversion',
        shortDesc:
          'Cartographie du parcours client, structure éditoriale persuasive, sites corporate mobiles, landing pages, nom de domaine personnalisé et déploiement ultra-rapide.',
        outcome: "Transformer votre trafic digital en demandes qualifiées 24h/24.",
        deliverables: [
          'Cartographie du parcours utilisateur & rédaction persuasive',
          'Sites corporate mobile-first et pages de destination',
          'Configuration nom de domaine, DNS & certificat SSL',
          'Tunnels de conversion directs WhatsApp & formulaires',
          'Déploiement statique et cloud haute performance',
        ],
      },
      {
        number: '03.',
        stage: 'Étape 03 · Création de Performance',
        slug: 'performance-ai-commercial-videos-campaign-creative',
        title: 'Vidéos Commerciales IA & Création de Campagnes',
        shortDesc:
          'Spots vidéo commerciaux IA à forte accroche, angles de test créatif, promos produits, visuels sociaux et flyers promotionnels à fort impact.',
        outcome: "Capter l'attention immédiatement et stimuler la demande.",
        deliverables: [
          'Spots vidéo commerciaux IA à forte accroche (16:9 & 9:16)',
          'Angles de test créatif & conception-rédaction publicitaire',
          'Promotions produits et films de lancement commercial',
          'Flyers promotionnels print et digitaux à fort impact',
          'Visuels sociaux et carrousels orientés conversion',
        ],
      },
      {
        number: '04.',
        stage: 'Étape 04 · Croissance de Marque',
        slug: 'strategic-social-media-brand-management',
        title: 'Gestion Stratégique Réseaux Sociaux & Marque',
        shortDesc:
          'Piliers éditoriaux mensuels, feuilles de route campagnes, cohérence visuelle du flux et forfaits mensuels de gestion de pages et de marque.',
        outcome: 'Renforcer durablement votre autorité et votre mémorisation.',
        deliverables: [
          'Piliers éditoriaux mensuels & feuilles de route campagnes',
          'Cohérence visuelle des flux et calendriers de publication',
          'Exécution complète des campagnes promotionnelles',
          'Forfaits mensuels de gestion de pages et de marque',
          'Suivi des performances et optimisation créative continue',
        ],
      },
    ],
    services: {
      eyebrow: 'Services Guidés par la Stratégie',
      headline: 'Un pipeline en quatre étapes du positionnement à la croissance.',
      intro:
        "Chez 15Designs, le design ne commence jamais par l'ornement. Chaque logo, site web, vidéo commerciale IA, flyer et calendrier éditorial s'appuie sur une stratégie créative conçue pour inspirer confiance et convertir.",
      deliverablesLabel: 'Livrables Stratégiques & Créatifs',
      outcomeLabel: 'Impact Commercial',
      discussService: 'Réserver une session pour cette étape',
      processEyebrow: 'Notre Méthode',
      processHeading: 'Une exécution stratégique fluide et structurée.',
      processSteps: [
        {
          number: '01.',
          title: 'Audit Concurrentiel & Positionnement',
          description:
            'Nous analysons votre marché, les objections clients et vos écarts de message afin de définir un angle stratégique précis avant la création visuelle.',
        },
        {
          number: '02.',
          title: 'Systèmes Créatifs & Développement Web',
          description:
            'Nous bâtissons vos identités géométriques, sites orientés conversion, vidéos commerciales IA et flyers sous un seul standard d’exigence.',
        },
        {
          number: '03.',
          title: 'Lancement & Forfaits Croissance',
          description:
            'Nous mettons en ligne votre présence digitale, déployons vos campagnes et amplifions votre visibilité grâce à une gestion de marque mensuelle.',
        },
      ],
      ctaEyebrow: 'Réserver une Session de Stratégie de Marque & Création',
      ctaHeading: 'Prêt à transformer la clarté stratégique en croissance ?',
      ctaCopy:
        'Réservez une Session de Stratégie de Marque & Création sur WhatsApp ou écrivez à info@15designs.pro—ou explorez notre page Projets pour examiner nos réalisations.',
      ctaStrategyButton: 'Réserver une Session Stratégie & Création',
      ctaWorkLink: 'Voir nos projets',
      ctaEmail: 'Écrire à info@15designs.pro',
    },
    work: {
      eyebrow: 'Catalogue Projets',
      headline: 'Identités, sites web, campagnes & vidéos IA stratégiques.',
      intro:
        "Explorez nos réalisations par catégorie : identités de marque, sites web en ligne, logos sur mesure, collections de flyers et spots vidéo IA. Cliquez sur un projet pour voir le défi, la stratégie créative, les livrables et les aperçus.",
      filters: {
        All: 'Tous',
        'Brand Identity': 'Identité de Marque',
        Websites: 'Sites Web',
        Logos: 'Logos',
        'Flyers & Social': 'Flyers & Social',
        'AI Videos': 'Vidéos IA',
      },
      viewCaseStudy: "Voir l'étude de cas",
      liveBadge: 'Site en ligne',
      emptyState: 'Aucun projet répertorié dans cette catégorie pour le moment.',
      ndaTitle: 'Archives Privées & Institutionnelles',
      ndaText:
        "Des études de cas corporate et institutionnelles supplémentaires sont disponibles en privé sur demande en raison d'accords de confidentialité (NDA).",
      ndaCta: 'Demander un dossier privé',
      modal: {
        close: "Fermer l'étude de cas",
        challenge: 'Le Défi',
        strategy: 'Stratégie Créative',
        executionSummary: "Résumé d'Exécution",
        overview: 'Présentation du Projet',
        deliverables: 'Livrables Clés',
        brandPalette: 'Palette Couleurs de Marque',
        copyHex: 'Cliquer pour copier le code hex',
        visitLiveSite: 'Visiter le site en ligne',
        startSimilar: 'Réserver un Appel Stratégie & Projet',
        ctaPrompt: 'Prêt à apporter cette rigueur stratégique à votre marque ?',
        prevSlide: 'Visuel précédent',
        nextSlide: 'Visuel suivant',
        slideLabel: 'Voir la diapositive',
        videoSlotNote: 'Aperçu Vidéo Commerciale IA',
      },
    },
    about: {
      eyebrow: 'À propos de 15Designs Limited',
      headline: 'Une Agence de Stratégie Créative & Croissance de Marque.',
      lead: "15Designs Limited comble l'écart entre la qualité réelle de votre entreprise et la perception du marché—en unifiant positionnement stratégique, identité visuelle, sites web orientés conversion, vidéos commerciales IA et gestion de marque en français et en anglais.",
      storyParagraph1:
        "Trop d'entreprises solides perdent des contrats majeurs ou l'attention de leurs prospects à cause d'un positionnement flou et de supports fragmentés. Nous supprimons cet écart en ancrant chaque décision visuelle dans une stratégie commerciale claire.",
      storyParagraph2:
        "Opérant sur les marchés francophones et anglophones, nous accompagnons les fondateurs et entreprises établies de l'immatriculation et de l'audit de positionnement jusqu'aux sites web en ligne, spots vidéo IA et forfaits sociaux mensuels.",
      principlesEyebrow: 'Principes Fondamentaux',
      principlesHeading: 'Notre niveau d’exigence sur chaque mandat.',
      principles: [
        {
          number: '01.',
          title: 'La Stratégie Avant l’Esthétique',
          description:
            "Chaque logo, page web et accroche vidéo part de votre positionnement concurrentiel et des attentes acheteurs afin de produire un impact commercial réel.",
        },
        {
          number: '02.',
          title: 'Maîtrise Géométrique sur Mesure',
          description:
            'Aucun modèle générique ni signe recyclé. Chaque système de marque est construit selon des principes géométriques rigoureux afin de rester reconnaissable à toute échelle.',
        },
        {
          number: '03.',
          title: 'Exécution Rapide sur Tout le Parcours',
          description:
            'Les équipes ambitieuses ne peuvent pas perdre des mois entre plusieurs prestataires. Nous unissons stratégie agile, développement web moderne et production IA rapide.',
        },
      ],
      advisoryTitle: 'Fondation Corporate & Conseil en Immatriculation CAC',
      advisoryText:
        "Dans le cadre de notre pilier Étape 01 Stratégie Créative & Identité de Marque, 15Designs Limited accompagne les fondateurs dans l'immatriculation CAC et la conformité statutaire afin de lancer chaque entreprise sur des bases solides.",
      ctaHeading: 'Prêt pour un partenaire créatif stratégique ?',
      ctaButton: 'Réserver une session',
    },
    contact: {
      eyebrow: 'Contact',
      headline: 'Réservez une Session de Stratégie de Marque & Création.',
      intro:
        'Contactez-nous sur WhatsApp pour un cadrage rapide, écrivez à info@15designs.pro, suivez nos actualités sur Facebook ou complétez le brief ci-dessous.',
      whatsappCardTitle: 'WhatsApp Direct',
      whatsappCardDesc:
        'La voie la plus rapide pour réserver une Session Stratégie & Création, cadrer un site web ou lancer une campagne vidéo IA. Le message s’ouvre pré-rempli en français.',
      whatsappCardCta: 'Ouvrir WhatsApp',
      emailCardTitle: 'E-mail Direct',
      emailCardDesc:
        'Idéal pour les appels d’offres formels, demandes de références privées et dossiers sous accord de confidentialité.',
      emailCardCta: 'Envoyer un e-mail',
      copyEmail: "Copier l'e-mail",
      emailCopied: 'Copié',
      socialTitle: 'Réseau Social Officiel',
      facebookLabel: 'Suivre 15Designs sur Facebook',
      facebookDesc: 'Nos derniers lancements de marque, conseils en stratégie créative et campagnes.',
      facebookCta: 'Visiter la page Facebook',
      formHeading: 'Brief Stratégie & Projet',
      formSubheading:
        'Complétez les champs ci-dessous pour transmettre un brief structuré directement via WhatsApp ou votre messagerie—sans base de données ni suivi tiers.',
      nameLabel: 'Votre Nom',
      namePlaceholder: 'Camille Laurent',
      companyLabel: 'Entreprise / Marque',
      companyPlaceholder: 'Groupe Horizon',
      servicesLabel: 'Service Souhaité',
      briefLabel: 'Présentation du Projet & Objectifs',
      briefPlaceholder:
        'Décrivez brièvement vos objectifs de positionnement, livrables attendus ou date de lancement souhaitée...',
      sendWhatsapp: 'Envoyer le brief via WhatsApp',
      sendEmail: 'Envoyer le brief par E-mail',
      errorName: 'Veuillez indiquer votre nom.',
      errorBrief: 'Veuillez décrire brièvement votre projet.',
      launchedFeedback:
        "Votre brief structuré a été préparé et ouvert. Si l'application ne s'est pas lancée automatiquement, utilisez les cartes WhatsApp ou E-mail ci-dessus.",
      serviceOptions: [
        'Stratégie Créative & Identité de Marque',
        'Design & Développement Web Orienté Conversion',
        'Vidéos Commerciales IA & Création de Campagnes',
        'Gestion Stratégique Réseaux Sociaux & Marque',
      ],
    },
    footer: {
      tagline:
        'Agence de Stratégie Créative & Croissance de Marque—positionnement, identité visuelle, sites web orientés conversion, vidéos commerciales IA et gestion sociale.',
      navigation: 'Navigation',
      direct: 'Contact & Réseaux',
      facebook: 'Facebook · 15Designs',
      rights: 'Tous droits réservés.',
    },
  },
} as const;
