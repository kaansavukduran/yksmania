export const activityCluesTitle = "Sıcaklık ve pH: her artış daha hızlı değildir";
export const vitaminCluesTitle = "Tablo sorusunda üç ayrı bilgiyi oku";

export const activityCluesSupplement = {
  title: activityCluesTitle,
  figureTitle: activityCluesTitle,
  paragraphs: ["Bir grafikte noktanın yüksekliği ile çizginin yönü farklı soruları yanıtlar. Önce etkinliğin düzeyini, sonra iki nokta arasında nasıl değiştiğini oku."],
  appendSheetTitle: "Yatay çizgi ve yüksek etkinlik",
  summary: "Enzim etkinliği grafiğinde aynı yükseklikteki iki nokta aynı düzeyi gösterir.",
};

export const vitaminCluesSupplement = {
  title: vitaminCluesTitle,
  figureTitle: vitaminCluesTitle,
  paragraphs: ["Bir vitamin hakkında iki bilgi verildiğinde ikisine de uyan sütunu ara. Tek bir özelliği sağlayan birkaç aday kalabilir."],
  appendSheetTitle: "İki ipucuyla vitamin bulma",
  summary: "Çözünürlük ve işlevin aynı adayda buluşması gerekir.",
};

// Ordinal heights for a fictional graph, with no temperatures or kinetic units.
export const levels = ["sıfır", "düşük", "orta", "yüksek"];
export const marks = [1,2,3,3,2,1].map((level, i) => ({ letter: "ABCDEF"[i], level }));

export function activityPair(index: number) {
  const left = marks[index], right = marks[index+1];
  if (!left || !right) throw new RangeError("İki komşu nokta seç.");
  const trend = right.level > left.level ? "artıyor" : right.level < left.level ? "azalıyor" : "değişmiyor";
  return {
    label: left.letter + "–" + right.letter,
    reading: left.letter + " noktasında " + levels[left.level] + ", " + right.letter + " noktasında " + levels[right.level] + ".",
    trend,
    why: trend === "azalıyor" ? "Sağdaki nokta hâlâ sıfırın üstünde. Düşüş, enzimin kalıcı olarak bozulduğunu kanıtlamaz."
      : trend === "artıyor" ? "Sağdaki nokta daha yukarıda. Bu artışı bütün sıcaklıklara genelleyemezsin."
      : "İki nokta da grafiğin en yüksek düzeyinde. Yataylık, etkinliğin sıfır olduğu anlamına gelmez.",
  };
}

export const vitaminCards = [
  { name:"A", group:"Yağda", clue:"Görme" },
  { name:"D", group:"Yağda", clue:"Kalsiyum ve fosfor dengesi" },
  { name:"E", group:"Yağda", clue:"Zar yağlarını oksidasyondan koruma" },
  { name:"K", group:"Yağda", clue:"Kanın pıhtılaşması" },
  { name:"B", group:"Suda", clue:"Enerji dönüşümünde farklı koenzimlere kaynak olan grup" },
  { name:"C", group:"Suda", clue:"Kolajen yapımı" },
] as const;

export type Solubility = typeof vitaminCards[number]["group"];

export function filterClues(group: Solubility, clue: string) {
  const cells = vitaminCards.map(card => ({
    name: card.name,
    dissolves: card.group === group,
    matches: clue ? card.clue === clue : null,
    both: card.group === group && (!clue || card.clue === clue),
  }));
  const selected = cells.filter(cell => cell.both).map(cell => cell.name);
  const target = vitaminCards.find(card => card.clue === clue);
  const result = !target ? "Çözünürlük tek başına yetmedi. Bir görev seç."
    : selected.length ? target.name + " iki ipucuna da uyuyor."
    : "İpuçları çelişiyor. Bu görev çizelgede " + target.name + " sütununda. " + target.group + " seçeneğini dene.";
  return { cells, selected, result };
}
