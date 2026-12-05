/** JSON-LD yapılandırılmış veri oluşturucuları */
import { FAQ, SESSION, SITE, WA_NUMBER, type DigitalSet } from './site';

const abs = (p: string) => new URL(p, SITE.url).href;
const ID = {
  person: abs('/#person'),
  business: abs('/#business'),
  website: abs('/#website'),
};

export const websiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': ID.website,
  url: abs('/'),
  name: 'Arif Ebcim — Manevi Danışmanlık',
  inLanguage: 'tr-TR',
  publisher: { '@id': ID.person },
});

export const personSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': ID.person,
  name: 'Arif Ebcim',
  jobTitle: 'Manevi Danışman',
  url: abs('/'),
  image: abs('/og-image.jpg'),
  telephone: SITE.phoneTel,
  email: SITE.email,
  sameAs: [SITE.instagram.url, SITE.tiktok.url],
  birthPlace: { '@type': 'Place', name: 'Denizli' },
  knowsLanguage: ['tr', 'en', 'es'],
  knowsAbout: ['Manevi danışmanlık', 'Atasal aktarım', 'Manevi blokaj', 'Nazar', 'Manevi kökler'],
});

export const businessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': ID.business,
  name: 'Arif Ebcim — Manevi Danışmanlık',
  description: SITE.description,
  url: abs('/'),
  image: abs('/og-image.jpg'),
  logo: abs('/icon-512.png'),
  telephone: SITE.phoneTel,
  areaServed: 'TR',
  priceRange: '₺₺',
  founder: { '@id': ID.person },
  sameAs: [SITE.instagram.url, SITE.tiktok.url],
  availableChannel: {
    '@type': 'ServiceChannel',
    name: 'WhatsApp görüntülü görüşme',
    serviceUrl: `https://wa.me/${WA_NUMBER}`,
    servicePhone: { '@type': 'ContactPoint', telephone: SITE.phoneTel, contactType: 'customer service', availableLanguage: 'Turkish' },
  },
});

export const sessionServiceSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: SESSION.price.label,
  serviceType: 'Online manevi danışmanlık',
  description: SESSION.seo.description,
  provider: { '@id': ID.business },
  areaServed: 'TR',
  url: abs('/seans'),
  offers: {
    '@type': 'Offer',
    price: SESSION.price.newPrice,
    priceCurrency: 'TRY',
    availability: 'https://schema.org/InStock',
    url: abs('/seans'),
  },
});

export const setProductSchema = (s: DigitalSet) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: s.name,
  description: s.seo.description,
  image: abs('/og-image.jpg'),
  url: abs(`/setler/${s.slug}`),
  brand: { '@type': 'Brand', name: 'Arif Ebcim' },
  category: 'Dijital set (sesli anlatım ve meditasyon)',
  ...(s.price
    ? {
        offers: {
          '@type': 'Offer',
          price: s.price.newPrice,
          priceCurrency: 'TRY',
          availability: 'https://schema.org/InStock',
          url: abs(`/setler/${s.slug}`),
          seller: { '@id': ID.business },
        },
      }
    : {}),
});

export const faqSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Ana Sayfa', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});
