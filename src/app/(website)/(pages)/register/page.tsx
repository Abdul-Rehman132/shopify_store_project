"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/src/components/AuthProvider";
import { validateContactNo, validateEmail, validateName, validatePassword } from "@/src/lib/auth-validation";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [ContactNo, setContactNo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const validationError =
      validateName(name) ??
      validateContactNo(ContactNo) ??
      validateEmail(email) ??
      validatePassword(password);
    if (validationError) {
      setError(validationError);
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      await register(name, ContactNo, email, password);
      router.replace("/login");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-title">
        <div className="auth-brand" aria-label="Foundry">
          <span className="auth-logo-mark">F</span>
          <span>foundry<span className="brand-period">.</span></span>
        </div>
        <div className="auth-heading">
          <span className="eyebrow">Create your account</span>
          <h1 id="register-title">Welcome to Foundry</h1>
          <p>Register once, then sign in to discover thoughtful independent stores.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
          <label htmlFor="contactNo">Contact number</label>
          <input id="contactNo" name="contactNo" type="tel" autoComplete="tel" value={ContactNo} onChange={(event) => setContactNo(event.target.value)} required />
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <p className="password-rule">8–128 characters, uppercase, lowercase, number, and symbol.</p>
          <label htmlFor="confirm-password">Confirm password</label>
          <input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit" disabled={submitting}>{submitting ? "Creating account…" : "Create account"}</button>
        </form>
        <p className="auth-switch">Already registered? <Link href="/login">Log in</Link></p>
      </section>
      <div className="auth-visual" aria-hidden="true">
        <div className="auth-orbit"><span className="auth-orbit-mark">F.</span></div>
        <p>Good things, found with care.</p>
      </div>
    </main>
  );
}