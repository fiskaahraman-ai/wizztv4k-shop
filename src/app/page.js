import Link from '@/components/Link';
import Img, { preloadHero } from '@/components/Img';
import PricingCards from '@/components/PricingCards';
import SettingsCard from '@/components/SettingsCard';
import FocusImage from '@/components/FocusImage';
import JsonLd from '@/components/JsonLd';
import { Section, SectionHead, CtaBand } from '@/components/Shell';
import { Cards, Faq, Steps, Table } from '@/components/Blocks';
import { IconChat, IconCheck } from '@/components/Icons';
import { imageAlt } from '@/data/images';
import { meta } from '@/data/meta';
import { posts } from '@/data/posts';
import { waLink, wa } from '@/config/site';
import { buildMetadata, organization, website, webpage, service, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);

const faq = [
  { q: 'What does 4K mean on WizzTV, and is every channel 4K?', a: 'No. Every stream carries a label: 4K, FHD or HD. 4K means a 3840 x 2160 source, FHD is 1920 x 1080 and HD is 1280 x 720. [Reading the labels on 4K IPTV channels](/channels/) shows what each one needs from your screen and your line.' },
  { q: 'What does a WizzTV plan cost?', a: 'Priced for one screen, a plan is $35 over 3 months, $49 over 6 or $69 over 12, which makes the 12-month term $5.75 a month. [All IPTV subscription plans and screen counts](/pricing/) sit on one page, and 4K is included in every one.' },
  { q: 'Why does my 4K TV show a soft picture on IPTV?', a: 'Usually the player, not the stream: software decoding, a TV motion setting, or the channel itself being FHD. The [seven-check fix list for IPTV blurry on a 4K TV](/blog/iptv-blurry-on-4k-tv/) takes about fifteen minutes.' },
  { q: 'Can I test it before I pay?', a: 'Yes. Ask for a free trial on WhatsApp with your device name and you receive a login. The [IPTV free trial page](/free-trial/) lists what to look at on your own screen.' },
  { q: 'Is it WizzTV or Wizz TV?', a: 'We write WizzTV. People who type Wizz TV or wizztv4k reach this site, wizztv4k.shop, too.' },
  { q: 'What if the picture or login fails after I buy?', a: 'Write to support on WhatsApp whenever it happens. Faults that stay unresolved are covered by the five-day refund, and the [fault table for IPTV not working](/support/) lists the usual suspects.' },
];

const steps = [
  { title: 'Pick a term and a screen count', body: 'Decide on 3, 6 or 12 months and on one, two or three screens, then send the order through WhatsApp. 4K comes with every plan.' },
  { title: 'Receive your login', body: 'You get a server URL, a username and a password, an M3U link, or a portal address for a MAG box.' },
  { title: 'Install a player', body: 'Use the store of your device and follow the [IPTV setup guide for your screen](/setup/), which names every menu.' },
  { title: 'Set the picture once', body: 'Open the settings card above, choose your device, and change the five settings it lists. It takes a few minutes and you keep the result.' },
];

const postCards = {
  'iptv-blurry-on-4k-tv': { title: 'Seven checks for a blurry picture', body: 'Decoder, frame rate, motion smoothing, source label and four more, in the order that finds the fault fastest.', link: 'Run the seven checks' },
  '4k-vs-1080p-iptv': { title: 'Where 4K beats 1080p', body: 'Screen size against seat distance, worked out in a table so you can see if your room needs 4K.', link: 'Check your seat distance' },
  '4k-iptv-hdmi-settings': { title: 'The HDMI settings behind full 4K', body: 'Cable grade, input mode, deep colour and receiver passthrough, with the symptom each one causes.', link: 'See the HDMI list' },
};

const labels = [
  ['4K', '3840 x 2160 source', 'A 4K screen, a device with hardware HEVC decoding, about 25 Mbps of real speed per stream', 'The sharpest picture we carry. Fine detail holds on 55 inch screens and larger.'],
  ['FHD', '1920 x 1080 source', 'Any HD screen, about 8 Mbps of real speed per stream', 'Sharp up to roughly 50 inches. A 4K TV scales it up cleanly with the right settings.'],
  ['HD', '1280 x 720 source', 'About 4 Mbps of real speed per stream', 'Fine on a phone or tablet. On a large screen it looks soft, and that is the source, not a fault.'],
];

const speeds = [
  ['Under 5 Mbps', 'HD channels on one screen', 'Do not expect 4K. Test the line wired before changing anything else.'],
  ['5 to 10 Mbps', 'FHD on one screen', 'A 4K stream will stall. Use FHD labelled channels.'],
  ['10 to 25 Mbps', 'FHD on one or two screens', '4K may play for a while, then stall when other devices wake up.'],
  ['25 to 50 Mbps', 'One 4K stream, plus light use', 'Use Ethernet or 5 GHz Wi-Fi in the room where the TV stands.'],
  ['50 Mbps and up', 'Two 4K streams at once', 'Matches the 2-screen plan, if both TVs have a clean link.'],
];

