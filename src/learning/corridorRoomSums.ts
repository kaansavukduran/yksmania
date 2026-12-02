import type { GuideSection, WorkedExample } from "./guides/types";
import { poly, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const corridorRoomSumsTitle = "Çıkışa kadar geçilen odaları topla";
export const corridorRoomSumsExampleTitle = "İki çıkış, iki yol toplamı";

const wings = [[3, 1, 6], [5, 4, 2]] as const;
const roomWidth = 0.85;

export function corridorStop(step: number) {
  const side = Math.floor(step / 3);
  const depth = step % 3;
  const wing = wings[side];
  const passed = wing.slice(0, depth);
  return { side, depth, room: wing[depth], passed, total: passed.reduce((sum, room) => sum + room, 0) };
}

export const corridorRoomSumsFigure: FigureDef = {
  caption: "Her kanadın kendi çıkışı var. Çıkılan odanın çerçevesi kalın, yol toplamına giren odaların içi doludur.",
  alt: "Solda dıştan içe 3, 1 ve 6; sağda dıştan içe 5, 4 ve 2. Seçili odadan çıkan ok en yakın çıkışa gider. Geçilen odalar ve toplamı metinde okunur.",
  steps: ["Sol · 3", "Sol · 1", "Sol · 6", "Sağ · 5", "Sağ · 4", "Sağ · 2"],
  draw: (_, step) => {
    const { side, depth, room, passed, total } = corridorStop(step);
    const center = (wing: number, offset: number) => wing === 0 ? offset : 6.3 - offset;
    const exit = side === 0 ? -0.62 : 6.92;
    return {
      els: [
        ...wings.flatMap((wing, wingIndex) => wing.flatMap((id, offset) => {
          const x = center(wingIndex, offset);
          const selected = wingIndex === side && offset === depth;
          const counted = wingIndex === side && offset < depth;
          const left = x - roomWidth / 2;
          const right = x + roomWidth / 2;
          return [
            poly([v(left, 0), v(right, 0), v(right, 1), v(left, 1)], {
              tone: selected ? "a" : counted ? "c" : "muted",
              fill: counted ? "c" : undefined,
              bold: selected,
            }),
            txt(v(x, 0.52), String(id), "c", { bold: selected || counted }),
          ];
        })),
        vec(v(center(side, depth), -0.25), v(exit, -0.25), { tone: "a", bold: true }),
        txt(v(-0.62, -0.54), "Sol çıkış", "s", { small: true }),
        txt(v(6.92, -0.54), "Sağ çıkış", "s", { small: true }),
      ],
      readout: [
        `Çıkılan oda ${room}. Geçilen odalar: ${passed.length ? passed.join(", ") : "yok"}.`,
        `Yol toplamı ${total}. Çıkılan odanın numarası toplama girmez.`,
      ],
    };
  },
};

const example: WorkedExample = {
  title: corridorRoomSumsExampleTitle,
  prompt: "Sol çıkıştan içeri doğru odalar 3, 1, 6. Sağ çıkıştan içeri doğru 5, 4, 2. İki öğrenci çıkışa giderken kendi odalarını saymadan toplam 4 ve 9 buluyor. Kaldıkları odaların numaraları toplamı kaç?",
  strategy: "Her kanadı kendi çıkışından sırala. Bir odanın önündeki numaraları çıkışa kadar topla.",
  steps: [
    { label: "Sol yolu oku", explanation: "Sol kanatta sırasıyla 0, 3, 3 + 1 = 4 toplanır. Yol toplamı 4 olan oda 6’dır.", figureTitle: corridorRoomSumsTitle },
    { label: "Sağ yolu oku", explanation: "Sağ kanatta sırasıyla 0, 5, 5 + 4 = 9 toplanır. Yol toplamı 9 olan oda 2’dir.", figureTitle: corridorRoomSumsTitle },
    { label: "İstenen odaları topla", explanation: "4 ile 9 yolda görülen numaraların toplamıydı. Oda numaraları 6 ile 2 olduğundan istenen 8." },
  ],
  answer: "6 + 2 = 8.",
  check: "6 ve 2 adımlarını seç. Ok, yalnızca kendi kanadında ve çıkış yönünde ilerler.",
  pitfall: "Çıkılan odanın numarasını yol toplamına katmak ya da öteki kanadın odalarını toplamak.",
};

export const corridorRoomSumsSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: corridorRoomSumsTitle,
  figureTitle: corridorRoomSumsTitle,
  paragraphs: [
    "Her çıkış, kendi tarafındaki odaları belirler. Çıkışa en yakın odadan başlayan biri başka odanın önünden geçmez. Bir sonraki odadan başlayan, yalnız kapının yanındaki odanın numarasını toplar.",
    "Şekilde altı odayı sırayla aç. Okun izlediği yoldaki diğer oda numaralarını topla. Sonuç verildiyse aynı hesabı tersten yapıp çıkılan odayı belirle.",
  ],
  summary: "Her kanadın çıkıştan başlamış birikimli toplamını yaz. Bir odanın yol toplamını hesaplarken kendi numarasından önce dur.",
  appendSection: true,
  examples: [example],
};
