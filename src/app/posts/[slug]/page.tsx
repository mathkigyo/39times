import { getPostBySlug, getAllPosts } from '@/lib/posts';
import { getWeeklyPopularSlugs } from '@/lib/popular';
import { getAuthorBySlug } from '@/lib/authors';
import { notFound } from 'next/navigation';
import { getTagNameBySlug } from '@/lib/tags';
import { Metadata } from 'next';
import MdxContent from '@/components/MdxContent';
import Link from 'next/link';
import { bundleMDX } from 'mdx-bundler';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      ...(post.image && { images: [{ url: post.image }] }),
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const allPosts = getAllPosts();

  // ✅ 同じ作者の記事
  const sameAuthorPosts = post.author
    ? allPosts.filter((p) => p.author === post.author && p.slug !== post.slug)
    : [];

 // ✅ 関連記事（同じタグを1つでも共有している記事）
const relatedPosts =
  (post.tags?.length ?? 0) > 0
    ? allPosts.filter(
        (p) =>
          p.slug !== post.slug &&
          (p.tags ?? []).some((tag) => (post.tags ?? []).includes(tag))
      )
    : [];


  const defaultImages: { [key: string]: string } = {
    blog: '/images/blog.jpg',
    'book-reviews': '/images/book-reviews.jpg',
    'exam-results': '/images/exam-results.jpg',
    'study-log': '/images/study-log.jpg',
  };

  const categoryKey = post.category as string | undefined;
  let imageUrl = post.image || (categoryKey && defaultImages[categoryKey]) || defaultImages['blog'];

  const mdxResult = await bundleMDX({ source: post.content });
  const bundledCode = mdxResult.code;

  const author = post.author ? getAuthorBySlug(post.author) : null;
  const popular = await getWeeklyPopularSlugs();
  const views = popular.find((p) => p.slug === post.slug)?.views ?? 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 記事画像 */}
      {imageUrl && (
        <div className="mb-6">
          <img
            src={imageUrl}
            alt={post.title}
            className="rounded-lg shadow-md w-full object-cover"
            style={{ maxHeight: '220px', height: 'auto', objectFit: 'cover' }}
          />
        </div>
      )}

      <article>
        {/* タイトル */}
        <h1 className="text-3xl font-bold mb-4 leading-tight">{post.title}</h1>

        {/* 著者・日付・views */}
        {author && (
          <div className="flex flex-wrap items-center justify-start text-sm text-gray-600 mb-6 gap-2">
            <Link
              href={`/authors/${author.slug}`}
              className="flex items-center hover:text-blue-600 transition-colors hover:underline"
            >
              <span className="mr-1">👤</span>
              <span>{author.name}</span>
            </Link>
            <span className="text-gray-400">•</span>
            <time dateTime={post.date}>{post.date}</time>
            <span className="text-gray-400">•</span>
            <span>{views.toLocaleString()} views</span>
          </div>
        )}

        {/* タグ一覧 */}
        <div className="flex flex-wrap justify-start gap-2 mb-10">
          {post.tags?.map((tagSlug) => (
            <Link
              key={tagSlug}
              href={`/tags/${tagSlug}`}
              className="text-xs font-medium bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full hover:bg-indigo-200 transition-colors"
            >
              #{getTagNameBySlug(tagSlug)}
            </Link>
          ))}
        </div>

        {/* 本文 */}
        <div className="prose lg:prose-lg max-w-none mb-12">
          <MdxContent code={bundledCode} />
        </div>

        {/* --- 同じ作者の記事 --- */}
        {sameAuthorPosts.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-3">同じ作者の記事</h2>
            <ul className="list-disc list-inside space-y-1 text-base">
              {sameAuthorPosts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/posts/${p.slug}`}
                    className="text-blue-600 hover:underline"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* --- 関連記事 --- */}
        {relatedPosts.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-3">関連記事</h2>
            <ul className="list-disc list-inside space-y-1 text-base">
              {relatedPosts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/posts/${p.slug}`}
                    className="text-blue-600 hover:underline"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}
