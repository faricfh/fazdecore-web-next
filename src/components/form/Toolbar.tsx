"use client";

import React from "react";
import type { Editor } from "@tiptap/react";

type ToolbarProps = { editor: Editor | null };

export default function Toolbar({ editor }: ToolbarProps) {
  if (!editor) return null;

  const btn = (icon: string, action: () => void, active = false) => (
    <button
      onClick={action}
      type="button"
      className={`px-2 py-1 rounded ${
        active ? "bg-gray-200" : "hover:bg-gray-100"
      }`}
    >
      {icon}
    </button>
  );

  return (
    <div className="flex flex-wrap gap-1 mb-2">
      {btn(
        "B",
        () => editor.chain().focus().toggleBold().run(),
        editor.isActive("bold")
      )}
      {btn(
        "I",
        () => editor.chain().focus().toggleItalic().run(),
        editor.isActive("italic")
      )}
      {btn(
        "U",
        () => editor.chain().focus().toggleUnderline().run(),
        editor.isActive("underline")
      )}
      {btn(
        "H1",
        () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
        editor.isActive("heading", { level: 1 })
      )}
      {btn(
        "H2",
        () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
        editor.isActive("heading", { level: 2 })
      )}
      {btn(
        "• List",
        () => editor.chain().focus().toggleBulletList().run(),
        editor.isActive("bulletList")
      )}
      {btn(
        "1. List",
        () => editor.chain().focus().toggleOrderedList().run(),
        editor.isActive("orderedList")
      )}
      {btn(
        "Quote",
        () => editor.chain().focus().toggleBlockquote().run(),
        editor.isActive("blockquote")
      )}
      {btn(
        "Code Block",
        () => editor.chain().focus().toggleCodeBlock().run(),
        editor.isActive("codeBlock")
      )}
      {btn(
        "🔗",
        async () => {
          const url = prompt("Masukkan URL");
          if (url)
            editor
              .chain()
              .focus()
              .extendMarkRange("link")
              .setLink({ href: url })
              .run();
        },
        editor.isActive("link")
      )}
      {btn("🖼️", async () => {
        const url = prompt("URL Gambar");
        if (url) editor.chain().focus().setImage({ src: url }).run();
      })}
      {btn("Table", () =>
        editor
          .chain()
          .focus()
          .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
          .run()
      )}
      {btn(
        "☑️ Task",
        () => editor.chain().focus().toggleTaskList().run(),
        editor.isActive("taskList")
      )}
    </div>
  );
}