import type { NavigationPageProps } from "@/lib/types/navigation-page";

export default function NavigationPage({
  eyebrow,
  title,
  description,
  ctaLabel,
  stats,
}: NavigationPageProps) {
  return (
    <section className="space-y-6">
      <div className="overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-white/18 via-white/10 to-transparent p-6 shadow-[0_18px_50px_rgba(15,8,58,0.42)] sm:p-8">
        <p className="tf-script tf-script--small">{eyebrow}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
          {description}
        </p>
        <button
          type="button"
          className="tf-button-primary mt-6 px-5 py-2.5 text-sm"
        >
          {ctaLabel}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-white/6 p-5 backdrop-blur"
          >
            <p className="text-sm font-medium text-white/65">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{stat.value}</p>
            <p className="mt-2 text-sm text-white/60">{stat.hint}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
