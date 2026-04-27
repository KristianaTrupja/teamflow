import type { NavItem } from "@/lib/types/navigation";

export const headerNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Start Idea", href: "/create", icon: "startIdea" },
  { label: "Idea Board", href: "/discover", icon: "discover" },
  { label: "Planned events", href: "/planned-events", icon: "plannedEvents" },
];
