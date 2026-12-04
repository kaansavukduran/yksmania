import type { GuideSection } from "./guides/types";

export const plantMaterialPathsTitle = "Işıktan kimyasal enerjiye";
export const photoHistoryTitle = "Deneyler nasıl bilgi biriktirdi?";
export const photosynthesisEquationTitle = "Brüt ve net denklemi oku";
export const photoOxygenEvidenceTitle = "Açığa çıkan oksijenin kaynağı";
export const photosynthesisDonorTitle = "Her fotosentez oksijen vermez";
export const chloroplastCompartmentsTitle = "Kloroplastın zarfı ve iç bölmeleri";
export const photosynthesisPhotonTitle = "Işığın dalga boyu ve fotonu";
export const chlorophyllAbsorptionTitle = "Klorofil neden yeşil görünür?";

export function photonProperties(wavelengthNm: number) {
  const wavelengthMetres = wavelengthNm * 1e-9;
  const frequencyHz = 299_792_458 / wavelengthMetres;
  const energyJoules = 6.626_070_15e-34 * frequencyHz;
  return {
    frequencyThz: frequencyHz / 1e12,
    energyEv: energyJoules / 1.602_176_634e-19,
    ratioTo750Nm: 750 / wavelengthNm,
  };
}

export const photosynthesisPlantPaths = [
  { title: "Işık", readout: "Işık, yapraktaki fotosentetik tepkimelere enerji sağlar. Organik ürünün atomları madde girdilerinden gelir." },
  { title: "Su", readout: "Alınan su kökten yaprağa taşınır. Oksijenli fotosentezde açığa çıkan O₂’nin oksijen atomları sudan gelir." },
  { title: "Karbondioksit", readout: "Karbondioksit yaprağa havadan girer. CO₂’nin karbonu organik ürünün yapısına katılabilir." },
  { title: "Oksijen", readout: "Fotosentezle oluşan O₂ yapraktan havaya verilebilir. Yaprak solunumu da sürer. Ölçülen net çıkış bu iki etkinliğe bağlıdır." },
] as const;

const historyEvidence: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Tarihsel çalışma", "Öğrenilen ayrım"],
  rows: [
    ["Aristo ve Van Helmont", "Aristo hazır besinin kökten alındığını öne sürdü. Van Helmont’un ölçümleri, bitki kütlesindeki artışın tamamını toprak kaybının açıklamadığını gösterdi."],
    ["Priestley ve De Saussure", "Bitkinin hava üzerindeki etkisi ve bitki kütlesine su ile CO₂’nin katkısı ayrı araştırıldı."],
    ["Engelmann ve Blackman", "Işığın rengine bağlı etkinlik ile belirli koşullarda hızı sınırlayan etken iki ayrı sorudur."],
    ["Van Niel, Hill ve Ruben’in ekibi", "Farklı elektron vericileri, karbon bağlanmasından ayrı O₂ oluşumu ve işaretli atomun kökeni farklı kanıtlarla ilişkilendirildi."],
  ],
};

const electronDonors: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Örnek süreç", "Elektron vericisi", "Vericiden oluşan ürün"],
  rows: [
    ["Oksijenli fotosentez", "Su (H₂O)", "Oksijen gazı (O₂)"],
    ["Bazı kükürt bakterilerinde oksijensiz fotosentez", "Hidrojen sülfür (H₂S)", "Verilen modelde kükürt (S)"],
  ],
};

export const photosynthesisSourceRoleSupplements = [
  {
    title: plantMaterialPathsTitle,
    figureTitle: plantMaterialPathsTitle,
    paragraphs: [],
    summary: "Yaprakta ışığın enerjisini ve moleküllerin izlediği yolları ayrı oku. Su kökten, CO₂ havadan gelir.",
  },
  {
    title: photoHistoryTitle,
    figureTitle: photoHistoryTitle,
    paragraphs: [],
    table: historyEvidence,
    summary: "Her çalışma bir soruyu yanıtladı. Bir tarihsel yorumun sınırını o çalışmada ölçülen veriden çıkar.",
  },
  {
    title: photosynthesisEquationTitle,
    figureTitle: photosynthesisEquationTitle,
    paragraphs: [],
    summary: "Brüt denklemde 12 su girer ve 6 su çıkar. İptal sonrası net 6 su tüketilir. İki yazım da C, H ve O atomlarını korur.",
  },
  {
    title: photoOxygenEvidenceTitle,
    figureTitle: photoOxygenEvidenceTitle,
    paragraphs: [],
    summary: "Yalnız atom sayımı, çıkan oksijenin kökenini göstermez. İzotop karşılaştırması O₂’nin suyla bağını sınar.",
    workedStep: { title: "İşaretli su", index: 1 },
  },
  {
    title: photosynthesisDonorTitle,
    paragraphs: [],
    table: electronDonors,
    summary: "O₂ çıkışını yorumlarken elektron vericisine bak. Işık kullanan her fotosentetik süreç sudan O₂ oluşturmaz.",
  },
  {
    title: chloroplastCompartmentsTitle,
    figureTitle: chloroplastCompartmentsTitle,
    paragraphs: [],
    summary: "Tilakoitlerin içi lümen, onları çevreleyen sıvı ise stromadır. Örnekte granum bir tilakoit yığınıdır.",
  },
  {
    title: photosynthesisPhotonTitle,
    figureTitle: photosynthesisPhotonTitle,
    paragraphs: ["Dalga boyunu sürgüyle değiştir. Boşlukta dalga boyu kısaldıkça frekans artar. Foton enerjisi frekansla doğru orantılıdır. THz, saniyede trilyon salınıma karşılık gelen frekans birimidir. eV burada tek foton enerjisinin sayısal birimidir."],
    summary: "λ azalınca f ve E artar. Bu sayılar tek fotona aittir. Işık demetinin toplam gücü foton sayısına da bağlıdır.",
  },
  {
    title: chlorophyllAbsorptionTitle,
    figureTitle: chlorophyllAbsorptionTitle,
    paragraphs: [],
    summary: "Nitel grafikte mavi ve kırmızı bölgede soğurma güçlü, yeşilde daha düşüktür. Çizim belirli bir bitkiden alınmış ölçüm serisi değildir.",
  },
];
