"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import type { LiveMatch } from "../lib/types";

const WS_URL = process.env.NEXT_PUBLIC_WS_URL ?? "http://localhost:8080";

export function LiveTicker() {
  const [event, setEvent] = useState<LiveMatch | null>(null);

  useEffect(() => {
    // Live updates are client-only so the first page render is not blocked by websocket setup.
    const socket = io(WS_URL, { transports: ["websocket"] });
    socket.on("match-event", setEvent);

    return () => {
      socket.disconnect();
    };
  }, []);

  if (!event) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-accent/20 bg-white px-4 py-3 text-sm text-ink shadow-soft">
      <span className="font-semibold text-accent">Live update:</span> {event.title}
    </div>
  );
}
