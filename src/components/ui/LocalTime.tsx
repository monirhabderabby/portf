"use client";

import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
}

/**
 * Live clock for a given IANA timezone. Renders a placeholder on the server
 * (and during hydration) so markup always matches — no hydration warnings.
 */
export function LocalTime({ timezone }: { timezone: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: timezone,
      }).format(Date.now()),
    () => null,
  );

  return (
    <time className="font-mono tabular-nums" suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  );
}
