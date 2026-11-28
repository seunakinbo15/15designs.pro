export type Language = 'en' | 'fr';

export const WHATSAPP_NUMBER = '2348129449689';
export const WHATSAPP_DISPLAY = '+234 812 944 9689';
export const CONTACT_EMAIL = 'info@15designs.pro';
export const SITE_DOMAIN = '15designs.pro';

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
      'Hello 15Designs, I would like to discuss a brand identity, website, AI commercial video, or brand management project for my business.',
    home: {
      badge: 'End-to-End Strategic Creative Agency · EN & FR',
      headline: 'Visual clarity built for commercial growth.',
      positioning:
        'From Brand Identity and Website Development to AI Commercial Videos, Promotional Flyers, and Social Media & Brand Management—built to earn trust and turn attention into growth.',
      primaryCta: 'Start on WhatsApp',
      secondaryCta: 'Explore Work',
      heroImageAlt:
        '15Designs creative direction desk with Swiss grid layouts, typography sheets, drafting tools, and electric yellow color swatch',
      heroCaption: 'Brand Identity · Websites · AI Film · Brand Management',
      pillarsEyebrow: 'End-to-End 4-Stage Pipeline',
      pillarsHeading: 'From corporate launch to compounding growth.',
      pillarsSubheading:
        'One disciplined creative partner taking ambitious businesses from foundational identity and web deployment to AI commercial campaigns and monthly brand management.',
      viewServices: 'Explore Services Pipeline',
      emailCta: 'Email info@15designs.pro',
      workEyebrow: 'Selected Work',
      workHeading: 'Commercial problems solved through design.',
      workSubheading:
        'Flagship brand identities, corporate websites, and campaign systems engineered for real commercial credibility.',
      viewAllWork: 'View All Work',
      bannerEyebrow: 'Start a Conversation',
      bannerHeading: 'Ready to sharpen how the market sees your business?',
      bannerCopy:
        'Whether you are launching a corporate identity, deploying a custom website, or producing AI commercial videos and campaign flyers, let us scope your next move.',
      bannerWhatsapp: 'Message on WhatsApp',
      bannerContact: 'Project Brief Form',
    },
    pillars: [
      {
        number: '01.',
        stage: 'Stage 01 · Foundation',
        slug: 'brand-identity-corporate-foundation',
        title: 'Brand Identity & Corporate Foundation',
        shortDesc:
          'Custom logo systems, comprehensive brand guidelines, corporate profiles, and CAC business registration & compliance.',
        outcome: 'Establish immediate institutional trust from day one.',
        deliverables: [
          'Custom geometric logo & monogram lockup systems',
          'Comprehensive brand identity guidelines & colour systems',
          'Executive corporate profiles & pitch stationery',
          'Fleet wraps, signage & print identity applications',
          'CAC business registration & statutory compliance advisory',
        ],
      },
      {
        number: '02.',
        stage: 'Stage 02 · Digital Presence',
        slug: 'website-design-web-development',
        title: 'Website Design & Web Development',
        shortDesc:
          'High-converting, mobile-responsive corporate websites, landing pages, custom domain setup, and performance deployment.',
        outcome: 'Convert traffic into qualified inquiries around the clock.',
        deliverables: [
          'High-converting corporate websites & landing pages',
          'Mobile-first responsive architecture & fast load speeds',
          'Custom domain setup, DNS & SSL configuration',
          'Direct WhatsApp & email lead-capture workflows',
          'Clean static & modern cloud performance deployment',
        ],
      },
      {
        number: '03.',
        stage: 'Stage 03 · Attention & Demand',
        slug: 'ai-commercial-videos-campaign-flyers',
        title: 'AI Commercial Videos & Campaign Flyers',
        shortDesc:
          'Scroll-stopping AI commercial video ads, product promos, social media graphics, and promotional print/digital flyers.',
        outcome: 'Command attention and drive immediate campaign response.',
        deliverables: [
          'Scroll-stopping AI commercial video ads (16:9 & 9:16)',
          'Product promos & commercial launch reels',
          'Promotional print & digital campaign flyers',
          'High-contrast social media graphics & carousels',
          'Bilingual EN/FR commercial scripting & copywriting',
        ],
      },
      {
        number: '04.',
        stage: 'Stage 04 · Ongoing Growth',
        slug: 'social-media-brand-management',
        title: 'Social Media & Brand Management',
        shortDesc:
          'Ongoing content direction, visual feed consistency, campaign execution, and monthly page & brand management retainers.',
        outcome: 'Protect brand equity and compound market visibility monthly.',
        deliverables: [
          'Ongoing creative & commercial content direction',
          'Visual feed consistency & art-directed calendars',
          'End-to-end seasonal & promotional campaign execution',
          'Monthly social page & brand management retainers',
          'Structured performance reviews & brand stewardship',
        ],
      },
    ],
    services: {
      eyebrow: 'End-to-End Services',
      headline: 'A four-stage pipeline from launch to ongoing growth.',
      intro:
        '15Designs eliminates the friction of juggling separate freelancers for registration, branding, websites, video ads, and social management. We engineer every stage under one cohesive visual standard.',
      deliverablesLabel: 'What Is Included',
      outcomeLabel: 'Commercial Outcome',
      discussService: 'Discuss this stage on WhatsApp',
      processEyebrow: 'How We Execute',
      processHeading: 'Structured delivery without agency drag.',
      processSteps: [
        {
          number: '01.',
          title: 'Discovery & Strategic Audit',
          description:
            'We audit your business goals, competitive landscape, and buyer friction to map out the exact brand, web, or campaign deliverables required.',
        },
        {
          number: '02.',
          title: 'Custom Design & Production',
          description:
            'We craft geometric brand systems, responsive websites, AI video ads, and campaign flyers from first principles—never generic templates.',
        },
        {
          number: '03.',
          title: 'Deployment & Ongoing Stewardship',
          description:
            'We deploy your live domain, hand over master files, and stay alongside your team via monthly social media and brand management retainers.',
        },
      ],
      ctaHeading: 'Ready to launch or scale your brand?',
      ctaCopy:
        'Message us directly on WhatsApp, email info@15designs.pro, or explore our categorised Work showcase to inspect real deliverables.',
      ctaWorkLink: 'Explore Our Work',
      ctaEmail: 'Email info@15designs.pro',
    },
    work: {
      eyebrow: 'Work Showcase',
      headline: 'Categorised brand, web, campaign & AI video work.',
      intro:
        'Explore our end-to-end agency output across corporate identities, live websites, custom logos, promotional flyers, and AI commercial films. Click any project to inspect deliverables, colour systems, and live previews.',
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
        overview: 'Project Overview',
        deliverables: 'Key Deliverables',
        brandPalette: 'Brand Colour System',
        copyHex: 'Click to copy hex code',
        visitLiveSite: 'Visit Live Site',
        startSimilar: 'Start a Similar Project',
        ctaPrompt: 'Want this level of clarity and execution for your business?',
        prevSlide: 'Previous visual',
        nextSlide: 'Next visual',
        slideLabel: 'View slide',
        videoSlotNote: 'AI Commercial Video Showcase',
      },
    },
    about: {
      eyebrow: 'About 15Designs Limited',
      headline: 'An end-to-end strategic creative partner for ambitious businesses.',
      lead: '15Designs Limited bridges the gap between the quality of your business and how the market perceives you—unifying corporate brand identity, web development, AI video production, and ongoing brand management in English and French.',
      storyParagraph1:
        'Too many capable businesses lose enterprise contracts, investor confidence, or customer attention because their identity, website, and marketing materials look disconnected. We eliminate that gap with disciplined design craft and commercial thinking.',
      storyParagraph2:
        'Operating across English- and French-speaking markets, we take founders and established companies from corporate registration and custom brand architecture all the way to live websites, AI commercial video ads, and monthly social retainers.',
      principlesEyebrow: 'Core Principles',
      principlesHeading: 'How we maintain standards on every brief.',
      principles: [
        {
          number: '01.',
          title: 'Custom Geometric Craftsmanship',
          description:
            'Zero generic templates or recycled stock marks. Every logo, brand manual, and website is engineered from first geometric principles so it remains unmistakable at any scale.',
        },
        {
          number: '02.',
          title: 'Commercial Clarity First',
          description:
            'Design is not decoration. Every layout, web conversion flow, promotional flyer, and commercial video is structured to earn immediate trust and move buyers to act.',
        },
        {
          number: '03.',
          title: 'Full-Stack Execution Speed',
          description:
            'Modern businesses cannot wait quarters across disconnected vendors. We combine lean decision-making with modern web and AI production workflows to ship agency-grade work at speed.',
        },
      ],
      advisoryTitle: 'Corporate Foundation & CAC Registration Advisory',
      advisoryText:
        'As part of our Stage 01 Corporate Foundation pillar, 15Designs Limited supports founders with CAC business registration and statutory compliance advisory so new ventures launch on solid legal and visual footing.',
      ctaHeading: 'Looking for a long-term creative partner?',
      ctaButton: 'Start a Conversation',
    },
    contact: {
      eyebrow: 'Contact',
      headline: 'Start a direct, focused conversation.',
      intro:
        'Reach us directly on WhatsApp for rapid scoping, email info@15designs.pro, or complete the brief below to generate a structured project summary.',
      whatsappCardTitle: 'Direct WhatsApp',
      whatsappCardDesc:
        'Fastest route for new project inquiries, website scoping, brand identity timelines, and AI video production. Message opens pre-filled in English.',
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
        'Brand Identity & Corporate Foundation',
        'Website Design & Web Development',
        'AI Commercial Videos & Campaign Flyers',
        'Social Media & Brand Management',
      ],
    },
    footer: {
      tagline:
        'End-to-end brand identity, website development, AI commercial videos, campaign flyers, and brand management.',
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
      "Bonjour 15Designs, je souhaite discuter d'un projet d'identité de marque, de site web, de vidéo commerciale IA ou de gestion de marque pour mon entreprise.",
    home: {
      badge: 'Agence Créative Stratégique Intégrée · FR & EN',
      headline: 'La clarté visuelle au service de votre croissance.',
      positioning:
        "De l'Identité de Marque et du Développement Web aux Vidéos Commerciales IA, Flyers Promotionnels et Gestion de Marque—conçus pour inspirer confiance et accélérer votre croissance.",
      primaryCta: 'Démarrer sur WhatsApp',
      secondaryCta: 'Voir nos projets',
      heroImageAlt:
        'Bureau de direction créative 15Designs avec grilles typographiques suisses, outils de dessin géométrique et nuancier jaune électrique',
      heroCaption: 'Identité de Marque · Sites Web · Vidéo IA · Gestion',
      pillarsEyebrow: 'Pipeline Intégré en 4 Étapes',
      pillarsHeading: 'Du lancement corporate à la croissance continue.',
      pillarsSubheading:
        'Un seul partenaire créatif accompagnant les entreprises ambitieuses de la fondation identitaire et du déploiement web aux campagnes vidéo IA et à la gestion mensuelle de marque.',
      viewServices: 'Découvrir nos 4 piliers',
      emailCta: 'Écrire à info@15designs.pro',
      workEyebrow: 'Projets Sélectionnés',
      workHeading: 'Des enjeux commerciaux résolus par le design.',
      workSubheading:
        "Sélection d'identités de marque, sites corporate et systèmes de campagne réalisés pour des entreprises ambitieuses.",
      viewAllWork: 'Voir tous les projets',
      bannerEyebrow: 'Parlons de votre projet',
      bannerHeading: 'Prêt à élever la perception de votre entreprise ?',
      bannerCopy:
        "Qu'il s'agisse de bâtir une identité corporate, déployer un site web sur mesure ou produire des spots vidéo IA et flyers de campagne, définissons votre prochaine étape.",
      bannerWhatsapp: 'Écrire sur WhatsApp',
      bannerContact: 'Formulaire de brief',
    },
    pillars: [
      {
        number: '01.',
        stage: 'Étape 01 · Fondation',
        slug: 'brand-identity-corporate-foundation',
        title: 'Identité de Marque & Fondation Corporate',
        shortDesc:
          "Systèmes de logos sur mesure, chartes graphiques complètes, profils d'entreprise et immatriculation CAC & conformité.",
        outcome: 'Instaurer une crédibilité institutionnelle dès le premier jour.',
        deliverables: [
          'Systèmes de logos et monogrammes géométriques sur mesure',
          'Chartes graphiques complètes et palettes corporate',
          "Profils d'entreprise et papeterie de direction",
          'Habillage de flotte, signalétique et supports imprimés',
          "Immatriculation CAC et conseil en conformité d'entreprise",
        ],
      },
      {
        number: '02.',
        stage: 'Étape 02 · Présence Digitale',
        slug: 'website-design-web-development',
        title: 'Design & Développement Web',
        shortDesc:
          'Sites corporate mobiles à forte conversion, pages de destination, configuration de domaine sur mesure et déploiement haute performance.',
        outcome: 'Convertir votre audience en prospects qualifiés 24h/24.',
        deliverables: [
          'Sites corporate et landing pages orientés conversion',
          'Architecture mobile-first ultra-rapide et responsive',
          'Configuration nom de domaine personnalisé, DNS & SSL',
          'Parcours de conversion directs WhatsApp & e-mail',
          'Déploiement statique et cloud haute performance',
        ],
      },
      {
        number: '03.',
        stage: 'Étape 03 · Visibilité & Campagnes',
        slug: 'ai-commercial-videos-campaign-flyers',
        title: 'Vidéos Commerciales IA & Flyers de Campagne',
        shortDesc:
          'Spots vidéo commerciaux IA percutants, promotions produits, visuels sociaux et flyers promotionnels print/digitaux.',
        outcome: "Capter l'attention et déclencher des demandes immédiates.",
        deliverables: [
          'Spots vidéo commerciaux IA percutants (16:9 & 9:16)',
          'Films promotionnels et lancements produits',
          'Flyers promotionnels print et digitaux haute clarté',
          'Visuels sociaux et carrousels à fort contraste',
          'Scénarisation et rédaction commerciale bilingue EN/FR',
        ],
      },
      {
        number: '04.',
        stage: 'Étape 04 · Croissance Continue',
        slug: 'social-media-brand-management',
        title: 'Gestion des Réseaux Sociaux & de Marque',
        shortDesc:
          'Direction éditoriale continue, cohérence visuelle des flux, exécution de campagnes et accompagnement mensuel de marque.',
        outcome: 'Protéger votre capital marque et amplifier votre visibilité.',
        deliverables: [
          'Direction créative et éditoriale continue',
          'Cohérence visuelle des flux et calendriers mensuels',
          'Exécution complète des campagnes promotionnelles',
          'Accompagnement mensuel des pages et gestion de marque',
          'Suivi structuré et cohérence à long terme',
        ],
      },
    ],
    services: {
      eyebrow: 'Services Intégrés',
      headline: 'Un pipeline en quatre étapes du lancement à la croissance.',
      intro:
        "15Designs supprime la friction liée à la coordination de multiples prestataires pour la création d'entreprise, le branding, le site web, les vidéos IA et les réseaux sociaux. Chaque étape suit un seul standard d'exigence.",
      deliverablesLabel: 'Ce Qui Est Inclus',
      outcomeLabel: 'Impact Commercial',
      discussService: 'Discuter de cette étape sur WhatsApp',
      processEyebrow: 'Méthode',
      processHeading: 'Une exécution structurée sans lourdeur.',
      processSteps: [
        {
          number: '01.',
          title: 'Audit & Cadrage Stratégique',
          description:
            'Nous analysons vos objectifs commerciaux, votre positionnement et les attentes de vos clients pour définir les livrables marque, web ou campagne prioritaires.',
        },
        {
          number: '02.',
          title: 'Design sur Mesure & Production',
          description:
            'Nous créons vos systèmes géométriques, sites web responsives, spots vidéo IA et flyers de campagne sur mesure—sans modèles génériques.',
        },
        {
          number: '03.',
          title: 'Déploiement & Accompagnement Continu',
          description:
            'Nous mettons en ligne votre domaine, livrons tous les fichiers maîtres et assurons votre constance via nos forfaits mensuels de gestion de marque.',
        },
      ],
      ctaHeading: 'Prêt à lancer ou accélérer votre marque ?',
      ctaCopy:
        'Contactez-nous sur WhatsApp, écrivez à info@15designs.pro ou parcourez notre page Projets pour examiner nos livrables par catégorie.',
      ctaWorkLink: 'Voir nos projets',
      ctaEmail: 'Écrire à info@15designs.pro',
    },
    work: {
      eyebrow: 'Catalogue Projets',
      headline: 'Identités, sites web, flyers & vidéos commerciales IA.',
      intro:
        "Explorez nos réalisations classées par discipline : identité de marque, sites web en ligne, logos géométriques, flyers promotionnels et vidéos IA. Cliquez sur un projet pour voir les livrables, couleurs et aperçus.",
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
        overview: 'Présentation du Projet',
        deliverables: 'Livrables Clés',
        brandPalette: 'Palette Couleurs de Marque',
        copyHex: 'Cliquer pour copier le code hex',
        visitLiveSite: 'Visiter le site en ligne',
        startSimilar: 'Lancer un projet similaire',
        ctaPrompt: 'Vous souhaitez ce niveau de clarté pour votre entreprise ?',
        prevSlide: 'Visuel précédent',
        nextSlide: 'Visuel suivant',
        slideLabel: 'Voir la diapositive',
        videoSlotNote: 'Aperçu Vidéo Commerciale IA',
      },
    },
    about: {
      eyebrow: 'À propos de 15Designs Limited',
      headline: 'Un partenaire créatif stratégique complet pour les entreprises ambitieuses.',
      lead: "15Designs Limited aligne la qualité réelle de votre entreprise avec la perception qu'en a le marché—en unifiant identité corporate, développement web, production vidéo IA et gestion continue de marque en français et en anglais.",
      storyParagraph1:
        "Trop d'entreprises solides perdent des contrats majeurs ou l'attention de leurs prospects à cause d'une identité, d'un site web et de supports marketing incohérents. Nous supprimons cet écart par la rigueur du design et la clarté commerciale.",
      storyParagraph2:
        "Opérant sur les marchés francophones et anglophones, nous accompagnons les fondateurs et sociétés établies de la constitution corporate et de l'architecture de marque jusqu'aux sites web en ligne, vidéos commerciales IA et forfaits sociaux mensuels.",
      principlesEyebrow: 'Principes Fondamentaux',
      principlesHeading: 'Notre niveau d’exigence sur chaque mandat.',
      principles: [
        {
          number: '01.',
          title: 'Maîtrise Géométrique sur Mesure',
          description:
            'Aucun modèle générique ni signe recyclé. Chaque logo, charte graphique et site web est construit selon des principes géométriques rigoureux afin de rester reconnaissable à toute échelle.',
        },
        {
          number: '02.',
          title: 'Clarté Commerciale Avant Tout',
          description:
            "Le design n'est pas un ornement. Chaque mise en page, tunnel web, flyer promotionnel et spot vidéo est structuré pour inspirer une confiance immédiate et déclencher l'action.",
        },
        {
          number: '03.',
          title: 'Exécution Complète et Rapide',
          description:
            'Les entreprises modernes ne peuvent pas attendre des mois entre plusieurs prestataires. Nous unissons décisions agiles, développement web moderne et production IA pour livrer vite au plus haut niveau.',
        },
      ],
      advisoryTitle: 'Fondation Corporate & Conseil en Immatriculation CAC',
      advisoryText:
        "Dans le cadre de notre pilier Étape 01 Fondation Corporate, 15Designs Limited accompagne les fondateurs dans l'immatriculation CAC et la conformité statutaire afin de lancer chaque nouvelle entreprise sur des bases juridiques et visuelles solides.",
      ctaHeading: 'Vous recherchez un partenaire créatif durable ?',
      ctaButton: 'Démarrer une conversation',
    },
    contact: {
      eyebrow: 'Contact',
      headline: 'Engageons une conversation directe et efficace.',
      intro:
        'Contactez-nous sur WhatsApp pour un cadrage rapide, écrivez à info@15designs.pro ou remplissez le formulaire ci-dessous pour générer un brief structuré.',
      whatsappCardTitle: 'WhatsApp Direct',
      whatsappCardDesc:
        'La voie la plus rapide pour vos demandes de branding, site web, flyers et vidéos IA. Le message s’ouvre pré-rempli en français.',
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
        'Identité de Marque & Fondation Corporate',
        'Design & Développement Web',
        'Vidéos Commerciales IA & Flyers de Campagne',
        'Gestion des Réseaux Sociaux & de Marque',
      ],
    },
    footer: {
      tagline:
        'Identité de marque, développement web, vidéos commerciales IA, flyers de campagne et gestion de marque.',
      navigation: 'Navigation',
      direct: 'Contact Direct',
      rights: 'Tous droits réservés.',
    },
  },
} as const;
