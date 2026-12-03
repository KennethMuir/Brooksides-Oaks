import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="brand footer-brand" href="/">
          <span className="brand-symbol">B<span>O</span></span>
          <span className="brand-copy">
            <strong>BROOKSIDES OAKS</strong>
            <small>RESIDENCES · NAIROBI</small>
          </span>
        </Link>

        <p>A considered approach to<br />modern residential living.</p>
        <Link href="/" className="back-top">BACK TO HOME ↑</Link>
      </div>

      <div className="footer-bottom">
        <span>© 2026 BROOKSIDES OAKS. ALL RIGHTS RESERVED.</span>
        <span>MUGUGA GREEN · WESTLANDS · NAIROBI</span>
        <Link href="/arrange-a-viewing">ARRANGE A VIEWING ↗</Link>
        <a
          className="footer-credit"
          href="https://keitiemdigitallabs.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Created by KEITIEM Digital Labs - visit agency website"
        >
          CREATED BY <strong>KEITIEM DIGITAL LABS</strong> ↗
        </a>
      </div>
    </footer>
  );
}
