"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, SyntheticEvent } from "react";
import { useAuth } from "@/src/components/AuthProvider";
import { validateEmail } from "@/src/lib/auth-validation";

export default function LoginPage() {
  const router = useRouter();
  const { login, ready } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }
    if (!password || password.length > 128) {
      setError("Enter a password of 1–128 characters.");
      return;
    }
    setSubmitting(true);
    try {
      await login(email, password);
      router.replace("/");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Login failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page auth-page-login">
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-brand" aria-label="Foundry">
          <span className="auth-logo-mark">F</span>
          <span>foundry<span className="brand-period">.</span></span>
        </div>
        <div className="auth-heading">
          <span className="eyebrow">Welcome back</span>
          <h1 id="login-title">Log in to Foundry</h1>
          <p>Use the account you created to enter the store.</p>
        </div>
        {!ready && <p className="password-rule" role="status">Checking your session…</p>}
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="username" placeholder="Enter your email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit" disabled={submitting}>{submitting ? "Signing in…" : "Log in"}</button>
        </form>
        <p className="auth-switch">New to Foundry? <Link href="/register">Create an account</Link></p>
      </section>
      <div className="auth-visual" aria-hidden="true">
        <div className="auth-orbit"><span className="auth-orbit-mark">F.</span></div>
        <p>Good things, found with care.</p>
      </div>
    </main>
  );
}
