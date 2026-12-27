import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { getNumberRecords } from "@/data/numbers";
import { NumberList } from "./number-list";

export const metadata = pageMeta("/numbers", "歴代背番号",
  "チェルシーの歴代背番号を選手名・背番号・資料の種類から検索して公式出典を確認できます。");

export default async function Numbers() {
  const records = await getNumberRecords();
  return (
    <Directory title="歴代背番号">
      <p className="leading-7 text-slate-300">男子チームの名簿、登録済みの背番号履歴、クラブ公式記事から確認できた記録を掲載しています。全期間を網羅した一覧ではありません。</p>
      <NumberList records={records} />
    </Directory>
  );
}
