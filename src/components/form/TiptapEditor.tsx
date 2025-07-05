"use client";

import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import Toolbar from "./Toolbar";
import "@/styles/tiptap.css";
import { getExtensions } from "@/utils/extensions";

type Props = {
  content: string;
  onChange: (html: string) => void;
};

export default function TiptapEditor({ content, onChange }: Props) {
  const editor = useEditor({
    extensions: getExtensions(),
    content,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose lg:prose-lg max-w-none focus:outline-none min-h-[200px]",
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  return (
    <div className="border border-gray-300 rounded p-4 bg-white">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
      {editor && (
        <p className="mt-2 text-right text-sm text-gray-500">
          {editor.storage.characterCount.characters()} karakter
        </p>
      )}
    </div>
  );
}
