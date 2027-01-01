import { playerKana } from "@/data/player-kana";
import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { legends } from "@/data/legends";
import { getPlayers } from "@/data/players";
import { Lineup } from "./lineup";

export const metadata = pageMeta("/lineup", "マイベストイレブン",
  "チェルシーの選手で理想の11人を編成。歴代選手の編成例、ブラウザ保存、PNG出力に対応。");

const roles = { goalkeeper: "GK", defender: "DF", midfielder: "MF", forward: "FW" };

export default async function LineupPage() {
  const players = await getPlayers();
  const pool = [
    ...players.map(p => ({
      id: p.slug, name: p.name, group: p.statusLabel, role: roles[p.positionGroup],
      kana: playerKana[p.slug] ?? "", squadNumber: p.squadNumber,
    })),
    ...legends.map(([name, kana, role, , , source]) => ({
      id: "legend:" + source, name, role, kana, squadNumber: null, group: "歴代選手",
    })),
  ];
  return (
    <Directory title="マイベストイレブン">
      <Lineup pool={pool} />
    </Directory>
  );
}
