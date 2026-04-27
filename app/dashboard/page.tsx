import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CalendarClock,
  Compass,
  MapPin,
  Plus,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { dashboardFlowCards, dashboardTopIdeas } from "@/lib/mock/dashboard";

type DashboardPageProps = {
  searchParams?: Promise<{
    count?: string | string[];
  }>;
};

type DashboardAppNavCard = {
  title: string;
  href: string;
  icon: LucideIcon;
  iconToneClass: "tf-category-icon--blue" | "tf-category-icon--pink" | "tf-category-icon--gold";
  eventCountLabel: string;
};

const INITIAL_VISIBLE_IDEAS = 2;
const LOAD_MORE_STEP = 2;

const navIconByHref: Record<string, LucideIcon> = {
  "/create": Plus,
  "/discover": Compass,
  "/planned-events": CalendarClock,
};

const navIconToneByHref: Record<string, DashboardAppNavCard["iconToneClass"]> = {
  "/create": "tf-category-icon--blue",
  "/discover": "tf-category-icon--pink",
  "/planned-events": "tf-category-icon--gold",
};

const navEventCountByHref: Record<string, string> = {
  "/create": "3 Events",
  "/discover": "5 Events",
  "/planned-events": "4 Events",
};

const topIdeaMetaByHref: Record<string, { date: string; location: string; organizer: string }> = {
  "/ideas/christmas-party": {
    date: "Fri, 15 Sep 2023",
    location: "Texas",
    organizer: "Natural Sape",
  },
  "/ideas/mentor-circle": {
    date: "Wed, 11 Dec 2024",
    location: "Florida",
    organizer: "Organic Food",
  },
  "/ideas/makers-showcase": {
    date: "Tue, 09 Dec 2025",
    location: "California",
    organizer: "Textily",
  },
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};
  const requestedCount = Number.parseInt(getFirstValue(resolvedSearchParams.count) ?? "", 10);
  const visibleIdeasCount = Number.isFinite(requestedCount)
    ? Math.min(Math.max(requestedCount, INITIAL_VISIBLE_IDEAS), dashboardTopIdeas.length)
    : INITIAL_VISIBLE_IDEAS;
  const visibleIdeas = dashboardTopIdeas.slice(0, visibleIdeasCount);
  const hasMoreIdeas = visibleIdeasCount < dashboardTopIdeas.length;

  const appNavCards: DashboardAppNavCard[] = dashboardFlowCards.map((item) => ({
    title: item.title,
    href: item.href,
    icon: navIconByHref[item.href] ?? Workflow,
    iconToneClass: navIconToneByHref[item.href] ?? "tf-category-icon--blue",
    eventCountLabel: navEventCountByHref[item.href] ?? "4 Events",
  }));

  return (
    <div className="space-y-7">
      <section className="tf-dashboard-hero tf-dashboard-hero--full tf-animate-in overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="tf-dashboard-hero__inner relative px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="tf-script tf-script--small">Find your next team experience</p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover and promote your upcoming team moments.
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base text-white/85 sm:text-lg">
              Pick a category and jump straight into the right planning space.
            </p>
          </div>

          <div className="mt-10">
            <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {appNavCards.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="tf-category-card tf-animate-in"
                    style={{ animationDelay: `${90 + index * 70}ms` }}
                  >
                    <span className={`tf-category-icon ${item.iconToneClass}`}>
                      <Icon size={22} strokeWidth={2.1} aria-hidden="true" />
                    </span>
                    <p className="tf-category-card__title mt-5 text-[1.38rem] font-semibold leading-tight text-slate-700">
                      {item.title}
                    </p>
                    <p className="tf-category-card__meta mt-2 text-sm font-medium text-slate-500">{item.eventCountLabel}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="tf-section-title">Top Ideas</h2>
          {hasMoreIdeas ? (
            <Link
              href={`/dashboard?count=${Math.min(visibleIdeasCount + LOAD_MORE_STEP, dashboardTopIdeas.length)}`}
              className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Load more
            </Link>
          ) : (
            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-500">
              All teasers loaded
            </span>
          )}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {visibleIdeas.map((idea, index) => (
            <Link key={idea.title} href={idea.href} className="tf-idea-event-card tf-animate-in" style={{ animationDelay: `${140 + index * 80}ms` }}>
              <div className="tf-idea-event-card__media" aria-hidden="true">
                <Image
                  src={idea.image}
                  alt={`${idea.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="tf-no-image-overlay object-cover object-center"
                />
                <span className="tf-idea-event-card__badge">{(idea.tags[0] ?? "idea").slice(0, 5).toUpperCase()}</span>
              </div>
              <div className="tf-idea-event-card__body">
                <h3 className="tf-idea-event-card__title">{idea.title}</h3>
                <div className="mt-4 space-y-2.5">
                  <p className="tf-idea-event-card__meta">
                    <CalendarDays size={15} strokeWidth={1.95} aria-hidden />
                    {topIdeaMetaByHref[idea.href]?.date ?? "Fri, 01 Nov 2024"}
                  </p>
                  <p className="tf-idea-event-card__meta">
                    <MapPin size={15} strokeWidth={1.95} aria-hidden />
                    {topIdeaMetaByHref[idea.href]?.location ?? "New Jersey"}
                  </p>
                </div>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="tf-idea-event-card__label">Organized By</p>
                    <p className="tf-idea-event-card__organizer">{topIdeaMetaByHref[idea.href]?.organizer ?? "Natural Sape"}</p>
                  </div>
                  <span className="tf-idea-event-card__cta">OPEN IDEA</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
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
