/**
 * Markdown insertion helpers.
 * Each function takes a textarea element and wraps or inserts
 * markdown syntax around the current selection.
 */

interface InsertResult {
  value: string;
  selectionStart: number;
  selectionEnd: number;
}

function getSelection(textarea: HTMLTextAreaElement) {
  return {
    before: textarea.value.substring(0, textarea.selectionStart),
    selected: textarea.value.substring(
      textarea.selectionStart,
      textarea.selectionEnd
    ),
    after: textarea.value.substring(textarea.selectionEnd),
    start: textarea.selectionStart,
    end: textarea.selectionEnd,
  };
}

function applyResult(textarea: HTMLTextAreaElement, result: InsertResult) {
  textarea.value = result.value;
  textarea.selectionStart = result.selectionStart;
  textarea.selectionEnd = result.selectionEnd;
  textarea.focus();
  // Dispatch input event so React picks up the change
  const event = new Event("input", { bubbles: true });
  textarea.dispatchEvent(event);
}

export function wrapSelection(
  textarea: HTMLTextAreaElement,
  wrapper: string
): InsertResult {
  const { before, selected, after, start } = getSelection(textarea);
  if (selected) {
    // If already wrapped, unwrap
    if (selected.startsWith(wrapper) && selected.endsWith(wrapper)) {
      const unwrapped = selected.slice(wrapper.length, -wrapper.length);
      return {
        value: before + unwrapped + after,
        selectionStart: start,
        selectionEnd: start + unwrapped.length,
      };
    }
    const wrapped = wrapper + selected + wrapper;
    return {
      value: before + wrapped + after,
      selectionStart: start + wrapper.length,
      selectionEnd: start + wrapper.length + selected.length,
    };
  }
  const placeholder = "text";
  const wrapped = wrapper + placeholder + wrapper;
  return {
    value: before + wrapped + after,
    selectionStart: start + wrapper.length,
    selectionEnd: start + wrapper.length + placeholder.length,
  };
}

export function insertBold(textarea: HTMLTextAreaElement) {
  const result = wrapSelection(textarea, "**");
  applyResult(textarea, result);
  return result.value;
}

export function insertItalic(textarea: HTMLTextAreaElement) {
  const result = wrapSelection(textarea, "*");
  applyResult(textarea, result);
  return result.value;
}

export function insertStrikethrough(textarea: HTMLTextAreaElement) {
  const result = wrapSelection(textarea, "~~");
  applyResult(textarea, result);
  return result.value;
}

export function insertInlineCode(textarea: HTMLTextAreaElement) {
  const result = wrapSelection(textarea, "`");
  applyResult(textarea, result);
  return result.value;
}

