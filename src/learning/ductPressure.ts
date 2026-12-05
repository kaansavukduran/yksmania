import type { WorkedExample } from "./guides/types";

export const ductPressureTitle = "Boru açılınca hava önce nereye gider?";
export const ductPressureExampleTitle = "Kanal ağzında ilk hava yönünü bul";
const roomPressurePa = 100_000;

export function ductPressureState(differencePa: number) {
  const ductPressurePa = roomPressurePa - differencePa;
  const direction = differencePa > 0 ? "Odadan kanala"
    : differencePa < 0 ? "Kanaldan odaya"
    : "Basınç farkından akış yok";
  return { roomPressurePa, ductPressurePa, differencePa, direction };
}

export const ductPressureExample: WorkedExample = {
  title: ductPressureExampleTitle,
  prompt: "Odadaki havanın statik basıncı 100.000 Pa, açık kanal ağzındaki havanın statik basıncı 99.990 Pa. İki nokta aynı yükseklikte. Geçiş açılmadan önce hava iki tarafta da durgun. İlk hareket hangi yönde olur?",
  strategy: "Önce iki basıncın farkını bul. Açık geçişte havanın hangi taraftan diğerine itildiğini söyle.",
  steps: [
    { label: "Farkı bul", expression: "Poda − Pkanal = 100.000 − 99.990 = 10 Pa", explanation: "İki ölçer aynı basınç biriminde. Oda tarafındaki statik basınç daha büyük." },
    { label: "Yönü belirle", explanation: "Bu fark havayı odadan kanal ağzına doğru iter. Çizimde 10 Pa durumunu seç.", figureTitle: ductPressureTitle },
  ],
  answer: "Hava odadan kanal ağzına doğru akar.",
  check: "Kanal ağzındaki basınç daha büyük olsaydı başlangıçtaki itme ters yönlü olurdu.",
  pitfall: "Havanın süratini yalnız iki basınç değeriyle belirlemeye çalışma. Kanalın şekli ve enerji kayıpları da gerekir.",
};

export const ductPressureSupplement = {
  title: ductPressureTitle,
  figureTitle: ductPressureTitle,
  appendSection: true as const,
  paragraphs: [
    "Aspiratör havayı bir kanaldan dışarı taşıyabilir. Fan havaya enerji verir ve girişteki statik basıncı odadakinden daha düşük tutabilir. Statik basıncı, kanalın duvarındaki küçük bir yan delikten okunan basınç gibi düşün. Hava akımının karşısına bakan bir ölçüm ucu, havayı durdurduğunda bunun başka bir katkısı da ölçüme girer.",
    "Çizimde hava giriş açılmadan önce iki tarafta da durgun. Oda basıncı sabit. Oda ile kanal arasındaki farkı değiştir ve açılıştaki ilk hareketi izle. Eşit basınçta bu farktan kaynaklanan itme yok.",
    "Ölçülerin hepsi örnek. Yalnız havanın hızlı hareket ettiğini bilmek, her noktadaki statik basıncı bulmaya yetmez. Fan, kanal kayıpları ve dış koşullar gerçek akışı etkiler.",
  ],
  summary: "Açılıştan önce hava durgunsa oda basıncının büyük olması ilk hareketi kanala doğru başlatır. Farkın işareti değişirse ilk hareket tersine döner.",
  examples: [ductPressureExample],
};
