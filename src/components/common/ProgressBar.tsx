"use client";

import { ProgressProvider } from '@bprogress/next/app';

interface ProgressBarProps {
  color?: string;
}

export default function ProgressBar({ color = "#ceac6e" }: ProgressBarProps) {
  return (
    <ProgressProvider
      height="4px"
      color={color}
      options={{ showSpinner: false }}
      shallowRouting
    />
  );
}