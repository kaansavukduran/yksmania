export const paragraphLinkTitle = "Bir cümle hangi söze geri dönüyor?";

export const paragraphLinkSupplement = {
  title: paragraphLinkTitle,
  figureTitle: paragraphLinkTitle,
  appendSection: true as const,
  paragraphs: [
    "Bir metinde “bu değişiklik” sözüyle karşılaştığında, neyin değiştiğini söyleyen ifadeyi ara. Aynı konuda yazılmış iki cümle birbirini açıklamayabilir. Örneğin bir saat değişikliğinin kanıtı, eski ve yeni saati veren sözdür.",
    "Bu iki kısa paragrafta yazar, bilgiyi önce tanıtıp sonra ona geri dönüyor. Bir cümleyi taşı ve seçtiğin ifadenin hâlâ önce gelip gelmediğine bak. İki ayrı olay anlatıldığında anlamı koruyan birden fazla sıra kurabilirsin.",
  ],
  summary:
    "Gönderimi bul, hangi bilgiye döndüğünü söyle, ardından iki cümlenin sırasına bak. Bağımsız iki olayın kendi içindeki bağları korunduğunda ikisinin anlatım sırası değişebilir.",
};

export interface LinkSentence {
  id: string;
  start: string;
  phrase: string;
  end: string;
}

export interface ParagraphPassage {
  title: string;
  sentences: LinkSentence[];
  links: { source: string; target: string; reason: string }[];
}

export const paragraphPassages: ParagraphPassage[] = [
  {
    title: "Kütüphanede iki yenilik",
    sentences: [
      {
        id: "A",
        start: "Mahalle kütüphanesi ",
        phrase: "kapanış saatini sekizden ona aldı",
        end: ".",
      },
      {
        id: "B",
        start: "",
        phrase: "Bu değişiklik",
        end: " iş çıkışı gelenlere iki saat kazandırdı.",
      },
      {
        id: "C",
        start: "Mahalle kütüphanesinin girişine ",
        phrase: "bir okuma köşesi",
        end: " kuruldu.",
      },
      {
        id: "D",
        start: "",
        phrase: "Bu köşede",
        end: " sabah gazeteleri okunabiliyor.",
      },
    ],
    links: [
      {
        source: "A",
        target: "B",
        reason:
          "İki saat kazanılmasını açıklayan bilgi, kapanış saatinin sekizden ona alınmasıdır.",
      },
      {
        source: "C",
        target: "D",
        reason:
          "Gazetelerin nerede okunduğunu anlamak için girişteki okuma köşesini bilmek gerekir.",
      },
    ],
  },
  {
    title: "Bahçede yağmur",
    sentences: [
      {
        id: "A",
        start: "Okul bahçesinin girişine ",
        phrase: "bir yağmur ölçer",
        end: " yerleştirildi.",
      },
      {
        id: "B",
        start: "Çatının oluğu ",
        phrase: "bir depoya",
        end: " bağlandı.",
      },
      {
        id: "C",
        start: "",
        phrase: "Bu depoda",
        end: " biriken su çiçekleri sulamaya yetti.",
      },
      {
        id: "D",
        start: "",
        phrase: "Bu araçla",
        end: " öğrenciler bir gecede kaç milimetre yağış düştüğünü ölçtü.",
      },
    ],
    links: [
      {
        source: "B",
        target: "C",
        reason: "Biriken suyun yeri, oluğun bağlandığı depodur.",
      },
      {
        source: "A",
        target: "D",
        reason: "Yağışı milimetre cinsinden ölçen araç yağmur ölçerdir.",
      },
    ],
  },
];

export function readParagraphLinks(
  passage: ParagraphPassage,
  order: readonly string[],
) {
  return passage.links.map((link) => {
    const sourcePosition = order.indexOf(link.source) + 1;
    const targetPosition = order.indexOf(link.target) + 1;
    return {
      ...link,
      sourcePosition,
      targetPosition,
      introduced: sourcePosition > 0 && targetPosition > sourcePosition,
    };
  });
}
