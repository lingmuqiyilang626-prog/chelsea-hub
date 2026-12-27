import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Directory } from "@/components/directory";
import { LegendList } from "./legend-list";

export const metadata = pageMeta("/legends", "歴代選手図鑑",
  "チェルシーで活躍した名選手の出場数や功績をポジションと名前で検索できます。");

export default function LegendsPage() {
  return (
    <Directory title="歴代選手図鑑">
      <Link className="text-blue-300 underline" href="/club">クラブの歩みを見る →</Link>
      <LegendList />
    </Directory>
  );
}
