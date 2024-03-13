"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useActiveNote } from "@/hooks/useNotes";

export default function NotePreview() {
  const activeNote = useActiveNote();

  if (!activeNote) {
    return (
      <div className="flex items-center justify-center h-full text-ink-tertiary">
        <div className="text-center">
          <p className="text-sm">No note selected</p>
          <p className="text-xs mt-1">
            Select a note to see the preview
          </p>
        </div>
      </div>
    );
  }

  if (!activeNote.content.trim()) {
    return (
      <div className="flex items-center justify-center h-full text-ink-tertiary">
        <div className="text-center">
          <p className="text-sm">Empty note</p>
          <p className="text-xs mt-1">
            Start typing to see the preview
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="markdown-preview">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Custom heading renderers with IDs for anchoring
          h1: ({ children, ...props }) => (
            <h1
              id={
                typeof children === "string"
                  ? children.toLowerCase().replace(/\s+/g, "-")
                  : undefined
              }
              {...props}
            >
              {children}
            </h1>
          ),
          h2: ({ children, ...props }) => (
            <h2
              id={
                typeof children === "string"
                  ? children.toLowerCase().replace(/\s+/g, "-")
                  : undefined
              }
              {...props}
            >
              {children}
            </h2>
          ),
          h3: ({ children, ...props }) => (
            <h3
              id={
                typeof children === "string"
                  ? children.toLowerCase().replace(/\s+/g, "-")
                  : undefined
              }
              {...props}
            >
              {children}
            </h3>
          ),
          // External links open in new tab
          a: ({ href, children, ...props }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            >
              {children}
            </a>
          ),
          // Checkboxes (GFM task lists)
          input: ({ type, checked, ...props }) => {
            if (type === "checkbox") {
              return (
                <input
                  type="checkbox"
                  checked={checked}
                  readOnly
                  className="mr-1.5 accent-brand-500 align-middle"
                  {...props}
                />
              );
            }
            return <input type={type} {...props} />;
          },
          // Code blocks with language label
          pre: ({ children, ...props }) => (
            <pre className="relative group" {...props}>
              {children}
            </pre>
          ),
          code: ({ className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || "");
            const isInline = !className;
            if (isInline) {
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            }
            return (
              <div className="relative">
                {match && (
                  <span className="absolute top-2 right-3 text-[10px] uppercase tracking-wider text-slate-400 font-mono">
                    {match[1]}
                  </span>
                )}
                <code className={className} {...props}>
                  {children}
                </code>
              </div>
            );
          },
          // Tables with wrapper for overflow
          table: ({ children, ...props }) => (
            <div className="overflow-x-auto mb-4">
              <table {...props}>{children}</table>
            </div>
          ),
          // Blockquotes
          blockquote: ({ children, ...props }) => (
            <blockquote {...props}>{children}</blockquote>
          ),
          // Images with loading lazy
          img: ({ src, alt, ...props }) => (
            <img
              src={src}
              alt={alt || ""}
              loading="lazy"
              className="rounded-lg max-w-full"
              {...props}
            />
          ),
        }}
      >
        {activeNote.content}
      </ReactMarkdown>
    </div>
  );
}
