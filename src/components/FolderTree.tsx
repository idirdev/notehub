"use client";

import React, { useState } from "react";
import {
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  Plus,
  Trash2,
  Inbox,
  MoreHorizontal,
} from "lucide-react";
import { useNoteHubStore } from "@/lib/store";
import type { Folder as FolderType } from "@/lib/types";

interface FolderItemProps {
  folder: FolderType;
  children: FolderType[];
  depth: number;
  noteCount: number;
}

function FolderItem({ folder, children, depth, noteCount }: FolderItemProps) {
  const activeFolderId = useNoteHubStore((s) => s.activeFolderId);
  const setActiveFolder = useNoteHubStore((s) => s.setActiveFolder);
  const toggleFolderExpanded = useNoteHubStore((s) => s.toggleFolderExpanded);
  const deleteFolder = useNoteHubStore((s) => s.deleteFolder);
  const renameFolder = useNoteHubStore((s) => s.renameFolder);

  const [showMenu, setShowMenu] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(folder.name);

  const isActive = activeFolderId === folder.id;
  const isDefault = folder.id === "default";
  const hasChildren = children.length > 0;

  const handleClick = () => {
    setActiveFolder(folder.id);
    if (hasChildren) {
      toggleFolderExpanded(folder.id);
    }
  };

  const handleRename = () => {
    if (renameValue.trim() && renameValue.trim() !== folder.name) {
      renameFolder(folder.id, renameValue.trim());
    }
    setIsRenaming(false);
    setShowMenu(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete folder "${folder.name}"? Notes will be moved to All Notes.`)) {
      deleteFolder(folder.id);
    }
    setShowMenu(false);
  };

  return (
    <div>
      <div
        className={`sidebar-item group ${isActive ? "active" : ""}`}
        style={{ paddingLeft: `${12 + depth * 16}px` }}
        onClick={handleClick}
      >
        {/* Expand/collapse chevron */}
        <span className="w-4 flex-shrink-0 flex items-center justify-center">
          {hasChildren ? (
            folder.isExpanded ? (
              <ChevronDown size={14} className="text-ink-tertiary" />
            ) : (
              <ChevronRight size={14} className="text-ink-tertiary" />
            )
          ) : null}
        </span>

        {/* Folder icon */}
        {isDefault ? (
          <Inbox size={15} className="flex-shrink-0" />
        ) : folder.isExpanded && hasChildren ? (
          <FolderOpen size={15} className="flex-shrink-0 text-brand-500" />
        ) : (
          <Folder size={15} className="flex-shrink-0" />
        )}

        {/* Name */}
        {isRenaming ? (
          <input
            autoFocus
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onBlur={handleRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleRename();
              if (e.key === "Escape") {
                setIsRenaming(false);
                setRenameValue(folder.name);
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 min-w-0 text-sm bg-white border border-brand-300 rounded px-1 py-0 outline-none"
          />
        ) : (
          <span className="flex-1 min-w-0 truncate text-[13px]">
            {folder.name}
          </span>
        )}

        {/* Note count */}
        <span className="text-[10px] text-ink-tertiary font-medium ml-auto mr-1">
          {noteCount > 0 ? noteCount : ""}
        </span>

        {/* Context menu trigger */}
        {!isDefault && (
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-surface-border transition-all"
            >
              <MoreHorizontal size={13} />
            </button>
            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <div className="absolute right-0 top-6 z-20 bg-white rounded-lg shadow-lg border border-surface-border py-1 min-w-[120px]">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsRenaming(true);
                      setShowMenu(false);
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs hover:bg-surface-tertiary transition-colors"
                  >
                    Rename
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete();
                    }}
                    className="w-full px-3 py-1.5 text-left text-xs text-red-600 hover:bg-red-50 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Child folders */}
      {folder.isExpanded &&
        children.map((child) => (
          <FolderItemWrapper key={child.id} folder={child} depth={depth + 1} />
        ))}
    </div>
  );
}

function FolderItemWrapper({
  folder,
  depth,
}: {
  folder: FolderType;
  depth: number;
}) {
  const folders = useNoteHubStore((s) => s.folders);
  const notes = useNoteHubStore((s) => s.notes);
  const children = folders.filter((f) => f.parentId === folder.id);
  const noteCount =
    folder.id === "default"
      ? notes.length
      : notes.filter((n) => n.folderId === folder.id).length;

  return (
    <FolderItem
      folder={folder}
      children={children}
      depth={depth}
      noteCount={noteCount}
    />
  );
}

export default function FolderTree() {
  const folders = useNoteHubStore((s) => s.folders);
  const createFolder = useNoteHubStore((s) => s.createFolder);
  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  const rootFolders = folders.filter((f) => f.parentId === null);

  const handleCreate = () => {
    if (newFolderName.trim()) {
      createFolder(newFolderName.trim());
      setNewFolderName("");
    }
    setIsCreating(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-[11px] font-semibold text-ink-tertiary uppercase tracking-wider">
          Folders
        </span>
        <button
          onClick={() => setIsCreating(true)}
          className="p-0.5 rounded hover:bg-surface-tertiary text-ink-tertiary hover:text-ink transition-colors"
          title="New folder"
        >
          <Plus size={14} />
        </button>
      </div>

      {/* Create folder input */}
      {isCreating && (
        <div className="px-3 pb-2">
          <input
            autoFocus
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onBlur={handleCreate}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreate();
              if (e.key === "Escape") {
                setIsCreating(false);
                setNewFolderName("");
              }
            }}
            placeholder="Folder name..."
            className="w-full text-sm bg-white border border-brand-300 rounded-md px-2 py-1 outline-none
                       focus:ring-1 focus:ring-brand-200 placeholder:text-ink-tertiary"
          />
        </div>
      )}

      {/* Folder list */}
      <div className="flex-1 overflow-y-auto scrollbar-thin space-y-0.5 px-1">
        {rootFolders.map((folder) => (
          <FolderItemWrapper key={folder.id} folder={folder} depth={0} />
        ))}
      </div>
    </div>
  );
}
