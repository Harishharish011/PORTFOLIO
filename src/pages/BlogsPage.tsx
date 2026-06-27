import { MotionWrapper } from '../components/animations/MotionWrapper.js';
import { Container } from '../components/ui/Container.js';
import type { Blog } from '../types/blog.js';
import { blogs } from '../data/blogs.js';

import { BlogCard } from '../components/blog/BlogCard.js';

import './blogs-page.css';

export function BlogsPage() {
  const featuredBlogs = blogs;

  return (
    <main className="bbBlogsRoot">
      <section className="bbBlogs" aria-label="Blog list">
        <Container>
          <div className="bbBlogsInner">
            <div className="bbBlogsBgText" aria-hidden="true">
              BLOGS
            </div>

            <MotionWrapper
              className="bbBlogsHeader"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="bbBlogsEyebrow">LATEST ARTICLES</div>
              <h2 className="bbBlogsHeading">Notes on UI, motion &amp; product engineering</h2>
              <p className="bbBlogsSupporting">
                A curated set of short-form writing designed to match the Galaxy / Glass identity.
              </p>
            </MotionWrapper>

            <div className="bbBlogsList">
              {featuredBlogs.map((blog: Blog, idx: number) => (
                <BlogCard key={blog.slug} blog={blog} index={idx} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

