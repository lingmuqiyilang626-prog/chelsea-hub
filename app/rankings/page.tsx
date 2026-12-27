import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { Rankings } from "./rankings";

export const metadata = pageMeta("/rankings", "歴代得点・出場数ランキング",
  "チェルシー男子チームの公式戦通算得点と出場数の歴代トップ10をグラフで比較。");

export default function Page() {
  return (
    <Directory title="歴代ランキング">
      <p className="mb-6 text-slate-300">チェルシー男子チームの公式戦通算記録。クラブ公式記事に掲載された上位10名です。</p>
      <Rankings />
    </Directory>
  );
}
