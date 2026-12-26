import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface FaqItem {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** On-page H1, when it differs from the title. */
  h1?: string;
  description: string;
  date: string;
  dateModified?: string;
  readTime: string;
  faq?: FaqItem[];
}

export interface BlogPostWithContent extends BlogPost {
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'content/blog');

export function getBlogPosts(locale: string): BlogPost[] {
  const dir = path.join(BLOG_DIR, locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter(f => f.endsWith('.mdx'));

  return files
    .map(filename => {
      const slug = filename.replace('.mdx', '');
      const raw = fs.readFileSync(path.join(dir, filename), 'utf-8');
      const { data } = matter(raw);
      return {
        slug,
        title: data.title as string,
        h1: data.h1 as string | undefined,
        description: data.description as string,
        date: data.date as string,
        dateModified: data.dateModified as string | undefined,
        readTime: (data.readTime as string) ?? '5 min',
        faq: data.faq as FaqItem[] | undefined,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPost(locale: string, slug: string): BlogPostWithContent | null {
  const filePath = path.join(BLOG_DIR, locale, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title as string,
    h1: data.h1 as string | undefined,
    description: data.description as string,
    date: data.date as string,
    dateModified: data.dateModified as string | undefined,
    readTime: (data.readTime as string) ?? '5 min',
    faq: data.faq as FaqItem[] | undefined,
    content,
  };
}
