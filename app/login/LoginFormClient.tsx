"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { LogIn } from "lucide-react";

export default function LoginFormClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setStatusMessage("Please enter both email and password.");
      return;
    }

    setStatusMessage(
      `Signed in locally as ${email.trim()}${rememberMe ? " (session remembered)." : "."}`,
    );
  };

  return (
    <form className="tf-auth-card tf-auth-card--form space-y-4" onSubmit={submitLogin}>
      <div className="space-y-1">
        <p className="tf-auth-kicker">Sign In</p>
        <h2 className="tf-section-title">Access TeamTide</h2>
      </div>

      <div className="space-y-3">
        <label htmlFor="login-email" className="tf-auth-label">
          Work email
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="tf-input tf-auth-input h-11 text-sm"
          placeholder="you@company.com"
        />
      </div>

      <div className="space-y-3">
        <label htmlFor="login-password" className="tf-auth-label">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="tf-input tf-auth-input h-11 text-sm"
          placeholder="Enter your password"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="tf-auth-check-label">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300"
          />
          <span>Remember me</span>
        </label>
        <Link href="/register" className="tf-auth-inline-link text-sm">
          Need an account?
        </Link>
      </div>

      <button type="submit" className="tf-auth-primary-btn">
        <LogIn size={15} aria-hidden />
        Log In
      </button>

      {statusMessage ? <p className="tf-auth-status text-sm">{statusMessage}</p> : null}
    </form>
  );
}
