import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";
import LoginFormClient from "@/app/login/LoginFormClient";

export default function LoginPage() {
  return (
    <div className="tf-auth-page space-y-6">
      <section className="tf-dashboard-hero tf-dashboard-hero--full tf-animate-in overflow-hidden pb-10 pt-20 sm:pb-12 sm:pt-24 lg:pb-14 lg:pt-28">
        <div className="tf-dashboard-hero__inner relative px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 tf-hero-accent-pill">
              <Sparkles size={12} aria-hidden />
              TeamTide Account
            </p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Welcome back.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              Sign in to continue planning with your team.
            </p>
          </div>
        </div>
      </section>

      <section className="tf-auth-shell tf-animate-in p-5 sm:p-6" style={{ animationDelay: "90ms" }}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <LoginFormClient />

          <aside className="tf-auth-card tf-auth-card--info space-y-3">
            <p className="tf-auth-kicker">Security</p>
            <h3 className="text-xl font-semibold text-[#20345b]">Stay in sync and protected.</h3>
            <p className="text-sm leading-6 text-[#4a5b7e]">
              Your planning space keeps comments, decisions, and board updates in one place.
            </p>
            <div className="tf-auth-feature">
              <ShieldCheck size={16} aria-hidden />
              <span>Role-aware planning with private team memory uploads.</span>
            </div>
            <div className="tf-auth-feature">
              <ShieldCheck size={16} aria-hidden />
              <span>All your board decisions stay synced in local session history.</span>
            </div>
            <p className="text-sm text-[#54658a]">
              New to TeamTide?{" "}
              <Link href="/register" className="tf-auth-inline-link">
                Create account
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
