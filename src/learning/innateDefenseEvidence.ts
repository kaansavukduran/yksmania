export const phagocytosisTitle = "Bir parçacığın fagosit içindeki yolunu izle";
export const nkCellImageTitle = "Doğal öldürücü hücrenin yüzeyi";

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
];
