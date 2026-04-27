export type NavIconKey =
  | "dashboard"
  | "startIdea"
  | "discover"
  | "plannedEvents";

export type NavItem = {
  label: string;
  href: string;
  icon: NavIconKey;
};
