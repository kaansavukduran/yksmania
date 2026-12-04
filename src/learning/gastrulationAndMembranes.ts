import type { GuideSection } from "./guides/types";

export const gastrulationTitle = "Gastrulasyon üç tabakayı kurar";
export const embryonicMembranesTitle = "Embriyo dışı zarların her birine ayrı görev ver";

export const gastrulationStages = [
  {
    name: "İlkel çizgi",
    detail: "İnsan embriyosunun üst yüzündeki epiblast hücreleri ilkel çizgiye yönelir. Konum çizimi embriyonik diski üstten gösterir.",
  },
  {
    name: "Endoderm yerleşir",
    detail: "İlkel çizgiden içeri geçen ilk hücrelerin bir bölümü alt katmandaki hipoblast hücrelerinin yerini alır. Embriyonun kalıcı endodermi kurulur.",
  },
  {
    name: "Üç tabaka oluşur",
    detail: "Başka hücreler iki katmanın arasına yayılıp mezodermi oluşturur. Üstte kalan epiblast hücreleri ektoderm olur. Üstten alta sıra ektoderm, mezoderm, endodermdir.",
  },
] as const;

export const embryonicMembranes = [
  {
    name: "Koryon",
    detail: "En dıştaki zardır. Villuslarıyla plasentanın fetal bölümüne katılır.",
    table: ["Embriyoyu ve diğer zarları dıştan çevreler.", "Plasentanın fetal bölümüne katkı verir."],
  },
  {
    name: "Amniyon",
    detail: "Embriyoyu saran amniyon boşluğunun sınırıdır. İçindeki sıvı mekanik etkileri azaltmaya katkı verir.",
    table: ["Embriyonun üstündeki sıvı boşluğunu çevreler.", "Amniyon sıvısı mekanik etkileri azaltır."],
  },
  {
    name: "Yolk kesesi",
    detail: "Vitellüs kesesi de denir. İnsanda erken kan hücresi oluşumuna katkı verir.",
    table: ["Erken embriyonun alt tarafındaki küçük kese.", "Erken kan hücresi üretiminde görev alır."],
  },
  {
    name: "Allantoyis",
    detail: "Bağlantı sapına uzanan küçük bir yapıdır. Göbek bölgesinin ve mesaneyle ilişkili gelişim yollarının oluşumuna katkı verir.",
    table: ["Bağlantı sapına doğru uzanır.", "Göbek bölgesi gelişimine katkı verir."],
  },
] as const;

const membraneTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Yapı", "Konum", "Katkı"],
  rows: embryonicMembranes.map(stage => [stage.name, ...stage.table]),
};

export const gastrulationMembraneSupplements = [
  {
    title: gastrulationTitle,
    figureTitle: gastrulationTitle,
    paragraphs: [
      "İnsan embriyosunda üç tabaka, disk üzerindeki ilkel çizgiden hücrelerin geçip yer değiştirmesiyle oluşur. Diğer hayvanların blastopor çizimleri hücre hareketine örnek verir. İnsandaki yapıları adlandırırken ilkel çizgi ve embriyonik disk kullanılır.",
    ],
    summary: "İlkel çizgiden içeri geçen hücreler endoderm ve mezodermi, üst katmanda kalanlar ektodermi oluşturur.",
  },
  {
    title: embryonicMembranesTitle,
    figureTitle: embryonicMembranesTitle,
    table: membraneTable,
    paragraphs: [
      "Koryon, amniyon, yolk kesesi ve allantoyisi aynı kesitte seç. Her adımda yalnız bir yapının sınırı ve görevi öne çıkar.",
    ],
    summary: "Koryon dışta, amniyon embriyo çevresinde, yolk kesesi altta, allantoyis bağlantı sapına doğru uzanır.",
  },
];
