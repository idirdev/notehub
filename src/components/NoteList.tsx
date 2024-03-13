"use client";

import React from "react";
import { Pin, Trash2, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useNoteHubStore } from "@/lib/store";
import { useNotes } from "@/hooks/useNotes";
import { extractExcerpt } from "@/lib/types";
import type { SortMode } from "@/lib/types";
import TagBadge from "./TagBadge";
import SearchNotes from "./SearchNotes";

const sortOptions: { value: SortMode; label: string }[] = [
  { value: "updated", label: "Last Updated" },
  { value: "created", label: "Date Created" },
  { value: "title", label: "Title A-Z" },
];

export default function NoteList() {
  const activeNoteId = useNoteHubStore((s) => s.activeNoteId);
  const setActiveNote = useNoteHubStore((s) => s.setActiveNote);
  const pinNote = useNoteHubStore((s) => s.pinNote);
  const deleteNote = useNoteHubStore((s) => s.deleteNote);
  const sortMode = useNoteHubStore((s) => s.sortMode);
  const setSortMode = useNoteHubStore((s) => s.setSortMode);
  const activeFolderId = useNoteHubStore((s) => s.activeFolderId);
  const folders = useNoteHubStore((s) => s.folders);
  const { notes, folderCount } = useNotes();

  const activeFolder = folders.find((f) => f.id === activeFolderId);
  const folderName = activeFolder?.name || "All Notes";

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-3 pt-3 pb-2 space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-ink">{folderName}</h2>
            <p className="text-[11px] text-ink-tertiary">
              {folderCount} {folderCount === 1 ? "note" : "notes"}
            </p>
          </div>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            className="text-[11px] text-ink-secondary bg-surface-tertiary border-none rounded-md px-2 py-1
                       cursor-pointer outline-none focus:ring-1 focus:ring-brand-200"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <SearchNotes />
      </div>

      {/* Note list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 pb-2 space-y-0.5">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-center">
            <p className="text-sm text-ink-tertiary">No notes found</p>
            <p className="text-[11px] text-ink-tertiary mt-1">
              Create a new note to get started
            </p>
          </div>
        ) : (
          notes.map((note) => {
            const isActive = note.id === activeNoteId;
            const excerpt = extractExcerpt(note.content, 80);
            const timeAgo = formatDistanceToNow(new Date(note.updatedAt), {
              addSuffix: true,
            });

            return (
              <div
                key={note.id}
                className={`note-card group ${isActive ? "active" : ""}`}
                onClick={() => setActiveNote(note.id)}
              >
                {/* Title row */}
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className={`text-[13px] font-medium truncate flex-1 ${
                      isActive ? "text-brand-700" : "text-ink"
                    }`}
                  >
                    {note.title}
                  </h3>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {note.isPinned && (
                      <Pin
                        size={11}
                        className="text-brand-500 fill-brand-500"
                      />
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        pinNote(note.id);
                      }}
                      className={`p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity
                        ${note.isPinned ? "text-brand-500" : "text-ink-tertiary hover:text-ink"}`}
                      title={note.isPinned ? "Unpin note" : "Pin note"}
                    >
                      <Pin size={12} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm("Delete this note?")) {
                          deleteNote(note.id);
                        }
                      }}
                      className="p-0.5 rounded opacity-0 group-hover:opacity-100 text-ink-tertiary hover:text-red-500 transition-all"
                      title="Delete note"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                {/* Excerpt */}
                {excerpt && (
                  <p className="text-[11px] text-ink-tertiary mt-0.5 line-clamp-2 leading-relaxed">
                    {excerpt}
                  </p>
                )}

                {/* Bottom row: tags + time */}
                <div className="flex items-center justify-between mt-1.5 gap-2">
                  <div className="flex items-center gap-1 flex-1 min-w-0 overflow-hidden">
                    {note.tags.slice(0, 3).map((tag) => (
                      <TagBadge key={tag} tag={tag} size="sm" />
                    ))}
                    {note.tags.length > 3 && (
                      <span className="text-[9px] text-ink-tertiary">
                        +{note.tags.length - 3}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-ink-tertiary flex items-center gap-1 shrink-0">
                    <Clock size={9} />
                    {timeAgo}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
