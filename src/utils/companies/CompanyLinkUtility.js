// The extension is spelled out because the crawl-file script imports this module in plain Node.
import { company, mainPhone } from '../../constants/companies/CompanyConstants.js';

/** The dialable form of a printed number. */
export const telHref = (phone) => (phone ? `tel:+1${phone.replace(/[^\d]/g, '')}` : '');

export const phoneHref = telHref(mainPhone);

/** One line, for a map query or structured data. */
export const addressOf = (location) =>
  `${location.street}, ${location.city}, ${location.state} ${location.zip}`;

/** A Google Maps search for the street address, which needs no API key. */
export const mapHref = (location) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${company.name}, ${addressOf(location)}`
  )}`;
