"use client";

import React from "react";
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Link,
  List,
  ListOrdered,
  CodeSquare,
  Quote,
  Minus,
  CheckSquare,
} from "lucide-react";
import type { MarkdownAction } from "@/hooks/useEditor";

interface ToolbarProps {
  onAction: (action: MarkdownAction) => void;
}

interface ToolbarButton {
  action: MarkdownAction;
  icon: React.ReactNode;
  label: string;
  shortcut?: string;
}

const toolbarGroups: ToolbarButton[][] = [
  [
    {
      action: "heading1",
      icon: <Heading1 size={15} />,
      label: "Heading 1",
    },
    {
      action: "heading2",
      icon: <Heading2 size={15} />,
      label: "Heading 2",
    },
    {
      action: "heading3",
      icon: <Heading3 size={15} />,
      label: "Heading 3",
    },
  ],
  [
    {
      action: "bold",
      icon: <Bold size={15} />,
      label: "Bold",
      shortcut: "Ctrl+B",
    },
    {
      action: "italic",
      icon: <Italic size={15} />,
      label: "Italic",
      shortcut: "Ctrl+I",
    },
    {
      action: "strikethrough",
      icon: <Strikethrough size={15} />,
      label: "Strikethrough",
      shortcut: "Ctrl+Shift+D",
    },
  ],
  [
    {
      action: "inlineCode",
      icon: <Code size={15} />,
      label: "Inline Code",
      shortcut: "Ctrl+E",
    },
    {
      action: "codeBlock",
      icon: <CodeSquare size={15} />,
      label: "Code Block",
    },
    {
      action: "link",
      icon: <Link size={15} />,
      label: "Link",
      shortcut: "Ctrl+K",
    },
  ],
  [
    {
      action: "unorderedList",
      icon: <List size={15} />,
      label: "Bullet List",
    },
    {
      action: "orderedList",
      icon: <ListOrdered size={15} />,
      label: "Numbered List",
    },
    {
      action: "checkbox",
      icon: <CheckSquare size={15} />,
      label: "Checkbox",
    },
  ],
  [
    {
      action: "blockquote",
      icon: <Quote size={15} />,
      label: "Blockquote",
    },
    {
      action: "horizontalRule",
      icon: <Minus size={15} />,
      label: "Horizontal Rule",
    },
  ],
];

export default function Toolbar({ onAction }: ToolbarProps) {
  return (
    <div className="flex items-center gap-0.5 px-3 py-1.5 border-b border-surface-border bg-surface-secondary overflow-x-auto">
      {toolbarGroups.map((group, groupIndex) => (
        <React.Fragment key={groupIndex}>
          {groupIndex > 0 && (
            <div className="w-px h-5 bg-surface-border mx-1 shrink-0" />
          )}
          {group.map((btn) => (
            <button
              key={btn.action}
              onClick={() => onAction(btn.action)}
              className="toolbar-btn shrink-0"
              title={
                btn.shortcut
                  ? `${btn.label} (${btn.shortcut})`
                  : btn.label
              }
            >
              {btn.icon}
            </button>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}
