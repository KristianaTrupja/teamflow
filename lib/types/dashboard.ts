export type FlowCard = {
  title: string;
  href: string;
  description: string;
};

export type TopIdea = {
  title: string;
  href: string;
  summary: string;
  image: string;
  tags: string[];
  likes: number;
  comments: number;
  gradient: string;
};

export type UpcomingEvent = {
  title: string;
  time: string;
  location: string;
};
