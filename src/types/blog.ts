export type Blog = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  coverImage: string;
  publishedDate: string; // ISO-ish string for placeholder
  readTime: string;

  author: {
    name: string;
    role: string;
    avatarImage: string;
  };

  tags: string[];

  /** Placeholder content only (no Markdown/db). */
  content: {
    blocks: Array<{
      type: 'paragraph' | 'heading';
      text: string;
    }>;
  };
};

