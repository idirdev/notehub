import { describe, it, expect, beforeEach } from "vitest";
import { wrapSelection, insertBold, insertItalic, insertStrikethrough, insertInlineCode, insertLink, insertCodeBlock } from "./markdown";
import { useNoteHubStore } from "./store";

function mockTextarea(value: string, selectionStart: number = 0, selectionEnd: number = value.length): HTMLTextAreaElement {
  const el = {
    value,
    selectionStart,
    selectionEnd,
    focus: () => {},
    dispatchEvent: () => true,
  } as unknown as HTMLTextAreaElement;
  return el;
}

describe("wrapSelection", () => {
  it("wraps selected text with given wrapper", () => {
    const ta = mockTextarea("hello world", 6, 11);
    const result = wrapSelection(ta, "**");
    expect(result.value).toBe("hello **world**");
  });

  it("inserts wrapper placeholder when no selection", () => {
    const ta = mockTextarea("hello ", 6, 6);
    const result = wrapSelection(ta, "**");
    expect(result.value).toContain("**");
  });

  it("unwraps already-wrapped selection", () => {
    const ta = mockTextarea("hello **world**", 6, 15);
    const result = wrapSelection(ta, "**");
    expect(result.value).toBe("hello world");
  });
});

describe("insertBold", () => {
  it("wraps selection with ** markers", () => {
    const ta = mockTextarea("bold this", 0, 9);
    const result = insertBold(ta);
    expect(result.value || ta.value).toContain("**");
  });
});

describe("insertItalic", () => {
  it("wraps selection with _ markers", () => {
    const ta = mockTextarea("italic", 0, 6);
    const result = insertItalic(ta);
    expect(result.value || ta.value).toContain("*");
  });
});

describe("insertStrikethrough", () => {
  it("wraps selection with ~~ markers", () => {
    const ta = mockTextarea("strike", 0, 6);
    const result = insertStrikethrough(ta);
    expect(result.value || ta.value).toContain("~~");
  });
});

describe("insertInlineCode", () => {
  it("wraps selection with backtick markers", () => {
    const ta = mockTextarea("code", 0, 4);
    const result = insertInlineCode(ta);
    expect(result.value || ta.value).toContain("`");
  });
});

describe("insertLink", () => {
  it("inserts markdown link syntax", () => {
    const ta = mockTextarea("link text", 0, 9);
    const result = insertLink(ta);
    expect(result).toContain("[");
    expect(result).toContain("](");
  });
});

describe("insertCodeBlock", () => {
  it("inserts triple-backtick code block", () => {
    const ta = mockTextarea("", 0, 0);
    const result = insertCodeBlock(ta);
    expect(result).toContain("```");
  });
});

describe("NoteStore", () => {
  beforeEach(() => {
    // Reset store state for each test
    useNoteHubStore.setState((state) => ({
      ...state,
      notes: [],
      activeNoteId: null,
      searchQuery: "",
    }));
  });

  it("createNote returns a new note id", () => {
    const id = useNoteHubStore.getState().createNote();
    expect(typeof id).toBe("string");
    expect(id.length).toBeGreaterThan(0);
  });

  it("created note appears in notes array", () => {
    useNoteHubStore.getState().createNote();
    expect(useNoteHubStore.getState().notes.length).toBeGreaterThan(0);
  });

  it("updateNote changes note content", () => {
    const id = useNoteHubStore.getState().createNote();
    useNoteHubStore.getState().updateNote(id, { content: "# Hello\nThis is a note." });
    const note = useNoteHubStore.getState().notes.find(n => n.id === id);
    expect(note?.content).toBe("# Hello\nThis is a note.");
  });

  it("deleteNote removes the note", () => {
    const id = useNoteHubStore.getState().createNote();
    useNoteHubStore.getState().deleteNote(id);
    const note = useNoteHubStore.getState().notes.find(n => n.id === id);
    expect(note).toBeUndefined();
  });

  it("pinNote toggles isPinned", () => {
    const id = useNoteHubStore.getState().createNote();
    useNoteHubStore.getState().pinNote(id);
    const note = useNoteHubStore.getState().notes.find(n => n.id === id);
    expect(note?.isPinned).toBe(true);
    useNoteHubStore.getState().pinNote(id);
    const note2 = useNoteHubStore.getState().notes.find(n => n.id === id);
    expect(note2?.isPinned).toBe(false);
  });

  it("setSearchQuery updates query", () => {
    useNoteHubStore.getState().setSearchQuery("typescript");
    expect(useNoteHubStore.getState().searchQuery).toBe("typescript");
  });

  it("addTagToNote adds a tag", () => {
    const id = useNoteHubStore.getState().createNote();
    useNoteHubStore.getState().addTagToNote(id, "typescript");
    const note = useNoteHubStore.getState().notes.find(n => n.id === id);
    expect(note?.tags).toContain("typescript");
  });

  it("removeTagFromNote removes a tag", () => {
    const id = useNoteHubStore.getState().createNote();
    useNoteHubStore.getState().addTagToNote(id, "typescript");
    useNoteHubStore.getState().removeTagFromNote(id, "typescript");
    const note = useNoteHubStore.getState().notes.find(n => n.id === id);
    expect(note?.tags).not.toContain("typescript");
  });
});
