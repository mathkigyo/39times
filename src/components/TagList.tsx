'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
// ✅ groupTagsByCategoryとTagをインポート
import { groupTagsByCategory } from '@/lib/tags';
import type { Tag } from '@/types';

// ✅ propsの型を修正: string[] ではなく Tag[] を受け取る
type Props = {
  tags: Tag[];
};

export default function TagList({ tags }: Props) {
  const [query, setQuery] = useState('');

  // ✅ 検索対象をタグのnameに修正
  const filteredTags = useMemo(() => {
    return tags.filter((tag) =>
      tag.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [tags, query]);

  // ✅ フィルター後のタグ（オブジェクトの配列）をカテゴリごとに分ける
  const groupedTags = useMemo(() => {
    return groupTagsByCategory(filteredTags.map(tag => tag.name));
  }, [filteredTags]);

  return (
    <div>
      <input
        type="text"
        placeholder="タグ名で検索"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-6 p-2 border rounded w-full"
      />

      {filteredTags.length === 0 ? (
        <p className="text-gray-500">該当するタグは見つかりませんでした。</p>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedTags).map(([category, tags]) => (
            <section key={category}>
              <h2 className="text-lg font-semibold mb-2">{category}</h2>
              <div className="flex flex-wrap gap-2">
                {/* ✅ スラッグでリンクを生成、日本語名で表示 */}
                {tags.map((tag) => {
                  const tagObject = filteredTags.find(t => t.name === tag);
                  return (
                    <Link
                      key={tagObject?.slug || tag}
                      href={`/tags/${tagObject?.slug || encodeURIComponent(tag)}`}
                      className="text-sm bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                    >
                      #{tag}
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}