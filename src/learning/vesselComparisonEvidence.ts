export const vesselWallTitle =
  "Atardamar, kılcal ve toplardamar kesitlerini karşılaştır";
export const vesselProfilesTitle =
  "Damarlar boyunca toplam alan, hız ve basınç";

export const vesselWallSupplements = [
  {
    title: "Duvarın bileşimi yükle ilişkilidir",
    figureTitle: vesselWallTitle,
    paragraphs: [],
  },
  {
    title: "Tek damar alanı ve toplam alan farklıdır",
    figureTitle: "Tek damar alanı ve toplam alan farklıdır",
    paragraphs: [],
  },
  {
    title: vesselProfilesTitle,
    figureTitle: vesselProfilesTitle,
    appendSection: true as const,
    paragraphs: [
      "Aorttan küçük damarlara geçerken damarlar dallanır. Tek kılcalın kesiti küçüktür, çok sayıdaki paralel kılcalın toplam kesiti büyüktür. Örnek debi 120 cm³/s ve kılcal düzeyin toplam alanı 2.800 cm² ise ortalama hız yaklaşık 0,04 cm/s çıkar.",
      "Toplam kesit ve hız grafikleri aynı örnek debiden hesaplanır. Üçüncü grafik damarlardaki ortalama basıncın tipik eğilimini temsili noktalarla gösterir. Nabız, atardamarda yayılan basınç dalgasıdır. Sistolik ve diyastolik basınç, kalp çevrimi boyunca atardamarda ölçülen üst ve alt değerlerdir.",
    ],
    summary:
      "Toplam kılcal kesiti büyürken v = Q/A ile hesaplanan hız azalır. Ortalama basınç dolaşım boyunca ayrı bir eğri izler.",
  },
];
