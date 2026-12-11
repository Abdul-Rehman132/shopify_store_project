import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About Foundry" };

export default function AboutPage() {
  return (
    <main className="page-main">
      <section className="page-intro about-intro">
        <span className="eyebrow">A small idea with room to grow</span>
        <h1>Shopping can feel more like discovering.</h1>
        <p>Foundry is a university project exploring a more thoughtful way to find products and the independent shops behind them.</p>
        <Link className="button-link" href="/products">See what we mean <span aria-hidden="true">→</span></Link>
      </section>
      <section className="about-story">
        <div className="about-story-aside"><span className="eyebrow">Why Foundry?</span><span className="about-big-mark">f.</span></div>
        <div className="about-story-copy">
          <h2>More than a list of things.</h2>
          <p>We believe a good find comes with a story: the person who chose it, the shop that stands behind it, and the details that make it worth keeping. This platform brings those pieces closer together.</p>
          <p>Every product and shop in this MVP lives in local project data. That keeps the experience simple, transparent, and easy to explore—without connecting to third-party commerce services.</p>
          <div className="about-values">
            <div><span>01</span><strong>Thoughtful discovery</strong><p>Browse by interest, not endless noise.</p></div>
            <div><span>02</span><strong>Independent voices</strong><p>Find the shops behind the products.</p></div>
            <div><span>03</span><strong>Made for learning</strong><p>A practical university-built MVP.</p></div>
          </div>
        </div>
      </section>
      <section className="category-banner about-cta">
        <div><span className="eyebrow">Your next good find is close</span><h2>Take a look around.</h2></div>
        <Link className="button-link" href="/search">Start exploring <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
