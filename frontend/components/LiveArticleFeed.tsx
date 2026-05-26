"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import type { Article } from "../lib/types";
import { ArticleCard } from "./ArticleCard";

const WS_URL = process.env.NEXT_PUBLIC_WS_URL ?? "http://localhost:8080";

export function LiveArticleFeed({ initialArticles }: { initialArticles: Article[] }) {
  const [articles, setArticles] = useState(initialArticles);

  useEffect(() => {
    setArticles(initialArticles);
  }, [initialArticles]);

  useEffect(() => {
    const socket = io(WS_URL, { transports: ["websocket"] });

    socket.on("article-published", (article: Article) => {
      setArticles((current) => {
        if (current.some((item) => item._id === article._id)) {
          return current;
        }

        return [article, ...current].slice(0, 12);
      });
    });

    socket.on("article-updated", (article: Article) => {
      setArticles((current) => current.map((item) => (item._id === article._id ? { ...item, ...article } : item)));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article._id} article={article} />
      ))}
    </div>
  );
}
