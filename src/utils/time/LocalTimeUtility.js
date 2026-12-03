// The yards' clock (Texas), so the year turns over with the company, not the visitor.
const ZONE = 'America/Chicago';

export function currentYear() {
  return Number(
    new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric' }).format(new Date())
  );
}
