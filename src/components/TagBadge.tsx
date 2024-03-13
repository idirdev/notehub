"use client";

import React from "react";
import { X } from "lucide-react";
import { TAG_COLORS } from "@/lib/types";

interface TagBadgeProps {
  tag: string;
  onRemove?: () => void;
  onClick?: () => void;
  size?: "sm" | "md";
}

function getTagColor(tag: string): string {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = tag.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % TAG_COLORS.length;
  return TAG_COLORS[index];
}

export default function TagBadge({
  tag,
  onRemove,
  onClick,
  size = "sm",
}: TagBadgeProps) {
  const color = getTagColor(tag);
  const sizeClasses =
    size === "sm" ? "text-[10px] px-1.5 py-0.5" : "text-xs px-2 py-0.5";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium cursor-default ${sizeClasses}`}
      style={{
        backgroundColor: color + "18",
        color: color,
        border: `1px solid ${color}30`,
      }}
      onClick={onClick}
    >
      <span className="leading-none">{tag}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:opacity-70 transition-opacity ml-0.5 flex items-center"
          aria-label={`Remove tag ${tag}`}
        >
          <X size={10} strokeWidth={2.5} />
        </button>
      )}
    </span>
  );
}
