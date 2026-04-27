import type { FlowCard, TopIdea, UpcomingEvent } from "@/lib/types/dashboard";

export const dashboardFlowCards: FlowCard[] = [
  {
    title: "Start Idea",
    href: "/create",
    description: "Upload an idea and give your team context to collaborate.",
  },
  {
    title: "Idea Board",
    href: "/discover",
    description: "Open any idea and add draggable sticky-note suggestions.",
  },
  {
    title: "Planned Events",
    href: "/planned-events",
    description: "Review AI-posted decisions and enrich them with comments, ratings, and memories.",
  },
];

export const dashboardTopIdeas: TopIdea[] = [
  {
    title: "Christmas Party",
    href: "/ideas/christmas-party",
    summary: "Plan venue, menu, allergy notes, schedule, and music with team input.",
    image: "/images/ideas/christmas-party.svg",
    tags: ["events", "culture"],
    likes: 42,
    comments: 27,
    gradient: "linear-gradient(135deg, #9c27b0, #ff6f61)",
  },
  {
    title: "Monthly Game Night",
    href: "/ideas/mentor-circle",
    summary: "Recurring bonding event with rotating hosts and low-cost setup.",
    image: "/images/ideas/mentor-circle.svg",
    tags: ["culture", "engagement"],
    likes: 35,
    comments: 9,
    gradient: "linear-gradient(135deg, #f7b733, #fc4a1a)",
  },
  {
    title: "Coffee & Code Meetup",
    href: "/ideas/makers-showcase",
    summary: "Weekly co-working slots for focused coding and quick demos.",
    image: "/images/ideas/makers-showcase.svg",
    tags: ["tech", "learning"],
    likes: 28,
    comments: 15,
    gradient: "linear-gradient(135deg, #7f7fd5, #86a8e7, #91eae4)",
  },
];

export const dashboardUpcomingEvents: UpcomingEvent[] = [
  { title: "Holiday Vendors Visit", time: "Tue, 16:00", location: "City Center" },
  { title: "Food Tasting Session", time: "Thu, 12:30", location: "Office Lounge" },
  { title: "DJ Sample Review", time: "Fri, 15:00", location: "Online" },
];

export const dashboardActivityFeed: string[] = [
  "Ari added a location sticky note on Christmas Party.",
  "Priya shared menu preferences and vegan options.",
  "Liam posted peanut allergy info on the same board.",
  "Noor suggested moving the event start time to 7:00 PM.",
];

export const dashboardLifecycleStages: string[] = [
  "Upload idea",
  "Team suggestions",
  "Board discussion",
  "Final event plan",
];
