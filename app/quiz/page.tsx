import { pageMeta } from "@/lib/seo";
import { Directory } from "@/components/directory";
import { Quiz } from "./quiz";

export const metadata = pageMeta("/quiz", "チェルシークイズ",
  "チェルシーの歴史、選手、タイトルをテーマにした三択クイズ全10問。解説と再挑戦機能付き。");

export default function QuizPage() {
  return <Directory title="チェルシークイズ"><Quiz /></Directory>;
}
