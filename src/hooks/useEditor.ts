import { useRef, useCallback, useEffect } from "react";
import { useNoteHubStore } from "@/lib/store";
import {
  insertBold,
  insertItalic,
  insertStrikethrough,
  insertInlineCode,
  insertHeading,
  insertLink,
  insertList,
  insertCodeBlock,
  insertBlockquote,
  insertHorizontalRule,
  insertCheckbox,
} from "@/lib/markdown";

export type MarkdownAction =
  | "bold"
  | "italic"
  | "strikethrough"
  | "inlineCode"
  | "heading1"
  | "heading2"
  | "heading3"
  | "link"
  | "unorderedList"
  | "orderedList"
  | "codeBlock"
  | "blockquote"
  | "horizontalRule"
  | "checkbox";

export function useEditor(noteId: string | null) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const updateNote = useNoteHubStore((s) => s.updateNote);

  const handleChange = useCallback(
    (value: string) => {
      if (!noteId) return;
      updateNote(noteId, { content: value });
    },
    [noteId, updateNote]
  );

  const executeAction = useCallback(
    (action: MarkdownAction) => {
      const textarea = textareaRef.current;
      if (!textarea || !noteId) return;

      let newValue: string;
      switch (action) {
        case "bold":
          newValue = insertBold(textarea);
          break;
        case "italic":
          newValue = insertItalic(textarea);
          break;
        case "strikethrough":
          newValue = insertStrikethrough(textarea);
          break;
        case "inlineCode":
          newValue = insertInlineCode(textarea);
          break;
        case "heading1":
          newValue = insertHeading(textarea, 1);
          break;
        case "heading2":
          newValue = insertHeading(textarea, 2);
          break;
        case "heading3":
          newValue = insertHeading(textarea, 3);
          break;
        case "link":
          newValue = insertLink(textarea);
          break;
        case "unorderedList":
          newValue = insertList(textarea, false);
          break;
        case "orderedList":
          newValue = insertList(textarea, true);
          break;
        case "codeBlock":
          newValue = insertCodeBlock(textarea);
          break;
        case "blockquote":
          newValue = insertBlockquote(textarea);
          break;
        case "horizontalRule":
          newValue = insertHorizontalRule(textarea);
          break;
        case "checkbox":
          newValue = insertCheckbox(textarea);
          break;
        default:
          return;
      }
      updateNote(noteId, { content: newValue });
    },
    [noteId, updateNote]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const isMod = e.ctrlKey || e.metaKey;
      if (!isMod) return;

      switch (e.key.toLowerCase()) {
        case "b":
          e.preventDefault();
          executeAction("bold");
          break;
        case "i":
          e.preventDefault();
          executeAction("italic");
          break;
        case "k":
          e.preventDefault();
          executeAction("link");
          break;
        case "e":
          e.preventDefault();
          executeAction("inlineCode");
          break;
        case "d":
          if (e.shiftKey) {
            e.preventDefault();
            executeAction("strikethrough");
          }
          break;
      }
    };

    textarea.addEventListener("keydown", handleKeyDown);
    return () => textarea.removeEventListener("keydown", handleKeyDown);
  }, [executeAction]);

  return {
    textareaRef,
    handleChange,
    executeAction,
  };
}
