import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { Comparison } from "@/components/comparison";
import { getPlayers } from "@/data/players";

export const metadata = pageMeta("/compare", "選手比較",
  "チェルシーの選手2名を選び、背番号・身長・年齢差・加入日などを比較できます。");

export default async function ComparePage() {
  const players = await getPlayers();
  return (
    <Directory title="選手比較">
      <Comparison players={players} />
    </Directory>
  );
}
