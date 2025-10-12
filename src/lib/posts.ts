// src/lib/posts.ts

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { Post } from '@/types';
import { cache } from 'react';

const postsDir = path.join(process.cwd(), 'src/content');

const getPosts = cache(() => {
  const filenames = fs.readdirSync(postsDir);
  const posts = filenames.map((filename) => {
    const fullPath = path.join(postsDir, filename);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // カテゴリに応じた画像パスを設定
    let imageUrl = '/images/blog.jpg'; // ✅ デフォルト画像のパスを修正
    if (data.category) {
      switch (data.category) {
        case 'study-log':
          imageUrl = '/images/study-log.jpg'; // ✅ パスを修正
          break;
        case 'exam-results':
          imageUrl = '/images/exam-results.jpg'; // ✅ パスを修正
          break;
        case 'book-reviews':
          imageUrl = '/images/book-reviews.jpg'; // ✅ パスを修正
          break;
        
      }
    }

    return {
      slug: filename.replace(/\.md$/, ''),
      title: data.title,
      date: data.date,
      tags: data.tags || [],
      author: data.author,
      category: data.category || '',
      content: content,
      excerpt: data.excerpt || '',
      pv: data.pv || 0,
      image: imageUrl,
    };
  });

  return posts.sort((a, b) => b.date.localeCompare(a.date));
});

export function getAllPosts(): Post[] {
  return getPosts();
}

export function getPostBySlug(slug: string): Post | undefined {
  const allPosts = getPosts();
  return allPosts.find((post) => post.slug === slug);
}

export const __dummy = true;