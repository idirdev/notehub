import { useMemo } from "react";
import { useNoteHubStore } from "@/lib/store";
import type { Note, SortMode } from "@/lib/types";

function sortNotes(notes: Note[], sortMode: SortMode): Note[] {
  const pinned = notes.filter((n) => n.isPinned);
  const unpinned = notes.filter((n) => !n.isPinned);

  const sorter = (a: Note, b: Note) => {
    switch (sortMode) {
      case "updated":
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      case "created":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "title":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  };

  pinned.sort(sorter);
  unpinned.sort(sorter);
  return [...pinned, ...unpinned];
}

function matchesSearch(note: Note, query: string): boolean {
  const lowerQuery = query.toLowerCase();
  return (
    note.title.toLowerCase().includes(lowerQuery) ||
    note.content.toLowerCase().includes(lowerQuery) ||
    note.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}

export function useNotes() {
  const notes = useNoteHubStore((s) => s.notes);
  const activeFolderId = useNoteHubStore((s) => s.activeFolderId);
  const searchQuery = useNoteHubStore((s) => s.searchQuery);
  const sortMode = useNoteHubStore((s) => s.sortMode);

  const filteredNotes = useMemo(() => {
    let result = notes;

    // Filter by folder (unless "All Notes" / default is selected)
    if (activeFolderId && activeFolderId !== "default") {
      result = result.filter((n) => n.folderId === activeFolderId);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      result = result.filter((n) => matchesSearch(n, searchQuery.trim()));
    }

    // Sort
    return sortNotes(result, sortMode);
  }, [notes, activeFolderId, searchQuery, sortMode]);

  const totalCount = notes.length;
  const folderCount = useMemo(() => {
    if (activeFolderId === "default") return notes.length;
    return notes.filter((n) => n.folderId === activeFolderId).length;
  }, [notes, activeFolderId]);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    notes.forEach((n) => n.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [notes]);

  return {
    notes: filteredNotes,
    totalCount,
    folderCount,
    allTags,
  };
}

export function useActiveNote(): Note | null {
  const notes = useNoteHubStore((s) => s.notes);
  const activeNoteId = useNoteHubStore((s) => s.activeNoteId);
  return useMemo(
    () => notes.find((n) => n.id === activeNoteId) ?? null,
    [notes, activeNoteId]
  );
}