export default function Home() {
  preloadHero('glowroom');
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/', title: meta.home.title, description: meta.home.description }),
    service(),
    faqPage(faq.map((f) => ({ q: f.q, a: plain(f.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />

      <section className="wz-hero">
        <div className="wz-hero-img">
          <Img name="glowroom" alt={imageAlt.glowroom} sizes="100vw" priority />
        </div>
        <div className="wz-wrap wz-hero-inner">
          <div className="wz-hero-copy">
            <h1>WizzTV: a 4K IPTV subscription that tells you what is really 4K</h1>
            <p className="wz-hero-lead">
              WizzTV is a 4K IPTV subscription where every stream is labelled 4K, FHD or HD before you play it.
              You get 40,000+ live channels and 200,000+ movies and series, from $5.75 a month on the 12-month plan.
              Read <Link href="/channels/">how the labels on 4K IPTV channels work</Link>, or jump to the <a href="#settings">settings card that keeps a big picture sharp</a>.
            </p>
            <div className="wz-hero-actions">
              <Link className="wz-btn" href="/pricing/">See the 4K plans</Link>
              <a className="wz-btn wz-btn--light" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer">
                <IconChat width={20} height={20} /> Test it on my screen
              </a>
            </div>
            <ul className="wz-facts">
              <li><strong>3840 x 2160</strong> where the source is 4K</li>
              <li><strong>1, 2 or 3</strong> screens</li>
              <li><strong>5-day</strong> refund for faults</li>
            </ul>
          </div>
        </div>
      </section>

      <Section>
        <SectionHead
          title="IPTV subscription plans: 4K in every one, priced by screens"
          intro="All plans share one lineup and one quality scale. You choose the term and how many screens play at the same time. Prices are in US dollars."
        />
        <PricingCards idPrefix="home-plans" />
        <p className="wz-plan-foot">
          {rich('Two screens cost twice the one-screen price minus 10%, three cost three times. The [IPTV subscription plans with a per-month table](/pricing/) show every figure, and [what IPTV features each plan includes](/features/) lists the rest.')}
        </p>
      </Section>

      <Section alt id="settings">
        <SectionHead
          title="Your 4K settings card"
          intro="Most soft pictures come from default settings, not from the stream. Choose your device and how it connects, and the card lists the first three settings to change. The full card has five."
        />
        <SettingsCard compact />
        <p className="wz-after-cards">
          {rich('The [complete IPTV setup guide for your device](/setup/) goes further, and [why IPTV looks blurry on a 4K TV](/blog/iptv-blurry-on-4k-tv/) explains the causes.')}
        </p>
      </Section>

      <Section>
        <SectionHead
          title="What 4K, FHD and HD mean on this service"
          intro="A sticker does not make a stream sharp. These are the three labels you will see in the player, and what each asks of your screen and your connection. The speeds are rules of thumb, not guarantees."
        />
        <Table
          caption="Quality labels, source resolution and what you need"
          head={['Label', 'Source', 'What you need', 'What to expect']}
          rows={labels}
        />
        <p>
          {rich('Not every channel is 4K, and we do not pretend it is: a 4K IPTV subscription is only as honest as its labels, and the [channels page](/channels/) explains where each label tends to appear. A [4K against 1080p comparison by seat distance](/blog/4k-vs-1080p-iptv/) tells you whether a 4K label matters in your room.')}
        </p>
      </Section>

      <Section alt>
        <div className="wz-split">
          <FocusImage
            name="rack"
            alt={imageAlt.rack}
            caption="The picture reaches sharp focus as you scroll to it. Your own picture should do the same the moment the settings are right."
          />
          <div>
            <h2>Your line decides which label you can use</h2>
            <p>The same channel can look soft on a weak line and clean on a strong one. Test the speed on the TV itself, then read across.</p>
            <Table
              caption="Real speed on the TV and the label it supports"
              head={['Real speed', 'Supports', 'Note']}
              rows={speeds}
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead
          title="From order to a sharp picture, in four steps"
          intro="Allow about a quarter of an hour per screen, most of it spent typing the login."
        />
        <Steps items={steps} />
        <p className="wz-after-cards">
          {rich('Look up your screen in the [list of devices that work with IPTV](/devices/) first, or [request a trial login on WhatsApp](wa:trial) and judge the picture before paying.')}
        </p>
      </Section>

      <Section alt>
        <div className="wz-split">
          <div>
            <h2>Why viewers with big screens choose WizzTV</h2>
            <ul className="wz-checks">
              {[
                'A quality label on every stream, so a soft FHD channel is never sold as 4K.',
                'Settings written per device, with menu names, not a general tip list.',
                'Xtream Codes and M3U logins, so any modern player works.',
                'Support on WhatsApp at any hour, with a person replying.',
                'A trial login on request, and five days to claim a refund if a fault stays.',
              ].map((t) => (
                <li key={t}><IconCheck width={20} height={20} />{t}</li>
              ))}
            </ul>
            <p className="wz-after-cards">{rich('Devices, logins and refunds are answered one by one in the full [IPTV FAQ](/faq/).')}</p>
          </div>
          <div>
            <h2>Common questions</h2>
            <Faq items={faq} />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="Three guides for a sharper picture" intro="Short, test-led reads from the support team, each with a table you can use on your own screen." />
        <div className="wz-cards wz-cards--3">
          {posts.map((p) => (
            <article key={p.slug} className="wz-card">
              <h3>{postCards[p.slug].title}</h3>
              <p>{postCards[p.slug].body}</p>
              <Link className="wz-card-link" href={`/blog/${p.slug}/`}>{postCards[p.slug].link}</Link>
            </article>
          ))}
        </div>
        <p className="wz-after-cards">{rich('More in the [4K IPTV guides from our blog](/blog/).')}</p>
      </Section>

      <CtaBand
        title="Judge it on your own screen first"
        text="Ask for a free trial on WhatsApp and test the 4K IPTV subscription on your own screen, read [who is behind WizzTV](/about/), or see how [IPTV reseller program credit packages](/reseller/) work. For a fault, the [IPTV not working fault table](/support/) comes first."
        waText={wa.trial}
        waLabel="Test it on my screen"
      />
    </>
  );
}
