export const phagocytosisTitle = "Bir parçacığın fagosit içindeki yolunu izle";
export const nkCellImageTitle = "Doğal öldürücü hücrenin yüzeyi";
export const inflammationTitle = "Yangı sırasında damardan dokuya geçiş";
export const interferonSignalTitle = "İnterferon sinyalini komşu hücreye izle";
export const adaptiveTCellTitle = "T hücresi için sunum ve hücresel hedef";
export const memoryTitle = "İlk karşılaşma ve antijene özgü bellek";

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
];
