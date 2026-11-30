import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import TOC from '@theme/TOC';
import TOCCollapsible from '@theme/TOCCollapsible';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './instructions.module.css';

// Each entry is one downloadable instruction file. To add a new file, put the
// PDF in static/files/, a thumbnail image in static/img/, and add an entry
// here. The side navigation is built from this list automatically.
const INSTRUCTIONS = [
  {
    id: 'setting-up-your-cat-shelter',
    title: 'Setting up your cat shelter',
    pdf: '/files/cat-shelter-setup.pdf',
    downloadName: 'Connecticut Cat Shelters - Setting Up Your Cat Shelter.pdf',
    thumbnail: '/img/cat-shelter-setup-thumb.jpg',
    details: 'PDF, 1 page, 1.1 MB',
  },
];

// Table of contents entries for the side navigation.
const TOC_ITEMS = INSTRUCTIONS.map(({id, title}) => ({
  value: title,
  id,
  level: 2,
}));

// Prints a PDF without leaving the page. Most desktop browsers can print a PDF
// loaded in a hidden frame. Safari and phones can't, so there we open the PDF
// in a new tab, where the browser's own print or share button is available.
function printPdf(url) {
  const ua = navigator.userAgent;
  const isSafari =
    /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(ua);
  const isMobile = /android|iphone|ipad|ipod/i.test(ua);
  const openInNewTab = () => window.open(url, '_blank', 'noopener');

  if (isSafari || isMobile) {
    openInNewTab();
    return;
  }

  const frame = document.createElement('iframe');
  frame.style.cssText =
    'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
  frame.src = url;
  frame.onload = () => {
    try {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    } catch {
      openInNewTab();
    }
    // Leave the frame long enough for the print dialog to use it.
    setTimeout(() => frame.remove(), 60000);
  };
  document.body.appendChild(frame);
}

function DownloadIcon() {
  return (
    <svg
      className={styles.icon}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function PrintIcon() {
  return (
    <svg
      className={styles.icon}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M6 9V3h12v6" />
      <rect x="3" y="9" width="18" height="8" rx="2" />
      <path d="M6 14h12v7H6z" />
    </svg>
  );
}

function InstructionFile({id, title, pdf, downloadName, thumbnail, details}) {
  const pdfUrl = useBaseUrl(pdf);
  const thumbnailUrl = useBaseUrl(thumbnail);

  return (
    <section className={styles.file} aria-labelledby={id}>
      <Heading as="h2" id={id}>
        {title}
      </Heading>
      <div className={styles.preview}>
        <a
          className={styles.thumbnail}
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer">
          <img
            src={thumbnailUrl}
            alt={`${title} (opens the PDF in a new tab)`}
            width="640"
            height="828"
            loading="lazy"
          />
        </a>
        <p className={styles.details}>{details}</p>
        <div className={styles.actions}>
          <a
            className="button button--primary"
            href={pdfUrl}
            download={downloadName}>
            <DownloadIcon />
            Download
          </a>
          <button
            type="button"
            className="button button--outline button--primary"
            onClick={() => printPdf(pdfUrl)}>
            <PrintIcon />
            Print
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Instructions() {
  return (
    <Layout
      title="Download instructions"
      description="Instructions for building a feral cat shelter and setting it up for the cats you care for.">
      <main className={styles.page}>
        <div className="container">
          <div className="row">
            <div className="col col--9">
              <Heading as="h1">Download instructions</Heading>
              <TOCCollapsible
                className={styles.mobileNav}
                toc={TOC_ITEMS}
                minHeadingLevel={2}
                maxHeadingLevel={2}
              />
              {INSTRUCTIONS.map((file) => (
                <InstructionFile key={file.id} {...file} />
              ))}
            </div>
            <div className="col col--3">
              <nav className={styles.sideNav} aria-label="Instructions">
                <p className={styles.sideNavTitle}>Instructions</p>
                <TOC toc={TOC_ITEMS} minHeadingLevel={2} maxHeadingLevel={2} />
              </nav>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
