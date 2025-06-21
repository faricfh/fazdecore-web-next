"use client";

import { ProgressProvider } from '@bprogress/next/app';

export default function ProgressBar() {
  return (
    <ProgressProvider
      height="4px"
      color="#ceac6e"
      options={{ showSpinner: false }}
      shallowRouting
    />
  );
}