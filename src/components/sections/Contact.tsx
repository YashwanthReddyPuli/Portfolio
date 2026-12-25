import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { SOCIAL } from '../../data/social';
import { Container } from '../layout/Container';
import { PaperPlane } from './PaperPlane';
import './Contact.css';

export function Contact() {
  const [message, setMessage] = useState('');
  const timer = useRef<number | undefined>(undefined);
  const address = useRef<HTMLAnchorElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyAddress() {
    let result = 'Copied';
    try {
      await navigator.clipboard.writeText(SOCIAL.email);
    } catch {
      const selection = window.getSelection();
      if (address.current && selection) {
        selection.selectAllChildren(address.current);
        result = 'Email selected. Copy manually.';
      } else result = 'Select the address to copy it.';
    }
    clearTimeout(timer.current);
    setMessage(result);
    timer.current = window.setTimeout(() => setMessage(''), 2800);
  }

  return (
    <section id="contact" className="ds-section" aria-labelledby="contact-heading">
      <Container className="contact-layout">
        <div className="contact-copy">
          <p className="font-[var(--font-mono)] text-[13px] tracking-[0.04em] text-[var(--color-text-muted)]">
            04 / CONTACT
          </p>
          <h2 id="contact-heading">Let’s talk<span>.</span></h2>
          <p className="contact-note">Open to AI/ML internships and research collaborations.</p>
          <div className="contact-address">
            <a ref={address} href={`mailto:${SOCIAL.email}`}>{SOCIAL.email}</a>
            <button type="button" onClick={copyAddress} aria-label="Copy email address" title="Copy email address">
              {message === 'Copied' ? <Check aria-hidden /> : <Copy aria-hidden />}
            </button>
            <span role="status">{message}</span>
          </div>
          <div className="contact-links">
            <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight aria-hidden />
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight aria-hidden />
            </a>
            <a href={SOCIAL.resumePdfPath} download={SOCIAL.resumeFileName}>
              Resume <Download aria-hidden />
            </a>
          </div>
        </div>
        <PaperPlane />
      </Container>
    </section>
  );
}
