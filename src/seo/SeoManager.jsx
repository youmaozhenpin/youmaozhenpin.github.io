import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { products } from '../data/products';
import { materials } from '../data/materials';
import { industries } from '../data/industries';
import { SITE, SITE_URL } from '../config/site';

/* 每个路由的标题、描述、分享图；详情页由数据动态生成 */
const STATIC_META = {
  '/': {
    title: 'Youmao Zhenpin | Modular & Prefab Houses — Factory Direct',
    description:
      'Factory-direct modular container houses, flat pack homes, expandable containers and light steel villas. CE & ISO 9001 certified, exported to 50+ countries.',
    image: '/img/products/seaside-villas.jpg',
  },
  '/products': {
    title: 'All Products | Container Houses, Villas & Cabins — Youmao Zhenpin',
    description:
      'Browse the full range: foldable container houses, flat pack containers, expandable homes, light steel villas, offices, tiny houses and apple cabins. Custom-built to your spec.',
    image: '/img/products/seaside-villas.jpg',
  },
  '/floor-plans': {
    title: 'Floor Plans & Layouts | Modular House Layouts — Youmao Zhenpin',
    description:
      'Standard layouts from a 20ft one-bedroom unit to a 40ft six-bedroom home, plus custom floor plans engineered to your site, climate and occupancy.',
    image: '/img/products/flat-pack-container.webp',
  },
  '/materials': {
    title: 'Materials & Panels | EPS, Rock Wool, Glass Wool — Youmao Zhenpin',
    description:
      'Compare sandwich panel cores, thicknesses and finishes — EPS, rock wool, glass wool, PU — and choose the right envelope for your climate and budget.',
    image: '/img/products/container-office.webp',
  },
  '/industries': {
    title: 'Industries Served | Construction, Mining, Hospitality — Youmao Zhenpin',
    description:
      'Modular housing for construction camps, mining and energy sites, resorts, schools, clinics and emergency relief — engineered for demanding environments.',
    image: '/img/products/site-dormitory.webp',
  },
  '/about': {
    title: 'About Us | Modular House Manufacturer in Hebei, China — Youmao Zhenpin',
    description:
      '20 years manufacturing prefab and modular houses in Hebei, China. In-house steel frame, sandwich panel and assembly lines, exporting to 50+ countries.',
    image: '/img/products/light-steel-villa.webp',
  },
  '/knowledge': {
    title: 'Knowledge & Resources | Guides, Specs, Loading Data — Youmao Zhenpin',
    description:
      'Technical references from our engineers: specifications, container loading guides, installation manuals and design resources for modular house projects.',
    image: '/img/products/porch-flat-pack.webp',
  },
  '/contact': {
    title: 'Contact & Free Quote | Youmao Zhenpin Modular Houses',
    description:
      'Send your size, quantity and destination — get a detailed quote with shipping within 48 hours. WhatsApp +86 156 9018 0200, email youmaozhenpin@gmail.com.',
    image: '/img/products/glass-office.webp',
  },
  '/privacy': {
    title: 'Privacy Policy | Youmao Zhenpin',
    description:
      'How Youmao Zhenpin collects, uses and protects the information you share through quotes, forms and analytics on this website.',
    image: '/img/products/glass-office.webp',
  },
};

const trim = (text, max = 158) => {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
};

function resolveMeta(pathname) {
  if (STATIC_META[pathname]) return STATIC_META[pathname];

  const productMatch = pathname.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    const product = products.find((p) => p.id === productMatch[1]);
    if (product) {
      return {
        title: `${product.name} | ${trim(product.tagline, 60)} — Youmao Zhenpin`,
        description: trim(product.description),
        image: product.image,
        product,
        breadcrumb: [
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: product.name, path: pathname },
        ],
      };
    }
  }

  const materialMatch = pathname.match(/^\/materials\/([^/]+)$/);
  if (materialMatch) {
    const material = materials.find((m) => m.id === materialMatch[1]);
    if (material) {
      return {
        title: `${material.name} | Panel Specs & Applications — Youmao Zhenpin`,
        description: trim(material.description),
        image: '/img/products/container-office.webp',
        breadcrumb: [
          { name: 'Home', path: '/' },
          { name: 'Materials', path: '/materials' },
          { name: material.name, path: pathname },
        ],
      };
    }
  }

  const industryMatch = pathname.match(/^\/industries\/([^/]+)$/);
  if (industryMatch) {
    const industry = industries.find((i) => i.id === industryMatch[1]);
    if (industry) {
      return {
        title: `${industry.name} Housing Solutions — Youmao Zhenpin`,
        description: trim(industry.overview),
        image: '/img/products/site-dormitory.webp',
        breadcrumb: [
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
          { name: industry.name, path: pathname },
        ],
      };
    }
  }

  return {
    title: 'Page Not Found | Youmao Zhenpin',
    description: SITE.defaultDescription,
    image: SITE.defaultImage,
    noindex: true,
  };
}

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveMeta(pathname);
    const url = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
    const image = meta.image?.startsWith('http') ? meta.image : `${SITE_URL}${meta.image}`;

    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: 'description', content: meta.description });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    });
    upsertLink('canonical', url);

    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: meta.product ? 'product' : 'website' });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE.name });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: meta.title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: meta.description });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image });
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: meta.title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: meta.description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image });

    const graph = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.svg`,
        email: SITE.email,
        telephone: SITE.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE.address.locality,
          addressRegion: SITE.address.region,
          addressCountry: SITE.address.country,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE.phone,
          contactType: 'sales',
          availableLanguage: ['English', 'Chinese'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ];

    if (meta.product) {
      graph.push({
        '@type': 'Product',
        name: meta.product.name,
        description: meta.product.description,
        image: [`${SITE_URL}${meta.product.image}`],
        brand: { '@type': 'Brand', name: SITE.name },
        category: 'Prefab & Modular Houses',
        additionalProperty: (meta.product.specs || []).map((s) => ({
          '@type': 'PropertyValue',
          name: s.label,
          value: s.value,
        })),
      });
    }

    if (meta.breadcrumb) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: meta.breadcrumb.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: `${SITE_URL}${item.path}`,
        })),
      });
    }

    let script = document.getElementById('ym-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'ym-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }, [pathname]);

  return null;
}