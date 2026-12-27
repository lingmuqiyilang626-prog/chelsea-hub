export function exportLineup(shape: string, rows: string[][], names: (string | undefined)[]) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.fillStyle = "#06112b";
  ctx.fillRect(0, 0, 1200, 1500);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 54px sans-serif";
  ctx.fillText("Chelsea Hub   /   MY XI", 60, 95);
  ctx.textAlign = "right";
  ctx.fillStyle = "#8cbaff";
  ctx.fillText(shape, 1140, 95);
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? "#075342" : "#0b604d";
    ctx.fillRect(36, 150 + i * 126, 1128, 126);
  }
  ctx.strokeStyle = "#ffffff66";
  ctx.lineWidth = 4;
  ctx.strokeRect(60, 174, 1080, 1212);
  ctx.strokeRect(340, 174, 520, 165);
  ctx.strokeRect(340, 1221, 520, 165);
  ctx.beginPath();
  ctx.moveTo(60, 780);
  ctx.lineTo(1140, 780);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(600, 780, 130, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.textAlign = "center";
  let index = 0;
  rows.forEach((row, line) => {
    const y = 1320 - (line + 0.5) * 1120 / rows.length;
    row.forEach((role, column) => {
      const name = names[index++];
      const x = 60 + (column + 0.5) * 1080 / row.length;
      ctx.beginPath();
      ctx.arc(x, y, 54, 0, 2 * Math.PI);
      ctx.fillStyle = name ? "#1047ca" : "#123d3b";
      ctx.fill();
      ctx.strokeStyle = "#e2efff";
      ctx.stroke();
      ctx.fillStyle = "white";
      ctx.font = "bold 32px sans-serif";
      ctx.fillText(role, x, y + 11);
      ctx.fillStyle = "#06112b";
      ctx.fillRect(x - 129, y + 66, 258, 54);
      ctx.fillStyle = "white";
      ctx.font = "bold 27px sans-serif";
      ctx.fillText(name ?? "—", x, y + 103, 238);
    });
  });
  ctx.font = "22px sans-serif";
  ctx.fillStyle = "#a8bad8";
  ctx.fillText("CHELSEA HUB     •     UNOFFICIAL FAN PROJECT", 600, 1467);
  const link = document.createElement("a");
  link.download = `chelsea-hub-${shape}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
