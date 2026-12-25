# Codex Cloud 引き継ぎ

## 基点と進捗
- 準備基点: origin/main `6639685`。ローカル旧ブランチ `7ea1c0c` はmainへ取り込み済み。fetch後に比較し、追跡ファイルの未commit変更なし。
- v0.6: 役割履歴の整合性保護。v0.7: 出典付き移籍履歴、42選手63イベントのデータSQL。
- v0.8: 日付付きロスター、所属状況・背番号・移籍先の検索、ローン先・退団先表示、20プロフィール追加。
- 未追跡の個人PDFは引き継ぎ対象外。元のローカルに保持。

## 設計方針
- Next.js App Router / React / TypeScript / Tailwind。Supabaseはserver-onlyのクライアント経由で公開読み取り。
- データは出典と確認日を保持。ロスターの時点情報と個別履歴を区別する。
- DB定義はsupabase/migrations、新しい変更は新規migration。既存migrationの書換え禁止。
- scripts/dataのデータ投入はmigrationと別。適用台帳・トランザクションの方針はscripts/data/README.md参照。
- コード変更前にAGENTS.mdとインストール済みNext.jsのnode_modules/next/dist/docsを読む。

## Cloudでの再開
1. GitHubのchelsea-hubを選び、codex/cloud-handoff（取り込み後はmain）を作業基点にする。
2. Node.js 24 / npmを用意。リポジトリルートで `npm ci`。package-lock.jsonを正として使う。
3. 開発用の環境変数SUPABASE_URLとSUPABASE_PUBLISHABLE_KEYをCloud環境へ設定する。値はコード・タスク本文・ログ・GitHubへ貼らない。エージェント実行時にも利用可能な設定か確認する。
4. `npm run lint`、`npm run build`、`npx tsc --noEmit`を実行。
5. `npm run dev -- --hostname 0.0.0.0`。プレビューで /、/players、選手詳細、存在しないslug、検索・所属状況フィルターを確認。
6. npmパッケージ取得と開発用Supabaseへの接続に必要なネットワークを環境で許可する。

## 依存関係と環境変数
- Next 16.2.12、React/React DOM 19.2.4。正確な推移依存はpackage-lock.json。
- Node 24は既存GitHub CIに合わせる。npm ciで再現し、npm installによる意図しないlock更新を避ける。
- SUPABASE_URL: 読取先URL。SUPABASE_PUBLISHABLE_KEY: 公開読み取り用キー。どちらも実値は管理画面から開発環境に設定。
- NEXT_PUBLIC_への変更は不要。service_role、DBパスワード、秘密鍵、Supabaseアクセストークンはアプリ実行に不要。
- ローカルの.env.localはGit除外。.env.exampleには変数名のみ保存。
- DB検証は別途Docker/Supabase CLI、データrunnerにはPowerShellとpsqlが必要。Cloudで利用可能と仮定しない。
- 本番DBへのdb push・データ投入はこの準備では実施していない。明示的な許可を得て対象・dry-runを確認する。

## 未解決課題・次回作業
- READMEの42名・2026-08-16基準の説明はv0.8の実装に追随していない。実DBの最新ロスターを確認して更新する。
- v0.7/v0.8データSQLの本番適用状況は未確認。ソースの存在とDB適用済みを混同しない。
- Cloudの実環境作成・環境変数登録・iOSでの起動確認はユーザー側で行う。ローカル検証のみでCloud再現済みとは扱わない。
- SQL回帰テストはsupabase/testsにある。隔離したローカルDBでmigrationと必要データ適用後に実行する。
- 次回は最新fetch、git status、当資料、CIを確認してから機能開発を再開。

## commit / push前
`git diff --check` と検証を実行し、`git diff --cached`で対象と秘密情報混入を確認。ファイルを明示してstageし、mainへ直接pushせず作業ブランチをpushする。

## 今回の検証結果
- Node v24.18.0 / npm 11.16.0でnpm ci、lint、production build、tsc --noEmitが成功。buildでは67ページ生成。既存.env.localを使用（値は記録しない）。
- npm audit: 16件（moderate 9 / high 5 / critical 2）。Nextとcross-spawnを含む。依存更新は未実施。次回の優先課題として修正版の互換性を確認し、lock更新後に再検証する。
- ブラウザでの操作、SQL回帰テスト、Cloudでの実行は未検証。
