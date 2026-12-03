export const poreMicrographTitle = "Açık ve kapanmış stomayı mikroskopta karşılaştır";
export const guardCellDetailTitle = "Bekçi hücresinin açıklığını ve çeperini incele";

export const guardCellDetailSteps = [
  {
    title: "Gözenek ve hücreler",
    detail: "Açıklık iki bekçi hücresinin arasındadır. Stomadan CO₂, O₂ ve su buharı farklı yönlerde geçebilir.",
  },
  {
    title: "İç ve dış çeper",
    detail: "Birçok çiçekli bitkide gözenek tarafındaki çeper daha kalındır. Çeperin yapısı ve liflerin yönü, turgor artışını açıklığın genişlemesine dönüştürmeye yardım eder.",
  },
  {
    title: "Hücre içi yapılar",
    detail: "Koful su ve çözünenleri içerir. Kloroplastlar ve çekirdek bekçi hücresine aittir. Bunlar iki hücre arasındaki açıklığın içinde bulunmaz.",
  },
];

export const stomaFormSupplements = [
  {
    title: poreMicrographTitle, figureTitle: poreMicrographTitle, appendSection: true as const,
    paragraphs: [
      "Fare kulağı teresi (Arabidopsis thaliana) yaprağındaki A ve B görüntülerinin ortasında iki bekçi hücresi arasındaki açıklık var. A’da açıklık daha geniş, B’de daha dar. Kırmızı çizgiler, deneyde açıklığın uzunluğuna dik ölçülen genişliği gösterir. Ölçek çubuğu 3 µm’dir.",
      "Çevrede düzensiz kenarlı epidermis hücrelerini gözle. İki örneğin açıklığını aynı büyütmede karşılaştırabilirsin. Fotoğraflar aynı gözenekteki açılma hareketinin ardışık kareleri değildir.",
    ],
    summary: "Mikroskopta A’nın açıklığı B’den daha geniştir. Genişliği kırmızı çizgi yönünde, iki bekçi hücresi arasında karşılaştır.",
  },
  {
    title: guardCellDetailTitle, figureTitle: guardCellDetailTitle, appendSection: true as const,
    paragraphs: [
      "Stoma çevresinde özel epidermis hücreleri olan iki bekçi hücresi bulunur. Bekçi hücrelerindeki artan iyon ve diğer çözünen miktarı hücrenin su potansiyelini düşürebilir. Su girdiğinde turgor yükselir. Birçok çiçekli bitkide iç ve dış çeperin kalınlık farkı, selüloz liflerinin yönü ve komşu hücrelerin etkisi gözenek hareketine katkı verir.",
      "Çizim epidermis hücrelerini, kalın ve ince çeperi, çekirdeği, kloroplastı ve kofulu gösterir. İyon, su ve turgor basamaklarını önceki modelde sırayla dene. Stoma çoğunlukla önemli bir su buharı yoludur. Kütikula ve lentisellerden kayıp da olabilir. Toplam kaybın oranı tür ve koşula bağlıdır.",
    ],
    summary: "Bekçi hücresine su girince artan turgor, çeper yapısı ve çevre hücreleriyle birlikte açıklığı değiştirebilir.",
  },
];
