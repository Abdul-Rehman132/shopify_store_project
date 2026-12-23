// File: Navbar/page.tsx located in app-name/src/app/(website)/componenet/Navbar/

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/src/components/AuthProvider";

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      router.replace("/login");
    } catch (cause) {
      setLogoutError(cause instanceof Error ? cause.message : "Could not log out.");
    }
  }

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
          <Link href="/assignment4">Assignment #4</Link>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {user && <span className="nav-user-name">Hi, {user.name.split(" ")[0]}</span>}
          <Link className="nav-search-link" href="/search">Search <span aria-hidden="true">⌕</span></Link>
          <button className="nav-logout" type="button" onClick={handleLogout}>Log out</button>
          {logoutError && <span className="sr-only" role="alert">{logoutError}</span>}
        </div>
      </div>
    </header>
  );
}
