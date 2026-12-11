import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="brand-link" href="/">
            <span className="brand-mark">f.</span>
            <span>foundry<span className="brand-period">.</span></span>
          </Link>
          <p>A little more meaning in the things you find.</p>
        </div>
        <div className="footer-links">
          <Link href="/products">Discover products</Link>
          <Link href="/shops">Independent shops</Link>
          <Link href="/about">Our story</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <p className="footer-note">A student-built discovery project. Made with care.</p>
      </div>
    </footer>
  );
}
