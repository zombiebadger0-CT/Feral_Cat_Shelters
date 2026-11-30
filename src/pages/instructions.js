import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import TOC from '@theme/TOC';
import TOCCollapsible from '@theme/TOCCollapsible';
import PdfPreview from '@site/src/components/PdfPreview';
import {SHELTER_SETUP, DONATION_FLYER} from '@site/src/data/files';
import styles from './instructions.module.css';

// The files shown on this page, in order. Each file's details live in
// src/data/files.js, so a file shared with another page (like the donation
// flyer) only needs updating in one place. To add a file, add it to
// src/data/files.js and then to this list. The side navigation is built from
// this list automatically.
const INSTRUCTIONS = [SHELTER_SETUP, DONATION_FLYER];

// Table of contents entries for the side navigation.
const TOC_ITEMS = INSTRUCTIONS.map(({id, title}) => ({
  value: title,
  id,
  level: 2,
}));

function InstructionFile({file}) {
  return (
    <section className={styles.file} aria-labelledby={file.id}>
      <Heading as="h2" id={file.id}>
        {file.title}
      </Heading>
      <PdfPreview file={file} />
    </section>
  );
}

export default function Instructions() {
  return (
    <Layout
      title="Download instructions"
      description="Instructions for building a feral cat shelter and setting it up for the cats you care for.">
      <main className={styles.page}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.content}>
            <Heading as="h1">Download instructions</Heading>
            <TOCCollapsible
              className={styles.mobileNav}
              toc={TOC_ITEMS}
              minHeadingLevel={2}
              maxHeadingLevel={2}
            />
            <div className={styles.files}>
              {INSTRUCTIONS.map((file) => (
                <InstructionFile key={file.id} file={file} />
              ))}
            </div>
          </div>
          <nav className={styles.sideNav} aria-label="Instructions">
            <p className={styles.sideNavTitle}>Instructions</p>
            <TOC
              className={styles.sideToc}
              toc={TOC_ITEMS}
              minHeadingLevel={2}
              maxHeadingLevel={2}
            />
          </nav>
        </div>
      </main>
    </Layout>
  );
}
