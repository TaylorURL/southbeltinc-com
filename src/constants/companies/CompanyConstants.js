/* global process */
// Every business fact the site states, so a change is one edit.
// Leave an unknown fact empty (the UI hides blanks); never fill in a plausible value, because it will be published as fact.

// Must match the served domain: canonicals that name another domain drop this site from search.
// Set VITE_SITE_URL to change it; the guard lets plain Node (the sitemap script) read this too.
const buildEnv = (typeof import.meta === 'object' && import.meta.env) || {};
const nodeEnv = (typeof process === 'object' && process.env) || {};
const siteUrl = (
  buildEnv.VITE_SITE_URL ||
  nodeEnv.VITE_SITE_URL ||
  'https://southbelt.taylorurl.com'
).replace(/\/$/, '');

// The one indexing switch, for the route robots meta, the shell meta and robots.txt.
// Keep it off until the site answers at southbeltinc.com, then set VITE_SITE_INDEXABLE=true.
const indexFlag = buildEnv.VITE_SITE_INDEXABLE ?? nodeEnv.VITE_SITE_INDEXABLE;
export const indexable = String(indexFlag ?? 'false') === 'true';

export const company = {
  legalName: 'Southbelt Repair & Supply Co. Inc.',
  name: 'Southbelt Repair and Supply Inc.',
  shortName: 'Southbelt',
  url: siteUrl,
  tagline: 'Parts and service for Texas concrete batch plants',

  /** The year the company started servicing batch plants. */
  foundedYear: 2002,

  // A request goes to the desk for its topic, so a plant quote reaches the people who price plants.
  email: {
    sales: 'sales@southbeltinc.com',
    quotes: 'quotes@southbeltinc.com',
    rentals: 'rentals@southbeltinc.com',
  },

  // The first yard is headquarters; its phone is the main number. `blurb` is the company's own line.
  locations: [
    {
      slug: 'houston',
      name: 'Houston',
      role: 'Headquarters',
      street: '109 North Richey St',
      city: 'Pasadena',
      state: 'TX',
      zip: '77506',
      phone: '713-645-9099',
      blurb:
        'Our headquarters moved to Pasadena, a few minutes from the original location. Serving Houston, Galveston, Conroe, Katy and Sugar Land, all the way to Louisiana.',
      photo: 'yard-houston',
      photoAlt: 'The Southbelt building in Pasadena, Texas, with the company sign above the bays',
    },
    {
      slug: 'san-marcos',
      name: 'San Marcos',
      role: 'Branch',
      street: '1110 FM 1339',
      city: 'Kingsbury',
      state: 'TX',
      zip: '78638',
      phone: '830-372-8929',
      blurb:
        'Located between Austin and San Antonio, our San Marcos facility is stocked with the industrial parts you need, when you need them.',
      photo: 'yard-san-marcos',
      photoAlt: 'The Southbelt San Marcos building with the oval company sign over a roll-up door',
    },
    {
      slug: 'dallas',
      name: 'Dallas',
      role: 'Branch',
      street: '4525 Maxey Rd',
      city: 'Alvarado',
      state: 'TX',
      zip: '76009',
      phone: '682-518-6622',
      blurb:
        'Located in Alvarado, Texas, our Dallas facility has the capacity to construct the project you need completed, when you need it.',
      photo: 'yard-dallas',
      photoAlt: 'The Southbelt Dallas shop in Alvarado, Texas, with its main bay door open',
    },
  ],

  serviceArea: ['Texas', 'Louisiana', 'United States'],

  // Empty on purpose: the sources disagree, and the company must confirm its hours first.
  hours: [],

  memberships: [
    {
      name: 'Texas Aggregates & Concrete Association',
      short: 'TACA',
      url: 'https://www.tx-taca.org/',
    },
  ],

  /** Customers the company names on its own site. */
  customers: ['Argos', 'Campbell', 'Century Asphalt', 'Mainland', 'Marietta'],

  mission:
    "At Southbelt Repair and Supply Inc., we're all about friendly, top-notch service. We love making things happen for you, from providing replacement parts to fabricating silos, and even manufacturing entire plant facilities. Our goal? To make your industrial project as easy and stress-free as possible.",

  /** The Google rating on the Houston listing, with the date it was read. */
  rating: { value: '5.0', count: 15, source: 'Google', checked: '2026-10-05' },

  /** Reviews quoted as written, first names only. */
  reviews: [
    {
      author: 'Armando',
      rating: 5,
      text: 'Sales rep are very helpful,they help me find right parts for right price.Thank you! Southbelt',
    },
    {
      author: 'Mark',
      rating: 5,
      text: 'These guys Andrew and Miller Always help out , I always come through last minute and they help get it done or shoot me to a place where I can get what I need',
    },
    {
      author: 'Andrew',
      rating: 5,
      text: 'Friendly staff. Very efficient and helpful. Will definitely continue using SouthBelt inc.',
    },
  ],

  /** Profile URLs. Absent keys render no icon. */
  social: {
    facebook: 'https://www.facebook.com/southbeltinc',
  },
};

/** Headquarters, whose number is the main line. */
export const headquarters = company.locations[0];

/** The main number, as printed. */
export const mainPhone = headquarters.phone;

/** The dialable form of a printed number. */
export const telHref = (phone) => (phone ? `tel:+1${phone.replace(/[^\d]/g, '')}` : '');

/** The main number's dial link. */
export const phoneHref = telHref(mainPhone);

/** One line, for a map query or structured data. */
export const addressOf = (location) =>
  `${location.street}, ${location.city}, ${location.state} ${location.zip}`;

/** A Google Maps search for the street address, which needs no API key. */
export const mapHref = (location) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${company.name}, ${addressOf(location)}`
  )}`;
