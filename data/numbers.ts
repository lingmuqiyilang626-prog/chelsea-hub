import { formatPeriod } from "@/components/squad-number-history";
import { getPlayers } from "./players";
import type { RecordRow } from "@/app/numbers/number-list";

export async function getNumberRecords() {
  const players = await getPlayers();
  const records: RecordRow[] = [];
  for (const player of players) {
    const { name, slug, squadNumber, rosterDate, rosterSource } = player;
    if (squadNumber !== null) {
      records.push({ name, slug, number: squadNumber, label: "名簿", period: rosterDate + " 確認", source: rosterSource });
    }
    for (const entry of player.squadNumberHistory) {
      if (entry.isCurrent && entry.squadNumber === squadNumber) continue;
      records.push({
        name, slug, number: entry.squadNumber, source: entry.source.url, label: "履歴",
        period: entry.validTo ? formatPeriod(entry) : entry.validFrom + " から（終了日未登録）",
      });
    }
  }
  const source = "https://www.chelseafc.com/en/news/article/chelsea-top-10s-in-the-premier-league";
  records.push(
    { name: "Juan Mata", number: 10, label: "公式記事", period: "2011年加入時", source },
    { name: "Eden Hazard", number: 17, label: "公式記事", period: "2014/15シーズンの変更前", source },
    { name: "Eden Hazard", number: 10, label: "公式記事", period: "2014/15シーズンに変更", source },
  );
  records.sort((a, b) => a.number - b.number);
  return records;
}
