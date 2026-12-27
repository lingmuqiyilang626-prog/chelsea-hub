import { getPlayers } from "./players";

type Squad = {
  year: string;
  note: string;
  source: string;
  members: [number | null, string][];
};

const archive: Squad[] = [
  {
    year: "2024/25",
    note: "クラブ公式のシーズン背番号発表時点",
    source: "https://www.chelseafc.com/en/news/article/chelsea-squad-numbers-finalised-for-2024-25-season",
    members: [
      [1,"Robert Sanchez"],
      [2,"Axel Disasi"],
      [3,"Marc Cucurella"],
      [4,"Tosin Adarabioyo"],
      [5,"Benoit Badiashile"],
      [6,"Levi Colwill"],
      [7,"Pedro Neto"],
      [8,"Enzo Fernandez"],
      [10,"Mykhailo Mudryk"],
      [11,"Noni Madueke"],
      [12,"Filip Jorgensen"],
      [13,"Marcus Bettinelli"],
      [14,"Joao Felix"],
      [15,"Nicolas Jackson"],
      [17,"Carney Chukwuemeka"],
      [18,"Christopher Nkunku"],
      [19,"Jadon Sancho"],
      [20,"Cole Palmer"],
      [21,"Ben Chilwell"],
      [22,"Kiernan Dewsbury-Hall"],
      [24,"Reece James"],
      [25,"Moises Caicedo"],
      [27,"Malo Gusto"],
      [29,"Wesley Fofana"],
      [31,"Cesare Casadei"],
      [32,"Tyrique George"],
      [34,"Josh Acheampong"],
      [36,"Deivid Washington"],
      [37,"Omari Kellyman"],
      [38,"Marc Guiu"],
      [40,"Renato Veiga"],
      [45,"Romeo Lavia"],
      [47,"Lucas Bergstrom"],
    ],
  },
  {
    year: "2025/26",
    note: "2026年2月の冬季移籍期間終了後の更新版",
    source: "https://www.chelseafc.com/en/news/article/chelsea-squad-numbers-confirmed-for-2025-26-season",
    members: [
      [1,"Robert Sanchez"],
      [3,"Marc Cucurella"],
      [4,"Tosin Adarabioyo"],
      [5,"Benoit Badiashile"],
      [6,"Levi Colwill"],
      [7,"Pedro Neto"],
      [8,"Enzo Fernandez"],
      [9,"Liam Delap"],
      [10,"Cole Palmer"],
      [11,"Jamie Gittens"],
      [12,"Filip Jorgensen"],
      [14,"Dario Essugo"],
      [17,"Andrey Santos"],
      [19,"Mamadou Sarr"],
      [20,"Joao Pedro"],
      [21,"Jorrel Hato"],
      [23,"Trevoh Chalobah"],
      [24,"Reece James"],
      [25,"Moises Caicedo"],
      [27,"Malo Gusto"],
      [28,"Teddy Sharman-Lowe"],
      [29,"Wesley Fofana"],
      [30,"Aaron Anselmino"],
      [34,"Josh Acheampong"],
      [38,"Marc Guiu"],
      [41,"Estevao"],
      [44,"Gabriel Slonina"],
      [45,"Romeo Lavia"],
      [49,"Alejandro Garnacho"],
    ],
  },
];

export async function getSeasons(): Promise<Squad[]> {
  const players = (await getPlayers()).filter(p => p.status === "first_team");
  if (!players.length) return archive;
  return [{
    year: "2026/27",
    note: players[0].rosterDate + " 確認の男子トップチーム名簿",
    source: players[0].rosterSource,
    members: players.map(p => [p.squadNumber, p.name] as [number | null, string]),
  }, ...archive];
}
