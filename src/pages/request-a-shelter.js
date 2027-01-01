import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {LinkButton, CopyableEmail} from '@site/src/components/ContactOptions';
import PdfPreview from '@site/src/components/PdfPreview';
import {SHELTER_SETUP} from '@site/src/data/files';
import styles from './request-a-shelter.module.css';
// Same two-column layout as the Donate materials page.
import layout from './donate-materials.module.css';

const SUBJECT = 'Shelter request';

/** One pickup hub. Its details come from `customFields.hubs` in docusaurus.config.js. */
function HubCard({town, pickup, mapUrl, serves = [], email}) {
  const href =
    email && `mailto:${email}?subject=${encodeURIComponent(`${SUBJECT}: ${town}`)}`;
  return (
    <li className={styles.hub}>
      <Heading as="h3">{town} hub</Heading>
      {serves.length > 0 && (
        <p className={styles.serves}>
          <strong>Serves:</strong> {serves.join(', ')}
        </p>
      )}
      <div className={styles.cardAction}>
        <LinkButton label={`Email our ${town} hub`} href={href} />
        {email && <CopyableEmail email={email} />}
        {pickup && (
          <p className={styles.pickup}>
            Pickup near {pickup}
            {mapUrl && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View on Google Maps: ${town} pickup area`}>
                View on Google Maps
              </a>
            )}
          </p>
        )}
      </div>
    </li>
  );
}

export default function RequestAShelter() {
  const {siteConfig} = useDocusaurusContext();
  const hubs = [...(siteConfig.customFields?.hubs ?? [])].sort((a, b) =>
    a.town.localeCompare(b.town),
  );

  return (
    <Layout
      title="Request a shelter"
      description="Request a free winter shelter for the outdoor cats you care for in Connecticut. Find your nearest pickup hub.">
      <main className={styles.page}>
        <div className="container">
          <div className={layout.layout}>
            <div className={layout.intro}>
              <Heading as="h1">Request a shelter</Heading>
              <p className={styles.lead}>
                Our shelters are built and handed out by local volunteers at
                pickup locations. To request 1–5 shelters, message your nearest
                hub and we will arrange a day and time for pickup.
              </p>
            </div>

            <section
              className={layout.flyer}
              aria-labelledby={SHELTER_SETUP.id}>
              <PdfPreview file={SHELTER_SETUP} compact>
                <Heading as="h2" id={SHELTER_SETUP.id}>
                  {SHELTER_SETUP.title}
                </Heading>
                <p className={layout.flyerNote}>
                  How to set up your shelter once you have it. Print it or
                  share it.
                </p>
              </PdfPreview>
            </section>

            <div className={layout.main}>
              <section className={styles.card}>
                <Heading as="h2">When emailing us, please include:</Heading>
                <ul>
                  <li>Your location</li>
                  <li>Number of shelters requesting (up to 5)</li>
                  <li>What day and time you’d like to pick up</li>
                </ul>
                <p className={styles.note}>
                  Please note it may be possible for us to arrange a meeting
                  halfway or a drop-off, but we are just volunteers ourselves and
                  cannot guarantee that service.
                </p>
              </section>

              <section className={styles.card}>
                <Heading as="h2">Find your nearest pickup hub</Heading>
                <ul className={styles.hubs}>
                  {hubs.map((hub) => (
                    <HubCard key={hub.town} {...hub} />
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
