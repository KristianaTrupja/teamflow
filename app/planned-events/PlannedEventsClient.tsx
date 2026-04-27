"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Camera, MessageSquareText, Star } from "lucide-react";
import {
  createEntityId,
  loadPlannedEventDecisions,
  savePlannedEventDecisions,
} from "@/lib/planned-events/store";
import type { PlannedEventComment, PlannedEventDecision } from "@/lib/types/plan";
import { useGlobalLoading } from "@/app/components/GlobalLoadingProvider";

type CommentDraft = {
  author: string;
  text: string;
};

export default function PlannedEventsClient() {
  const { withLoading } = useGlobalLoading();
  const [isReady, setIsReady] = useState(false);
  const [decisions, setDecisions] = useState<PlannedEventDecision[]>([]);
  const [selectedIdeaSlug, setSelectedIdeaSlug] = useState<string | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, CommentDraft>>({});
  const [memoryCaptions, setMemoryCaptions] = useState<Record<string, string>>({});
  const [uploadingDecisionId, setUploadingDecisionId] = useState<string | null>(null);

  useEffect(() => {
    const stored = loadPlannedEventDecisions();
    setDecisions(stored);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    savePlannedEventDecisions(decisions);
  }, [decisions, isReady]);

  const orderedDecisions = useMemo(
    () =>
      [...decisions].sort(
        (left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
      ),
    [decisions],
  );
  const plannedIdeas = useMemo(() => {
    const latestDecisionByIdeaSlug = new Map<string, PlannedEventDecision>();
    for (const decision of orderedDecisions) {
      if (!latestDecisionByIdeaSlug.has(decision.ideaSlug)) {
        latestDecisionByIdeaSlug.set(decision.ideaSlug, decision);
      }
    }
    return Array.from(latestDecisionByIdeaSlug.values());
  }, [orderedDecisions]);
  const activeIdeaSlug = useMemo(() => {
    if (selectedIdeaSlug && plannedIdeas.some((idea) => idea.ideaSlug === selectedIdeaSlug)) {
      return selectedIdeaSlug;
    }
    return plannedIdeas[0]?.ideaSlug ?? null;
  }, [plannedIdeas, selectedIdeaSlug]);
  const openedDecisions = useMemo(
    () => (activeIdeaSlug ? orderedDecisions.filter((decision) => decision.ideaSlug === activeIdeaSlug) : []),
    [orderedDecisions, activeIdeaSlug],
  );

  const updateDecision = (decisionId: string, updater: (decision: PlannedEventDecision) => PlannedEventDecision) => {
    setDecisions((prev) => prev.map((decision) => (decision.id === decisionId ? updater(decision) : decision)));
  };

  const updateCommentDraft = (decisionId: string, patch: Partial<CommentDraft>) => {
    setCommentDrafts((prev) => ({
      ...prev,
      [decisionId]: {
        author: prev[decisionId]?.author ?? "",
        text: prev[decisionId]?.text ?? "",
        ...patch,
      },
    }));
  };

  const addComment = (decisionId: string) => {
    const draft = commentDrafts[decisionId];
    const text = draft?.text?.trim();
    if (!text) return;

    const comment: PlannedEventComment = {
      id: createEntityId("comment"),
      author: draft.author.trim() || "Teammate",
      text,
      createdAt: new Date().toISOString(),
    };

    updateDecision(decisionId, (decision) => ({
      ...decision,
      comments: [comment, ...decision.comments],
    }));

    setCommentDrafts((prev) => ({
      ...prev,
      [decisionId]: {
        author: prev[decisionId]?.author ?? "",
        text: "",
      },
    }));
  };

  const updateRating = (decisionId: string, rating: number) => {
    updateDecision(decisionId, (decision) => ({ ...decision, rating }));
  };

  const uploadMemory = async (decisionId: string, file: File | null) => {
    if (!file) return;
    setUploadingDecisionId(decisionId);
    try {
      const imageDataUrl = await withLoading(() => readFileAsDataUrl(file));
      const caption = memoryCaptions[decisionId]?.trim() || `${file.name} memory`;
      updateDecision(decisionId, (decision) => ({
        ...decision,
        memories: [
          {
            id: createEntityId("memory"),
            caption,
            imageDataUrl,
            createdAt: new Date().toISOString(),
          },
          ...decision.memories,
        ],
      }));
      setMemoryCaptions((prev) => ({ ...prev, [decisionId]: "" }));
    } finally {
      setUploadingDecisionId((current) => (current === decisionId ? null : current));
    }
  };

  return (
    <div className="tf-planned-page">
      <section className="tf-planned-layout grid gap-4 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <aside className="tf-planned-sidebar lg:sticky lg:top-24 lg:self-start">
          <div className="tf-planned-panel tf-planned-panel--ideas tf-animate-in p-4 sm:p-5" style={{ animationDelay: "70ms" }}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="tf-section-title text-xl">Planned ideas</h2>
              <Link href="/discover" className="tf-planned-inline-link text-sm">
                Open idea boards
              </Link>
            </div>
            {plannedIdeas.length === 0 ? (
              <p className="rounded-xl border border-[#d9dfef] bg-white px-3 py-2.5 text-sm tf-planned-submeta">
                No planned ideas yet. Publish an AI summary from an idea board to add it here.
              </p>
            ) : (
              <div className="space-y-2">
                {plannedIdeas.map((decision, index) => (
                  <Link
                    key={decision.ideaSlug}
                    href={`#${decision.id}`}
                    className={[
                      "tf-planned-event-item block",
                      decision.ideaSlug === activeIdeaSlug ? "tf-planned-event-item--active" : "",
                    ].join(" ")}
                    onClick={() => setSelectedIdeaSlug(decision.ideaSlug)}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="tf-planned-event-title">{decision.ideaTitle}</h3>
                      {index === 0 ? <span className="tf-planned-event-badge">Latest</span> : null}
                    </div>
                    <p className="mt-1 text-sm tf-planned-meta">{formatDateTime(decision.createdAt)}</p>
                    <p className="text-xs tf-planned-submeta">
                      {decision.pinnedNotes.length} pinned notes | {decision.comments.length} comments
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </aside>

        <section className="tf-planned-board-shell space-y-3">
          <div className="tf-planned-board-header flex items-center justify-between gap-3">
            <h2 className="tf-section-title text-xl">Decision board</h2>
            <p className="tf-planned-submeta text-sm">{isReady ? `${plannedIdeas.length} summarized ideas` : "Loading planned ideas..."}</p>
          </div>

          {orderedDecisions.length === 0 ? (
            <div className="tf-planned-empty p-5 text-sm">
              No planned ideas yet. Generate an AI summary on any idea board to publish one here.
            </div>
          ) : null}

          {openedDecisions.map((decision, index) => {
            const draft = commentDrafts[decision.id] ?? { author: "", text: "" };
            const isUploading = uploadingDecisionId === decision.id;
            return (
              <article
                id={decision.id}
                key={decision.id}
                className="tf-planned-decision tf-animate-in space-y-4 p-4 sm:p-5"
                style={{ animationDelay: `${120 + index * 45}ms` }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="tf-planned-kicker">
                      Decision for {decision.ideaTitle}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-[#1f3350]">{decision.ideaTitle}</h3>
                    <p className="mt-1 text-xs tf-planned-submeta">{formatDateTime(decision.createdAt)}</p>
                  </div>
                  <Link
                    href={`/ideas/${decision.ideaSlug}`}
                    className="tf-planned-link-pill"
                  >
                    Open board
                  </Link>
                </div>

                <div className="tf-planned-block p-3">
                  <p className="text-sm leading-6 text-[#2c3d5f]">{decision.summary}</p>
                  {decision.pinnedNotes.length > 0 ? (
                    <div className="mt-3 space-y-1">
                      {decision.pinnedNotes.map((note) => (
                        <p key={note} className="tf-planned-note">
                          {note}
                        </p>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="tf-planned-block p-3">
                  <p className="tf-planned-eyebrow mb-2 inline-flex items-center gap-1.5 text-xs">
                    <Star size={13} aria-hidden="true" />
                    Team rating
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        type="button"
                        onClick={() => updateRating(decision.id, score)}
                        className={[
                          "tf-planned-rating-btn",
                          score <= decision.rating ? "tf-planned-rating-btn--active" : "tf-planned-rating-btn--idle",
                        ].join(" ")}
                        aria-label={`Rate decision ${score} out of 5`}
                      >
                        <Star
                          size={16}
                          fill={score <= decision.rating ? "currentColor" : "none"}
                          className={score <= decision.rating ? "text-amber-500" : "text-[#7a88a5]"}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                    <p className="text-xs tf-planned-submeta">
                      {decision.rating > 0 ? `${decision.rating}/5 selected` : "Not rated yet"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 lg:grid-cols-2">
                  <section className="tf-planned-block p-3">
                    <p className="tf-planned-eyebrow mb-2 inline-flex items-center gap-1.5 text-xs">
                      <MessageSquareText size={13} aria-hidden="true" />
                      Comments
                    </p>
                    <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
                      {decision.comments.length === 0 ? (
                        <p className="text-xs tf-planned-submeta">No comments yet.</p>
                      ) : (
                        decision.comments.map((comment) => (
                          <article key={comment.id} className="tf-planned-comment">
                            <p className="text-[11px] font-semibold text-[#2a3a5a]">
                              {comment.author} - {formatDateTime(comment.createdAt)}
                            </p>
                            <p className="mt-1 text-sm text-[#344665]">{comment.text}</p>
                          </article>
                        ))
                      )}
                    </div>

                    <div className="mt-3 space-y-2">
                      <input
                        value={draft.author}
                        onChange={(event) => updateCommentDraft(decision.id, { author: event.target.value })}
                        className="tf-input tf-planned-input h-10 text-sm"
                        placeholder="Your name"
                      />
                      <textarea
                        value={draft.text}
                        onChange={(event) => updateCommentDraft(decision.id, { text: event.target.value })}
                        className="tf-textarea tf-planned-input min-h-24 text-sm"
                        placeholder="Add your comment on this decision..."
                      />
                      <button
                        type="button"
                        onClick={() => addComment(decision.id)}
                        disabled={!draft.text.trim()}
                        className="tf-planned-action-button w-full disabled:cursor-not-allowed disabled:opacity-55"
                      >
                        Add comment
                      </button>
                    </div>
                  </section>

                  <section className="tf-planned-block p-3">
                    <p className="tf-planned-eyebrow mb-2 inline-flex items-center gap-1.5 text-xs">
                      <Camera size={13} aria-hidden="true" />
                      Photo memories
                    </p>
                    <div className="space-y-2">
                      <input
                        value={memoryCaptions[decision.id] ?? ""}
                        onChange={(event) =>
                          setMemoryCaptions((prev) => ({ ...prev, [decision.id]: event.target.value }))
                        }
                        className="tf-input tf-planned-input h-10 text-sm"
                        placeholder="Caption for photo memory"
                      />
                      <label className="tf-planned-upload">
                        <span>{isUploading ? "Uploading..." : "Upload image memory"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(event) => {
                            const file = event.target.files?.[0] ?? null;
                            void uploadMemory(decision.id, file);
                            event.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                    {decision.memories.length === 0 ? (
                      <p className="mt-3 text-xs tf-planned-submeta">No memories uploaded yet.</p>
                    ) : (
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {decision.memories.map((memory) => (
                          <figure key={memory.id} className="tf-planned-memory">
                            <Image
                              src={memory.imageDataUrl}
                              alt={memory.caption}
                              width={320}
                              height={180}
                              unoptimized
                              className="h-28 w-full object-cover"
                            />
                            <figcaption className="tf-planned-memory-caption">
                              {memory.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </article>
            );
          })}
        </section>
      </section>
    </div>
  );
}

function formatDateTime(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString();
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }
      reject(new Error("Unable to read memory image."));
    };
    reader.onerror = () => reject(reader.error ?? new Error("Unable to read memory image."));
    reader.readAsDataURL(file);
  });
}
