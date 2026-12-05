import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, seg, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";

export const bayezidPaintingTitle = "Yıldırım Bayezid’in esaretinin 1878’deki tasviri";
export const fetretCentresTitle = "Fetret’te merkezî birlik ve siyasi varlık";
export const fetretOgmSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=68";
export const bayezidCommonsSource = "https://commons.wikimedia.org/w/index.php?title=File:Chlebowski-Bajazyt_w_niewoli.jpg&oldid=1199521933";

export const bayezidPaintingSection: GuideSection = {
  title: bayezidPaintingTitle,
  figureTitle: bayezidPaintingTitle,
  paragraphs: [
    "OGM Tarih 10’daki eser, Stanisław Chlebowski’nin 1878’de tamamladığı yağlıboya tablodur. Ortada bastonuyla ayakta duran Timur, sağda minder üzerinde Yıldırım Bayezid tasvir edilir.",
    "Ankara Savaşı 1402’de yaşandı. Bu tasvir olaydan 476 yıl sonra yapıldı. Tabloyu esaret anlatısının daha sonra nasıl yorumlandığını incelemek için kullan. Savaşın sonucu ve Fetret’te yaşananları öğrenmek için dönem kronolojisine ve tarih kaynaklarına bak.",
  ],
};

export const fetretCentres = [
  { region: "Rumeli", label: "Edirne", holder: "Süleyman Çelebi", x: 2.1 },
  { region: "Anadolu", label: "Bursa", holder: "İsa Çelebi", x: 5.1 },
  { region: "Anadolu", label: "Tokat ve Amasya", holder: "Çelebi Mehmet", x: 8.1 },
] as const;

const stages = [
  {
    name: "1402: yenilgi",
    detail: "Ankara yenilgisinden sonra merkezî otorite sarsıldı. Anadolu’da bazı beylikler eski topraklarına döndü. Karesi bu süreçte ayrılmadı.",
  },
  {
    name: "Taht mücadelesi",
    detail: "OGM, örnek hâkimiyet merkezleri olarak Rumeli’de Süleyman Çelebi’yi, Bursa’da İsa Çelebi’yi ve Tokat–Amasya’da Çelebi Mehmet’i verir. Merkezler dönem içindeki örneklerdir. Musa Çelebi’nin girişimi de mücadeleye dahildir.",
  },
  {
    name: "1413: toparlanma",
    detail: "1413’te Çelebi Mehmet mücadeleyi kazandı ve merkezî birlik toparlanmaya başladı. Anadolu’daki ilişkiler ve başka meseleler sonraki yıllarda da sürdü.",
  },
] as const;

export const fetretCentresFigure: FigureDef = {
  caption: "Üç adımda Ankara yenilgisini, birden çok hâkimiyet merkezini ve 1413’teki toparlanmayı izle.",
  alt: "Yatay sırada 1402, taht mücadelesi ve 1413. Ortadaki adımda Edirne, Bursa, Tokat ve Amasya örnek merkezleri gösterilir.",
  source: { label: "OGM Tarih 10 · s. 68–69", url: fetretOgmSource },
  steps: stages.map(({ name }) => name),
  draw: (_v, step) => {
    const els: El[] = [seg(v(1.7, 3.7), v(8.4, 3.7), { thin: true })];
    for (const [index, stamp] of ["1402", "Fetret", "1413"].entries()) {
      const x = 1.7 + 3.35 * index;
      els.push(circle(v(x, 3.7), 0.17, { tone: index === step ? "a" : "ink", fill: index === step ? "a" : "ink" }));
      els.push(txt(v(x, 4.21), stamp, "c", { bold: index === step }));
    }
    if (step === 0) {
      els.push(txt(v(5.1, 2.25), "Ankara yenilgisi", "c", { bold: true }),
        txt(v(5.1, 1.15), "Merkezî otorite sarsıldı", "c"));
    } else if (step === 1) {
      for (const { x, label, region, holder } of fetretCentres) {
        els.push(txt(v(x, 2.55), region, "c", { small: true, tone: region === "Rumeli" ? "b" : "ink" }),
          txt(v(x, 1.76), label, "c", { small: true, bold: true }),
          txt(v(x, 0.9), holder, "c", { small: true }));
      }
    } else {
      els.push(txt(v(5.1, 2.25), "Çelebi Mehmet", "c", { bold: true }),
        txt(v(5.1, 1.15), "Merkezî birlik yeniden kuruluyor", "c"));
    }
    els.push(txt(v(0.2, 4.52), " ", "c"), txt(v(10, 0.28), " ", "c"));
    return { els, readout: [stages[step].detail] };
  },
};

export const fetretCentresExample: WorkedExample = {
  title: "Birden çok yönetim merkezi bize ne söyler?",
  prompt: "1402’den sonra merkezî taht mücadelesi yaşandığı, bazı Anadolu beyliklerinin geri döndüğü ve Osmanlı şehzadelerinin Edirne gibi merkezlerde güç tuttuğu kaydediliyor. Bu bilgiler hangi sonucu destekler?",
  strategy: "Taht mücadelesi ve beyliklerin dönüşü merkezî otoriteyi, şehirlerdeki yönetim ise siyasi varlığın sürmesini açıklar.",
  steps: [
    { label: "Parçalanma kanıtı", explanation: "Beyliklerin dönüşü ve şehzadeler arası mücadele tek merkezli otoritenin sarsıldığını gösterir." },
    { label: "Süreklilik kanıtı", explanation: "Edirne ve Anadolu’daki örnek merkezler, farklı Osmanlı güç odaklarının etkin kaldığını gösterir.", figureTitle: fetretCentresTitle },
    { label: "Sonraki dönem", explanation: "1413’te Çelebi Mehmet’in kazanmasıyla taht mücadelesi sona erdi, toparlanma başladı." },
  ],
  answer: "Merkezî birlik bozuldu. Osmanlı yönetimi farklı merkezlerde sürdü.",
  check: "Merkezî birliğin bozulmasını gösteren bilgiyle siyasi varlığın sürdüğünü gösteren bilgiyi ayrı ayrı yaz.",
  pitfall: "Merkezî otorite sarsılınca bütün şehirlerin tek seferde kaybedildiğini varsaymak.",
};
