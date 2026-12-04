import {
  aboGroupObservationTitle,
  aboGroupTable,
  immuneBindingTitle,
  rhMarkerTitle,
} from "./bloodGroupEvidence";

export const lymphocyteBloodSmearTitle =
  "Kan yaymasında alyuvar ve lenfositi ayır";
export const neutrophilBloodSmearTitle = "Nötrofilin loblu çekirdeğini gör";
export const erythrocyteProfileTitle = "Alyuvarın iki yüzündeki çöküklüğü bul";
export const plasmaSerumTitle = "Plazma ile serumu ayır";
export const clotFormationTitle = "Hasarlı damarda tıkaçtan fibrin ağına";

export const bloodObservationSupplements = [
  {
    title: aboGroupObservationTitle,
    figureTitle: aboGroupObservationTitle,
    table: aboGroupTable,
    paragraphs: [],
  },
  {
    title: immuneBindingTitle,
    figureTitle: immuneBindingTitle,
    appendSection: true as const,
    paragraphs: [
      "Antijen, bir antikorun tanıyabildiği bir yüzey özelliğidir. Anti-A antikoru A antijenine bağlanabilir. Bir antikor birden fazla alyuvarla bağ kurduğunda, hücreleri birbirine bağlayan köprüler oluşur. Bu yolla ortaya çıkan kümelenmeye aglütinasyon denir.",
      "ABO antikorları plazmada dolaşır, A ve B antijenleri alyuvarın yüzeyindedir. Anti-A, B antijeni üzerinden aynı köprüyü kuramaz. Şekli değiştirerek hangi uçların bağlandığını kontrol et.",
    ],
    summary:
      "Anti-A A işaretini tanır. Çok sayıda antikor köprüsü alyuvarları birbirine bağlayabilir.",
  },
  {
    title: rhMarkerTitle,
    figureTitle: rhMarkerTitle,
    appendSection: true as const,
    paragraphs: [
      "RhD, alyuvarın yüzeyindeki D antijenine göre adlandırılır. D varsa RhD pozitif, D yoksa RhD negatiftir. Kişinin ABO grubunu belirleyen A veya B işaretleri ayrı özelliklerdir.",
      "D antijeni taşımayan bir kişinin bağışıklık sistemi bu antijenle karşılaşırsa anti-D geliştirebilir. Bu, ABO tablosundaki olağan anti-A ve anti-B dağılımıyla aynı durum değildir.",
    ],
    summary:
      "Aynı A grubu, alyuvarın D antijenine göre RhD pozitif veya negatif olabilir.",
  },
  {
    title: "Plazma, serum ve hematokrit",
    figureTitle: "Plazma, serum ve hematokrit",
    paragraphs: [],
  },
  {
    title: plasmaSerumTitle,
    figureTitle: plasmaSerumTitle,
    appendSection: true as const,
    paragraphs: [
      "Kanın yarıdan biraz fazlası örnekte sıvı plazmadır. Plazmanın büyük bölümü sudur. Suda iyonlar, glikoz, hormonlar, atıklar ve albümin, antikor ya da fibrinojen gibi proteinler bulunabilir.",
      "Pıhtı oluşması önlenen kan ayrıldığında sıvı bölüm plazmadır. Kan pıhtılaştıktan sonra geride kalan sıvı serumdur. Fibrinojen pıhtıda fibrin ağına katıldığı için serumda bulunmaz.",
    ],
    summary:
      "Plazmada fibrinojen bulunur. Serum, pıhtı oluştuktan sonra kalan sıvıdır.",
  },
  {
    title: lymphocyteBloodSmearTitle,
    figureTitle: lymphocyteBloodSmearTitle,
    appendSection: true as const,
    paragraphs: [
      "Kan yaymasının ortasındaki koyu, yuvarlak çekirdekli hücre bir lenfosittir. Çevresindeki daha açık halkalar alyuvarlardır. Olgun alyuvarlarda çekirdek bulunmaz. Alyuvarın orta bölümünün ince olması, bu boyalı örnekte açık bir merkez olarak görülür.",
    ],
    summary:
      "Lenfositte koyu çekirdek, alyuvarda açık merkez seçilir. Görüntü tek bir yayma alanına aittir.",
  },
  {
    title: erythrocyteProfileTitle,
    figureTitle: erythrocyteProfileTitle,
    appendSection: true as const,
    paragraphs: [
      "Alyuvarın iki yüzü merkeze doğru çöker. Ortanın ince, kenarın daha kalın olduğunu yandan kesitte görebilirsin. Hemoglobin, alyuvarda oksijenin büyük kısmını taşır. Mitokondrisi olmayan olgun alyuvar ATP üretiminde glikolize dayanır.",
    ],
    summary:
      "İki yüzü içe çöken disk biçimi, merkezde ince bir bölge oluşturur.",
  },
  {
    title: neutrophilBloodSmearTitle,
    figureTitle: neutrophilBloodSmearTitle,
    appendSection: true as const,
    paragraphs: [
      "Bu boyalı kan yaymasında mavi ok, çekirdeği birkaç loba ayrılan bir nötrofili gösterir. Nötrofil bir akyuvar türüdür ve doğuştan gelen savunmada fagositoza katılır. Lenfosit fotoğrafındaki daha yuvarlak çekirdek ile biçimini karşılaştır.",
    ],
    summary:
      "Nötrofilin loblu çekirdeği lenfositin yuvarlak çekirdeğinden ayrılır.",
  },
  {
    title: "Pıhtılaşma zinciri ve fibrin ağı",
    figureTitle: "Pıhtılaşma zinciri ve fibrin ağı",
    paragraphs: [],
  },
  {
    title: clotFormationTitle,
    figureTitle: clotFormationTitle,
    appendSection: true as const,
    paragraphs: [
      "Damarın iç yüzeyi zedelenince alttaki kolajen açığa çıkar. Kemik iliğinde megakaryositlerden ayrılan çekirdeksiz trombositler bölgeye tutunup kümelenir. İlk tıkaç kan kaybını sınırlamaya yardımcı olur.",
      "Sonraki aşamada pıhtılaşma proteinleri trombin oluşmasını sağlar. Trombin plazmadaki çözünür fibrinojeni fibrine çevirir. Fibrin iplikleri ilk tıkacı çevreleyen bir ağ kurar. Hemofili A’da faktör VIII, hemofili B’de faktör IX eksikliği bu protein zincirini etkiler.",
    ],
    summary:
      "Önce trombosit tıkacı kurulur. Ardından trombin, fibrin ağının oluşmasını sağlar.",
  },
];
