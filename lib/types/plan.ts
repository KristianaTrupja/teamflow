export type PlannedEventComment = {
  id: string;
  author: string;
  text: string;
  createdAt: string;
};

export type PlannedEventMemory = {
  id: string;
  caption: string;
  imageDataUrl: string;
  createdAt: string;
};

export type PlannedEventDecision = {
  id: string;
  ideaSlug: string;
  ideaTitle: string;
  summary: string;
  createdAt: string;
  pinnedNotes: string[];
  rating: number;
  comments: PlannedEventComment[];
  memories: PlannedEventMemory[];
};
