const news = "https://www.chelseafc.com/en/news/article/";

export const coachingHistory = [
  {
    year: "2021/22", rank: 3, points: 74, record: [21, 11, 6],
    result: "UEFAスーパーカップとFIFAクラブW杯を制覇。どちらも大会名には2021年とある。後者の決勝は2022年2月。世界王者になるには、まず暦から自由になる必要があった。",
    managers: [
      ["トーマス・トゥヘル", "Thomas Tuchel", "通季", "ドルトムント、パリ・サンジェルマンを経て前年途中に就任。3バックの両脇にウイングバックを置き、守備の安定と幅を両立させた。"],
    ],
    coaches: [
      ["アルノ・ミヒェルス／ジョルト・レーヴ", "トゥヘルと他クラブでも組んだ両アシスタントが練習と試合準備を補佐。"],
      ["アンソニー・バリー／イラリオ", "前体制から続投。バリーはコーチ、元チェルシーGKのイラリオはGK指導を担当。"],
      ["ベンヤミン・ウェーバー", "トゥヘルと働いた経験を生かしデータ分析を担当。"],
    ],
    links: [
      ["トゥヘル体制", news + "tuchel-s-coaching-staff-confirmed"],
      ["シーズン総括", news + "chelsea-2021-22-post-season-briefing---part-one-"],
    ],
  },
  {
    year: "2022/23", rank: 12, points: 44, record: [11, 11, 16],
    result: "欧州CLは準々決勝へ。リーグは暫定を含めて監督を4人起用し、12位。トップ4に入ったのは、どうやら名刺の発注枚数のほうだ。",
    managers: [
      ["トーマス・トゥヘル", "Thomas Tuchel", "開幕〜9月", "前年の指導陣を軸に開幕。2021年の欧州制覇を含むチェルシーでの約1年半の指揮を終えた。"],
      ["グレアム・ポッター", "Graham Potter", "9月〜翌4月", "ブライトンから就任。相手に応じて3バックと4バックを使い分け、欧州ではドルトムントを破り8強入り。"],
      ["ブルーノ・サルトル", "Bruno Saltor", "4月・暫定", "ブライトンで選手育成を担当した元DF。ポッターの補佐から暫定指揮に移り、リバプール戦を無失点の引き分けに持ち込んだ。"],
      ["フランク・ランパード", "Frank Lampard", "4月〜シーズン終了・暫定", "クラブ歴代最多得点者。ダービー、チェルシー、エバートンでの監督経験を経て再登板し、欧州準々決勝を指揮。"],
    ],
    coaches: [
      ["ビリー・リード／ビョルン・ハンベリ", "スウェーデン時代からポッターを支えたコンビ。リードはスコットランドでの監督経験も持つ。"],
      ["ベン・ロバーツ／イラリオ", "ブライトン出身のロバーツが加わり、GK陣を共同で指導。"],
      ["アシュリー・コール／ジョー・エドワーズ／クリス・ジョーンズ", "ランパード再任時に合流。元イングランド代表のコール、育成部門出身のエドワーズらが短期体制を補佐。"],
    ],
    links: [
      ["ポッター体制", news + "introducing-graham-potters-chelsea-backroom-staff"],
      ["暫定監督", news + "chelsea-statement-02-04-23"],
      ["再登板", "https://www.premierleague.com/en/news/3139411"],
      ["補佐陣報道", "https://app.standard.co.uk/sport/football/chelsea-fc-news-first-pictures-lampard-manager-latest-b1072671.html"],
      ["欧州準々決勝", news + "thiago-silva-its-sad-to-finish-like-that"],
    ],
  },
  {
    year: "2023/24", rank: 6, points: 63, record: [18, 9, 11],
    result: "リーグ杯準優勝。前年より勝点を19も積み増して6位。ようやく来季が楽しみになったところで、ポチェッティーノとはお別れ。実に手際がいい。",
    managers: [
      ["マウリシオ・ポチェッティーノ", "Mauricio Pochettino", "通季", "トッテナムを欧州CL決勝に導いた後、パリ・サンジェルマンでも指揮。若い陣容で前線からの守備と攻守の切り替えを重視した。"],
    ],
    coaches: [
      ["ヘスス・ペレス／ミゲル・ダゴスティーノ", "エスパニョール時代から監督を補佐。長く共有してきた練習方法を新しいチームへ導入。"],
      ["トニ・ヒメネス", "元GK。ポチェッティーノが監督業を始めた2009年からGK指導で協働。"],
      ["セバスティアーノ・ポチェッティーノ", "2017年から指導陣に加わり、フィジカル面の準備を担当。"],
    ],
    links: [
      ["就任発表", news + "mauricio-pochettino-to-become-chelsea-head-coach"],
      ["補佐陣と担当", "https://archive.trainingground.guru/articles/quartet-of-assistants-leave-chelsea-with-pochettino"],
      ["リーグ杯決勝", news + "carabao-cup-final-report-chelsea-0-1-aet-liverpool"],
    ],
  },
  {
    year: "2024/25", rank: 4, points: 69, record: [20, 9, 9],
    result: "リーグ4位で欧州CL出場権を確保し、カンファレンスリーグも制覇。2025年夏にはクラブW杯まで獲った。イングランドで4番目、世界で1番。異議は特にない。",
    managers: [
      ["エンツォ・マレスカ", "Enzo Maresca", "通季", "マンチェスター・シティでの補佐を経てレスターを昇格に導いた。ボール保持時にサイドバックを中央へ動かし、中盤で数的優位を作った。"],
    ],
    coaches: [
      ["ウィリー・カバジェロ／ダニー・ウォーカー", "レスター時代からの指導陣。元チェルシーGKのカバジェロは監督の補佐役として復帰。"],
      ["ベン・ロバーツ／ミケーレ・デ・ベルナルディン", "GK部門を支え、ロバーツはグローバルGK部門の責任者にも就任。"],
      ["ベルナルド・クエバ", "ブレントフォードでの戦術統計の経験を生かし、セットプレー部門を担当。"],
      ["マルコス・アルバレス／ハビ・モリーナ／ロベルト・ヴィティエッロ", "マレスカ就任時に発表された指導陣。実技指導と分析、コンディション面でチームを補佐。"],
    ],
    links: [
      ["監督・コーチ就任", news + "enzo-maresca-to-become-chelsea-mens-head-coach"],
      ["セットプレー", news + "pre-season-briefing-2024-25-part-one"],
      ["獲得タイトル", news + "club-statement-enzo-maresca"],
    ],
  },
  {
    year: "2025/26", rank: 10, points: 52, record: [14, 10, 14],
    result: "FAカップ決勝はマンチェスター・シティに0対1で準優勝。マクファーレンが二度の暫定指揮を執った。「今回限り」が早くも恒例行事になりつつある。",
    managers: [
      ["エンツォ・マレスカ", "Enzo Maresca", "開幕〜翌1月", "前年に欧州と世界のタイトルを獲得。後方からパスをつなぐ保持型のサッカーで2季目に入った。"],
      ["カラム・マクファーレン", "Calum McFarlane", "1月・暫定", "サウサンプトンの育成部門からチェルシーU21へ。初のトップ暫定指揮でマンチェスター・シティ戦を引き分けた。"],
      ["リアム・ロシニアー", "Liam Rosenior", "1月〜4月", "ハルなどを経て、ストラスブールを就任初年度に欧州大会へ導いた。前任地のコーチと分析担当を伴って就任。"],
      ["カラム・マクファーレン", "Calum McFarlane", "4月〜シーズン終了・暫定", "トップチームのコーチから再び暫定監督へ。既存の指導陣とともにFAカップ決勝まで進んだ。"],
    ],
    coaches: [
      ["カリファ・シセ／ジャスティン・ウォーカー", "ストラスブールでロシニアーと働き、チェルシーでもトップチームコーチに就任。"],
      ["ベン・ワーナー", "ストラスブールから監督とともに移り、トップチームの分析を担当。"],
      ["ベン・ロバーツ／ベルナルド・クエバ", "ロシニアー体制でそれぞれGK指導、セットプレー部門を担当。"],
    ],
    links: [
      ["ロシニアー就任", news + "liam-rosenior-appointed-chelsea-head-coach"],
      ["コーチ陣", news + "liam-rosenior-chelsea-backroom-staff-confirmed"],
      ["暫定監督再任", news + "club-statement-liam-rosenior"],
      ["FAカップ決勝", "https://www.chelseafc.com/en/match/chelsea-vs-manchester-city-english-fa-cup-2026-05-16"],
      ["最終順位", "https://www.skysports.com/football/news/13382434/live-premier-league-table-2025-26-season-standings"],
    ],
  },
];
