// src/types.ts

export type Tag = {
  slug: string;
  name: string;
};

export type Author = {
  slug: string;
  name: string;
  bio?: string;
  field?: string;
  hensachi?: number;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  tags?: string[];
  author?: string;
  category?: string;
  content: string;
  excerpt?: string;
  pv?: number;
  image?: string;
};