import { L, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

const anatomy = [
  { label: "Orta beyin", title: "Beyin sapının üst bölümü", detail: ["Ponsun üstündedir. Hareketli bir uyaranı izlerken göz ve baş hareketlerinin eşgüdümüne katılır."] },
  { label: "Pons", title: "Beyin sapındaki çıkıntı", detail: ["Orta beyin ile omurilik soğanı arasındadır. Beyincikle bağlantılar taşır ve solunum ritmini düzenleyen ağlara katılır."] },
  { label: "Omurilik soğanı", title: "Omuriliğe bağlanan bölüm", detail: ["Ponsun altındadır. Solunum ve dolaşımın düzenlenmesine, yutma ve öksürme gibi reflekslere katılır."] },
  { label: "Beyincik", title: "Beyin sapının arkasındaki yapı", detail: ["Arka beynin parçasıdır. Gerçek hareketle amaçlanan hareketi karşılaştırmaya, denge ve eşgüdüme katkı verir."] },
] as const;

export const hindbrainProfile = mk({
  caption: "Özgün yandan kesit, ölçekli değil. Ön taraf solda. Etiketleri seçip beyin sapındaki sıra ile beyinciğin yeri arasındaki farkı gör.",
  alt: "Yandan kesitte sol ön tarafta beyin sapı, sağ arka tarafta beyincik var. Beyin sapında yukarıdan aşağıya orta beyin, pons ve omurilik soğanı sıralanıyor.",
  h: 288,
  picks: anatomy.map(part => ({ ...part, detail: [...part.detail] })),
  draw: (_value, _step, pick) => {
    const shade = (index: number, original: Tone): Tone => pick === index ? "warn" : original;
    const els: El[] = [
      S([[37, 137], [44, 76], [102, 30], [202, 23], [269, 53], [296, 98], [274, 137], [197, 134], [133, 104], [75, 130]], { tone: "muted", fill: "muted" }),
      S([[130, 96], [164, 94], [181, 124], [171, 146], [134, 144], [119, 119]], { tone: shade(0, "c"), fill: shade(0, "c"), bold: pick === 0 }),
      S([[134, 144], [171, 145], [174, 182], [144, 190], [111, 178], [109, 159]], { tone: shade(1, "a"), fill: shade(1, "a"), bold: pick === 1 }),
      S([[137, 190], [168, 187], [169, 221], [159, 262], [145, 255], [139, 224]], { tone: shade(2, "b"), fill: shade(2, "b"), bold: pick === 2 }),
      S([[186, 151], [226, 138], [273, 148], [293, 174], [280, 210], [243, 227], [201, 220], [184, 191]], { tone: shade(3, "c"), fill: shade(3, "c"), bold: pick === 3 }),
      L(180, 121, 344, 121, { tone: shade(0, "c"), thin: true }),
      L(92, 165, 111, 165, { tone: shade(1, "a"), thin: true }),
      L(293, 175, 344, 175, { tone: shade(3, "c"), thin: true }),
      L(163, 236, 344, 236, { tone: shade(2, "b"), thin: true }),
      T(357, 121, "Orta beyin", "e", { pick: 0, bold: pick === 0 }),
      T(88, 164, "Pons", "w", { pick: 1, bold: pick === 1 }),
      T(357, 175, "Beyincik", "e", { pick: 3, bold: pick === 3 }),
      T(357, 236, "Omurilik soğanı", "e", { pick: 2, bold: pick === 2 }),
      T(50, 263, "Ön", "e", { tone: "muted" }),
      T(285, 263, "Arka", "e", { tone: "muted" }),
    ];
    return { els, readout: ["Beyin sapı yukarıdan aşağıya orta beyin, pons ve omurilik soğanıdır. Beyincik beyin sapının arkasındadır."] };
  },
});
