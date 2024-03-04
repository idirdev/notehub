export interface Note {
  id: string;
  title: string;
  content: string;
  folderId: string;
  tags: string[];
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  isExpanded: boolean;
  createdAt: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export type ViewMode = "edit" | "preview" | "split";

export type SortMode = "updated" | "created" | "title";

export const TAG_COLORS: string[] = [
  "#0ea5e9",
  "#8b5cf6",
  "#f43f5e",
  "#10b981",
  "#f59e0b",
  "#ec4899",
  "#06b6d4",
  "#84cc16",
  "#6366f1",
  "#ef4444",
];

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function extractTitle(content: string): string {
  if (!content.trim()) return "Untitled Note";
  const firstLine = content.trim().split("\n")[0];
  const cleaned = firstLine.replace(/^#{1,6}\s*/, "").trim();
  return cleaned || "Untitled Note";
}

export function extractExcerpt(content: string, maxLength = 120): string {
  const lines = content.trim().split("\n");
  const bodyLines = lines.slice(1).filter((l) => l.trim().length > 0);
  if (bodyLines.length === 0) return "";
  const text = bodyLines
    .join(" ")
    .replace(/[#*_`\[\]()>-]/g, "")
    .trim();
  return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
}
