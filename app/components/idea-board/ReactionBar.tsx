"use client";

import type { ReactionBarProps, ReactionButtonProps } from "@/lib/types/idea-board-components";

export default function ReactionBar({ reactions, onReact }: ReactionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ReactionButton label="Love" emoji="❤️" count={reactions.love} onClick={() => onReact("love")} />
      <ReactionButton label="Party" emoji="🎉" count={reactions.party} onClick={() => onReact("party")} />
      <ReactionButton label="Fire" emoji="🔥" count={reactions.fire} onClick={() => onReact("fire")} />
      <ReactionButton label="Clap" emoji="👏" count={reactions.clap} onClick={() => onReact("clap")} />
    </div>
  );
}

function ReactionButton({
  label,
  emoji,
  count,
  onClick,
}: ReactionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white/90 transition hover:bg-white/18"
      aria-label={`${label} reaction`}
    >
      {emoji} {count}
    </button>
  );
}
