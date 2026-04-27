import type { GalleryItem } from "@/lib/types/moments";

export const momentFilters: string[] = [
  "All Events",
  "Hackathons",
  "Community",
  "Meetups",
  "Releases",
];

export const momentGallery: GalleryItem[] = [
  {
    title: "Design Sprint Kickoff",
    caption: "Cross-functional sketch session with new contributors.",
    gradient: "linear-gradient(135deg, #12c2e9, #c471ed, #f64f59)",
  },
  {
    title: "Community Cleanup",
    caption: "Volunteer teams covered two neighborhoods in one morning.",
    gradient: "linear-gradient(135deg, #11998e, #38ef7d)",
  },
  {
    title: "Mentor Circle",
    caption: "Small-group coaching format tested with great feedback.",
    gradient: "linear-gradient(135deg, #f6d365, #fda085)",
  },
  {
    title: "Open Demo Night",
    caption: "Prototype demos and rapid Q&A with local founders.",
    gradient: "linear-gradient(135deg, #667eea, #764ba2)",
  },
];
