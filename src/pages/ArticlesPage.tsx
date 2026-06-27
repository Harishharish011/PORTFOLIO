import { useMemo, useState } from 'react';

import { MotionWrapper } from '../components/animations/MotionWrapper.js';
import { Container } from '../components/ui/Container.js';
import type { Article } from '../types/article.js';
import { articles } from '../data/articles.js';

import { ArticleCard } from '../components/articles/ArticleCard.js';
import { ArticleSearch } from '../components/articles/ArticleSearch.js';

import './articles-page.css';

export function ArticlesPage() {
  const [filtered, setFiltered] = useState<Article[]>(articles);

  const list = useMemo(() => filtered, [filtered]);

  return (
    <main className="bbArticlesRoot">
      <section className="bbArticles" aria-label="Articles list">
        <Container>
          <div className="bbArticlesInner">
            <div className="bbArticlesBgText" aria-hidden="true">
              ARTICLES
            </div>

            <MotionWrapper
              className="bbArticlesHeader"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="bbArticlesEyebrow">TECH WRITINGS</div>
              <h2 className="bbArticlesHeading">Notes, tutorials &amp; engineering patterns</h2>
              <p className="bbArticlesSupporting">
                Placeholder articles built to match the portfolio’s Galaxy / Glass identity.
              </p>
            </MotionWrapper>

            <div className="bbArticlesSearchRow">
              <ArticleSearch articles={articles} onResults={setFiltered} />
            </div>

            <div className="bbArticlesList">
              {list.map((article, idx) => (
                <ArticleCard key={article.slug} article={article} index={idx} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

