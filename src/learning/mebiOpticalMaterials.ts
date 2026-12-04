import type { GuideSection, WorkedExample } from "./guides/types";

export const opticalMaterialTitle = "Işık geçer mi, görüntü seçilir mi?";
export const opticalMaterialExampleTitle = "Buzlu camda ışınların yönü dağılır";
export const opticalMaterialPhotoTitles = ["Saydam camdan görünen yüzey", "Buzlu camdan geçen gün ışığı", "Opak metal levhanın önü"] as const;

export const opticalMaterialCases = [
  { label: "Saydam cam", output: "Görüntü seçilir", detail: "Düz, temiz cam ışığın önemli bir bölümünü geçirir. Bu örnekte arkasındaki şeklin çizgileri seçilebilir." },
  { label: "Buzlu cam", output: "Işık var, ayrıntı bulanık", detail: "Buzlu cam ışık geçirir. Işığın çeşitli yönlere dağılması arka plandaki ayrıntıların seçilmesini zorlaştırır." },
  { label: "Metal levha", output: "Işık geçmez", detail: "Levha görünür ışığı geçirmez. Işığın bir bölümü geri yansıyabilir veya malzeme tarafından soğurulabilir." },
] as const;

export const opticalMaterialSection: GuideSection = {
  title: opticalMaterialTitle,
  figureTitle: opticalMaterialTitle,
  paragraphs: [
    "Bir cismin arkasını görmek için oradan gelen ışığın göze ulaşması gerekir. Saydam malzeme ışığı geçirirken görüntünün ayrıntılarının korunmasına izin verir. Buzlu cam gibi yarı saydam malzemede ışık dağılır. Arka taraf aydınlık görünse de görüntü ayrıntıları silikleşebilir.",
    "Opak malzeme bu örnekte görünür ışığı arkasına geçirmez. Metal levhanın ön yüzeyini görebiliriz, çünkü bir miktar ışık levhadan gözümüze geri yansır. Parlak yüzey, ışığın içine geçip arkaya çıktığını göstermez.",
    "Üç levhaya aynı yönden ışık gönder ve arka taraftaki ışınları karşılaştır. Çizim ışınların yönünü gösterir. Ok sayısından bir geçirgenlik yüzdesi ölçülmez. Gerçek malzemenin geçirdiği miktar kalınlık, yüzey ve dalga boyuna bağlıdır.",
  ],
};

export const opticalMaterialPhotoSections = [
  { title: opticalMaterialPhotoTitles[0], figureTitle: opticalMaterialPhotoTitles[0], paragraphs: ["Fotoğrafta ahşap desen, saydam levhanın bulunduğu bölgede de seçiliyor."], summary: "Saydam levhanın arkasındaki ahşap desen seçilebiliyor.", appendSection: true },
  { title: opticalMaterialPhotoTitles[1], figureTitle: opticalMaterialPhotoTitles[1], paragraphs: ["Pencereden gün ışığı geliyor. Dışarıdaki ayrıntılı bir görüntü buzlu camdan görünmüyor."], summary: "Buzlu pencere dışarıdan ışık alır ve dışarıdaki ayrıntıları dağıtır.", appendSection: true },
  { title: opticalMaterialPhotoTitles[2], figureTitle: opticalMaterialPhotoTitles[2], paragraphs: ["Metal yüzey ışığı geri yansıtır. Levhanın arkası yalnız deliklerin açık bıraktığı yerlerde görülür."], summary: "Opak levhadan ışık geçmez. Delik, ışığın levhaya uğramadan geçtiği boşluktur.", appendSection: true },
] satisfies (GuideSection & { summary: string; appendSection: true })[];

export const opticalMaterialExample: WorkedExample = {
  title: "Pencere aydınlık ama arkasındaki yazı niçin okunmuyor?",
  prompt: "Aynı yazı düz camın arkasında okunuyor. Düz cam yerine buzlu cam konunca aydınlık hâlâ görülüyor, yazının kenarları seçilmiyor. Işığın cama ne yaptığına bakarak farkı açıkla.",
  strategy: "Işığın geçmesiyle ayrıntının korunmasını iki ayrı gözlem olarak düşün.",
  steps: [
    { label: "Aydınlık", explanation: "Camın arkasından ışık ulaştığına göre cam bütün ışığı kesmiyor." },
    { label: "Ayrıntı", explanation: "Işınlar düzensiz yönlere yayıldığında yazının kenarları birbirine karışabilir.", figureTitle: opticalMaterialExampleTitle },
  ],
  answer: "Buzlu cam ışık geçirir, ancak dağılım arttığı için yazının ayrıntıları görünmez hâle gelebilir.",
  check: "Buzlu camı seç. Şemada ışığın camın sonrasında devam ettiğini ve yön çeşitliliğini gör.",
  pitfall: "Arkadaki yazı okunmuyor diye camın görünür ışığın tamamını durdurduğunu sanmak.",
};
