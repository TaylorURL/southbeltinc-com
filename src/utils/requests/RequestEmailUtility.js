import { company } from '../../constants/companies/CompanyConstants';
import { topicByValue } from '../../constants/requests/RequestTopicConstants';

// Requests leave as mailto email, with no backend and no stored customer data. Plain text is
// built apart from the link so the page can show it when no mail program opens.

/** The address a topic's desk answers at. */
export const deskFor = (topicValue) => company.email[topicByValue[topicValue]?.desk || 'sales'];

function formatQuoteLines(items) {
  return items
    .map((item, index) => {
      const detail = item.details.trim();
      // The list allows a transiently empty quantity while its field is being
      // edited; the email always carries a real number.
      const quantity = Math.max(1, Number(item.quantity) || 1);
      const lines = [`${index + 1}. ${item.name} (qty ${quantity})`];
      if (detail) lines.push(`   ${detail.replace(/\n/g, '\n   ')}`);
      return lines.join('\n');
    })
    .join('\n');
}

function formatContact(contact) {
  return [
    `Name:    ${contact.name}`,
    contact.company ? `Company: ${contact.company}` : '',
    `Email:   ${contact.email}`,
    contact.phone ? `Phone:   ${contact.phone}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

function toMailto(recipient, subject, body) {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** @returns {{ subject: string, body: string, mailto: string, recipient: string }} */
export function buildQuoteRequest({ contact, items, notes, yard }) {
  const recipient = company.email.sales;
  const subject = `Parts quote request: ${contact.company || contact.name}`;
  const body = [
    formatContact(contact),
    yard ? `Yard:    ${yard}` : '',
    '',
    'Parts requested:',
    formatQuoteLines(items),
    '',
    notes.trim() ? `Notes:\n${notes.trim()}` : '',
  ]
    .join('\n')
    .trim();

  return { subject, body, recipient, mailto: toMailto(recipient, subject, body) };
}

/** @returns {{ subject: string, body: string, mailto: string, recipient: string }} */
export function buildContactRequest({ contact, topic, yard, message }) {
  const recipient = deskFor(topic);
  const label = topicByValue[topic]?.label;
  const subject = label
    ? `${label} request: ${contact.company || contact.name}`
    : `Request: ${contact.company || contact.name}`;
  const head = [
    formatContact(contact),
    label ? `About:   ${label}` : '',
    yard ? `Yard:    ${yard}` : '',
  ].filter(Boolean);
  const body = [head.join('\n'), message.trim()].join('\n\n').trim();

  return { subject, body, recipient, mailto: toMailto(recipient, subject, body) };
}

/** @returns {{ subject: string, body: string, mailto: string, recipient: string }} */
export function buildRentalRequest({
  contact,
  equipment,
  yard,
  timeFrame,
  freight,
  shipTo,
  notes,
}) {
  const recipient = company.email.rentals;
  const subject = `Rental request: ${equipment || 'equipment'} for ${contact.company || contact.name}`;
  const rental = [
    `Rental:     ${equipment}`,
    timeFrame ? `Time frame: ${timeFrame}` : '',
    yard ? `Yard:       ${yard}` : '',
    freight ? `Freight:    ${freight}` : '',
    shipTo.trim() ? `Ship to:    ${shipTo.trim()}` : '',
  ].filter(Boolean);
  const body = [
    formatContact(contact),
    rental.join('\n'),
    notes.trim() ? `Details:\n${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  return { subject, body, recipient, mailto: toMailto(recipient, subject, body) };
}

// The mailto for a machine's quote button: to the quotes desk, with the model in the subject.
export function equipmentQuoteHref(item) {
  const subject = `Quote request: ${item.name}`;
  const body = [
    `I would like a quote on the ${item.name}.`,
    '',
    'Name:',
    'Company:',
    'Phone:',
    'Where the equipment will go:',
    'Timeline:',
    '',
  ].join('\n');
  return toMailto(company.email.quotes, subject, body);
}
