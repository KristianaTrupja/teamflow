import { Sparkles } from "lucide-react";
import PlannedEventsClient from "@/app/planned-events/PlannedEventsClient";

export default function PlannedEventsPage() {
  return (
    <div className="space-y-6">
      <section className="tf-dashboard-hero tf-dashboard-hero--full tf-animate-in overflow-hidden pb-9 pt-20 sm:pb-11 sm:pt-24 lg:pb-14 lg:pt-28">
        <div className="tf-dashboard-hero__inner relative px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 tf-hero-accent-pill">
              <Sparkles size={12} aria-hidden />
              Planned Events
            </p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Decisions, memories, and team votes.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              This is your final planning hub after AI summaries are posted.
            </p>
          </div>
        </div>
      </section>

      <PlannedEventsClient />
    </div>
  );
}
