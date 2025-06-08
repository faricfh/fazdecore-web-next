"use client";

import { AppProgressBar as NextNprogressBar } from "next-nprogress-bar";

export default function ProgressBar() {
  return (
    <NextNprogressBar
      height="4px"
      color="#ceac6e"
      options={{ showSpinner: false }}
      shallowRouting
    />
  );
}