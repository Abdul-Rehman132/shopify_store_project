// File: Navbar/page.tsx located in app-name/src/app/(website)/componenet/Navbar/

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="brand-link" href="/" aria-label="Foundry home">
          <span className="brand-mark">f.</span>
          <span>foundry<span className="brand-period">.</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/products">Discover</Link>
          <Link href="/shops">Shops</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/about">About</Link>
        </nav>
        <Link className="nav-search-link" href="/search">Search <span aria-hidden="true">⌕</span></Link>
      </div>
    </header>
  );
}
