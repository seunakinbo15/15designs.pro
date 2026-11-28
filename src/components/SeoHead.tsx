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
        title: '15Designs — Brand Identity, Web & AI Video Agency',
        description:
          'Strategic brand identity, corporate websites, AI commercial videos, campaign flyers, and brand management by 15Designs Limited. Bilingual EN & FR.',
        canonicalPath: '/',
      },
      fr: {
        title: '15Designs — Agence Identité de Marque, Web & Vidéo IA',
        description:
          'Identité de marque stratégique, sites web corporate, vidéos commerciales IA, flyers et gestion de marque par 15Designs Limited. Bilingue FR & EN.',
        canonicalPath: '/',
      },
    },
    '/services': {
      en: {
        title: 'Services — Brand, Web, AI Video & Management | 15Designs',
        description:
          'Explore our 4-stage pipeline: Brand Identity & Corporate Foundation, Website Development, AI Commercial Videos & Flyers, and Social Media Management.',
        canonicalPath: '/services',
      },
      fr: {
        title: 'Services — Marque, Web, Vidéo IA & Gestion | 15Designs',
        description:
          'Découvrez nos 4 piliers : Identité de Marque & Fondation Corporate, Développement Web, Vidéos Commerciales IA & Flyers, et Gestion de Marque.',
        canonicalPath: '/services',
      },
    },
    '/work': {
      en: {
        title: 'Work — Brand Identity, Websites & AI Videos | 15Designs',
        description:
          'Inspect categorised case studies across corporate brand identities, live websites, custom logos, campaign flyers, and AI commercial video ads.',
        canonicalPath: '/work',
      },
      fr: {
        title: 'Projets — Identité, Sites Web & Vidéos IA | 15Designs',
        description:
          'Explorez nos réalisations classées : identités corporate, sites web en ligne, logos géométriques, flyers promotionnels et vidéos commerciales IA.',
        canonicalPath: '/work',
      },
    },
    '/about': {
      en: {
        title: 'About 15Designs Limited — Strategic Creative Partner',
        description:
          'Learn how 15Designs Limited pairs custom geometric design craftsmanship, web development, and AI video production for English and French markets.',
        canonicalPath: '/about',
      },
      fr: {
        title: 'À propos de 15Designs Limited — Partenaire Créatif',
        description:
          'Découvrez comment 15Designs Limited unit design géométrique sur mesure, développement web et production vidéo IA pour les marchés francophones et anglophones.',
        canonicalPath: '/about',
      },
    },
    '/contact': {
      en: {
        title: 'Contact 15Designs — WhatsApp & Project Brief',
        description:
          'Start a direct conversation with 15Designs on WhatsApp (+234 812 944 9689), email info@15designs.pro, or submit a structured project brief.',
        canonicalPath: '/contact',
      },
      fr: {
        title: 'Contact 15Designs — WhatsApp & Brief Projet',
        description:
          'Contactez 15Designs directement sur WhatsApp (+234 812 944 9689), par e-mail à info@15designs.pro ou via notre formulaire de brief structuré.',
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
