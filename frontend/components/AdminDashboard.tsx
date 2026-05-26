"use client";

import { useEffect, useState, useTransition } from "react";
import type { AdminOverview } from "../lib/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api";

export function AdminDashboard({ initialData }: { initialData: AdminOverview }) {
  const [data, setData] = useState(initialData);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  async function toggleAutoPublish() {
    startTransition(async () => {
      const response = await fetch(`${API_BASE_URL}/admin/settings/auto-publish`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ autoPublishEnabled: !data.autoPublishEnabled })
      });

      const next = await response.json();
      setData((current) => ({ ...current, autoPublishEnabled: next.autoPublishEnabled }));
    });
  }

  async function togglePublish(articleId: string, currentStatus: string) {
    startTransition(async () => {
      const response = await fetch(`${API_BASE_URL}/admin/articles/${articleId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: currentStatus === "published" ? "draft" : "published" })
      });

      const updated = await response.json();
      setData((current) => ({
        ...current,
        recentArticles: current.recentArticles.map((item) => (item._id === articleId ? updated : item))
      }));
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-[28px] bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Publishing</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink">Autonomous controls</h2>
          </div>
          <button
            onClick={toggleAutoPublish}
            disabled={isPending}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {data.autoPublishEnabled ? "Auto publish ON" : "Auto publish OFF"}
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {data.recentArticles.map((article) => (
            <div key={article._id} className="rounded-2xl border border-ink/10 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-ink">{article.title}</h3>
                  <p className="mt-2 text-sm text-ink/65">{article.excerpt}</p>
                </div>
                <button
                  onClick={() => togglePublish(article._id, article.status)}
                  className="rounded-full border border-ink/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink"
                >
                  {article.status === "published" ? "Unpublish" : "Publish"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] bg-white p-6 shadow-soft">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Analytics</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink">Most viewed teams</h2>
        <div className="mt-6 space-y-3">
          {data.topTeams.map((team) => (
            <div key={team._id} className="flex items-center justify-between rounded-2xl bg-sand px-4 py-3">
              <span className="font-semibold text-ink">{team._id}</span>
              <span className="text-sm text-ink/65">
                {team.views} views · {team.articles} articles
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
