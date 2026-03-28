"use client";

import { useEffect, useRef } from "react";
import { trackView } from "../actions/track-view";

interface ViewTrackerProps {
  produkId: number;
}

export default function ViewTracker({ produkId }: ViewTrackerProps) {
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    trackView(produkId);
  }, [produkId]);

  return null;
}
