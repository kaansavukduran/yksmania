export const sailObservationTitle = "Yelkeni açık teknenin yana yatışı";
export const stormRoofTitle = "Fırtınadan sonra açılan çatı";

export const flowPressureObservationSupplements = [
  {
    title: sailObservationTitle,
    figureTitle: sailObservationTitle,
    appendSection: true as const,
    paragraphs: [
      "Fotoğrafta yelkenleri açık teknenin direği ve gövdesi yana yatıyor. Su yüzeyini referans alarak bu eğimi görebilirsin.",
      "Yelken üzerindeki kuvvetin öne ve yana etkisini kuvvet çiziminde karşılaştır. Teknenin yana yatması, yelken kuvvetinin oluşturduğu döndürme etkisi ve gövdenin suyla etkileşimiyle ilgilidir. Fotoğraftan kuvvetin sayısal değerini okuyamayız.",
    ],
    summary: "Fotoğraf yana yatışı gösterir. İleri ve enine kuvvet bileşenlerini kuvvet çiziminden oku.",
  },
  {
    title: stormRoofTitle,
    figureTitle: stormRoofTitle,
    appendSection: true as const,
    paragraphs: [
      "Floyd Kasırgası’ndan sonra çekilen fotoğrafta çatının bir bölümü açılmış. Hasar, üstten ve alttan etkiyen basınçların oluşturduğu kuvveti tartışmak için bir gözlem sunar.",
      "Çatı üzerindeki net basınç kuvveti, biçime ve rüzgâr yönüne bağlıdır. Bağlantı dayanımı ve çatının ağırlığı da hareketi etkiler. Basınç farkının örnek hesabını Çatı, kanat ve şemsiye çiziminde incele.",
    ],
    summary: "Basınç farkı çatıyı yukarı itebilir. Hareketi belirlerken ağırlığı ve bağlantıları da hesaba kat.",
  },
];
