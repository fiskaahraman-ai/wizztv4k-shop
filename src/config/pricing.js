// Prices in USD. 1 screen is the base; 2 screens = x2 minus 10%; 3 screens = x3. No 1-month or 24-month plans.
export const screenOptions = [1, 2, 3];

export const plans = [
  { id: '3m', months: 3, enabled: true, prices: { 1: 35, 2: 63, 3: 105 } },
  { id: '6m', months: 6, enabled: true, prices: { 1: 49, 2: 88.2, 3: 147 } },
  { id: '12m', months: 12, enabled: true, prices: { 1: 69, 2: 124.2, 3: 207 }, recommended: true },
];

export const activePlans = plans.filter((p) => p.enabled);

export const fmt = (n) => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
export const perMonth = (price, months) => '$' + (price / months).toFixed(2);
export const planName = (m) => `${m} months`;

// Included in every plan (confirmed facts only).
export const included = [
  '4K and Full HD streams, labelled per channel',
  '40,000+ live channels',
  '200,000+ movies and series on demand',
  'TV guide (EPG)',
  'Xtream Codes and M3U logins',
  '99.9% server uptime',
  '24/7 WhatsApp support',
  'Free trial on request',
  '5-day refund window for unresolved technical problems',
];
