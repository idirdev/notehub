"use client";

import React, { useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useNoteHubStore } from "@/lib/store";

export default function SearchNotes() {
  const searchQuery = useNoteHubStore((s) => s.searchQuery);
  const setSearchQuery = useNoteHubStore((s) => s.setSearchQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ctrl/Cmd + F global shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "f") {
        // Only intercept if not already in a textarea
        const target = e.target as HTMLElement;
        if (target.tagName !== "TEXTAREA") {
          e.preventDefault();
          inputRef.current?.focus();
          inputRef.current?.select();
        }
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        setSearchQuery("");
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setSearchQuery]);

  return (
    <div className="relative">
      <Search
        size={14}
        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-tertiary pointer-events-none"
      />
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search notes..."
        className="w-full pl-8 pr-8 py-1.5 text-sm bg-surface-tertiary rounded-md border border-transparent
                   focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-200
                   placeholder:text-ink-tertiary transition-all duration-150"
      />
      {searchQuery && (
        <button
          onClick={() => {
            setSearchQuery("");
            inputRef.current?.focus();
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-tertiary hover:text-ink transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
