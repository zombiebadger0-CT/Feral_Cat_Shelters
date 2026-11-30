import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Prints a PDF without leaving the page. Most desktop browsers can print a PDF
// loaded in a hidden frame. Safari and phones can't, so there we open the PDF
// in a new tab, where the browser's own print or share button is available.
function printPdf(url) {
  const ua = navigator.userAgent;
  const isSafari =
    /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(ua);
  const isMobile = /android|iphone|ipad|ipod/i.test(ua);
  // If the browser blocks the new tab (it can, when this runs after the PDF
  // has loaded rather than right on the click), open the PDF in this tab.
  const openInNewTab = () => {
    const tab = window.open(url, '_blank');
    if (tab) {
      tab.opener = null;
    } else {
      window.location.href = url;
    }
  };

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

// A clickable thumbnail of a PDF (opens the PDF in a new tab), the file
// details, and Download and Print buttons. Pass a file entry from
// src/data/files.js. `compact` puts the thumbnail beside the buttons on small
// screens, so the whole block fits near the top of the page.
export default function PdfPreview({
  file: {
    title,
    pdf,
    downloadName,
    thumbnail,
    thumbnailWidth,
    thumbnailHeight,
    details,
  },
  compact = false,
  children,
}) {
  const pdfUrl = useBaseUrl(pdf);
  const thumbnailUrl = useBaseUrl(thumbnail);

  return (
    <div className={clsx(styles.preview, compact && styles.compact)}>
      <a
        className={styles.thumbnail}
        href={pdfUrl}
        target="_blank"
        rel="noopener noreferrer">
        <img
          src={thumbnailUrl}
          alt={`${title} (opens the PDF in a new tab)`}
          width={thumbnailWidth}
          height={thumbnailHeight}
          loading={compact ? 'eager' : 'lazy'}
        />
      </a>
      <div className={styles.body}>
        {children}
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
    </div>
  );
}
