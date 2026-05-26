import type { AdminOverview, Article, LiveMatch } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api";

type FetchOptions = RequestInit & {
  revalidate?: number;
};

async function fetchJson<T>(path: string, init?: FetchOptions): Promise<T> {
  const { revalidate = 30, ...requestInit } = init ?? {};
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...requestInit,
    cache: requestInit.cache ?? "force-cache",
    next: { revalidate }
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export function getLiveMatch() {
  return fetchJson<LiveMatch | null>("/live-match", { revalidate: 10 });
}

export function getLatestArticles(team?: string) {
  const search = team ? `?team=${team}` : "";
  return fetchJson<Article[]>(`/articles${search}`, { revalidate: 45 });
}

export function getArticle(slug: string) {
  return fetchJson<Article>(`/articles/${slug}`, { revalidate: 120 });
}

export function getTeamArticles(team: string) {
  return fetchJson<Article[]>(`/teams/${team}/articles`, { revalidate: 90 });
}

export function getAdminOverview() {
  return fetchJson<AdminOverview>("/admin/overview", { cache: "no-store" });
}
