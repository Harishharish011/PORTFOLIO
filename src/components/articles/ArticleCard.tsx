import { useNavigate } from 'react-router-dom';

import { MotionWrapper } from '../animations/MotionWrapper.js';
import type { Article } from '../../types/article.js';
import { Button } from '../ui/Button.js';

import './articles.css';

export function ArticleCard({
  article,
  index,
}: {
  article: Article;
  index: number;
}) {
  const navigate = useNavigate();

  return (
    <MotionWrapper
      className={`bbArticleCard ${
        index % 2 === 0 ? 'bbArticleCard--mediaLeft' : 'bbArticleCard--mediaRight'
      }`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.04 * (index % 3),
      }}
    >
      <div className="bbArticleMedia glass-panel" aria-hidden="true">
        <div className="bbArticleMediaAccent" />
        <img className="bbArticleThumb" src={article.coverImage} alt="" loading="lazy" />
      </div>

      <div className="bbArticleBody">
        <div className="bbArticleCategory">{article.category}</div>
        <h3 className="bbArticleTitle">{article.title}</h3>
        <p className="bbArticleDesc">{article.shortSummary}</p>

        <div className="bbArticleMeta" aria-label="Article metadata">
          <span className="bbArticleMetaItem">{article.publishedDate}</span>
          <span className="bbArticleMetaDot" aria-hidden="true" />
          <span className="bbArticleMetaItem">{article.readingTime}</span>
        </div>

        <div className="bbArticleActionsRow">
          <Button
            variant="primary"
            className="bbArticleBtn"
            onClick={() => navigate(`/articles/${article.slug}`)}
          >
            Read Article
          </Button>
          <Button variant="secondary" className="bbArticleBtn" disabled>
            Bookmark
          </Button>
        </div>
      </div>
    </MotionWrapper>
  );
}

