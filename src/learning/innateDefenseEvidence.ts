import type { GuideSection } from "./guides/types";

export const phagocytosisTitle = "Bir parçacığın fagosit içindeki yolunu izle";
export const nkCellImageTitle = "Doğal öldürücü hücrenin yüzeyi";
export const nkContactPhotoTitle = "Doğal öldürücü hücrenin hedefle teması";
export const inflammationTitle = "Yangı sırasında damardan dokuya geçiş";
export const interferonSignalTitle = "İnterferon sinyalini komşu hücreye izle";
export const adaptiveTCellTitle = "T hücresi için sunum ve hücresel hedef";
export const memoryTitle = "İlk karşılaşma ve antijene özgü bellek";
export const activePassiveTitle = "Aktif kazanım ile hazır antikor desteği";
export const immuneResponseTargetTitle = "Alerji, otoimmünite ve bağışıklık yetersizliği";

const protectionTypes: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Özellik", "Aktif", "Pasif"],
  rows: [
    ["Yanıtın kaynağı", "Kişinin kendi bağışıklık yanıtı", "Hazır antikor"],
    ["Örnek", "Aşı veya doğal karşılaşma", "Anneden geçen IgG"],
    ["Başlangıç", "Yanıtın gelişmesi zaman alır", "Daha hızlı başlayabilir"],
    ["Bellek", "Özgül bellek oluşabilir", "Aktarım kendi başına bellek oluşturmaz"],
  ],
};

const responseTargets: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Durum", "Yanıtta ne değişir?"],
  rows: [
    ["Alerji", "Polen gibi genelde zararsız bir dış etkene uygunsuz bir yanıt gelişir."],
    ["Otoimmünite", "Yanıt vücudun kendi yapılarından birini hedefler."],
    ["Bağışıklık yetersizliği", "Koruyucu yanıtın bir veya birkaç bileşeni yetersiz çalışır."],
  ],
};

export const innateDefenseSupplements = [
  {
    title: phagocytosisTitle,
    figureTitle: phagocytosisTitle,
    appendSection: true as const,
    paragraphs: [
      "Fagosit, çevresindeki bir parçacığı tanıyıp zarının uzantılarıyla sarabilir. Zar kapanınca parçacık hücrenin içinde fagozom adı verilen zarlı bir bölmeye alınır. Lizozom sindirim enzimleri taşır. Bu iki bölme birleştiğinde enzimler parçacığı daha küçük parçalara ayırabilir.",
      "Sindirilmeden kalan bazı maddeler hücre dışına bırakılır. Şekilde önce içeri alınan parçacığı, sonra enzimi getiren lizozomu bul. Birleşme, sindirim ve dışarı bırakma üç ayrı adımdır.",
    ],
    summary:
      "Tanıma ve çevreleme, fagozom oluşumu, lizozomla birleşme, parçalanma ve kalıntının atılması sırayla izlenir.",
  },
  {
    title: nkCellImageTitle,
    figureTitle: nkCellImageTitle,
    appendSection: true as const,
    paragraphs: [
      "Taramalı elektron mikroskobu, insan doğal öldürücü hücresinin (NK) yüzeyindeki çıkıntıları gösterir. Fotoğraf sonradan renklendirilmiştir. NK hücreleri bazı anormal hücrelerle temas ederek programlı hücre ölümüne katkı verir.",
    ],
    summary:
      "Fotoğrafta bir insan NK hücresinin yüzeyi görünür. NK hücresi bazı hedef hücrelerle temas ederek apoptozu başlatabilir.",
  },
  {
    title: nkContactPhotoTitle,
    figureTitle: nkContactPhotoTitle,
    appendSection: true as const,
    paragraphs: [
      "Alt sıradaki d panelinde NK etiketi doğal öldürücü hücreyi, target etiketi hedef hücreyi gösterir. İki hücrenin temas ettiği sınırı bul. Mikrograf temas anından bir kesit gösterir.",
    ],
    summary: "Gerçek mikrografta doğal öldürücü hücreyi ve temas ettiği hedefi kendi etiketlerinden bulabilirsin.",
  },
  {
    title: inflammationTitle,
    figureTitle: inflammationTitle,
    appendSection: true as const,
    paragraphs: [
      "Doku zedelenince mast hücreleri histamin gibi haberci moleküller salabilir. Yerel damarlar genişler ve daha geçirgen olabilir. Bu ortamda sıvı doku aralığına geçer. Kızarıklık, ısı ve şişme bu olayların gözlenebilen sonuçlarıdır.",
      "Bölgeye çağrılan fagositler kan damarından dokuya geçer. Bazı fagositler kalıntıları içeri alarak temizlemeye katkı verir. Bu hücre geçişini, damar duvarından sıvının çıkışıyla karıştırmamak için çizimde ikisini ayrı adımda izle.",
    ],
    summary:
      "Yerel damar genişlemesi, sıvı geçişi ve fagosit göçü yangının ayrı adımlarıdır.",
  },
  {
    title: interferonSignalTitle,
    figureTitle: interferonSignalTitle,
    appendSection: true as const,
    paragraphs: [
      "İnterferonlar hücreler arasındaki bağışıklık haberleşmesine katılan proteinlerdir. Bazı etkilenen hücreler çevrelerine interferon salar. Komşu hücreler sinyali algıladığında kendi antiviral savunma yanıtlarını başlatabilir.",
    ],
    summary:
      "Bir hücrenin dışarı verdiği interferon sinyali komşu hücrede savunma yanıtını destekler.",
  },
  {
    title: adaptiveTCellTitle,
    figureTitle: adaptiveTCellTitle,
    paragraphs: [],
    summary:
      "Çizimde yardımcı T hücresinin sinyalini ve sitotoksik T hücresinin uygun hedefle temasını karşılaştır.",
  },
  {
    title: memoryTitle,
    figureTitle: memoryTitle,
    paragraphs: [],
    summary:
      "A’ya özgü bellek yeniden A görüldüğünde yanıtı hızlandırabilir. B ile ilk karşılaşmada B’ye özgü birincil yanıt gelişir.",
  },
  {
    title: activePassiveTitle,
    paragraphs: [],
    summary: "Hazır antikor kısa sürede destek verebilir. Özgül belleğin oluşması kişinin kendi bağışıklık yanıtıyla ilişkilidir.",
    table: protectionTypes,
  },
  {
    title: immuneResponseTargetTitle,
    paragraphs: [],
    summary: "Bir soruda önce yanıtın neyi hedeflediğini ve savunmanın yeterli çalışıp çalışmadığını belirle.",
    table: responseTargets,
  },
];
