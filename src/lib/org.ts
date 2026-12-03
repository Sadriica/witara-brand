// Single source of truth for who Witara is on the web.

export const WITARA = {
  name: 'Witara',
  url: 'https://witara.site',
  /** Hosted by the corporate site; products reference it by absolute URL. */
  logo: 'https://witara.site/brand/logo_web_black.svg',
  description:
    'Witara es una casa de investigación de software calmado, hecho con criterio. / Witara is a research house for calm software, built with judgment.',
  foundingLocation: 'Colombia',
  sameAs: ['https://github.com/Sadriica'],
} as const

/** Full Organization entity, for the corporate site. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: WITARA.name,
    url: WITARA.url,
    logo: WITARA.logo,
    description: WITARA.description,
    foundingLocation: WITARA.foundingLocation,
    sameAs: [...WITARA.sameAs],
  }
}

/** Compact reference used inside a product's own JSON-LD (isPartOf). */
export function partOfWitara() {
  return { '@type': 'Organization', name: WITARA.name, url: WITARA.url }
}

/**
 * Inline script that picks the language before paint. Each site passes its
 * own localStorage key so the sites never share state.
 */
export function langInitScript(storageKey: string): string {
  return `
(function () {
  document.documentElement.classList.add('js');
  try {
    var stored = localStorage.getItem(${JSON.stringify(storageKey)});
    var lang = stored || (navigator.language && navigator.language.slice(0, 2) === 'en' ? 'en' : 'es');
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang;
    var t = document.documentElement.dataset[lang === 'en' ? 'titleEn' : 'titleEs'];
    if (t) document.title = t;
  } catch (_) {}
})();
`
}
