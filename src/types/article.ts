export type Article = {
  slug: string;
  title: string;
  category: string;
  shortSummary: string;
  readingTime: string;
  publishedDate: string;
  coverImage: string;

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

    /** Placeholder code blocks area */
    codeBlocks: Array<{
      language: string;
      code: string;
    }>;
  };
};

