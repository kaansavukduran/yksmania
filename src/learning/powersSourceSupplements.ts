export const powersAnatomyTitle = "Çarpan sayısını sıkıştıran bir yazım";
export const powersScaleTitle = "Günlük veriyi birim başına ölçekle";
export const powersDecayTitle = "Yüzde azalmadan kalan çarpana geç";
export const powersSourceAxisTitle = "10’un kuvvetlerinde gerçek konum";

export const powersSourceSupplements = [
  {
    title: powersDecayTitle,
    sheetTitle: "Toplam, kesirli üs ve yüzde azalma",
    figureTitle: powersDecayTitle,
    paragraphs: [],
  },
  {
    title: powersAnatomyTitle,
    sheetTitle: "Tanım ve parantez",
    figureTitle: powersAnatomyTitle,
    paragraphs: [],
  },
  {
    title: powersScaleTitle,
    sheetTitle: "Birim başına ölçekleme ve geri kontrol",
    figureTitle: powersScaleTitle,
    paragraphs: [],
  },
  {
    title: powersSourceAxisTitle,
    figureTitle: powersSourceAxisTitle,
    appendSection: true as const,
    paragraphs: [
      "Her işaret 10’un üssünü 3 artırır. 8,1 × 10⁸ işaretini 10⁹’un hemen solunda bul. Küçük sayıya geçince 4,2 × 10⁻⁴, 10⁻⁶ ve 10⁻³ arasına gelir.",
    ],
    summary: "Logaritmik doğruda 3 üs farkı, 1000 kat oranı gösterir. Sayının konumu 10’un o sayıyı veren üssüdür.",
  },
];
