import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Sparkles } from "lucide-react";
import { discoverFilterTags, discoverIdeas } from "@/lib/mock/discover";

const discoverMetaBySlug: Record<string, { date: string; location: string; organizer: string }> = {
  "christmas-party": { date: "Fri, 15 Sep 2023", location: "Texas", organizer: "Natural Sape" },
  "mentor-circle": { date: "Fri, 01 Nov 2024", location: "New Jersey", organizer: "Natural Sape" },
  "solar-lighting": { date: "Wed, 11 Dec 2024", location: "Florida", organizer: "Organic Food" },
  "wellness-fridays": { date: "Tue, 09 Dec 2025", location: "California", organizer: "Textily" },
  "micro-grants": { date: "Thu, 07 Mar 2024", location: "New York", organizer: "Career Hub" },
  "makers-showcase": { date: "Mon, 27 Jan 2025", location: "Vancouver", organizer: "Expo Team" },
};

type DiscoverPageProps = {
  searchParams?: Promise<{
    tag?: string | string[];
  }>;
};

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const requestedTag = getFirstValue(resolvedSearchParams.tag);
  const activeFilter =
    discoverFilterTags.find((tag) => tag.toLowerCase() === requestedTag?.toLowerCase()) ??
    (discoverFilterTags[0] ?? "All");
  const normalizedFilter = activeFilter.toLowerCase();
  const filteredIdeas =
    activeFilter === "All"
      ? discoverIdeas
      : discoverIdeas.filter((idea) => idea.tags.some((tag) => tag.toLowerCase() === normalizedFilter));

  return (
    <div className="space-y-6">
      <section className="tf-dashboard-hero tf-dashboard-hero--full tf-animate-in overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="tf-dashboard-hero__inner relative px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 tf-hero-accent-pill">
              <Sparkles size={12} aria-hidden />
              Discover Lab
            </p>
            <p className="tf-script tf-script--small">Find your next team experience</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find your next favorite idea.
            </h1>
            <p className="mt-3 max-w-xl text-base text-white/85 sm:text-lg">
              Open any card and jump directly into the collaborative board.
            </p>
          </div>
        </div>
      </section>

      <section className="tf-discover-filter-shell tf-animate-in" style={{ animationDelay: "80ms" }}>
        <div className="tf-discover-filter-row">
          {discoverFilterTags.map((tag) => (
            <Link
              key={tag}
              href={tag === "All" ? "/discover" : `/discover?tag=${encodeURIComponent(tag)}`}
              className={[
                "tf-filter-pill",
                activeFilter === tag ? "tf-filter-pill--active" : "",
              ].join(" ")}
            >
              {tag}
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {filteredIdeas.map((idea, index) => (
          <Link
            key={idea.title}
            href={`/ideas/${idea.slug}`}
            className="tf-idea-event-card tf-animate-in"
            style={{ animationDelay: `${120 + index * 70}ms` }}
          >
            <div className="tf-idea-event-card__media" aria-hidden="true">
              <Image
                src={idea.image}
                alt={`${idea.title} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <span className="tf-idea-event-card__badge">{(idea.tags[0] ?? "idea").slice(0, 5).toUpperCase()}</span>
            </div>
            <div className="tf-idea-event-card__body">
              <h2 className="tf-idea-event-card__title">{idea.title}</h2>
              <div className="mt-4 space-y-2.5">
                <p className="tf-idea-event-card__meta">
                  <CalendarDays size={15} strokeWidth={1.95} aria-hidden />
                  {discoverMetaBySlug[idea.slug]?.date ?? "Fri, 01 Nov 2024"}
                </p>
                <p className="tf-idea-event-card__meta">
                  <MapPin size={15} strokeWidth={1.95} aria-hidden />
                  {discoverMetaBySlug[idea.slug]?.location ?? "New Jersey"}
                </p>
              </div>
              <div className="mt-5 flex items-end justify-between gap-3">
                <div>
                  <p className="tf-idea-event-card__label">Organized By</p>
                  <p className="tf-idea-event-card__organizer">
                    {discoverMetaBySlug[idea.slug]?.organizer ?? "Natural Sape"}
                  </p>
                </div>
                <span className="tf-idea-event-card__cta">OPEN IDEA</span>
              </div>
            </div>
          </Link>
        ))}
        {filteredIdeas.length === 0 ? (
          <p className="md:col-span-2 xl:col-span-3 rounded-2xl border border-white/15 bg-white/8 p-4 text-sm tf-muted">
            No ideas in this filter yet.
          </p>
        ) : null}
      </section>
    </div>
  );
}

function getFirstValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}
