// src/components/MdxContent.tsx

"use client"; // 👈 これを追加してクライアントコンポーネントにします

import { getMDXComponent } from "mdx-bundler/client";
import { useMemo } from "react";

type Props = {
  code: string; // bundleMDX で生成した "code" を渡す
};

// MDX 内のタグをカスタマイズするコンポーネント群
const components = {
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img {...props} className="my-4 rounded-lg shadow-md" />
  ),
};

export default function MdxContent({ code }: Props) {
  
  //デバッグ用ログ（型と中身を確認）
  console.log("MdxContent received code typeof:", typeof code);
  console.log("MdxContent received code preview", String(code).slice(0, 200));
  
  
  // code が変わったときだけ再計算
  // useMemo はクライアントコンポーネントでのみ動作します
  const Component = useMemo(() => getMDXComponent(code), [code]);

  // components を渡してレンダリング
  return <Component components={components} />;
}