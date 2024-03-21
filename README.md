# NoteHub

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A collaborative markdown note-taking app built with Next.js, TypeScript, and Tailwind CSS. Organize your thoughts with folders, tags, and a powerful split-view markdown editor.

## Features

- **Markdown Editor** -- Full-featured textarea editor with a formatting toolbar (bold, italic, headings, lists, code blocks, links, blockquotes, checkboxes, and more)
- **Live Preview** -- Real-time rendered markdown preview using react-markdown with GitHub Flavored Markdown (GFM) support including tables, task lists, and strikethrough
- **Split View** -- Edit and preview side by side, or switch to full edit or full preview mode
- **Folder Organization** -- Hierarchical folder tree with expand/collapse, create, rename, and delete folders
- **Tags** -- Add color-coded tags to notes for cross-cutting categorization
- **Pin Notes** -- Pin important notes to the top of the list
- **Search** -- Instant full-text search across all note titles, content, and tags (Ctrl+F shortcut)
- **Keyboard Shortcuts** -- Ctrl+B (bold), Ctrl+I (italic), Ctrl+K (link), Ctrl+E (inline code), Ctrl+Shift+D (strikethrough)
- **Persistent Storage** -- Notes and folders are saved to localStorage via Zustand persist middleware
- **Sorting** -- Sort notes by last updated, date created, or title

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Language | [TypeScript 5.7](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 3.4](https://tailwindcss.com/) |
| State | [Zustand 5](https://zustand-demo.pmnd.rs/) with persist middleware |
| Markdown | [react-markdown](https://github.com/remarkjs/react-markdown) + [remark-gfm](https://github.com/remarkjs/remark-gfm) |
| Icons | [Lucide React](https://lucide.dev/) |
| Dates | [date-fns](https://date-fns.org/) |

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/idirdev/notehub.git
cd notehub

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
notehub/
  src/
    app/
      globals.css         # Tailwind + markdown prose + editor styles
      layout.tsx          # Root layout with metadata
      page.tsx            # Main 3-panel layout page
    components/
      Header.tsx          # Logo, new note button, view toggle
      FolderTree.tsx      # Folder sidebar with tree view
      NoteList.tsx        # Note list with search, sort, tags
      NoteEditor.tsx      # Markdown textarea editor with toolbar
      NotePreview.tsx     # Rendered markdown preview
      Toolbar.tsx         # Markdown formatting toolbar
      SearchNotes.tsx     # Search input with keyboard shortcut
      TagBadge.tsx        # Color-coded tag pill component
    lib/
      types.ts            # Note, Folder, Tag type definitions
      store.ts            # Zustand store with all actions
      markdown.ts         # Markdown insertion helpers
    hooks/
      useNotes.ts         # Hook for filtering/sorting notes
      useEditor.ts        # Hook for editor state and shortcuts
```

## License

MIT

---

## 🇫🇷 Français

Application collaborative de prise de notes en Markdown construite avec Next.js, TypeScript et Tailwind CSS. Organisez vos pensées avec des dossiers, des tags et un puissant éditeur en vue fractionnée.

### Fonctionnalités

- **Éditeur Markdown** — Éditeur complet avec barre d'outils de formatage (gras, italique, titres, listes, blocs de code, liens)
- **Aperçu en direct** — Rendu Markdown en temps réel avec support GitHub Flavored Markdown
- **Vue fractionnée** — Éditez et prévisualisez côte à côte, ou en mode plein écran
- **Organisation en dossiers** — Arborescence hiérarchique avec création, renommage et suppression
- **Tags** — Ajoutez des tags colorés aux notes pour une catégorisation transversale
- **Raccourcis clavier** — Ctrl+B (gras), Ctrl+I (italique), Ctrl+K (lien), Ctrl+E (code inline)
- **Stockage persistant** — Notes et dossiers sauvegardés dans le localStorage via Zustand

### Démarrage rapide

```bash
npm install
npm run dev
```
