import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';

const CANONICAL_ORIGIN = 'https://www.15designs.pro';

interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

function getRouteMeta(pathname: string, lang: 'en' | 'fr'): RouteMeta {
  const cleanPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  if (cleanPath.startsWith('/work/')) {
    const slug = cleanPath.replace('/work/', '');
    const project = portfolioData.find((p) => p.id === slug);
    if (project) {
      const summary =
        lang === 'fr' && project.summary_fr
          ? project.summary_fr
          : project.summary;
      return {
        title: `${project.title} — 15Designs`,
        description: summary.slice(0, 158),
        canonicalPath: `/work/${project.id}`,
      };
    }
  }

  const map: Record<string, Record<'en' | 'fr', RouteMeta>> = {
    '/': {
      en: {
        title: '15Designs — Creative Strategy & Brand Growth Agency',
        description:
          'Creative Strategy & Brand Growth Agency delivering brand positioning, corporate identity, conversion websites, AI commercial videos, and strategic social media management.',
        canonicalPath: '/',
      },
      fr: {
        title: '15Designs — Agence Stratégie Créative & Croissance de Marque',
        description:
          'Agence de Stratégie Créative & Croissance de Marque : positionnement, identité corporate, sites web orientés conversion, vidéos commerciales IA et gestion sociale.',
        canonicalPath: '/',
      },
    },
    '/services': {
      en: {
        title: 'Services — Creative Strategy, Brand, Web & AI Video | 15Designs',
        description:
          'Strategy-first 4-stage pipeline: Creative Strategy & Brand Identity, Conversion Website Development, Performance AI Commercial Videos & Flyers, and Social Media Management.',
        canonicalPath: '/services',
      },
      fr: {
        title: 'Services — Stratégie Créative, Marque, Web & Vidéo IA | 15Designs',
        description:
          'Pipeline stratégique en 4 étapes : Stratégie & Identité de Marque, Développement Web orienté conversion, Vidéos Commerciales IA & Flyers, et Gestion Sociale.',
        canonicalPath: '/services',
      },
    },
    '/work': {
      en: {
        title: 'Work — Brand Identity, Websites & AI Video Showcase | 15Designs',
        description:
          'Explore categorised strategy-led case studies across Brand Identity, Websites, Logos, Flyers & Social collections, and AI Commercial Videos.',
        canonicalPath: '/work',
      },
      fr: {
        title: 'Projets — Identité, Sites Web & Vidéos IA | 15Designs',
        description:
          'Explorez nos études de cas classées par catégorie : Identité de Marque, Sites Web, Logos, Flyers & Social et Vidéos Commerciales IA.',
        canonicalPath: '/work',
      },
    },
    '/about': {
      en: {
        title: 'About 15Designs Limited — Creative Strategy & Brand Growth',
        description:
          'Discover how 15Designs Limited unites brand positioning, custom geometric design, conversion web engineering, and AI video campaigns in English and French.',
        canonicalPath: '/about',
      },
      fr: {
        title: 'À propos de 15Designs Limited — Stratégie Créative & Marque',
        description:
          'Découvrez comment 15Designs Limited réunit positionnement de marque, design géométrique sur mesure, développement web et production vidéo IA en français et anglais.',
        canonicalPath: '/about',
      },
    },
    '/contact': {
      en: {
        title: 'Contact 15Designs — Book a Brand & Creative Strategy Session',
        description:
          'Book a Brand & Creative Strategy Session via WhatsApp (+234 812 944 9689), email info@15designs.pro, follow us on Facebook, or submit a structured project brief.',
        canonicalPath: '/contact',
      },
      fr: {
        title: 'Contact 15Designs — Session de Stratégie de Marque & Création',
        description:
          'Réservez une Session de Stratégie de Marque & Création via WhatsApp (+234 812 944 9689), par e-mail à info@15designs.pro ou via notre formulaire de brief.',
        canonicalPath: '/contact',
      },
    },
  };

  return (map[cleanPath] || map['/'])[lang];
}

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.content = content;
  }
}

export function SeoHead() {
  const { pathname } = useLocation();
  const { lang } = useApp();

  useEffect(() => {
    const meta = getRouteMeta(pathname, lang);
    const canonicalUrl = `${CANONICAL_ORIGIN}${meta.canonicalPath}`;

    document.title = meta.title;
    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.title);
    setMetaTag('meta[property="og:description"]', meta.description);
    setMetaTag('meta[property="og:url"]', canonicalUrl);
    setMetaTag('meta[property="og:locale"]', lang === 'fr' ? 'fr_FR' : 'en_US');
    setMetaTag('meta[name="twitter:title"]', meta.title);
    setMetaTag('meta[name="twitter:description"]', meta.description);

    const canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonicalLink) {
      canonicalLink.href = canonicalUrl;
    }
  }, [pathname, lang]);

  return null;
}
