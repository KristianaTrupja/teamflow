"use client";

import { type FormEvent, useState } from "react";
import { ImagePlus, WandSparkles } from "lucide-react";
import { createSuggestedTags } from "@/lib/mock/create";

export default function CreateFormClient() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState("");

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]));
  };

  const generateAiSuggestion = () => {
    const safeTitle = title.trim() || "New Team Idea";
    const tagSummary = selectedTags.length > 0 ? selectedTags.join(", ") : "community, culture";
    const draft = `Let's turn "${safeTitle}" into a fun team moment. Focus areas: ${tagSummary}. Next steps: pick a host, lock a date, choose the vibe, and add one surprise element everyone can join.`;

    setDescription((prev) => (prev.trim().length > 0 ? `${prev}\n\n${draft}` : draft));
    setStatusMessage("AI draft added. You can edit it before upload.");
  };

  const submitIdea = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const safeTitle = title.trim() || "Untitled idea";
    setStatusMessage(`Local draft saved for "${safeTitle}".`);
  };

  return (
    <section className="tf-create-shell tf-animate-in p-5 sm:p-6" style={{ animationDelay: "90ms" }}>
      <form className="space-y-5" onSubmit={submitIdea}>
        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="tf-create-card tf-create-card--main">
            <label htmlFor="title" className="tf-create-label mb-2 block text-sm">
              Idea title
            </label>
            <input
              id="title"
              type="text"
              className="tf-input tf-create-input"
              placeholder="Example: Citywide Beach Cleanup Program"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />

            <label htmlFor="description" className="tf-create-label mb-2 mt-4 block text-sm">
              Description
            </label>
            <textarea
              id="description"
              className="tf-textarea tf-create-input tf-create-textarea"
              placeholder="Describe the problem, your proposal, and the expected outcome."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <div className="space-y-4">
            <div className="tf-create-card">
              <p className="tf-create-label mb-2 text-sm">Tags</p>
              <div className="flex flex-wrap gap-2">
                {createSuggestedTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    aria-pressed={selectedTags.includes(tag)}
                    className={[
                      "tf-create-tag",
                      selectedTags.includes(tag) ? "tf-create-tag--active" : "",
                    ].join(" ")}
                  >
                    + {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="tf-create-card">
              <p className="tf-create-label mb-2 inline-flex items-center gap-1.5 text-sm">
                <ImagePlus size={14} aria-hidden />
                Image upload
              </p>
              <label className="tf-create-upload">
                <span className="font-semibold text-[#344586]">Drop image here</span>
                <span>or click to upload cover visual</span>
                <input type="file" className="hidden" />
              </label>
            </div>
          </div>
        </div>

        <div className="tf-create-actions flex flex-wrap items-center gap-3 pt-2">
          <button type="button" onClick={generateAiSuggestion} className="tf-create-secondary-btn">
            <WandSparkles size={14} aria-hidden="true" />
            AI Suggestion
          </button>
          <button type="submit" className="tf-create-primary-btn">
            Upload Idea
          </button>
        </div>
        {statusMessage ? <p className="tf-create-status text-sm">{statusMessage}</p> : null}
      </form>
    </section>
  );
}
