export const windowLotteryTitle = "Vitray kontrolünde hangi fişler elverişli?";
export type Motif = "leaf" | "sun" | "wave";
export const motifNames: Record<Motif, string> = { leaf: "Yaprak", sun: "Güneş", wave: "Dalga" };

const layout: readonly Motif[] = ["leaf", "sun", "wave", "leaf", "wave", "leaf", "sun", "wave"];
export const panes = layout.map((motif, index) => ({ number: index + 1, motif, top: index < 4 }));
type Pane = typeof panes[number];
export const windowEvents = [
  { name: "Yaprak motifli", applies: (p: Pane) => p.motif === "leaf",
    why: "Yaprak deseni üç ayrı fiş numarasında görülür." },
  { name: "Yaprak motifli olmayan", applies: (p: Pane) => p.motif !== "leaf",
    why: "Yaprak olayının tümleyeni güneşli ve dalgalı camların tamamını içerir." },
  { name: "Üst sırada veya güneş motifli", applies: (p: Pane) => p.top || p.motif === "sun",
    why: "2 numara hem üst sıradadır hem güneşlidir. Bu tek fiş birleşimde bir kez sayılır." },
] as const;
export type WindowEvent = typeof windowEvents[number];
export function windowReading(event: WindowEvent) {
  const numbers = panes.filter(event.applies).map(p => p.number);
  return { numbers, fraction: numbers.length + "/" + panes.length };
}
export function checkWindow(event: WindowEvent, selected: readonly number[]) {
  const { numbers, fraction } = windowReading(event);
  const missing = numbers.filter(n => !selected.includes(n));
  const extra = selected.filter(n => !numbers.includes(n));
  if (!selected.length) return { correct: false, message: "Önce olayın koşuluna uyan camları işaretle." };
  if (extra.length) return { correct: false, message: "Koşulu karşılamayan seçimin: " + extra.join(", ") + ". Bu numaraları pencerenin desenleri ve sıralarıyla karşılaştır." };
  if (missing.length) return { correct: false, message: "Seçtiğin fişler koşula uyuyor. Henüz işaretlenmemiş camları da denetle." };
  return { correct: true, message: "Elverişli fişler: " + numbers.join(", ") + ". Olasılık " + fraction + ". " + event.why };
}
export const windowLotterySupplement = {
  title: windowLotteryTitle, figureTitle: windowLotteryTitle, appendSection: true as const,
  paragraphs: [
    "Bir vitray ustası bugün sekiz camdan birinin bağlantılarını denetleyecek. Her camın numarasını aynı boyda ve ağırlıkta birer fişe yazıyor. Fişleri bir kesede iyice karıştırıp bakmadan birini çekiyor.",
    "Her numaranın çekilme şansı aynı. Motiflerin şansı ise kaç camda yer aldıklarına bağlı. Önce tek çekişin çıktısını belirle, sonra istenen olayı sağlayan bütün camları işaretle.",
  ],
  summary: "Bir camı temsil eden her fiş sekizde bir olasılıkla seçilir. Olayın olasılığı, koşulu sağlayan farklı fişlerin sayısının sekize oranıdır.",
  recall: [{
    prompt: "Üzerlerinde yaprak, güneş ve dalga yazan üç eş fişten birini çekseydin yaprak olasılığı kaç olurdu?",
    answer: "1/3. Bu deneyde her motif için bir fiş var. Vitray deneyinde ise her cam için bir fiş var.",
  }],
};
