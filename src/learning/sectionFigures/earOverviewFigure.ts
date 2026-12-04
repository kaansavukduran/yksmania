import { C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const structures = [
  { name: "Kulak kepçesi", point: [99, 132], detail: "Dış kulağın kıkırdaklı bölümü. Havadaki ses dalgalarının dış kulak yoluna ulaşmasına yardım eder." },
  { name: "Dış kulak yolu", point: [160, 164], detail: "Kepçe tarafından toplanan hava titreşimlerini kulak zarına iletir." },
  { name: "Kulak zarı", point: [208, 160], detail: "Dış kulak yolunun orta kulakla sınırındadır. Hava titreşimi zarı hareket ettirir." },
  { name: "Kemikçikler", point: [245, 142], detail: "Çekiç, örs ve üzengi orta kulakta sıralanır. Üzengi hareketi oval pencereye aktarır." },
  { name: "Oval pencere", point: [273, 151], detail: "Üzenginin tabanıyla iç kulak komşudur. Bu pencere titreşimin iç kulak sıvılarına aktarılmasında görev alır." },
  { name: "Koklea", point: [300, 175], detail: "Salyangoz biçimli iç kulak bölümüdür. Sıvı hareketi, temel zar ve tüylü hücreler işitmeye katkı verir." },
  { name: "Yuvarlak pencere", point: [278, 190], detail: "Kokleanın alt sıvı bölmesiyle orta kulak kavitesi arasındaki esnek sınırdır. Sıvı basıncındaki değişimlere uyum sağlar." },
  { name: "Denge kanalları", point: [286, 89], detail: "İç kulağın yarım daire kanalları, başın dönme hızındaki değişimle ilgili bilgi taşır." },
  { name: "Östaki borusu", point: [265, 233], detail: "Orta kulakla yutağı birleştirir. İki taraftaki basıncın dengelenmesine katkı verir." },
] as const;

export const earOverviewFigure = mk({
  caption: "Kulağın yandan öğretim kesiti. Kulak zarı dış ve orta kulak arasında. Koklea ve denge kanalları iç kulakta.",
  alt: "Soldan sağa kepçe, dış kulak yolu, zar ve üç kemikçik. Üst pencere oval, alt pencere yuvarlaktır. İç kulakta üstte yarım daire kanalları, altta kıvrımlı koklea bulunur. Östaki borusu orta kulaktan yutağa yönelir.",
  h: 310,
  picks: structures.map(({ name, detail }) => ({ label: name, title: name, detail: [detail] })),
  draw: (_value, _step, pick) => {
    const labelY = (index: number) => 29 + 32 * index;
    const els: El[] = [
      S([[126, 76], [98, 87], [83, 118], [85, 156], [100, 181], [104, 213], [126, 218], [136, 197], [128, 166], [146, 143], [134, 118], [131, 88]], { tone: "a", fill: "a" }),
      S([[115, 175], [139, 160], [160, 157], [181, 160], [205, 160]], { tone: "warn", open: true, bold: true }),
      L(202, 139, 211, 181, { tone: "ink", bold: true }),
      S([[214, 137], [230, 115], [254, 116], [267, 141], [262, 182], [236, 193], [218, 174]], { tone: "muted", fill: "muted" }),
      S([[208, 154], [222, 135], [235, 145], [247, 133], [258, 150], [269, 152]], { tone: "b", open: true, bold: true }),
      C(223, 135, 4, { tone: "b", fill: "b" }),
      C(244, 137, 4, { tone: "b", fill: "b" }),
      C(264, 151, 4, { tone: "b", fill: "b" }),
      L(273, 145, 273, 157, { tone: "ink", bold: true }),
      C(278, 190, 5, { tone: "ink" }),
      S([[278, 153], [298, 144], [318, 153], [329, 175], [317, 194], [294, 190], [286, 173], [300, 162], [312, 170], [308, 179]], { open: true, tone: "c", bold: true }),
      S([[275, 143], [264, 119], [266, 94], [280, 79], [298, 88], [297, 112], [289, 134], [308, 122], [313, 101], [303, 83], [284, 73]], { tone: "c", open: true, bold: true }),
      S([[244, 190], [250, 220], [269, 242], [287, 254]], { open: true, tone: "warn", bold: true }),
      T(129, 272, "Dış", "c", { tone: "a", bold: true }),
      T(228, 272, "Orta", "c", { tone: "b", bold: true }),
      T(323, 272, "İç", "c", { tone: "c", bold: true }),
    ];
    const current = structures[pick];
    if (current) {
      const [x, y] = current.point;
      els.push(C(x, y, 8, { tone: "ink", dash: true }), L(x + 8, y, 358, labelY(pick), { tone: "ink", thin: true }));
    }
    structures.forEach(({ name }, index) => els.push(T(355, labelY(index), name, "e", { pick: index, bold: index === pick })));
    return { els, readout: [current?.detail ?? "Bir yapı seç. Sesi ileten yapıları, dengeyi algılayan yapılardan ayır."] };
  },
});
