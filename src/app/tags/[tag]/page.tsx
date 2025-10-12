// src/app/tags/[tag]/page.tsx

import { Post } from '@/types';
import { getAllPosts } from '@/lib/posts';
import { getWeeklyPopularSlugs, PopularSlug } from '@/lib/popular';
// ✅ tags と getTagNameBySlug をインポート
import { tags, getTagNameBySlug } from '@/lib/tags';
import Link from 'next/link';
// ✅ Metadata をインポート
import type { Metadata } from 'next';

type TagPageProps = {
  params: { tag: string };
};

// ✅ Metadata を動的に生成
export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const tagName = getTagNameBySlug(params.tag);
  return {
    title: `${tagName}の記事一覧 - 39times`,
    description: `${tagName}に関するすべての記事を一覧で確認できます。`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  // ✅ スラッグから日本語名を取得
  const tagName = getTagNameBySlug(params.tag);

  // 全記事と週間人気スラッグを取得
  const posts: Post[] = getAllPosts();
  const popular: PopularSlug[] = await getWeeklyPopularSlugs();

  // このタグを持つ記事だけ抽出
  // ✅ スラッグでフィルタリングするように変更
  const filtered = posts.filter((post) => post.tags?.includes(params.tag));

  // 各記事に views をマージ
  const taggedWithViews: (Post & { views: number })[] = filtered.map((post) => {
    const pv = popular.find((p) => p.slug === post.slug);
    return {
      ...post,
      views: pv?.views ?? 0,    // ← ここを count ではなく views に
    };
  });

  // views 順でソート
  const sortedPosts = taggedWithViews.sort((a, b) => b.views - a.views);

  return (
    <main className="p-8">
      {/* ✅ タイトルを日本語名に変更 */}
      <h1 className="text-2xl font-bold mb-4">#{tagName}</h1>

      {sortedPosts.length === 0 ? (
        <p className="text-gray-500">このタグの記事は見つかりませんでした。</p>
      ) : (
        <ul className="space-y-4">
          {sortedPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/posts/${post.slug}`}>
                <div className="text-lg font-semibold text-blue-600 hover:underline">
                  {post.title}
                </div>
              </Link>
              <div className="text-sm text-gray-500">
                {post.date} ・ {post.views} views
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

// 静的生成する全タグ一覧
export async function generateStaticParams(): Promise<{ tag: string }[]> {
  // ✅ スラッグを渡すように修正
  return tags.map((tag) => ({
    tag: tag.slug,
  }));
}