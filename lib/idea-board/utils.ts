import type { DragPayload, StickyNote } from "@/lib/types/idea-board";

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function readDragPayload(raw: string): DragPayload | null {
  try {
    const parsed = JSON.parse(raw) as DragPayload;
    if (parsed.kind === "note" || parsed.kind === "fun" || parsed.kind === "tool" || parsed.kind === "noteTool") {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function createSummaryPreview(title: string, pinnedNotes: StickyNote[], allNotes: StickyNote[]) {
  const categories = Array.from(new Set(allNotes.map((note) => note.category)));
  const notesPart =
    pinnedNotes.length > 0
      ? `Pinned sticky notes: ${pinnedNotes.map((note) => `"${note.text || "No text"}"`).join("; ")}.`
      : "No sticky notes were pinned.";
  const categoriesPart =
    categories.length > 0 ? `Main discussion areas: ${categories.join(", ")}.` : "No note categories yet.";

  return `Draft summary for "${title}": ${notesPart} ${categoriesPart} Recommendation: align on top suggestions and create an actionable event checklist.`;
}
