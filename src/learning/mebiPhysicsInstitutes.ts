import type { GuideSection, WorkedExample } from "./guides/types";

export const physicsInstitutesTitle = "Bilim kurumları hangi işlerle ilgilenir?";
export const physicsInstituteSolutionTitle = "Bir parçacık deneyinde hangi kurum örnek olur?";

export const physicsInstitutes = [
  {
    id: "TÜBİTAK", fullName: "Türkiye Bilimsel ve Teknolojik Araştırma Kurumu", focus: ["Araştırmayı destekler", "Bilim okuryazarlığı"],
    activity: "Araştırma destekleri ve bilim iletişimi", example: "Bir okulun araştırma projesi desteği ve bilim şenliği.",
  },
  {
    id: "TENMAK", fullName: "Türkiye Enerji, Nükleer ve Maden Araştırma Kurumu", focus: ["Enerji ve maden", "Radyasyon ölçümü"],
    activity: "Enerji, maden ve radyasyon araştırmaları", example: "Bir malzemenin radyasyon ölçümünde kullanılan birimin ve aracın doğrulanması.",
  },
  {
    id: "ASELSAN", fullName: "ASELSAN", focus: ["Elektronik sistemler", "Elektrooptik"],
    activity: "Elektronik ve elektrooptik sistemlerin mühendisliği", example: "Bir görüntüleme sisteminde mercekten gelen ışığın elektrik sinyaline dönüştürülmesi.",
  },
  {
    id: "CERN", fullName: "Avrupa Nükleer Araştırma Merkezi", focus: ["Hızlandırıcılar", "Parçacık deneyleri"],
    activity: "Parçacık fiziği, hızlandırıcılar ve algılayıcılar", example: "Bir parçacık çarpışmasından sonra algılayıcıda beliren izleri incelemek.",
  },
  {
    id: "NASA", fullName: "ABD Ulusal Havacılık ve Uzay Dairesi", focus: ["Havacılık araştırması", "Uzay keşfi"],
    activity: "Sivil uzay, havacılık ve Dünya gözlemi", example: "Atmosferin özelliklerini uydudan ölçmek ve zaman içindeki değişimi izlemek.",
  },
  {
    id: "ESA", fullName: "Avrupa Uzay Ajansı", focus: ["Avrupa uzay görevleri", "Uydu gözlemleri"],
    activity: "Avrupa’nın uzay görevleri, uydular ve Dünya gözlemi", example: "Bir Avrupa uydusunun gözlemlerinden deniz seviyesindeki değişimi anlamak.",
  },
];

export const physicsInstitutesSection: GuideSection = {
  title: physicsInstitutesTitle,
  figureTitle: physicsInstitutesTitle,
  paragraphs: [
    "Kurumlar araştırma yürütür, destekler veya sonuçları teknolojide kullanır. Önce soruda neyin yapıldığına bak. Bir bilim şenliği araştırma ve iletişim desteğine, bir parçacık çarpışmasının algılanması ise parçacık fiziği deneyine örnektir.",
    "Aynı alanda birden çok kurum çalışabilir. NASA ve ESA’nın ikisi de uzay görevleri düzenler ve Dünya’yı gözlemler. Sorudaki ayırıcı bilgi görevin kime ait olduğudur. Kurum adından tek bir fizik dalı çıkarmaya çalışma.",
  ],
  table: {
    layout: "table",
    rowHeaders: true,
    headers: ["Kurum", "Adı", "Örnek çalışma alanı"],
    rows: physicsInstitutes.map(({ id, fullName, activity }) => [id, fullName, activity]),
  },
};

export const physicsInstituteExample: WorkedExample = {
  title: "Çarpışma verisi hangi araştırmaya ait?",
  prompt: "Bir ekip parçacıkları hızlandırıp çarpıştırıyor ve oluşan izleri algılayıcıyla kaydediyor. Araştırma parçacıkların yapısını inceliyor. MEBİ’deki altı örnek kurumdan hangisi bu çalışma biçimiyle doğrudan eşleşir?",
  strategy: "Soruda gözlenen değişken ile kullanılan aracı birlikte oku. Burada elde edilen veri bir uydu görüntüsü değil, parçacık izidir.",
  steps: [
    { label: "Mekanizmayı tanı", expression: "Çarpışma → algılayıcı izleri", explanation: "İzler parçacıkların etkileşimlerini incelemek için kaydedilir." },
    { label: "Kurum bağını kur", expression: "Parçacık fiziği ve hızlandırıcı → CERN", explanation: "CERN bu çalışma biçimine bir örnektir. Aynı yöntem farklı laboratuvarlarda da kullanılabilir.", figureTitle: physicsInstituteSolutionTitle },
  ],
  answer: "CERN, parçacık çarpışmalarını hızlandırıcı ve algılayıcılarla araştıran örnek kurumdur.",
  check: "Sorudaki iki belirti birlikte uyuşuyor. Amaç parçacık etkileşimini incelemek, araç hızlandırıcı ve algılayıcı.",
  pitfall: "Ortada karmaşık bir aygıt olduğu için fiziksel amacını okumadan kurumu seçmek.",
};
