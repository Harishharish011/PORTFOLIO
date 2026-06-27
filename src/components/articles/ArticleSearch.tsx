import { useMemo, useState } from 'react';

import type { Article } from '../../types/article.js';

export function ArticleSearch({
  articles,
  onResults,
}: {
  articles: Article[];
  onResults: (results: Article[]) => void;
}) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;

    return articles.filter((a) => {
      const haystack = [
        a.title,
        a.category,
        a.shortSummary,
        a.publishedDate,
        a.readingTime,
        ...a.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [articles, query]);

  // Keep it simple: local placeholder search.
  // Reusable architecture: parent receives results.
  return (
    <div className="bbArticleSearchWrap" aria-label="Article search">
      <input
        className="bbArticleSearchInput"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search articles (title, category, tags)"
      />

      {/* Trigger parent via an effect-free approach (render-time update) */}
      <span style={{ display: 'none' }}>{(onResults(results), 0)}</span>
    </div>
  );
}

