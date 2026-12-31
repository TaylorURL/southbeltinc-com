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
