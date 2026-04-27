import { Sparkles } from "lucide-react";
import CreateFormClient from "@/app/create/CreateFormClient";

export default function CreatePage() {
  return (
    <div className="tf-create-page space-y-6">
      <section className="tf-dashboard-hero tf-dashboard-hero--full tf-animate-in overflow-hidden pb-10 pt-20 sm:pb-12 sm:pt-24 lg:pb-14 lg:pt-28">
        <div className="tf-dashboard-hero__inner relative px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 tf-hero-accent-pill">
              <Sparkles size={12} aria-hidden />
              Create Studio
            </p>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Drop your idea, build the vibe.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              Add title, tags, and a fun preview. TeamTide does the rest.
            </p>
          </div>
        </div>
      </section>

      <CreateFormClient />
    </div>
  );
}
