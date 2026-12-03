import type { GuideSection } from "./guides/types";

export const hormoneExamplesTitle = "Hormonları ölçülen etkiye göre karşılaştır";
export const blueberryControlTitle = "Yaban mersini çelikleri: su verilen kontrol";
export const blueberryAuxinTitle = "Yaban mersini çelikleri: IBA verilen grup";
export const blueberryResultsTitle = "Bir deneyde ölçülen üç ayrı kök sonucu";
export const blueberryStudyUrl = "https://doi.org/10.1186/s12870-020-02398-0";

export const hormoneExamples = [
  { name: "Oksin", target: "Kök oluşumu", tissue: "root", readout: "Uygun koşulda oksin, bir gövde çeliğinde yeni köklerin oluşmasına katkı verebilir. Aynı doz her dokuda aynı yanıtı oluşturmaz." },
  { name: "Giberellin", target: "Gövde uzaması", tissue: "stem", readout: "Bazı sürgünlerde giberellin iki düğüm arasındaki bölümün uzamasına katkı verir. Bazı tohumlarda çimlenme sürecine de katılır." },
  { name: "Sitokinin", target: "Yeni sürgün", tissue: "bud", readout: "Sitokinin hücre bölünmesine katılır. Doz ve oksin düzeyiyle birlikte uygun dokuda sürgün oluşumuna katkı verebilir." },
  { name: "Absisik asit", target: "Stoma kapanması", tissue: "leaf", readout: "Su kısıtı koşulunda absisik asit, bekçi hücrelerinde stomayı kapatan sinyallerin bir parçasıdır. Bazı tohumlarda dormansiye de katkı verir." },
  { name: "Etilen", target: "Meyve olgunlaşması", tissue: "fruit", readout: "Gaz hâlindeki etilen bazı meyvelerin olgunlaşmasına katkı verir. Sürgün uzamasına etkisi aynı bağlamda incelenmez." },
] as const;

const experimentTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Ölçüm", "Deney sonucu"],
  rows: [
    ["Köklenen çeliklerin oranı", "IBA grubunda daha yüksek. Fark istatistiksel olarak anlamlı bulundu."],
    ["Çelik başına ortalama kök sayısı", "IBA grubunda daha yüksek. Fark istatistiksel olarak anlamlı bulundu."],
    ["Ortalama kök uzunluğu", "Gruplar arasında istatistiksel olarak anlamlı bir fark gösterilemedi."],
  ],
};

const doseTitle = "Doz–yanıt ilişkisini organla birlikte oku";
export const auxinExperimentSupplements = [
  {
    title: hormoneExamplesTitle, figureTitle: hormoneExamplesTitle, appendSection: true as const,
    paragraphs: ["Hormon adını tek başına büyüme hızı olarak okuma. Örnekte hangi organın ve hangi olayın izlendiğine bak. Çizimdeki bir hormon başka dokuda veya farklı bir dozda başka bir sonuçla ilişkilendirilebilir."],
    summary: "Aynı hormon farklı işlevlere katılabilir. Bir deneyin yanıtını hormon, doku, doz ve ölçülen olayla birlikte söyle.",
  },
  {
    title: blueberryControlTitle, figureTitle: blueberryControlTitle, appendSection: true as const,
    paragraphs: [
      "Kontrol grubundaki Biloxi yaban mersini çeliklerine iyonları giderilmiş su uygulanmış. Üst sırada gövdeler, alt sırada kök dipleri büyütülmüş. Beyaz uzunluk çubukları üst sırada 2 cm, yakın planda 5 mm’yi gösterir. Birkaç kontrol çeliğinde de kök oluşmuştur.",
    ],
    summary: "Kontrol, hormon uygulaması olmadan görülen köklenmeyi gösterir. İki yakınlaştırma için ölçek çubukları ayrıdır.",
  },
  {
    title: blueberryAuxinTitle, figureTitle: blueberryAuxinTitle, appendSection: true as const,
    paragraphs: [
      "Deney grubu bir oksin olan indol-3-bütirik asit (IBA) almıştır. Kökler kesilmiş gövde tabanından çıktığı için adventif kök olarak adlandırılır. Görselde birçok çeliğin dip bölgesinde daha yoğun kök görülür. Fotoğraftaki örnekleri ölçüm sonuçlarıyla karşılaştır.",
    ],
    summary: "IBA uygulanan çeliklerin birçoğunda daha yoğun kök görülür. Fotoğraf, saha koşulları ve başka dozlar için bir uygulama kuralı vermez.",
  },
  {
    title: blueberryResultsTitle, paragraphs: [
      "Köklenme oranı, köklenen çeliklerin tüm çeliklere oranıdır. Çelik başına kök sayısı, bir çelikte kaç kök oluştuğuna bakar. Bunların ikisi de kök uzunluğundan ayrıdır. Araştırmacılar üç tekrarın ortalamalarını karşılaştırdı. Fotoğraftaki örnekler bütün tekrarları göstermiyor.",
    ], table: experimentTable, appendSection: true as const,
    summary: "Bu deneyde köklenme oranı ve kök sayısı arttı. Ortalama kök uzunluğu için anlamlı fark gösterilmedi. Her sonuç ayrı ölçüldü.",
  },
  { title: doseTitle, figureTitle: doseTitle, paragraphs: [] },
];
