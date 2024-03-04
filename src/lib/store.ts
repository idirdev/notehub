import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Note, Folder, ViewMode, SortMode } from "./types";
import { generateId } from "./types";

interface NoteHubState {
  notes: Note[];
  folders: Folder[];
  activeFolderId: string;
  activeNoteId: string | null;
  viewMode: ViewMode;
  sortMode: SortMode;
  searchQuery: string;
  sidebarCollapsed: boolean;

  // Note actions
  createNote: (folderId?: string) => string;
  updateNote: (id: string, updates: Partial<Pick<Note, "content" | "tags">>) => void;
  deleteNote: (id: string) => void;
  pinNote: (id: string) => void;
  moveNote: (id: string, folderId: string) => void;
  setActiveNote: (id: string | null) => void;
  addTagToNote: (noteId: string, tag: string) => void;
  removeTagFromNote: (noteId: string, tag: string) => void;

  // Folder actions
  createFolder: (name: string, parentId?: string | null) => string;
  renameFolder: (id: string, name: string) => void;
  deleteFolder: (id: string) => void;
  toggleFolderExpanded: (id: string) => void;
  setActiveFolder: (id: string) => void;

  // UI actions
  setViewMode: (mode: ViewMode) => void;
  setSortMode: (mode: SortMode) => void;
  setSearchQuery: (query: string) => void;
  toggleSidebar: () => void;
}

const DEFAULT_FOLDER_ID = "default";

const defaultFolders: Folder[] = [
  {
    id: DEFAULT_FOLDER_ID,
    name: "All Notes",
    parentId: null,
    isExpanded: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "personal",
    name: "Personal",
    parentId: null,
    isExpanded: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "work",
    name: "Work",
    parentId: null,
    isExpanded: false,
    createdAt: new Date().toISOString(),
  },
];

const welcomeNote: Note = {
  id: "welcome",
  title: "Welcome to NoteHub",
  content: `# Welcome to NoteHub

Your collaborative markdown note-taking app.

## Features

- **Markdown Editor** with live preview
- **Folder Organization** to keep notes structured
- **Tags** for cross-cutting categorization
- **Pin Notes** to keep important ones at the top
- **Search** across all your notes instantly
- **Split View** to edit and preview side by side

## Markdown Support

NoteHub supports full **GitHub Flavored Markdown**:

### Text Formatting

- **Bold text** and *italic text*
- ~~Strikethrough~~ and \`inline code\`
- [Links](https://github.com) work too

### Code Blocks

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

### Lists

1. First item
2. Second item
3. Third item

- Unordered item
- Another item

### Blockquotes

> "The best way to predict the future is to invent it."
> — Alan Kay

### Tables

| Feature | Status |
|---------|--------|
| Editor | Done |
| Preview | Done |
| Folders | Done |
| Search | Done |
| Tags | Done |

---

Start by creating a new note or editing this one!`,
  folderId: DEFAULT_FOLDER_ID,
  tags: ["welcome", "guide"],
  isPinned: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const useNoteHubStore = create<NoteHubState>()(
  persist(
    (set, get) => ({
      notes: [welcomeNote],
      folders: defaultFolders,
      activeFolderId: DEFAULT_FOLDER_ID,
      activeNoteId: "welcome",
      viewMode: "split",
      sortMode: "updated",
      searchQuery: "",
      sidebarCollapsed: false,

      // -- Note actions --

      createNote: (folderId?: string) => {
        const id = generateId();
        const targetFolder = folderId || get().activeFolderId;
        const newNote: Note = {
          id,
          title: "Untitled Note",
          content: "# Untitled Note\n\n",
          folderId: targetFolder === DEFAULT_FOLDER_ID ? DEFAULT_FOLDER_ID : targetFolder,
          tags: [],
          isPinned: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({
          notes: [newNote, ...state.notes],
          activeNoteId: id,
        }));
        return id;
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: state.notes.map((note) => {
            if (note.id !== id) return note;
            const updatedContent = updates.content ?? note.content;
            const firstLine = updatedContent.trim().split("\n")[0];
            const title = firstLine.replace(/^#{1,6}\s*/, "").trim() || "Untitled Note";
            return {
              ...note,
              ...updates,
              title,
              updatedAt: new Date().toISOString(),
            };
          }),
        }));
      },

      deleteNote: (id) => {
        const state = get();
        const noteIndex = state.notes.findIndex((n) => n.id === id);
        const remaining = state.notes.filter((n) => n.id !== id);
        let nextActiveId: string | null = null;
        if (remaining.length > 0) {
          const nextIndex = Math.min(noteIndex, remaining.length - 1);
          nextActiveId = remaining[nextIndex].id;
        }
        set({ notes: remaining, activeNoteId: nextActiveId });
      },

      pinNote: (id) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, isPinned: !note.isPinned } : note
          ),
        }));
      },

      moveNote: (id, folderId) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, folderId, updatedAt: new Date().toISOString() }
              : note
          ),
        }));
      },

      setActiveNote: (id) => set({ activeNoteId: id }),

      addTagToNote: (noteId, tag) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === noteId && !note.tags.includes(tag)
              ? { ...note, tags: [...note.tags, tag] }
              : note
          ),
        }));
      },

      removeTagFromNote: (noteId, tag) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === noteId
              ? { ...note, tags: note.tags.filter((t) => t !== tag) }
              : note
          ),
        }));
      },

      // -- Folder actions --

      createFolder: (name, parentId = null) => {
        const id = generateId();
        const newFolder: Folder = {
          id,
          name,
          parentId,
          isExpanded: false,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ folders: [...state.folders, newFolder] }));
        return id;
      },

      renameFolder: (id, name) => {
        set((state) => ({
          folders: state.folders.map((f) => (f.id === id ? { ...f, name } : f)),
        }));
      },

      deleteFolder: (id) => {
        if (id === DEFAULT_FOLDER_ID) return;
        const state = get();
        const childFolderIds = state.folders
          .filter((f) => f.parentId === id)
          .map((f) => f.id);
        const allIdsToRemove = [id, ...childFolderIds];
        set({
          folders: state.folders.filter((f) => !allIdsToRemove.includes(f.id)),
          notes: state.notes.map((n) =>
            allIdsToRemove.includes(n.folderId)
              ? { ...n, folderId: DEFAULT_FOLDER_ID }
              : n
          ),
          activeFolderId:
            allIdsToRemove.includes(state.activeFolderId)
              ? DEFAULT_FOLDER_ID
              : state.activeFolderId,
        });
      },

      toggleFolderExpanded: (id) => {
        set((state) => ({
          folders: state.folders.map((f) =>
            f.id === id ? { ...f, isExpanded: !f.isExpanded } : f
          ),
        }));
      },

      setActiveFolder: (id) => set({ activeFolderId: id, activeNoteId: null }),

      // -- UI actions --

      setViewMode: (mode) => set({ viewMode: mode }),
      setSortMode: (mode) => set({ sortMode: mode }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
    }),
    {
      name: "notehub-storage",
      version: 1,
    }
  )
);
