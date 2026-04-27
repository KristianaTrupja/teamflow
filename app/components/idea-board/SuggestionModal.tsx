"use client";

import type { SuggestionModalProps } from "@/lib/types/idea-board-components";
import type { StickyNote } from "@/lib/types/idea-board";

export default function SuggestionModal({
  isOpen,
  newAuthor,
  newCategory,
  newText,
  onClose,
  onSubmit,
  onAuthorChange,
  onCategoryChange,
  onTextChange,
}: SuggestionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/55 p-4">
      <div className="tf-glass w-full max-w-lg p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Add your suggestion</h2>
          <button
            type="button"
            className="rounded-full border border-white/25 px-2.5 py-1 text-sm text-white/85"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <p className="text-sm tf-muted">Share venue, menu, allergy info, schedule, music, or any insight.</p>

        <form className="mt-4 space-y-3" onSubmit={onSubmit}>
          <input
            type="text"
            value={newAuthor}
            onChange={(event) => onAuthorChange(event.target.value)}
            placeholder="Your name"
            className="tf-input"
          />
          <select
            className="tf-select"
            value={newCategory}
            onChange={(event) => onCategoryChange(event.target.value as StickyNote["category"])}
          >
            <option value="general">General</option>
            <option value="location">Location</option>
            <option value="menu">Menu</option>
            <option value="allergies">Allergies</option>
            <option value="schedule">Schedule</option>
            <option value="music">Music</option>
          </select>
          <textarea
            value={newText}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Example: I am allergic to peanuts, please include a clear label in the menu."
            className="tf-textarea"
          />
          <button type="submit" className="tf-button-primary w-full">
            Add sticky note
          </button>
        </form>
      </div>
    </div>
  );
}
