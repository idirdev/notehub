"use client";

import React from "react";
import {
  FileText,
  Plus,
  Eye,
  PenLine,
  Columns2,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { useNoteHubStore } from "@/lib/store";
import type { ViewMode } from "@/lib/types";

const viewModes: { mode: ViewMode; icon: React.ReactNode; label: string }[] = [
  { mode: "edit", icon: <PenLine size={15} />, label: "Edit" },
  { mode: "preview", icon: <Eye size={15} />, label: "Preview" },
  { mode: "split", icon: <Columns2 size={15} />, label: "Split" },
];

export default function Header() {
  const viewMode = useNoteHubStore((s) => s.viewMode);
  const setViewMode = useNoteHubStore((s) => s.setViewMode);
  const createNote = useNoteHubStore((s) => s.createNote);
  const sidebarCollapsed = useNoteHubStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useNoteHubStore((s) => s.toggleSidebar);
  const activeNoteId = useNoteHubStore((s) => s.activeNoteId);

  return (
    <header className="h-12 flex items-center justify-between px-4 border-b border-surface-border bg-white shrink-0">
      {/* Left section */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="toolbar-btn"
          title={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
            <FileText size={15} className="text-white" />
          </div>
          <span className="font-semibold text-ink text-sm tracking-tight">
            NoteHub
          </span>
        </div>
      </div>

      {/* Center section - View toggle */}
      <div className="flex items-center gap-0.5 bg-surface-tertiary rounded-lg p-0.5">
        {viewModes.map(({ mode, icon, label }) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all duration-150
              ${
                viewMode === mode
                  ? "bg-white text-brand-600 shadow-sm"
                  : "text-ink-secondary hover:text-ink"
              }`}
            title={label}
          >
            {icon}
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => createNote()}
          disabled={!activeNoteId && false}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-500 hover:bg-brand-600
                     text-white text-xs font-medium rounded-lg transition-colors duration-150
                     active:scale-[0.97] shadow-sm"
        >
          <Plus size={14} strokeWidth={2.5} />
          <span>New Note</span>
        </button>
      </div>
    </header>
  );
}
