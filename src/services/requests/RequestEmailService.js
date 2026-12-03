import { useCallback, useEffect, useState } from 'react';
import { company } from '../../constants/companies/CompanyConstants';

// Requests leave as mailto email: no backend, no stored customer data. Plant, pugmill and equipment quotes go to quotes@, rentals to rentals@, the rest to sales@.
// The plain text is built apart from the link so the page can show it when no mail program opens.

// `value` is what a link passes as `?topic=` to open the form with that topic chosen.
export const requestTopics = [
  {
    value: 'quote',
    label: 'Equipment Quote',
    desk: 'quotes',
    hint: 'The machine or model, how you would use it, and where it would go.',
  },
  {
    value: 'plant',
    label: 'Plant Manufacturing',
    desk: 'quotes',
    hint: 'The plant you are planning, its site, and the timeline you are working to.',
  },
  {
    value: 'parts',
    label: 'Parts',
    desk: 'sales',
    hint: 'The part, the brand and part number if you have them, and the plant it goes on.',
  },
  {
    value: 'service',
    label: 'Plant Service and Troubleshooting',
    desk: 'sales',
    hint: 'The plant, what it is doing or not doing, and where it is.',
  },
  {
    value: 'repair',
    label: 'Repair',
    desk: 'sales',
    hint: 'The equipment, what it is doing, and where it is.',
  },
  {
    value: 'maintenance',
    label: 'Preventative Maintenance',
    desk: 'sales',
    hint: 'The plant, its equipment, and whether you want weekly or monthly service.',
  },
  {
    value: 'fabrication',
    label: 'Fabrication',
    desk: 'sales',
    hint: 'What you need built, with sizes or drawings if you have them.',
  },
  {
    value: 'belting',
    label: 'Belt Installation',
    desk: 'sales',
    hint: 'Belt width and length, the conveyor it runs on, and whether it needs installing.',
  },
  {
    value: 'used',
    label: 'Used Equipment',
    desk: 'sales',
    hint: 'The listing you are asking about, or what you are looking for.',
  },
  {
    value: 'rental',
    label: 'Rental',
    desk: 'rentals',
    hint: 'The equipment, how long you need it, and where it is going.',
  },
  {
    value: 'other',
    label: 'Something Else',
    desk: 'sales',
    hint: 'Tell us what you need and which yard is closest to you.',
  },
];

export const topicByValue = Object.fromEntries(requestTopics.map((topic) => [topic.value, topic]));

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

// Holds the request just handed to the mail program and the copy button's state, for every request page.
export function useSentRequest() {
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);

  // The label reverts so the button offers the copy again; the timer lives in an effect
  // so leaving the page clears it.
  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const send = useCallback((request) => {
    setSent(request);
    setCopied(false);
    window.location.href = request.mailto;
  }, []);

  const copyRequest = useCallback(async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${sent.recipient}\nSubject: ${sent.subject}\n\n${sent.body}`
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }, [sent]);

  return { sent, copied, send, copyRequest };
}
