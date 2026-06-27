import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';

import { MotionWrapper } from '../components/animations/MotionWrapper.js';
import { Container } from '../components/ui/Container.js';
import { SectionTitle } from '../components/ui/SectionTitle.js';
import { articles } from '../data/articles.js';


import './article-details.css';

export function ArticleDetailsPage() {
  const { slug } = useParams();

  const article = useMemo(() => {
    if (!slug) return undefined;
    return articles.find((a) => a.slug === slug);
  }, [slug]);

  if (!article) {
    return (
      <main className="bbArticleDetailsRoot">
        <section className="bbArticleDetailsSection">
          <Container>
            <MotionWrapper className="bbArticleDetailsFallback">
              <h2 className="bbArticleDetailsFallbackTitle">Article not found</h2>
              <p className="bbArticleDetailsFallbackText">
                The requested write-up could not be loaded.
              </p>
              <div className="bbArticleDetailsFallbackActions">
                <Link to="/articles" className="bbArticleBackLink">
                  Back to Articles
                </Link>
              </div>
            </MotionWrapper>
          </Container>
        </section>
      </main>
    );
  }

  return (
    <main className="bbArticleDetailsRoot">
      <section className="bbArticleDetailsSection">
        <div className="bbArticleDetailsBgWord" aria-hidden="true">
          ARTICLES
        </div>

        <Container>
          <div className="bbArticleDetailsHero glass-panel">
            <div className="bbArticleDetailsHeroAccent" aria-hidden="true" />

            <div className="bbArticleDetailsHeroContent">
              <div className="bbArticleDetailsHeroMeta">
                <span className="bbArticleDetailsCategory">{article.category}</span>
                <span className="bbArticleDetailsMetaDot" aria-hidden="true" />
                <span className="bbArticleDetailsMetaText">{article.readingTime}</span>
              </div>

              <h1 className="bbArticleDetailsTitle">{article.title}</h1>
              <p className="bbArticleDetailsSubtitle">{article.shortSummary}</p>

              <div className="bbArticleDetailsAuthorRow">
                <div className="bbArticleDetailsAuthorAvatar" aria-hidden="true" />
                <div className="bbArticleDetailsAuthorMeta">
                  <div className="bbArticleDetailsAuthorName">{article.author.name}</div>
                  <div className="bbArticleDetailsAuthorRole">{article.author.role}</div>
                </div>
                <div className="bbArticleDetailsPublished">{article.publishedDate}</div>
              </div>
            </div>
          </div>

          <div className="bbArticleDetailsLayout">
            <MotionWrapper className="bbArticleDetailsContentBlock">
              <div className="bbArticleDetailsTocPlaceholder">
                <SectionTitle>Table of Contents</SectionTitle>
                <div className="bbArticleTocItems">
                  <div className="bbArticleTocItem">Section placeholder</div>
                  <div className="bbArticleTocItem">Section placeholder</div>
                  <div className="bbArticleTocItem">Section placeholder</div>
                </div>
              </div>

              <SectionTitle>Main Content</SectionTitle>
              <div className="bbArticlePlaceholderContent">
                {article.content.blocks.map((blk, idx) => (
                  <div key={idx} className="bbArticlePlaceholderBlock">
                    {blk.type === 'heading' ? (
                      <h3 className="bbArticlePlaceholderHeading">{blk.text}</h3>
                    ) : (
                      <p className="bbArticlePlaceholderParagraph">{blk.text}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="bbArticleCodeBlockPlaceholder">
                <SectionTitle>Code Block Area</SectionTitle>
                <div className="bbArticleCodePlaceholder">
                  <div className="bbArticleCodePlaceholderHeader">
                    <span>{article.content.codeBlocks[0]?.language ?? 'ts'}</span>
                    <span className="bbArticleCodeDots" aria-hidden="true">
                      •••
                    </span>
                  </div>
                  <pre className="bbArticleCodePre" aria-hidden="true">
                    {article.content.codeBlocks[0]?.code ?? ''}
                  </pre>
                </div>
              </div>

              <div className="bbArticleRelated">
                <SectionTitle>Related Articles</SectionTitle>
                <div className="bbArticleRelatedPlaceholders">
                  <div className="bbArticleRelatedItem">Related write-up</div>
                  <div className="bbArticleRelatedItem">Related write-up</div>
                  <div className="bbArticleRelatedItem">Related write-up</div>
                </div>
              </div>

              <div className="bbArticleDetailsTags">
                <SectionTitle>Tags</SectionTitle>
                <div className="bbArticleTagsRow">
                  {article.tags.map((t) => (
                    <span key={t} className="bbArticleTag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </MotionWrapper>

            <aside className="bbArticleDetailsSidebar">
              <MotionWrapper className="bbArticleDetailsSidebarBlock">
                <SectionTitle>Actions</SectionTitle>
                <div className="bbArticleActionsPlaceholders">
                  <div className="bbArticleActionPlaceholder">Like (placeholder)</div>
                  <div className="bbArticleActionPlaceholder">Comment (placeholder)</div>
                  <div className="bbArticleActionPlaceholder">Share (placeholder)</div>
                  <div className="bbArticleActionPlaceholder">Save (placeholder)</div>
                </div>
              </MotionWrapper>
            </aside>
          </div>

          <div className="bbArticleDetailsBottomActions">
            <Link to="/articles" className="bbArticleBackLink">
              Back to Articles
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}

