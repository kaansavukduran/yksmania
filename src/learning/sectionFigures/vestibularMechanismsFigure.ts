import { A, C, L, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const states = [
  { title: "Dönüş başlar", bend: -24, detail: "Baş dönmeye başlarken endolenf göreli olarak geride kalır. Ampulladaki kupula ve içine uzanan tüylü hücrelerin uçları eğilir." },
  { title: "Sabit hızla dönüş", bend: 0, detail: "Sabit açısal hız sürerse sıvı ile kanal arasındaki göreli hareket azalır. Şema bunun ardından kupulanın yaklaşık dinlenme konumuna dönmesini gösterir." },
  { title: "Dönüş durur", bend: 24, detail: "Baş durduğunda sıvı hareketini kısa süre sürdürme eğilimindedir. Kupulanın göreli eğilme yönü başlangıca göre tersine döner." },
  { title: "Doğrusal ivme", bend: -24, detail: "Baş bu örnekte sağa ivmelenir. Tulumcuk ve kesecikte otolitli tabaka göreli olarak sola kayıp tüy demetlerini eğer." },
  { title: "Baş eğimi", bend: 17, detail: "Baş eğilince yerçekiminin duyu yüzeyine paralel bileşeni değişir. Otolitli tabaka tüy demetleri üzerinde yana doğru bir etki oluşturabilir." },
] as const;

export const vestibularMechanismsFigure = mk({
  caption: "Yarım daire kanalının ampullasıyla otolit duyu yüzeyini karşılaştır. Çizimlerde yönler örnek, büyüklükler şematiktir.",
  alt: "İlk üç adımda kanaldaki sıvı hareketi ampulladaki kupulayı eğer veya eğilme azalır. Son iki adımda ağır otolit tanecikleri olan jel, tüylü hücrelerin üzerinde yer değiştirir.",
  h: 320,
  steps: states.map(({ title }) => title),
  draw: (_value, index) => {
    const { bend, detail } = states[index];
    const els: El[] = [];
    if (index < 3) {
      els.push(
        S([[166, 255], [112, 215], [85, 146], [102, 73], [166, 43], [231, 64], [261, 122], [240, 186], [222, 217], [212, 248]], { tone: "c", fill: "c", bold: true }),
        S([[176, 214], [143, 183], [121, 143], [129, 96], [172, 80], [211, 96], [224, 130], [207, 171], [193, 193]], { tone: "muted", fill: "muted" }),
        S([[171, 256], [173 + bend, 234], [188 + bend, 219], [205 + bend / 2, 231], [213, 253]], { tone: "warn", fill: "warn", bold: true }),
        L(174, 253, 183 + bend * 0.65, 232, { tone: "b", bold: true }),
        L(188, 253, 194 + bend * 0.65, 228, { tone: "b", bold: true }),
        ...lead(260, 122, 320, 113, "Yarım daire kanalı", "c"),
        ...lead(187 + bend, 221, 319, 212, "Kupula", "warn"),
        ...lead(207, 251, 319, 262, "Ampulla", "ink"),
      );
      if (bend !== 0) {
        const sign = Math.sign(bend);
        els.push(A(186 - sign * 36, 185, 186 + sign * 22, 185, "c"));
      }
    } else {
      els.push(
        S([[95, 153], [255, 153], [275, 173], [255, 196], [106, 196], [83, 173]].map(([x, y]): [number, number] => [x + bend, y]), { tone: "warn", fill: "warn" }),
        L(73, 245, 293, 245, { tone: "muted", bold: true }),
        ...lead(252 + bend, 171, 321, 174, "Otolitli tabaka", "warn"),
        ...lead(244, 227, 321, 230, "Tüylü hücre", "b"),
      );
      for (const x of [114, 152, 190, 228, 249]) els.push(C(x + bend, 157, 5, { tone: "ink", fill: "ink" }));
      for (const x of [124, 171, 219, 247]) {
        els.push(S([[x - 9, 245], [x - 11, 227], [x, 212], [x + 11, 228], [x + 9, 245]], { tone: "b", fill: "b" }));
        els.push(L(x, 213, x + bend, 184, { tone: "b", bold: true }));
      }
      if (index === 3) {
        els.push(A(112, 113, 221, 113, "c"), T(166, 89, "Başın ivmesi", "c", { tone: "c", bold: true }));
      } else {
        els.push(A(144, 87, 193, 133, "c"), T(203, 99, "Yerçekimi", "e", { tone: "c", bold: true }));
      }
    }
    return { els, readout: [detail] };
  },
});
