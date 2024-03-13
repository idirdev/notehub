"use client";

import React, { useState, useCallback } from "react";
import { Tag, Plus, X } from "lucide-react";
import { useNoteHubStore } from "@/lib/store";
import { useActiveNote } from "@/hooks/useNotes";
import { useEditor } from "@/hooks/useEditor";
import Toolbar from "./Toolbar";
import TagBadge from "./TagBadge";

export default function NoteEditor() {
  const activeNote = useActiveNote();
  const updateNote = useNoteHubStore((s) => s.updateNote);
  const addTagToNote = useNoteHubStore((s) => s.addTagToNote);
  const removeTagFromNote = useNoteHubStore((s) => s.removeTagFromNote);
  const { textareaRef, handleChange, executeAction } = useEditor(
    activeNote?.id ?? null
  );

  const [showTagInput, setShowTagInput] = useState(false);
  const [tagValue, setTagValue] = useState("");

  const handleAddTag = useCallback(() => {
    if (!activeNote || !tagValue.trim()) return;
    const cleanTag = tagValue.trim().toLowerCase().replace(/\s+/g, "-");
    addTagToNote(activeNote.id, cleanTag);
    setTagValue("");
    setShowTagInput(false);
  }, [activeNote, tagValue, addTagToNote]);

  if (!activeNote) {
    return (
      <div className="flex items-center justify-center h-full text-ink-tertiary">
        <div className="text-center">
          <p className="text-sm">No note selected</p>
          <p className="text-xs mt-1">
            Select a note from the list or create a new one
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <Toolbar onAction={executeAction} />

      {/* Tags bar */}
      <div className="flex items-center gap-1.5 px-4 py-1.5 border-b border-surface-border bg-white min-h-[32px]">
        <Tag size={12} className="text-ink-tertiary shrink-0" />
        <div className="flex items-center gap-1 flex-wrap flex-1 min-w-0">
          {activeNote.tags.map((tag) => (
            <TagBadge
              key={tag}
              tag={tag}
              size="sm"
              onRemove={() => removeTagFromNote(activeNote.id, tag)}
            />
          ))}
          {showTagInput ? (
            <div className="flex items-center gap-1">
              <input
                autoFocus
                value={tagValue}
                onChange={(e) => setTagValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddTag();
                  if (e.key === "Escape") {
                    setShowTagInput(false);
                    setTagValue("");
                  }
                }}
                onBlur={() => {
                  if (tagValue.trim()) handleAddTag();
                  else setShowTagInput(false);
                }}
                placeholder="tag name..."
                className="text-[11px] bg-surface-tertiary border border-surface-border rounded px-1.5 py-0.5
                           w-20 outline-none focus:border-brand-300"
              />
              <button
                onClick={() => {
                  setShowTagInput(false);
                  setTagValue("");
                }}
                className="text-ink-tertiary hover:text-ink"
              >
                <X size={11} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowTagInput(true)}
              className="text-ink-tertiary hover:text-ink transition-colors flex items-center gap-0.5"
              title="Add tag"
            >
              <Plus size={11} />
              <span className="text-[10px]">tag</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-y-auto">
        <textarea
          ref={textareaRef}
          value={activeNote.content}
          onChange={(e) => handleChange(e.target.value)}
          className="editor-textarea"
          placeholder="Start writing in markdown..."
          spellCheck={false}
        />
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-1 border-t border-surface-border bg-surface-secondary text-[10px] text-ink-tertiary">
        <span>
          {activeNote.content.split(/\s+/).filter(Boolean).length} words
          {" / "}
          {activeNote.content.length} chars
        </span>
        <span>Markdown</span>
      </div>
    </div>
  );
}
