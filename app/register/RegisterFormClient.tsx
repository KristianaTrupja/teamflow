"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { UserPlus } from "lucide-react";

export default function RegisterFormClient() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const submitRegistration = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fullName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setStatusMessage("Please complete all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      setStatusMessage("Passwords do not match. Please try again.");
      return;
    }

    if (!acceptTerms) {
      setStatusMessage("Please accept terms to continue.");
      return;
    }

    setStatusMessage(`Account draft created for ${fullName.trim()} (${email.trim()}).`);
  };

  return (
    <form className="tf-auth-card tf-auth-card--form space-y-4" onSubmit={submitRegistration}>
      <div className="space-y-1">
        <p className="tf-auth-kicker">Register</p>
        <h2 className="tf-section-title">Join TeamTide</h2>
      </div>

      <div className="space-y-3">
        <label htmlFor="register-name" className="tf-auth-label">
          Full name
        </label>
        <input
          id="register-name"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          className="tf-input tf-auth-input h-11 text-sm"
          placeholder="Alex Rivera"
        />
      </div>

      <div className="space-y-3">
        <label htmlFor="register-email" className="tf-auth-label">
          Work email
        </label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="tf-input tf-auth-input h-11 text-sm"
          placeholder="you@company.com"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-3">
          <label htmlFor="register-password" className="tf-auth-label">
            Password
          </label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="tf-input tf-auth-input h-11 text-sm"
            placeholder="Create password"
          />
        </div>
        <div className="space-y-3">
          <label htmlFor="register-confirm-password" className="tf-auth-label">
            Confirm password
          </label>
          <input
            id="register-confirm-password"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            className="tf-input tf-auth-input h-11 text-sm"
            placeholder="Repeat password"
          />
        </div>
      </div>

      <label className="tf-auth-check-label">
        <input
          type="checkbox"
          checked={acceptTerms}
          onChange={(event) => setAcceptTerms(event.target.checked)}
          className="h-4 w-4 rounded border-slate-300"
        />
        <span>I agree to TeamTide terms and privacy policy.</span>
      </label>

      <button type="submit" className="tf-auth-primary-btn">
        <UserPlus size={15} aria-hidden />
        Create Account
      </button>

      {statusMessage ? <p className="tf-auth-status text-sm">{statusMessage}</p> : null}

      <p className="text-sm text-[#536585]">
        Already have an account?{" "}
        <Link href="/login" className="tf-auth-inline-link">
          Log in
        </Link>
      </p>
    </form>
  );
}
