import {useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

/**
 * A row of contact buttons. Buttons whose link isn't configured yet in
 * docusaurus.config.js show as greyed-out "coming soon" placeholders.
 *
 * `subject` pre-fills the email subject line.
 */
export default function ContactOptions({subject}) {
  const {siteConfig} = useDocusaurusContext();
  const contact = siteConfig.customFields?.contact ?? {};

  const buttons = [
    {label: 'Message us on Facebook', href: contact.messengerUrl},
    {
      label: 'Message us on WhatsApp',
      href: contact.whatsappNumber && `https://wa.me/${contact.whatsappNumber}`,
    },
    {label: 'Text us', href: contact.textNumber && `sms:+${contact.textNumber}`},
    {
      label: 'Email us',
      href:
        contact.email &&
        `mailto:${contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`,
    },
  ];

  return (
    <div className={styles.buttons}>
      {buttons.map(({label, href}) => (
        <LinkButton key={label} label={label} href={href} />
      ))}
    </div>
  );
}

/** A large button, or a greyed-out "coming soon" placeholder when `href` is empty. */
export function LinkButton({label, href}) {
  return href ? (
    <a
      href={href}
      className="button button--primary button--lg"
      {...(href.startsWith('http')
        ? {target: '_blank', rel: 'noopener noreferrer'}
        : {})}>
      {label}
    </a>
  ) : (
    <span
      className={`button button--secondary button--lg ${styles.disabled}`}
      aria-disabled="true">
      {label} <small>(coming soon)</small>
    </span>
  );
}

/**
 * An email address shown as text, with a small copy button beside it.
 * Hovering or focusing the button shows a "Copy email address" tooltip;
 * after a click it briefly says "Copied!".
 */
export function CopyableEmail({email}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (rare); the address is still visible to copy by hand.
    }
  }

  const tip = copied ? 'Copied!' : 'Copy email address';

  return (
    <p className={styles.email}>
      {/* <code> keeps Vale from flagging the lowercase town name in the address. */}
      <code className={styles.emailText}>{email}</code>
      <button
        type="button"
        className={styles.copyButton}
        onClick={copy}
        aria-label={tip}>
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <span className={styles.tooltip} role="status">
          {tip}
        </span>
      </button>
    </p>
  );
}
