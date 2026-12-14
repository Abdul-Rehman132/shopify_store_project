"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import Navbar from "@/src/app/(website)/component/layout/Navbar/page";
import Footer from "@/src/app/(website)/component/layout/Footer/page";
import { AuthProvider, useAuth } from "./AuthProvider";
import WelcomeEntry from "./WelcomeEntry";

function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, isAuthenticated } = useAuth();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  useEffect(() => {
    if (!ready) return;
    if (isAuthenticated && isAuthPage) {
      router.replace("/");
    } else if (!isAuthenticated && !isAuthPage && pathname !== "/") {
      router.replace("/login");
    }
  }, [isAuthenticated, isAuthPage, ready, router]);

  if (!ready) {
    return pathname === "/" ? <WelcomeEntry /> : <main className="auth-loading">Loading Foundry…</main>;
  }
  if (!isAuthenticated && isAuthPage) {
    return <>{children}</>;
  }
  if (!isAuthenticated && pathname === "/") {
    return <WelcomeEntry />;
  }
  if (!isAuthenticated) return <main className="auth-loading">Loading Foundry…</main>;

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <Shell>{children}</Shell>
    </AuthProvider>
  );
}
