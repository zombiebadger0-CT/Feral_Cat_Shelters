import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const heroImage = useBaseUrl('/img/hero-shelter.jpg');
  return (
    <header
      className={styles.hero}
      style={{backgroundImage: `url(${heroImage})`}}>
      <div className={styles.heroOverlay}>
        <div className={styles.heroText}>
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        </div>
      </div>
    </header>
  );
}

const highlights = [
  {
    title: 'Request a shelter',
    body: 'Caring for a colony or an outdoor cat? Request a shelter! We have pickup locations in Terryville and Glastonbury.',
    to: '/request-a-shelter',
    cta: 'Request a shelter →',
  },
  {
    title: 'Donate shelter materials',
    body: 'Our shelters are built from upcycled materials you might already have lying around! Contact us for donation drop-off or pickup! Or check out our Amazon wish list!',
    to: '/donate-materials',
    cta: 'Donate materials →',
  },
  {
    title: 'Download instructions',
    body: 'Want to build your own shelter? We have instructions for that! Don’t know how to properly set up your shelter for your cats? We have instructions for that too! Check out our library of helpful instructions.',
    to: '/instructions',
    cta: 'See instructions library →',
  },
];

function HighlightCard({title, body, to, cta}) {
  const content = (
    <>
      <Heading as="h3">{title}</Heading>
      <p>{body}</p>
      {cta && <span className={styles.cardCta}>{cta}</span>}
    </>
  );
  return to ? (
    <Link to={to} className={`${styles.card} ${styles.cardLink}`}>
      {content}
    </Link>
  ) : (
    <div className={styles.card}>{content}</div>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <HomepageHeader />
      <main className={styles.main}>
        <div className="container">
          <section className={styles.intro}>
            <Heading as="h2">Why offer shelters to your feral community cats?</Heading>
            <p>
              Connecticut winters are hard on outdoor cats. A simple insulated
              shelter keeps them dry, out of the wind, and warm enough to make
              it through the coldest nights.
            </p>
          </section>
          <div className="row">
            {highlights.map((item) => (
              <div key={item.title} className="col col--4">
                <HighlightCard {...item} />
              </div>
            ))}
          </div>
          {/* Full width under the three action cards. Not a link. */}
          <section className={`${styles.card} ${styles.aboutCard}`}>
            <Heading as="h3">Who we are</Heading>
            <p>
              This page is a simple coalition of volunteers in the rescue
              community that build shelters for feral cats and offer them for
              free. This page serves only as a directory to help you find
              shelters for your feline neighbors.
            </p>
            <p>
              <strong>
                Please note: This page does not offer trapping, neutering, or
                rescue services.
              </strong>
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
