"use client";

import React, { useMemo } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
// import { Quill } from "react-quill-new";

type RichEditorProps = {
  name?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  className?: string;
};

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const RichEditor: React.FC<RichEditorProps> = ({
  name,
  value,
  onChange,
  placeholder = "Tulis sesuatu...",
  readOnly = false,
  className = "",
}) => {
  const modules = useMemo(
    () => ({
      toolbar: readOnly
        ? false
        : [
            [{ header: [1, 2, 3, false] }],
            ["bold", "italic", "underline", "strike"],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ align: [] }],
            ["link", "image"],
            ["clean"],
          ],
    }),
    [readOnly]
  );

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    // "bullet",
    "align",
    "link",
    "image",
  ];

  return (
    <div className={className}>
      {!readOnly && name && <input type="hidden" name={name} value={value} />}
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        modules={modules}
        formats={formats}
      />
    </div>
  );
};

export default RichEditor;
