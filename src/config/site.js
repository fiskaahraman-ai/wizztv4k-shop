// Central site facts. Only confirmed facts live here (playbook section 4).
export const site = {
  name: 'WizzTV',
  url: 'https://www.wizztv4k.shop',
  domain: 'wizztv4k.shop',
  alternateNames: ['Wizz TV', 'wizztv', 'wizztv4k', 'Wizz TV IPTV'],
  tagline: 'IPTV with honest 4K labels and the settings that keep the picture sharp',
  whatsapp: '212753936672', // used only inside wa.me links, never shown as text
  published: '2026-12-20',
  updated: '2026-12-20',
  facts: {
    channels: '40,000+',
    vod: '200,000+',
    uptime: '99.9%',
    refundDays: 5,
    lowestMonthly: '$5.75',
    regions: 'USA, Canada and Europe',
  },
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Hello WizzTV, I would like a free trial to judge the picture on my own screen. My TV or projector is: ; my player is: ',
  help: 'Hello WizzTV, I need help with my subscription. The picture or login problem is: ',
  general: 'Hello WizzTV, I have a question about the 4K plans: ',
  reseller: 'Hello WizzTV, I would like to hear about the reseller credit packages: ',
  settings: 'Hello WizzTV, please send me the 4K settings for my device. My device is: ',
};

export const nav = {
  main: [
    { href: '/pricing/', label: 'Plans' },
    { href: '/channels/', label: 'Channels' },
    { href: '/features/', label: 'Features' },
    { href: '/setup/', label: '4K setup' },
    { href: '/reseller/', label: 'Reseller' },
    { href: '/support/', label: 'Support' },
  ],
  more: [
    { href: '/devices/', label: 'Devices' },
    { href: '/free-trial/', label: 'Free trial' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/blog/', label: 'Blog' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
  ],
  policies: [
    { href: '/terms/', label: 'Terms of service' },
    { href: '/privacy-policy/', label: 'Privacy policy' },
    { href: '/refund-policy/', label: 'Refund policy' },
    { href: '/dmca/', label: 'DMCA' },
  ],
};
