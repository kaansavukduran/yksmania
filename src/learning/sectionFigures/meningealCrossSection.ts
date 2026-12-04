import { C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

const parts = [
  { label: "Kafatası", title: "Kemik koruma", detail: ["Kafatası kemiği zarların dışında yer alır."] },
  { label: "Sert zar", title: "En dış zar", detail: ["Sert zar kafatasının hemen altında gösterilir."] },
  { label: "Örümceksi zar", title: "Oluğu köprüleyen zar", detail: ["Örümceksi zar olukların üzerinden geçer. Altındaki boşluk beyin-omurilik sıvısı içerir."] },
  { label: "BOS", title: "Beyin-omurilik sıvısı (BOS)", detail: ["Örümceksi zar ile ince zar arasındaki boşlukta bulunur.", "Şekilde bu aralıkta seyreden bir damar da görülür. Damarın içi ile sıvının bulunduğu boşluk ayrıdır.", "BOS ayrıca beyin karıncıklarında ve omurilik merkez kanalında bulunur. Mekanik korumaya ve dokunun çevresine katkı verir."] },
  { label: "İnce zar", title: "Kıvrımı izleyen zar", detail: ["İnce zar beyin yüzeyine yapışıktır. Şekilde oluğun içine kadar kıvrılır."] },
  { label: "Korteks (gri)", title: "Korteks", detail: ["Uç beyinde dış korteks gri maddedir.", "Altında ağırlıkla ak madde bulunur. Daha derinde gri çekirdekler de vardır.", "Omurilikte gri madde içte, ak madde dıştadır."] },
] as const;

const surface: [number, number][] = [[34, 175], [86, 165], [131, 169], [177, 179], [218, 231], [246, 212], [279, 176], [331, 169]];

export const meningealCrossSection = mk({
  caption: "Özgün basitleştirilmiş kesit, ölçekli değil. Kıvrımın üzerinden geçen zar ile yüzeye yapışan zarı seç. Damarın hangi aralıkta kaldığını bul.",
  alt: "Yukarıdan aşağıya kafatası, sert zar ve düz örümceksi zar var. Onun altındaki sıvı boşluğunda bir damar kesiti bulunur. İnce zar beyin yüzeyindeki oluğa kadar kıvrılır.",
  h: 274,
  picks: parts.map(part => ({ ...part, detail: [...part.detail] })),
  draw: (_value, _step, pick) => {
    const tone = (index: number, color: Tone): Tone => pick === index ? "warn" : color;
    const els: El[] = [
      R(34, 28, 331, 60, { tone: tone(0, "muted"), fill: tone(0, "muted"), bold: pick === 0 }),
      R(34, 62, 331, 86, { tone: tone(1, "b"), fill: tone(1, "b"), bold: pick === 1 }),
      S([[34, 106], [331, 106], ...[...surface].reverse()], { tone: tone(3, "c"), fill: tone(3, "c"), thin: true }),
      S([...surface, [331, 253], [34, 253]], { tone: tone(5, "muted"), fill: tone(5, "muted"), thin: true }),
      L(34, 106, 331, 106, { tone: tone(2, "a"), bold: true }),
      S(surface, { tone: tone(4, "ink"), open: true, bold: true }),
      C(273, 134, 13, { tone: tone(3, "a"), bold: true }),
      C(273, 134, 7, { tone: tone(3, "a"), fill: tone(3, "a") }),
      L(286, 134, 347, 134, { tone: tone(3, "a"), thin: true }),
      L(331, 169, 347, 169, { tone: tone(4, "ink"), thin: true }),
      T(362, 43, "Kafatası", "e", { pick: 0, bold: pick === 0 }),
      T(362, 73, "Sert zar", "e", { pick: 1, bold: pick === 1 }),
      T(362, 103, "Örümceksi zar", "e", { pick: 2, bold: pick === 2 }),
      T(362, 134, "BOS ve damar", "e", { pick: 3, bold: pick === 3 }),
      T(362, 169, "İnce zar", "e", { pick: 4, bold: pick === 4 }),
      T(111, 225, "Beyin dokusu", "c", { pick: 5, bold: true, tone: tone(5, "ink") }),
    ];
    return { els, readout: ["BOS, beyin-omurilik sıvısıdır. İnce zar, beyin yüzeyindeki kıvrımı izler."] };
  },
});
