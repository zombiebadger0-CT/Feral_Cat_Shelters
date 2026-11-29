import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './request-a-shelter.module.css';

// Placeholder page for the instructions library. Downloadable instructions
// (building a shelter, setting one up for your cats) will be added here later.
export default function Instructions() {
  return (
    <Layout
      title="Download instructions"
      description="Instructions for building a feral cat shelter and setting it up for the cats you care for.">
      <main className={styles.page}>
        <div className="container">
          <div className={styles.wrapper}>
            <Heading as="h1">Download instructions</Heading>
            <p className={styles.lead}>
              Instructions for building your own shelter, and for setting it
              up so your cats will use it, are on the way.
            </p>

            <section className={styles.card}>
              <Heading as="h2">Need a shelter now?</Heading>
              <p>
                You can <Link to="/request-a-shelter">request a free
                shelter</Link> to pick up from one of our hubs.
              </p>
            </section>
          </div>
        </div>
      </main>
    </Layout>
  );
}
