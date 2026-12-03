import { poly, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const interpretationCausesTitle = "Yorum farkının nedenini izle";
export const interpretationCausesExample = "Nedenin gerçek mekanizması";

const causes = [
  {
    label: "İnsanın yapısı",
    flow: ["Aynı kural", "Öncelik değişir", "Ayrı yorum"],
    title: "Kişilerin öncelikleri",
    detail: ["Aynı uygulamayı ele alan iki kişiden biri kurala, diğeri uygulamanın günlük etkisine odaklanır.", "Sorunun verdiği fark kişilerin ilgi ve düşünme biçimidir."],
  },
  {
    label: "Sosyal",
    flow: ["Afet sonrası", "Ortak ihtiyaç", "Yeni çözüm"],
    title: "Toplumsal ihtiyacın değişmesi",
    detail: ["Bir afetin ardından barınma ve paylaşım için daha önce karşılaşılmamış ortak ihtiyaçlar oluşur.", "Yeni uygulama sorusunu toplumun değişen şartları doğurur."],
  },
  {
    label: "Kültürel",
    flow: ["Hediye verme", "Örf değişir", "Ayrı anlam"],
    title: "Örf ve gelenek",
    detail: ["İki topluluk, hediye vermenin anlamını kendi yerleşik gelenekleri içinde farklı okur.", "Yorum farkına yol açan unsur yerel gelenektir."],
  },
  {
    label: "Coğrafi",
    flow: ["Kış ve dağ", "Yol kapanır", "Uygulama değişir"],
    title: "İklim ve ulaşım",
    detail: ["Dağlık bir bölgede kışın kapanan yollar, bir toplu uygulamanın nasıl yürütüleceğine ilişkin yeni bir soru doğurur.", "Yer adından bağımsız olarak çevre koşulunun uygulamaya etkisi verilmiştir."],
  },
  {
    label: "Siyasi",
    flow: ["Yönetim kararı", "Yetki tartışılır", "İki görüş"],
    title: "Yönetim ve yetki",
    detail: ["İki yorum, bir yönetim kararında hangi yetkili kurumun sorumlu olduğu konusunda ayrılır.", "Fark, yönetim ve otoritenin nasıl anlaşıldığıyla ilgilidir."],
  },
  {
    label: "Dinî metin",
    flow: ["Aynı ifade", "İlk anlam veya mecaz", "Ayrı açıklama"],
    title: "Sözün hangi anlamda kullanıldığı",
    detail: ["Aynı ifadeyi değerlendiren iki yorumcudan biri kelimenin ilk anlamını, diğeri bağlama uygun mecazı temel alır.", "Yorum farkını açıklayan kanıt, ifadeye verilen anlamdır."],
  },
];

function card(y: number, label: string): El[] {
  return [
    poly([v(-3.1, y - 0.55), v(3.1, y - 0.55), v(3.1, y + 0.55), v(-3.1, y + 0.55)], {
      tone: "a", fill: "a", thin: true,
    }),
    txt(v(0, y), label, "c", { tone: "ink", bold: true }),
  ];
}

export const interpretationCausesFigure: FigureDef = {
  caption: "İleri ile örnekleri sırayla incele. Her koşulun hangi yoldan farklı yoruma yol açtığını açıkla.",
  alt: "Üç kutu seçilen örneğin koşulunu, ortaya çıkan değişikliği ve yorum sonucunu oklarla bağlı gösterir.",
  source: {
    label: "TTKB 2026 · 10.5.2",
    url: "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=62",
  },
  steps: causes.map(({ label }) => label),
  draw: (_value, step) => {
    const { flow, title, detail } = causes[step] ?? causes[0];
    return {
      els: [
        ...card(5.2, flow[0]),
        vec(v(0, 4.6), v(0, 3.22), { tone: "a" }),
        ...card(2.6, flow[1]),
        vec(v(0, 2.0), v(0, 0.62), { tone: "a" }),
        ...card(0, flow[2]),
      ],
      readout: [flow.join(" → "), title, ...detail],
    };
  },
};
