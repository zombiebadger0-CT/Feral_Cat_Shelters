import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {LinkButton, CopyableEmail} from '@site/src/components/ContactOptions';
import PdfPreview from '@site/src/components/PdfPreview';
import {DONATION_FLYER} from '@site/src/data/files';
import styles from './request-a-shelter.module.css';
import layout from './donate-materials.module.css';

const SUBJECT = 'Materials donation';

/** Links the intro text to the Amazon wishlist card further down the page. */
const WISHLIST_ID = 'amazon-wishlist';

/** One donation hub. Its details come from `customFields.donationHubs` in docusaurus.config.js. */
function DonationHubCard({town, email, dropOff, mapUrl}) {
  const href = email && `mailto:${email}?subject=${encodeURIComponent(SUBJECT)}`;
  return (
    <li className={`${styles.hub} ${layout.donationHub}`}>
      <Heading as="h3">{town}</Heading>
      <LinkButton label={`Email our ${town} hub`} href={href} />
      {email && <CopyableEmail email={email} />}
      <p className={layout.dropOff}>
        Drop off donations near{' '}
        <span className={layout.dropOffArea}>{dropOff}</span>
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View on Google Maps: ${town} drop-off area`}>
            View on Google Maps
          </a>
        )}
      </p>
    </li>
  );
}

export default function DonateMaterials() {
  const {siteConfig} = useDocusaurusContext();
  const hubs = [...(siteConfig.customFields?.donationHubs ?? [])].sort((a, b) =>
    a.town.localeCompare(b.town),
  );

  return (
    <Layout
      title="Donate materials"
      description="Donate storage totes, coolers, foam insulation, and other materials for feral cat shelters in Connecticut.">
      <main className={styles.page}>
        <div className="container">
          <div className={layout.layout}>
            <div className={layout.intro}>
              <Heading as="h1">Donate materials</Heading>
              <p className={styles.lead}>
                Our shelters are built from everyday upcycled materials like
                storage totes, coolers, and foam insulation boards. Have some to
                donate? Send us a message and we’ll arrange a pickup or drop-off.
              </p>
              <p className={styles.lead}>
                Or consider our{' '}
                <a href={`#${WISHLIST_ID}`}>Amazon wishlist</a>{' '}
                to help with consumables like duct tape, pens, and Tractor Supply
                gift cards for straw.
              </p>
            </div>

            <section
              className={layout.flyer}
              aria-labelledby={DONATION_FLYER.id}>
              <PdfPreview file={DONATION_FLYER} compact>
                <Heading as="h2" id={DONATION_FLYER.id}>
                  {DONATION_FLYER.title}
                </Heading>
                <p className={layout.flyerNote}>
                  What we need, and how to donate. Print it or share it.
                </p>
              </PdfPreview>
            </section>

            <div className={layout.main}>
              <section className={styles.card}>
                <Heading as="h2">Contact us with donations</Heading>
                <p className={styles.subhead}>Please include in your email:</p>
                <ul>
                  <li>What materials you have to donate</li>
                  <li>Your location</li>
                  <li>If you can drop off or want to arrange a pickup</li>
                  <li>A photo or two of the items if possible</li>
                </ul>
                <ul className={`${styles.hubs} ${layout.donationHubs}`}>
                  {hubs.map((hub) => (
                    <DonationHubCard key={hub.town} {...hub} />
                  ))}
                </ul>
              </section>

              <section className={styles.card}>
                <Heading as="h2" id={WISHLIST_ID}>
                  Donate from our Amazon Wishlist
                </Heading>
                <p>
                  Our wishlist has the supplies we use most, like duct tape and
                  pens, or buy a Tractor Supply gift card to give out with
                  shelters so recipients can buy fresh straw bedding.
                </p>
                <p>Click on a link to ship materials to a specific hub.</p>
                <div className={layout.wishlists}>
                  {hubs.map(({town, wishlistUrl}) => (
                    <LinkButton
                      key={town}
                      label={`${town} Wishlist`}
                      href={wishlistUrl}
                    />
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
