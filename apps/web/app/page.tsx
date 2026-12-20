import type { Article } from "@/lib/api";
import Home from "./home";

export const dynamic = "force-dynamic";

async function getArticles(): Promise<Article[] | null> {
  const base = process.env.API_URL;
  if (!base) return null;

  try {
    const response = await fetch(new URL("api/articles", base), {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const articles = await response.json();
    return Array.isArray(articles) ? articles : null;
  } catch {
    // Let the browser retry through the public route if the binding is unavailable.
    return null;
  }
}

export default async function Page() {
  return <Home initialArticles={await getArticles()} />;
}
