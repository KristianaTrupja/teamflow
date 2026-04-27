import type { DiscoverIdea } from "@/lib/types/discover";

export const discoverFilterTags: string[] = [
  "All",
  "Community",
  "Tech",
  "Culture",
  "Environment",
  "Learning",
];

export const discoverIdeas: DiscoverIdea[] = [
  {
    slug: "christmas-party",
    summary: "Company celebration idea where the team proposes venue, menu, music, and timing.",
    title: "Christmas Party",
    image: "/images/ideas/christmas-party.svg",
    tags: ["culture", "events"],
    likes: 31,
    comments: 14,
    gradient: "linear-gradient(135deg, #43cea2, #185a9d)",
  },
  {
    slug: "mentor-circle",
    summary: "Peer-to-peer support sessions with rotating hosts and practical knowledge sharing.",
    title: "Open Source Mentor Circle",
    image: "/images/ideas/mentor-circle.svg",
    tags: ["tech", "learning"],
    likes: 47,
    comments: 22,
    gradient: "linear-gradient(135deg, #6a11cb, #2575fc)",
  },
  {
    slug: "solar-lighting",
    summary: "Sustainable event lighting setup proposal for lower costs and better atmosphere.",
    title: "Solar Event Lighting",
    image: "/images/ideas/solar-lighting.svg",
    tags: ["environment", "events"],
    likes: 29,
    comments: 9,
    gradient: "linear-gradient(135deg, #f7971e, #ffd200)",
  },
  {
    slug: "wellness-fridays",
    summary: "Weekly wellbeing format with activities and team-led sessions.",
    title: "Team Wellness Fridays",
    image: "/images/ideas/wellness-fridays.svg",
    tags: ["culture", "wellbeing"],
    likes: 26,
    comments: 11,
    gradient: "linear-gradient(135deg, #f953c6, #b91d73)",
  },
  {
    slug: "micro-grants",
    summary: "Small internal grants to help teams run creative community experiments.",
    title: "Micro Grants for Creators",
    image: "/images/ideas/micro-grants.svg",
    tags: ["community", "funding"],
    likes: 53,
    comments: 18,
    gradient: "linear-gradient(135deg, #30cfd0, #330867)",
  },
  {
    slug: "makers-showcase",
    summary: "Community showcase to present makers, demos, and collaboration opportunities.",
    title: "Local Makers Showcase",
    image: "/images/ideas/makers-showcase.svg",
    tags: ["events", "discover"],
    likes: 24,
    comments: 7,
    gradient: "linear-gradient(135deg, #fc5c7d, #6a82fb)",
  },
];

export function getDiscoverIdeaBySlug(slug: string): DiscoverIdea | undefined {
  return discoverIdeas.find((idea) => idea.slug === slug);
}
