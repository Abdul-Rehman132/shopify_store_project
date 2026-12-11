import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="page-main">
      <section className="contact-layout">
        <div className="contact-copy">
          <span className="eyebrow">Say hello</span>
          <h1>Have a good idea?<br /><em>We’re listening.</em></h1>
          <p>Questions about the project, a suggestion for the collection, or just want to say hi? We’d love to hear from you.</p>
          <a className="button-link" href="mailto:hello@foundry.example">Email the project <span aria-hidden="true">↗</span></a>
        </div>
        <div className="contact-note">
          <span className="contact-note-icon" aria-hidden="true">✳</span>
          <span className="eyebrow">A note about this MVP</span>
          <h2>Built for a university project.</h2>
          <p>This demonstration uses locally stored sample data. There’s no checkout, live store connection, or message collection.</p>
          <Link className="text-link" href="/about">A little more about Foundry <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </main>
  );
}
