// Content pages served by app/[slug]/page.js. Every block uses the markup of src/lib/rich.jsx.
// Facts: only the confirmed ones (playbook section 4). No channel names, no licensing wording, no ratings.
import { guides } from './guides.js';

const guideLink = {
  firestick: 'Firestick IPTV setup',
  'android-tv': 'Android TV IPTV setup',
  'samsung-tv': 'Samsung TV IPTV setup',
  'lg-tv': 'LG TV IPTV setup',
  'apple-tv': 'Apple TV IPTV setup',
  'windows-pc': 'Windows PC IPTV setup',
  'mag-box': 'MAG box IPTV setup',
  'nvidia-shield': 'Nvidia Shield IPTV setup',
  'google-tv-streamer': 'Google TV Streamer IPTV setup',
  'iphone-ipad': 'iPhone and iPad IPTV setup',
};
const guideRow = (g) => `[${guideLink[g.key]}](/setup/iptv-${g.key}/)`;

export const pages = {
  channels: {
    meta: 'channels',
    h1: '4K IPTV channels: what the 4K, FHD and HD labels tell you',
    lead: 'Each of the 40,000+ live channels on WizzTV carries a label in the player: 4K, FHD or HD. Those three letters are the honest part of 4K IPTV channels, because one line-up holds sharp sources and soft ones side by side. This page explains how to read the label, what each category tends to give your screen, and how to check a channel in two minutes. Next to live TV you also get 200,000+ movies and series on demand, with a programme guide.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Channels', href: '/channels/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'How the 40,000+ channels are grouped' },
          { t: 'p', x: 'Inside the player every channel sits in a group. The 40,000+ figure includes channels in many languages, so most households browse a few hundred of them. These are the groups, and the one thing to check in each.' },
          {
            t: 'cards',
            cols: 3,
            items: [
              { icon: 'ball', title: 'Sports', body: 'Live matches and event feeds from North America, Europe and further afield. Check motion first: fast play shows a weak decoder or a smoothing setting at once.' },
              { icon: 'film', title: 'Movies', body: 'Film channels round the clock, beside an on-demand library. Check frame rate matching: films are shot at 24 frames and look wrong when converted.' },
              { icon: 'tv', title: 'Series', body: 'Drama, comedy and reality channels, plus on-demand series from episode one. Check dark scenes, where weak settings crush shadow detail.' },
              { icon: 'kids', title: 'Kids', body: 'Children\'s channels in their own group. Most are bright, flat colour, so even an HD label looks fine on a small screen.' },
              { icon: 'news', title: 'News', body: 'Local and international news. Check text: scrolling tickers show scaling blur faster than any film does.' },
              { icon: 'globe', title: 'International', body: 'Channels in many languages. Quality varies with the source country, which is exactly why each stream carries its own label.' },
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'Reading the label on 4K IPTV channels before you play' },
          { t: 'p', x: 'We do not publish a fixed list of 4K channels, because the line-up changes and a list on a web page would be wrong within weeks. The label in the player is the source of truth. Here is what each one means for your screen.' },
          {
            t: 'table',
            caption: 'Quality labels, source resolution and a fair expectation',
            head: ['Label', 'Source resolution', 'Looks right on', 'Needs about'],
            rows: [
              ['4K', '3840 x 2160', 'Screens of 55 inches and larger, projectors', '25 Mbps real speed, hardware HEVC decoding'],
              ['FHD', '1920 x 1080', 'Screens up to about 50 inches, any HD display', '8 Mbps real speed'],
              ['HD', '1280 x 720', 'Phones, tablets and small TVs', '4 Mbps real speed'],
            ],
          },
          { t: 'p', x: 'The speeds are rules of thumb, not guarantees. They tell you whether to expect a clean stream, not what any one channel carries. Your own line decides the rest, and the [4K against 1080p guide](/blog/4k-vs-1080p-iptv/) explains how to test it from the sofa.' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'Check a channel in two minutes' },
          {
            t: 'steps',
            items: [
              { title: 'Pick one 4K and one FHD channel', body: 'Open a channel labelled 4K, then one labelled FHD, both live and both with plenty of movement.' },
              { title: 'Look at fine detail', body: 'Text on screen, hair, grass and fabric are the first places a soft picture shows. The 4K one should hold them better.' },
              { title: 'Change the settings, not the stream', body: 'If both look soft, the cause is on your side. Run the [settings card for your device](/setup/) and compare again.' },
            ],
          },
          { t: 'p', x: 'Still soft after the settings? The [seven-check guide for a blurry picture](/blog/iptv-blurry-on-4k-tv/) covers decoder, motion and source, and [IPTV subscription plans for one, two or three screens](/pricing/) start at $35 with 4K included. Run the same two-minute test on any of the 4K IPTV channels in the line-up before you commit to a term.' },
        ],
      },
    ],
    cta: { title: 'Want to see a 4K label on your own screen?', text: 'Ask for a trial on WhatsApp, and open a 4K and an FHD channel side by side.', waText: 'Hello WizzTV, I would like a free trial to compare a 4K and an FHD channel on my screen. My TV is: ', waLabel: 'Test it on my screen', href: '/free-trial/', hrefLabel: 'what the trial covers' },
  },

  features: {
    meta: 'features',
    h1: 'IPTV features in every WizzTV plan, and what each does for the picture',
    lead: 'These are the IPTV features every plan includes, with no tiers and no add-ons: 4K and Full HD streams, 40,000+ channels, 200,000+ movies and series, a TV guide, Xtream and M3U logins, 99.9% uptime and WhatsApp support. The table says what each feature changes on your screen, and where to set it.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Features', href: '/features/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'IPTV features in every plan' },
          {
            t: 'table',
            caption: 'Included features and what each one means on your screen',
            head: ['Feature', 'What it means for you', 'Where you control it'],
            rows: [
              ['4K and FHD streams', 'Streams carry a 4K, FHD or HD label. 4K is in every plan, never a paid extra.', 'Label in the player, [channel page](/channels/)'],
              ['40,000+ live channels', 'Many languages and countries, grouped into six categories.', 'Player group list'],
              ['200,000+ movies and series', 'On demand, started at any time from the player.', 'Player film and series menu'],
              ['TV guide (EPG)', 'A programme grid for live channels, which fills a few minutes after the first launch.', 'Player guide settings'],
              ['Xtream Codes and M3U logins', 'Two ways to sign in, so almost any modern player works.', 'Login screen of the player'],
              ['99.9% server uptime', 'The service itself is up almost all the time. A stall at one moment is more often your line.', '[IPTV not working fault table](/support/)'],
              ['24/7 WhatsApp support', 'A person replies at any hour. Send the device and the problem in your first message.', '[Contact page](/contact/)'],
              ['Free trial on request', 'A test login to judge the picture first.', '[Free trial](/free-trial/)'],
              ['5-day refund window', 'Covers technical problems that stay unresolved.', '[Refund policy](/refund-policy/)'],
            ],
          },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'The two logins, in plain words' },
          { t: 'p', x: 'Xtream Codes is a server address with a username and a password. The player uses it to build the channel list, the film library and the TV guide on its own. M3U is a single playlist link: it gives channels, and the guide may need a separate link. If your player offers both, choose Xtream Codes.' },
          { t: 'p', x: 'Samsung, LG, Apple TV and Firestick players mostly ask for Xtream details. A PC with VLC is the exception, since VLC opens an M3U link directly. Each [device guide](/setup/) says which login to use, and the [devices table](/devices/) shows them side by side.' },
          { t: 'h2', x: 'Features we do not claim' },
          { t: 'p', x: 'There is no cloud DVR, no catch-up promise and no fixed list of 4K channels in this table, because none of them is a confirmed part of the plan. If one of the IPTV features you need is not on this page, ask on WhatsApp before you order and we answer honestly.' },
        ],
      },
    ],
    cta: { title: 'Compare the plans', text: 'Every plan has the same features. Only the length and the number of screens change.', waText: 'Hello WizzTV, I have a question about what the plans include: ', waLabel: 'Ask about a feature', href: '/pricing/', hrefLabel: 'see the plans' },
  },

  devices: {
    meta: 'devices',
    h1: 'IPTV supported devices, and which of them can show 4K',
    lead: 'Every device in this list of IPTV supported devices works with WizzTV, as long as it runs a player that takes Xtream Codes or an M3U link, or is a MAG box using a portal. Only some can show 4K, and the table marks which. Which player apps exist for a given model depends on its system version and your region, so open the device store before anything else.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Devices', href: '/devices/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'IPTV supported devices: the 4K limit of each' },
          {
            t: 'table',
            caption: 'Ten devices with guides: where the player comes from, the login and the 4K limit',
            head: ['Device', 'Where you find a player', 'Login used', '4K limit', 'Steps'],
            rows: guides.map((g) => [
              g.device,
              g.store,
              g.login,
              {
                firestick: '4K on the Fire TV Stick 4K family and the Cube; plain Fire TV Stick is Full HD',
                'android-tv': '4K on most boxes and TVs; depends on the hardware',
                'samsung-tv': '4K when the panel is 4K; set by the TV',
                'lg-tv': '4K when the panel is 4K; set by the TV',
                'apple-tv': '4K on Apple TV 4K; Apple TV HD is Full HD',
                'windows-pc': '4K with a capable graphics chip and a 4K display',
                'mag-box': '4K on the MAG 524w3 and 544w3; older MAG boxes are Full HD',
                'nvidia-shield': '4K at 60 Hz on every Shield TV model; AI upscaling on the 2019 models',
                'google-tv-streamer': '4K with HDR on the Streamer and the Chromecast 4K; the HD Chromecast is 1080p',
                'iphone-ipad': 'The phone screen is below 4K; send the stream to a 4K TV by AirPlay',
              }[g.key],
              guideRow(g),
            ]),
          },
          { t: 'h2', x: 'Devices that still have no guide' },
          { t: 'p', x: 'Android phones and tablets from Google Play run the same players as the TV versions, and a phone screen rarely needs more than the FHD label; Apple phones and tablets have their [own guide](/setup/iptv-iphone-ipad/), and a [MAG box](/setup/iptv-mag-box/) uses a portal address instead of an app. A Mac plays an M3U link in VLC the way a Windows PC does.' },
          { t: 'h2', x: 'A TV with no player app' },
          { t: 'p', x: 'An older smart TV or a monitor with no store is not a dead end. A Fire TV Stick 4K or an Android TV box on an HDMI port turns almost any 4K screen into a supported device, and it usually looks better than the TV\'s own app. Game consoles and cable-company boxes are the ones that usually cannot run a player.' },
          { t: 'p', x: 'Not among the IPTV supported devices above? Send the exact model on WhatsApp before you buy. We say yes or no, and the 5-day refund window for unresolved technical problems applies to every plan. The [IPTV setup guide](/setup/) lists what to have ready, and the [4K against 1080p guide](/blog/4k-vs-1080p-iptv/) tells you whether a stick is worth buying for a smaller screen.' },
        ],
      },
    ],
    cta: { title: 'Not sure your model is supported?', text: 'Message the exact model name on WhatsApp and we reply yes or no before any payment.', waText: 'Hello WizzTV, can you tell me if this device plays your 4K streams? The model is: ', waLabel: 'Ask about my device', href: '/free-trial/', hrefLabel: 'try it free first' },
  },

  setup: {
    meta: 'setup',
    h1: 'IPTV setup guide: pick your device, then set it up for 4K',
    lead: 'This IPTV setup guide has two parts. First pick your device and read its steps, which take ten to fifteen minutes. Then use the 4K settings card below, because the install is only half the job: default settings throw away most of a 4K picture. The card lists five settings, one at a time.',
    crumbs: [{ label: 'Home', href: '/' }, { label: '4K setup', href: '/setup/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Pick your device' },
          {
            t: 'cards',
            cols: 2,
            items: guides.map((g) => ({
              icon: 'tv',
              title: g.device,
              body: `For ${g.short}. Sign-in: ${g.login}.`,
              href: `/setup/iptv-${g.key}/`,
              linkText: guideLink[g.key],
            })),
          },
          { t: 'p', x: 'A device that is not here, such as an Android phone or a Formuler box, follows the same four parts: a player, a login type, your details and a first load. The [supported devices for IPTV](/devices/) page says which login each one uses.' },
        ],
      },
      {
        alt: true,
        blocks: [
          { t: 'h2', x: 'The 4K settings card' },
          { t: 'p', x: 'Choose your device and how it connects. The card changes at once, and you can copy it as text or have it sent to you on WhatsApp.' },
          { t: 'settings' },
        ],
      },
      {
        blocks: [
          { t: 'h2', x: 'What to gather before the IPTV setup guide for your device' },
          { t: 'ul', items: [
            'Your sign-in: server address, username and password, or the M3U link. [Request it on WhatsApp](wa:trial) if it has not come through.',
            'The exact model name of the TV or box, for the day you need help.',
            'A real speed test taken on the TV or box itself, since that number decides which label you can use (see [what a plan needs from your line](/pricing/)).',
            'Ten minutes with the remote and no one else changing the channel.',
          ] },
          { t: 'p', x: 'Once you have worked through this IPTV setup guide, [what each quality label means](/channels/) tells you what to expect, and if something stops, the [fix table for a failing stream](/support/) is the next stop.' },
        ],
      },
    ],
    cta: { title: 'Stuck on a step?', text: 'Send your device and the step you reached. A person answers on WhatsApp at any hour.', waText: 'Hello WizzTV, I need help with 4K setup. My device and the step I am on: ', waLabel: 'Get setup help' },
  },

  support: {
    meta: 'support',
    h1: 'Fixing IPTV not working on a 4K screen: match the symptom first',
    lead: 'Is it IPTV not working on a single TV, or on every screen in the house? Start by naming the symptom, because the fix follows from it. The table below pairs the six most common faults to their usual cause and a fix you can try in a minute or two. A soft picture is the commonest report, and it is usually a setting, not a broken stream.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Support', href: '/support/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'Symptom, cause and fix for IPTV not working' },
          {
            t: 'table',
            caption: 'Common IPTV faults, the usual cause and what to do',
            head: ['What you see', 'Usual cause', 'What to do'],
            rows: [
              ['Picture is soft on a 4K TV', 'Software decoding, motion smoothing, or an FHD or HD label', 'Check the label, then the [settings card for your device](/setup/). The [seven checks](/blog/iptv-blurry-on-4k-tv/) go further.'],
              ['Black screen, sound plays', 'Decoder or HDMI mode mismatch', 'Switch the decoder once, then check the [HDMI settings](/blog/4k-iptv-hdmi-settings/).'],
              ['Login rejected', 'A typo in the URL, a space or the wrong login type', 'Copy and paste the URL from our message and choose Xtream Codes.'],
              ['Stalls in the evening only', 'Busy line or Wi-Fi congestion', 'Test the speed at the same hour, and try a cable or the 5 GHz band.'],
              ['Channels load, guide is empty', 'Guide still loading, or an old player version', 'Wait five minutes, refresh the guide, update the player.'],
              ['A single channel fails', 'That source is down for now', 'Try a similar channel and message us the name and time.'],
            ],
          },
        ],
      },
      {
        alt: true,
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What to send us on WhatsApp' },
          { t: 'ol', items: [
            'The device and its exact model.',
            'The channel name, the label it shows (4K, FHD or HD) and the time.',
            'What you see, in one sentence, and a photo of the screen if the picture is the problem.',
          ] },
          { t: 'p', x: 'With those three details the first reply usually solves it. If a technical problem stays unresolved, the [refund policy](/refund-policy/) gives you five days to claim a refund. The [contact page](/contact/) has the message button.' },
        ],
      },
    ],
    cta: { title: 'Still not working?', text: 'Still seeing IPTV not working after the table? Message support on WhatsApp with the three details above.', waText: 'Hello WizzTV, something is not working. Device: ; channel and label: ; what I see: ', waLabel: 'Message support', href: '/setup/', hrefLabel: 'open the settings card' },
  },

  'free-trial': {
    meta: 'freeTrial',
    h1: 'IPTV free trial: ask on WhatsApp and judge 4K on your screen',
    lead: 'The IPTV free trial is available on request through WhatsApp: tell us your device and country and you receive a test login. A trial is only useful if you test the right things, so this page gives you a short list with a pass mark for each. Allow an evening.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Free trial', href: '/free-trial/' }],
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'How to ask for an IPTV free trial' },
          { t: 'ol', items: [
            'Press the WhatsApp button below. The message is written for you.',
            'Add your device model and your country.',
            'Install a player from the [device guide](/setup/) while you wait for the login.',
          ] },
          { t: 'h2', x: 'Five tests with a pass mark' },
          {
            t: 'table',
            caption: 'Trial checklist: what to do and what counts as a pass',
            head: ['Test', 'How', 'Pass mark'],
            rows: [
              ['4K against FHD', 'Open one channel labelled 4K and one labelled FHD, one after the other', 'The 4K one holds more fine detail, such as text and fabric'],
              ['Settings applied', 'Run the [settings card](/setup/) first', 'No motion smearing on a fast scene'],
              ['Evening stability', 'Watch for twenty minutes between 7 and 10 pm', 'No stall longer than a few seconds'],
              ['Channel change speed', 'Change channels six times', 'Picture returns within a few seconds each time'],
              ['Guide and search', 'Open the TV guide and search for a title', 'Guide fills and the search finds results'],
            ],
          },
          { t: 'p', x: 'If a test fails, check the [fault table](/support/) before you judge the service, since a setting is the likelier cause. A good IPTV free trial ends with a clear yes or no. After it, [the plans](/pricing/) start at $35 for 3 months with 4K included.' },
        ],
      },
    ],
    cta: { title: 'Ask for your trial', text: 'The message below tells support your device and what you want to test.', waText: 'Hello WizzTV, I would like a free trial to judge the picture on my own screen. My TV or projector is: ; my player is: ', waLabel: 'Ask for the free trial', href: '/pricing/', hrefLabel: 'see the plans' },
  },

  reseller: {
    meta: 'reseller',
    h1: 'IPTV reseller program: credits for your own clients',
    lead: 'The IPTV reseller program runs on credits: one credit equals one month on one client connection. Packages run from 120 to 600 credits, priced from $399 to $1,999. This page covers who it suits, what to ask before you buy, and how to keep your own clients happy.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Reseller', href: '/reseller/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'How credits work in the IPTV reseller program' },
          { t: 'ul', items: [
            'One credit is one month of one connection for one client.',
            'A client on a 3-month term uses 3 credits, a 12-month client uses 12.',
            'Packages run from 120 credits at $399 up to 600 credits at $1,999. The full list is sent on WhatsApp.',
          ] },
          { t: 'h2', x: 'Questions to settle before you buy' },
          { t: 'ul', items: [
            'Which devices your clients own: check the [device table](/devices/) for 4K limits.',
            'Who handles first-line support. Clients with a soft picture usually need the [settings card](/setup/), and you can send them the link.',
            'The label scale: your clients see 4K, FHD or HD per channel, so promise only what the label says.',
          ] },
          { t: 'p', x: 'See what a retail buyer pays on the [plans page](/pricing/), so your own prices make sense next to it. Ask for the credit list before you join the IPTV reseller program.' },
        ],
      },
    ],
    cta: { title: 'Ask for the credit package list', text: 'Tell us how many clients you expect and we reply with the packages on WhatsApp.', waText: 'Hello WizzTV, I would like to hear about the reseller credit packages: ', waLabel: 'Ask about credits', href: '/faq/', hrefLabel: 'read the FAQ' },
  },

  faq: {
    meta: 'faq',
    h1: 'IPTV FAQ: straight answers before you subscribe',
    lead: 'In this IPTV FAQ you will find the questions asked just before payment: what 4K means here, the price, the trial, screens per plan, refunds, devices and logins. Answers stay short and point to the page that holds the detail.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'FAQ', href: '/faq/' }],
    faq: true,
    sections: [
      {
        blocks: [
          { t: 'h2', x: 'IPTV FAQ for buyers: plans, picture and logins' },
          { t: 'faq', items: [
            { q: 'Is every channel in 4K?', a: 'No. Each stream is labelled 4K, FHD or HD in the player. The [channel page](/channels/) explains what each label asks of your screen and your line.' },
            { q: 'How much does a WizzTV subscription cost?', a: 'With one screen you pay $35 for 3 months, $49 for 6 or $69 for 12. A second screen lifts that to $63, $88.20 and $124.20, and a third to $105, $147 and $207. The [plan page](/pricing/) shows each one with its monthly figure.' },
            { q: 'Can I try it before I pay?', a: 'Yes. A free trial is available on request through WhatsApp. See [what to test in the trial](/free-trial/).' },
            { q: 'How many screens can watch at once?', a: 'Your plan sets it at 1, 2 or 3 screens playing in the same moment. What counts is simultaneous playback, not how many devices have the app installed.' },
            { q: 'What speed does 4K need?', a: 'As a rule of thumb about 25 Mbps of real speed per 4K stream, measured on the TV itself. The [speed table by screen count](/pricing/) shows two and three screens too.' },
            { q: 'Which devices work?', a: 'Fire TV sticks and cubes, Android TV and Google TV, the [Nvidia Shield](/setup/iptv-nvidia-shield/), the [Google TV Streamer](/setup/iptv-google-tv-streamer/), [MAG boxes](/setup/iptv-mag-box/), Samsung and LG sets, Apple TV, [iPhone and iPad](/setup/iptv-iphone-ipad/), Windows and Mac. Which of them can reach 4K is in the [list of supported devices for IPTV](/devices/).' },
            { q: 'Do I need a special box?', a: 'No. A device with a player app is enough. A TV without an app store can use a Fire TV Stick 4K or an Android box on its HDMI port.' },
            { q: 'What is the difference between Xtream Codes and M3U?', a: 'Xtream Codes means a server address, a username and a password, from which the app builds lists and guide on its own. M3U is a single playlist link. Prefer Xtream when the player offers a choice.' },
            { q: 'What is the refund policy?', a: 'A 5-day refund window covers technical problems we cannot resolve. Details are on the [refund policy](/refund-policy/) page.' },
            { q: 'Is it written WizzTV or Wizz TV?', a: 'We write WizzTV. Many people type Wizz TV or wizztv4k when they search, and all of them reach wizztv4k.shop.' },
            { q: 'Which regions do you serve?', a: 'USA, Canada and Europe. If you live elsewhere, ask on WhatsApp first.' },
            { q: 'Can I resell WizzTV to my own clients?', a: 'Yes. Resellers buy credits, and one credit covers one month on one connection. The [IPTV reseller program](/reseller/) page has the details.' },
          ] },
        ],
      },
    ],
    cta: { title: 'Your question is not here?', text: 'Not in this IPTV FAQ? Ask on WhatsApp and a person answers at any hour.', waText: 'Hello WizzTV, I have a question about the 4K plans: ', waLabel: 'Ask a question' },
  },

  about: {
    meta: 'about',
    h1: 'About WizzTV and how we label quality',
    lead: 'WizzTV is an IPTV service for viewers in the USA, Canada and Europe who own large screens. We sell subscriptions of 3, 6 or 12 months for one to three screens, and we keep one habit that most sellers skip: every stream carries a plain quality label.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'What we sell' },
          { t: 'p', x: 'A [4K IPTV subscription](/) with 40,000+ live channels, 200,000+ movies and series on demand, a TV guide and logins for Xtream Codes and M3U. The full list of IPTV features is on the [features page](/features/), the prices on the [plans page](/pricing/).' },
          { t: 'h2', x: 'Why the labels exist' },
          { t: 'p', x: 'Plenty of services print 4K on every banner. Then a customer with a 65 inch TV opens a channel that is really HD scaled up and blames the TV. A label per stream settles that argument before it starts, and the [settings card](/setup/) removes the other common cause, which is the default setup.' },
          { t: 'h2', x: 'How the name is written' },
          { t: 'p', x: 'The name is WizzTV, one word. Some people type it with a space or add 4K from the domain, and those searches reach this site as well.' },
          { t: 'h2', x: 'How support works' },
          { t: 'p', x: 'Support runs on WhatsApp at any hour. The [contact page](/contact/) says what to send so the first answer helps. Articles on this site are written by the support team and carry real dates; start with the [4K IPTV guides](/blog/).' },
        ],
      },
    ],
    cta: { title: 'Say hello on WhatsApp', text: 'Ask anything about the plans, the labels or your device.', waText: 'Hello WizzTV, I have a question about your service: ', waLabel: 'Message us', href: '/blog/', hrefLabel: 'read the guides' },
  },

  contact: {
    meta: 'contact',
    h1: 'Contact WizzTV support on WhatsApp',
    lead: 'WhatsApp is the only channel, and a person answers at any hour. A first message with three details usually gets a useful reply straight away. You can use the button below for a trial, a plan question or a picture problem.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact/' }],
    sections: [
      {
        narrow: true,
        blocks: [
          { t: 'h2', x: 'Include these in your first message' },
          { t: 'ul', items: [
            'Your device and its exact model name.',
            'What you want: a trial, a plan, or a fix.',
            'For a fault: the channel, the label it shows (4K, FHD or HD) and the time.',
          ] },
          { t: 'h2', x: 'Before you write' },
          { t: 'p', x: 'Many questions are answered already. Check the [IPTV not working fault table](/support/) for a problem, the [IPTV FAQ for the plans](/faq/), or the [IPTV free trial page](/free-trial/) for what a test covers.' },
        ],
      },
    ],
    cta: { title: 'Open WhatsApp', text: 'The message is ready; add your device and send.', waText: 'Hello WizzTV, I have a question about the 4K plans: ', waLabel: 'Message us on WhatsApp' },
  },

  terms: {
    meta: 'terms',
    h1: 'Terms of service',
    lead: 'These terms describe what a WizzTV subscription covers and how it may be used. By ordering a plan you accept them.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Terms', href: '/terms/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'The service' },
      { t: 'p', x: 'A plan gives you access for its term to the streams and library described on the site, on the number of screens you chose. Quality labels (4K, FHD, HD) describe the source of each stream. They are not a promise about your connection or device.' },
      { t: 'h2', x: 'Screens and sharing' },
      { t: 'p', x: 'A plan allows the number of simultaneous screens you bought. Sharing a login beyond that number, or reselling it without a reseller agreement, can lead to the login being stopped.' },
      { t: 'h2', x: 'Acceptable use' },
      { t: 'p', x: 'Use the service for private viewing and obey the laws of your country. Do not attempt to copy, record for distribution, or attack the service.' },
      { t: 'h2', x: 'Refunds and changes' },
      { t: 'p', x: 'Refunds follow the [refund policy](/refund-policy/). We may adjust the channel line-up as sources change, and we keep the quality labels accurate when we do.' },
      { t: 'h2', x: 'Contact' },
      { t: 'p', x: 'Questions about these terms go to support through the [contact page](/contact/).' },
    ] }],
  },

  'privacy-policy': {
    meta: 'privacy',
    h1: 'Privacy policy',
    lead: 'This page explains what WizzTV receives when you use the site or message us, and what you can ask us to do with it.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Privacy policy', href: '/privacy-policy/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'What we receive' },
      { t: 'p', x: 'When you message us on WhatsApp we receive your number, your name as WhatsApp shows it and what you write, such as the device model. The site itself does not ask you to create an account.' },
      { t: 'h2', x: 'How we use it' },
      { t: 'p', x: 'We use it to answer you, to issue and support a login, and to handle a refund. We do not sell it.' },
      { t: 'h2', x: 'How long we keep it' },
      { t: 'p', x: 'Support chats stay on file while your plan runs and for a sensible time after it ends, and are then deleted.' },
      { t: 'h2', x: 'Your rights' },
      { t: 'p', x: 'You may request a copy of what we hold, a correction, or deletion. Make the request through the [contact page](/contact/). WhatsApp has its own privacy terms, which apply to your use of that app.' },
    ] }],
  },

  'refund-policy': {
    meta: 'refund',
    h1: 'Refund policy',
    lead: 'A 5-day refund window covers technical problems that WizzTV cannot resolve. This page says how to claim it.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'Refund policy', href: '/refund-policy/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'What is covered' },
      { t: 'p', x: 'A technical problem with the service that stays unresolved after you have worked with support, such as a stream that will not play on a supported device.' },
      { t: 'h2', x: 'How to claim' },
      { t: 'ol', items: [
        'Message support on WhatsApp within 5 days of your order.',
        'Describe the problem with the device, the channel and the label it shows.',
        'Follow the steps support gives you. If the problem stays, the refund is made.',
      ] },
      { t: 'h2', x: 'What is not covered' },
      { t: 'p', x: 'A change of mind, a device that cannot run a player (check the [device list](/devices/) first), or a picture that is soft because the channel label is FHD or HD. The [free trial](/free-trial/) exists so you can check these before you pay.' },
    ] }],
  },

  dmca: {
    meta: 'dmca',
    h1: 'DMCA and copyright notices',
    lead: 'WizzTV respects the rights of copyright holders. This page says how a rights holder can send us a notice.',
    crumbs: [{ label: 'Home', href: '/' }, { label: 'DMCA', href: '/dmca/' }],
    sections: [{ narrow: true, blocks: [
      { t: 'h2', x: 'What a notice must contain' },
      { t: 'ul', items: [
        'Your name and a way to reach you.',
        'A description of the work you say is infringed.',
        'Where the material appears, with enough detail for us to find it.',
        'A statement that you act in good faith and that your notice is accurate.',
      ] },
      { t: 'h2', x: 'How we respond' },
      { t: 'p', x: 'We review a complete notice promptly and act on it where it is valid. Send notices through the [contact page](/contact/) and write DMCA in the first line.' },
    ] }],
  },
};
