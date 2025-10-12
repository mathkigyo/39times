// ✅ getAllPostsの代わりに tags をインポート
import { tags } from '@/lib/tags';
import TagList from '@/components/TagList';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'タグ一覧 - 39times',
  description: '記事に付与されたすべてのタグを一覧で確認できます。',
};

export default function TagIndexPage() {
  // ✅ 修正: postsからではなく、tags.tsから直接タグ情報を取得
  const allTags = tags;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">タグ一覧</h1>
      <TagList tags={allTags} />
    </main>
  );
}