import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NoteHub - Collaborative Markdown Notes",
  description:
    "A collaborative markdown note-taking app with live preview, folder organization, tags, and search.",
  keywords: [
    "notes",
    "markdown",
    "editor",
    "collaborative",
    "note-taking",
    "productivity",
  ],
  authors: [{ name: "idirdev" }],
  openGraph: {
    title: "NoteHub - Collaborative Markdown Notes",
    description:
      "A collaborative markdown note-taking app with live preview, folder organization, tags, and search.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full overflow-hidden">{children}</body>
    </html>
  );
}
