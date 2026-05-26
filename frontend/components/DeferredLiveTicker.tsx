"use client";

import dynamic from "next/dynamic";

const LiveTicker = dynamic(() => import("./LiveTicker").then((module) => module.LiveTicker), {
  ssr: false,
  loading: () => (
    <div className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink/50 shadow-soft">
      Live updates loading...
    </div>
  )
});

export function DeferredLiveTicker() {
  return <LiveTicker />;
}

