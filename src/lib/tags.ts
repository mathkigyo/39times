// src/lib/tags.ts

//import type { Author } from '@/types';

// タグとカテゴリが1対1で対応する形式
export const tags = [
  { name: '国立', slug: 'kokuritsu', category: '大学区分'},
  { name: '私立', slug: 'shiritsu', category: '大学区分'},
  { name: '早慶', slug: 'sokei', category: '大学区分'},
  { name: '医学部', slug: 'igakubu', category: '大学区分'},
  { name: '名古屋大学', slug: 'nagoya-daigaku', category: '大学区分'},
  { name: '立教大学', slug: 'rikkyo-daigaku', category: '大学区分'},
  { name: '音大', slug: 'ondai', category: '大学区分'},
  { name: '現役', slug: 'geneki', category: '受験区分'},
  { name: '浪人', slug: 'ronin', category: '受験区分' },
  { name: '自己推薦', slug: 'jiko-suisen', category: '受験区分' },
  { name: '指定校', slug: 'shiteiko', category: '受験区分' },
  { name: '現役合格', slug: 'geneki-goukaku', category: '受験区分'},
  { name: '総合型選抜', slug: 'sogogata-senbatsu', category: '受験区分'},
  { name: '理系', slug: 'rikei', category: '受験区分'},
  { name: '文系', slug: 'bunkei', category: '受験区分'},
  { name: '指定校推薦', slug: 'shiteiko-suisen', category: '受験区分'},
  { name: '英語', slug: 'eigo', category: '科目' },
  { name: '数学', slug: 'sugaku', category: '科目' },
  { name: '国語', slug: 'kokugo', category: '科目' },
  { name: '物理', slug: 'butsuri', category: '科目' },
  { name: '化学', slug: 'kagaku', category: '科目' },
  { name: '生物', slug: 'seibutsu', category: '科目' },
  { name: '地学', slug: 'chigaku', category: '科目' },
  { name: '物理基礎', slug: 'butsuri-kiso', category: '科目' },
  { name: '化学基礎', slug: 'kagaku-kiso', category: '科目' },
  { name: '生物基礎', slug: 'seibutsu-kiso', category: '科目' },
  { name: '地学基礎', slug: 'chigaku-kiso', category: '科目' },
  { name: '日本史', slug: 'nihonshi', category: '科目' },
  { name: '世界史', slug: 'sekai-shi', category: '科目' },
  { name: '歴史総合', slug: 'rekishi-sogo', category: '科目' },
  { name: '地理総合', slug: 'chiri-sogo', category: '科目' },
  { name: '地理', slug: 'chiri', category: '科目' },
  { name: '政治経済', slug: 'seiji-keizai', category: '科目' },
  { name: '公民・公共', slug: 'komin-kokyo', category: '科目' },
  { name: '倫理', slug: 'rinri', category: '科目' },
  { name: '情報', slug: 'joho', category: '科目' },
  { name: '小論文', slug: 'shoronbun', category:'科目' },
  { name: '音楽', slug: 'ongaku', category: '科目' },
  { name: '美術', slug: 'bijutsu', category: '科目' },
  { name: 'A判定からの不合格', slug: 'a-hantei-fugo', category: 'リアル'},
  { name: '塾', slug: 'juku', category: 'その他'},
  { name: '予備校', slug: 'yobiko', category: 'その他'},
  { name: '勉強法', slug: 'benkyoho', category: 'その他'},
  { name: 'メンタル', slug: 'mentaru', category: 'その他'},
  { name: '挫折', slug: 'zasetsu', category: 'その他'},
  { name: 'ポモドーロ法', slug: 'pomodoro', category: 'その他'},
  { name: '失敗談', slug: 'shippai-dan', category: 'その他'},
  { name: '部活', slug: 'bukatsu', category: 'その他'},
  { name: '映像授業', slug: 'eizo-jugyo', category: 'その他'},
];

// タグのカテゴリを取得（なければ 'その他'）
export function getCategory(tagName: string): string {
  const tag = tags.find((t) => t.name === tagName);
  return tag?.category || 'その他';
}

// 複数タグをカテゴリごとにまとめる（UI表示用）
// 並び順は tags 配列に従う
export function groupTagsByCategory(tagList: string[]) {
  const grouped: Record<string, string[]> = {};

  for (const tag of tags) {
    if (!tagList.includes(tag.name)) continue;
    const category = tag.category;
    if (!grouped[category]) grouped[category] = [];
    grouped[category].push(tag.name);
  }

  return grouped;
}

// ✅ スラッグから日本語名を取得する関数を追加
export function getTagNameBySlug(slug: string): string {
  const tag = tags.find((t) => t.slug === slug);
  return tag?.name || slug; // 見つからない場合はスラッグをそのまま返す
}