import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";
import RegisterFormClient from "@/app/register/RegisterFormClient";

export default function RegisterPage() {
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
              Create your workspace access.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              Register to share ideas, rate decisions, and publish team memories.
            </p>
          </div>
        </div>
      </section>

      <section className="tf-auth-shell tf-animate-in p-5 sm:p-6" style={{ animationDelay: "90ms" }}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <RegisterFormClient />

          <aside className="tf-auth-card tf-auth-card--info space-y-3">
            <p className="tf-auth-kicker">What you get</p>
            <h3 className="text-xl font-semibold text-[#20345b]">Collaborative planning in one hub.</h3>
            <p className="text-sm leading-6 text-[#4a5b7e]">
              Build ideas together, pin key notes, and move approved plans into your events pipeline.
            </p>
            <div className="tf-auth-feature">
              <ShieldCheck size={16} aria-hidden />
              <span>Create and moderate idea boards with admin pin mode.</span>
            </div>
            <div className="tf-auth-feature">
              <ShieldCheck size={16} aria-hidden />
              <span>Track ratings, comments, and memory uploads for each event.</span>
            </div>
            <p className="text-sm text-[#54658a]">
              Prefer to sign in first?{" "}
              <Link href="/login" className="tf-auth-inline-link">
                Go to login
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
