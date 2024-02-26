"use client";

import React, { useEffect, useState } from "react";
import { useNoteHubStore } from "@/lib/store";
import Header from "@/components/Header";
import FolderTree from "@/components/FolderTree";
import NoteList from "@/components/NoteList";
import NoteEditor from "@/components/NoteEditor";
import NotePreview from "@/components/NotePreview";

export default function HomePage() {
  const viewMode = useNoteHubStore((s) => s.viewMode);
  const sidebarCollapsed = useNoteHubStore((s) => s.sidebarCollapsed);
  const activeNoteId = useNoteHubStore((s) => s.activeNoteId);

  // Hydration guard: wait for client mount to avoid mismatch with persisted state
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-full flex items-center justify-center bg-surface">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-500 rounded-lg animate-pulse" />
          <span className="text-sm text-ink-tertiary">Loading NoteHub...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <Header />

      {/* Main 3-panel layout */}
      <div className="flex-1 flex min-h-0">
        {/* Panel 1: Folder tree sidebar */}
        {!sidebarCollapsed && (
          <aside className="w-52 shrink-0 panel-border-r bg-surface-secondary flex flex-col overflow-hidden">
            <FolderTree />
          </aside>
        )}

        {/* Panel 2: Note list */}
        <aside
          className={`shrink-0 panel-border-r bg-white flex flex-col overflow-hidden ${
            sidebarCollapsed ? "w-64" : "w-60"
          }`}
        >
          <NoteList />
        </aside>

        {/* Panel 3: Editor / Preview */}
        <main className="flex-1 flex min-w-0 bg-white">
          {!activeNoteId ? (
            <div className="flex-1 flex items-center justify-center text-ink-tertiary">
              <div className="text-center">
                <div className="w-16 h-16 bg-surface-tertiary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-ink-tertiary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium">No note selected</p>
                <p className="text-xs mt-1">
                  Choose a note from the list or create a new one
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Edit mode: full editor */}
              {viewMode === "edit" && (
                <div className="flex-1 flex flex-col min-w-0">
                  <NoteEditor />
                </div>
              )}

              {/* Preview mode: full preview */}
              {viewMode === "preview" && (
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                  <NotePreview />
                </div>
              )}

              {/* Split mode: editor + preview side by side */}
              {viewMode === "split" && (
                <>
                  <div className="flex-1 flex flex-col min-w-0 panel-border-r">
                    <NoteEditor />
                  </div>
                  <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                    <NotePreview />
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
