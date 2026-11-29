const SITE = 'https://anentspannt.de';

export const person = {
  '@type': 'Person',
  '@id': `${SITE}/#antje`,
  name: 'Antje Häntzschel',
  givenName: 'Antje',
  familyName: 'Häntzschel',
  jobTitle: 'Personal- und Business-Coach',
  description:
    'Antje Häntzschel begleitet Menschen bei Walk & Listen: Gespräche beim Gehen in der Natur rund um Ebersbach an der Fils. Über drei Jahrzehnte Berufserfahrung im Konzern, heute HR Controlling und Moderation.',
  image: `${SITE}/fotos/antje-portrait-wald-mitte.jpg`,
  url: `${SITE}/wer-mit-dir-geht/`,
  email: 'mailto:antje@anentspannt.de',
  homeLocation: { '@type': 'Place', name: 'Ebersbach an der Fils' },
  knowsAbout: [
    'Gespräche beim Gehen',
    'Zuhören',
    'Coaching in der Natur',
    'Persönliche Veränderung',
    'Moderation',
    'Personal- und Business-Coaching',
  ],
  worksFor: { '@id': `${SITE}/#anentspannt` },
};

export const business = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#anentspannt`,
  name: 'AnEntspannt',
  slogan: 'sprechen · fühlen · bewegen',
  description:
    'Walk & Listen mit Antje Häntzschel: 90 Minuten Gespräch beim Gehen in Wald und Feld rund um Ebersbach an der Fils, mit dem Schwerpunkt Zuhören. Auch als Walk & Listen am Telefon möglich.',
  url: `${SITE}/`,
  logo: `${SITE}/favicon.svg`,
  image: `${SITE}/fotos/antje-weg-erzaehlen.jpg`,
  email: 'antje@anentspannt.de',
  founder: { '@id': `${SITE}/#antje` },
  address: {
    '@type': 'PostalAddress',
    postalCode: '73061',
    addressLocality: 'Ebersbach an der Fils',
    addressRegion: 'Baden-Württemberg',
    addressCountry: 'DE',
  },
  areaServed: { '@type': 'GeoCircle', geoMidpoint: { '@type': 'GeoCoordinates', latitude: 48.715, longitude: 9.524 }, geoRadius: 20000 },
  knowsLanguage: 'de',
  priceRange: 'Preis auf Anfrage',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Walk & Listen',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Walk & Listen',
          description:
            '90 Minuten Gespräch beim Gehen durch Wald und Feld. Treffpunkt in 73061 Ebersbach an der Fils, im Herbst und Winter am Wochenende.',
          serviceType: 'Gespräch beim Gehen',
          provider: { '@id': `${SITE}/#anentspannt` },
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Walk & Listen am Telefon',
          description:
            '60 Minuten Gespräch am Telefon, beide gehen jeweils bei sich los. Für Menschen, die weiter weg wohnen.',
          serviceType: 'Gespräch beim Gehen am Telefon',
          provider: { '@id': `${SITE}/#anentspannt` },
        },
      },
    ],
  },
};

export const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'AnEntspannt',
  inLanguage: 'de-DE',
  publisher: { '@id': `${SITE}/#anentspannt` },
};

export function faqPage(items: { frage: string; antwort: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE}/#faq`,
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.frage,
      acceptedAnswer: { '@type': 'Answer', text: i.antwort },
    })),
  };
}
