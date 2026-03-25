export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
  category: string;
}

export type Category = 'All' | 'Markets' | 'Crypto' | 'Economy' | 'Tech' | 'Personal Finance';

export const CATEGORIES: Category[] = ['All', 'Markets', 'Crypto', 'Economy', 'Tech', 'Personal Finance'];
