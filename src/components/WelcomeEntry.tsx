"use client";

import Link from "next/link";
import HeroWatchShowcase from "./HeroWatchShowcase";

export default function WelcomeEntry() {
  return (
    <main className="welcome-entry">
      <header className="site-header welcome-entry-header">
        <div className="nav-inner">
          <Link className="brand-link" href="/" aria-label="Foundry home">
            <span className="brand-mark">f.</span>
            <span>foundry<span className="brand-period">.</span></span>
          </Link>
          <div className="welcome-entry-auth">
            <Link className="hero-secondary-link" href="/login">Log in</Link>
            <Link className="button-link" href="/register">Sign up</Link>
          </div>
        </div>
      </header>

      <section className="hero welcome-hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">A better kind of browsing</span>
            <h1>Find good things.<br /><em>Meet the people behind them.</em></h1>
            <p>Explore thoughtful finds from independent shops, all in one easy place.</p>
            <div className="hero-actions">
              <Link className="button-link" href="/login">Log in <span aria-hidden="true">→</span></Link>
              <Link className="hero-secondary-link" href="/register">Sign up / Create account</Link>
            </div>
            <nav className="welcome-entry-browse" aria-label="Browse Foundry">
              <Link href="/products">Explore the collection <span aria-hidden="true">↗</span></Link>
              <Link href="/shops">Meet the shops <span aria-hidden="true">↗</span></Link>
            </nav>
          </div>
          <div className="welcome-showcase-visual">
            <HeroWatchShowcase />
          </div>
        </div>
        <div className="hero-bottom-line">
          <span>Curious by nature</span>
          <span>Thoughtful by design</span>
          <span>Independent by choice</span>
        </div>
      </section>
    </main>
  );
}
