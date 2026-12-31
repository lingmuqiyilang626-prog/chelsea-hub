export function normalize(text: string) {
  return text.normalize("NFKC").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f’'・]/g, "").replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
}