export function insertHeading(
  textarea: HTMLTextAreaElement,
  level: number = 2
): string {
  const { before, selected, after, start } = getSelection(textarea);
  const prefix = "#".repeat(level) + " ";
  // Check if current line already has heading
  const lineStart = before.lastIndexOf("\n") + 1;
  const currentLineBefore = before.substring(lineStart);
  const headingMatch = currentLineBefore.match(/^#{1,6}\s/);
  if (headingMatch) {
    // Replace existing heading level
    const newBefore = before.substring(0, lineStart) + prefix;
    const afterHeading = currentLineBefore.replace(/^#{1,6}\s/, "");
    const value = newBefore + afterHeading + selected + after;
    return applyAndReturn(textarea, {
      value,
      selectionStart: newBefore.length + afterHeading.length,
      selectionEnd: newBefore.length + afterHeading.length + selected.length,
    });
  }
  const text = selected || "Heading";
  const value = before + prefix + text + after;
  return applyAndReturn(textarea, {
    value,
    selectionStart: start + prefix.length,
    selectionEnd: start + prefix.length + text.length,
  });
}

export function insertLink(textarea: HTMLTextAreaElement): string {
  const { before, selected, after, start } = getSelection(textarea);
  const linkText = selected || "link text";
  const result = `[${linkText}](url)`;
  const value = before + result + after;
  // Select "url" part
  const urlStart = start + linkText.length + 3;
  return applyAndReturn(textarea, {
    value,
    selectionStart: urlStart,
    selectionEnd: urlStart + 3,
  });
}

export function insertList(
  textarea: HTMLTextAreaElement,
  ordered: boolean = false
): string {
  const { before, selected, after, start } = getSelection(textarea);
  const needsNewline = before.length > 0 && !before.endsWith("\n") ? "\n" : "";
  if (selected) {
    const lines = selected.split("\n");
    const listLines = lines
      .map((line, i) => {
        const prefix = ordered ? `${i + 1}. ` : "- ";
        return prefix + line;
      })
      .join("\n");
    const value = before + needsNewline + listLines + after;
    return applyAndReturn(textarea, {
      value,
      selectionStart: start + needsNewline.length,
      selectionEnd: start + needsNewline.length + listLines.length,
    });
  }
  const prefix = ordered ? "1. " : "- ";
  const text = prefix + "Item";
  const value = before + needsNewline + text + after;
  return applyAndReturn(textarea, {
    value,
    selectionStart: start + needsNewline.length + prefix.length,
    selectionEnd: start + needsNewline.length + text.length,
  });
}

export function insertCodeBlock(textarea: HTMLTextAreaElement): string {
  const { before, selected, after, start } = getSelection(textarea);
  const needsNewline = before.length > 0 && !before.endsWith("\n") ? "\n" : "";
  const code = selected || "code";
  const block = needsNewline + "```\n" + code + "\n```";
  const value = before + block + after;
  const codeStart = start + needsNewline.length + 4;
  return applyAndReturn(textarea, {
    value,
    selectionStart: codeStart,
    selectionEnd: codeStart + code.length,
  });
}

export function insertBlockquote(textarea: HTMLTextAreaElement): string {
  const { before, selected, after, start } = getSelection(textarea);
  const needsNewline = before.length > 0 && !before.endsWith("\n") ? "\n" : "";
  if (selected) {
    const quoted = selected
      .split("\n")
      .map((line) => "> " + line)
      .join("\n");
    const value = before + needsNewline + quoted + after;
    return applyAndReturn(textarea, {
      value,
      selectionStart: start + needsNewline.length,
      selectionEnd: start + needsNewline.length + quoted.length,
    });
  }
  const text = "> Quote";
  const value = before + needsNewline + text + after;
  return applyAndReturn(textarea, {
    value,
    selectionStart: start + needsNewline.length + 2,
    selectionEnd: start + needsNewline.length + text.length,
  });
}

export function insertHorizontalRule(textarea: HTMLTextAreaElement): string {
  const { before, after, start } = getSelection(textarea);
  const needsNewline = before.length > 0 && !before.endsWith("\n") ? "\n" : "";
  const rule = needsNewline + "\n---\n\n";
  const value = before + rule + after;
  return applyAndReturn(textarea, {
    value,
    selectionStart: start + rule.length,
    selectionEnd: start + rule.length,
  });
}

export function insertCheckbox(textarea: HTMLTextAreaElement): string {
  const { before, selected, after, start } = getSelection(textarea);
  const needsNewline = before.length > 0 && !before.endsWith("\n") ? "\n" : "";
  if (selected) {
    const lines = selected
      .split("\n")
      .map((line) => "- [ ] " + line)
      .join("\n");
    const value = before + needsNewline + lines + after;
    return applyAndReturn(textarea, {
      value,
      selectionStart: start + needsNewline.length,
      selectionEnd: start + needsNewline.length + lines.length,
    });
  }
  const text = "- [ ] Task";
  const value = before + needsNewline + text + after;
  return applyAndReturn(textarea, {
    value,
    selectionStart: start + needsNewline.length + 6,
    selectionEnd: start + needsNewline.length + text.length,
  });
}

function applyAndReturn(
  textarea: HTMLTextAreaElement,
  result: InsertResult
): string {
  applyResult(textarea, result);
  return result.value;
}
