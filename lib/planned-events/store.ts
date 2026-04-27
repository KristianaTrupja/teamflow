import type { PlannedEventDecision } from "@/lib/types/plan";

const STORAGE_KEY = "teamtide:planned-event-decisions:v3";
const LEGACY_STORAGE_KEYS = [
  "teamtide:planned-event-decisions:v2",
  "teamflow:planned-event-decisions:v2",
  "teamflow:planned-event-decisions:v1",
] as const;
const LEGACY_SEED_IDS = new Set(["decision-christmas-kickoff"]);

type PublishSummaryInput = {
  ideaSlug: string;
  ideaTitle: string;
  summary: string;
  pinnedNotes: string[];
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadPlannedEventDecisions(): PlannedEventDecision[] {
  const fallback: PlannedEventDecision[] = [];
  if (!canUseStorage()) return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        const legacyRaw = window.localStorage.getItem(legacyKey);
        if (!legacyRaw) continue;

        const legacyParsed = JSON.parse(legacyRaw) as PlannedEventDecision[];
        if (Array.isArray(legacyParsed)) {
          const migrated = legacyParsed.filter((decision) => !LEGACY_SEED_IDS.has(decision.id));
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
          return migrated;
        }
      }

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      return [];
    }

    const parsed = JSON.parse(raw) as PlannedEventDecision[];
    if (!Array.isArray(parsed)) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
      return [];
    }

    return parsed;
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return [];
  }
}

export function savePlannedEventDecisions(decisions: PlannedEventDecision[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
}

export function createEntityId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function publishAiSummaryToPlannedEvents({
  ideaSlug,
  ideaTitle,
  summary,
  pinnedNotes,
}: PublishSummaryInput): PlannedEventDecision {
  const createdAt = new Date().toISOString();
  const cleanedPinnedNotes = pinnedNotes.filter((note) => note.trim().length > 0);
  const current = loadPlannedEventDecisions();
  const existing = current.find((decision) => decision.ideaSlug === ideaSlug);
  const nextDecision: PlannedEventDecision = existing
    ? {
        ...existing,
        ideaTitle,
        summary,
        createdAt,
        pinnedNotes: cleanedPinnedNotes,
      }
    : {
        id: createEntityId("decision"),
        ideaSlug,
        ideaTitle,
        summary,
        createdAt,
        pinnedNotes: cleanedPinnedNotes,
        comments: [],
        rating: 0,
        memories: [],
      };

  const withoutCurrentIdea = current.filter((decision) => decision.ideaSlug !== ideaSlug);
  const next = [nextDecision, ...withoutCurrentIdea];
  savePlannedEventDecisions(next);
  return nextDecision;
}
