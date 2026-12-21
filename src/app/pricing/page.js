import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Table } from '@/components/Blocks';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, service, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.pricing);

const crumbs = [{ label: 'Home', href: '/' }, { label: 'Plans', href: '/pricing/' }];

const perMonthRows = [
  ['3 months', '$11.67', '$21.00', '$35.00'],
  ['6 months', '$8.17', '$14.70', '$24.50'],
  ['12 months', '$5.75', '$10.35', '$17.25'],
];

const speedRows = [
  ['1 screen', 'About 25 Mbps for one 4K stream', 'Any plan length'],
  ['2 screens', 'About 50 Mbps if both play 4K at once', 'Less if one screen plays FHD or HD'],
  ['3 screens', 'About 75 Mbps if all three play 4K at once', 'Most homes run one 4K and two FHD streams'],
];

export default function PricingPage() {
  const data = graph(
    organization(),
    website(),
    webpage({ path: '/pricing/', title: meta.pricing.title, description: meta.pricing.description }),
    breadcrumb(crumbs),
    service(),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="WizzTV IPTV subscription plans for 4K, by term and screens"
        lead="Every one of these IPTV subscription plans gives you the same 40,000+ live channels and 200,000+ movies and series, with each 4K and Full HD stream labelled. Pick a term of 3, 6 or 12 months and a screen count. The cheapest month is $5.75, on the 12-month plan with one screen. All prices are in US dollars."
      />
      <Section>
        <SectionHead title="How many screens play at once?" intro="Change the screen count above the cards and each price follows. A second screen is billed at twice the one-screen price less 10%; a third screen is billed at three times it." />
        <PricingCards idPrefix="plans" />
      </Section>
      <Section alt>
        <div className="wz-prose wz-narrow">
          <h2>What a month costs on each of the IPTV subscription plans</h2>
          <p>The same prices as a monthly figure, so plan length and screen count can be compared without a calculator.</p>
          <Table caption="Monthly equivalent in US dollars" head={['Plan', '1 screen', '2 screens', '3 screens']} rows={perMonthRows} />
          <h2>What your line needs for each screen count</h2>
          <p>A plan gives you the right to play on several screens. Your internet line has to carry them. These figures are rules of thumb for streams labelled 4K; an FHD stream needs about a third of that.</p>
          <Table caption="Connection speed by screen count, 4K streams" head={['Screens', 'Speed to plan for', 'Note']} rows={speedRows} />
          <p>{rich('Test the real speed on the TV itself, as shown in [the 4K against 1080p guide](/blog/4k-vs-1080p-iptv/).')}</p>
          <h2>Before you order</h2>
          <ul className="wz-list">
            <li>{rich('Not sure the lineup suits you? [Ask for an IPTV free trial on WhatsApp](/free-trial/) and judge the picture on your own screen.')}</li>
            <li>{rich('Check that [your TV or box is among the IPTV supported devices](/devices/), then follow the [IPTV setup guide for your device](/setup/).')}</li>
            <li>{rich('See [what the labels on 4K IPTV channels mean](/channels/) so you know what each channel will give you.')}</li>
            <li>{rich('Know what you get: [what IPTV features every plan includes](/features/).')}</li>
          </ul>
          <h2>Refunds</h2>
          <p>{rich('Each plan carries five days of refund cover for faults that stay unresolved. How to claim it is written in the [refund policy](/refund-policy/), and payment and screen questions sit in the [IPTV FAQ on payments](/faq/).')}</p>
          <p>{rich('Do you sell to clients of your own? Read about [IPTV reseller program credits](/reseller/). Otherwise pick one of the IPTV subscription plans above, or read about the [4K IPTV subscription from WizzTV](/).')}</p>
        </div>
      </Section>
      <CtaBand
        title="Ready to order?"
        text="The order button on a plan opens WhatsApp with your choice already typed. Support answers at any hour."
        waText="Hello WizzTV, I have a question about the plans: "
        waLabel="Ask before you order"
        href="/free-trial/"
        hrefLabel="try the trial first"
      />
    </>
  );
}
