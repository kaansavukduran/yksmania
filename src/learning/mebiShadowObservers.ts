import type { GuideSection, WorkedExample } from "./guides/types";

export const shadowConeTitle = "Perde gölge konisinin ucunu geçerse";
export const shadowObserverTitle = "K, L ve M kaynağın neresini görür?";
export const shadowObserverSolutionTitle = "Gözün gördüğü aydınlık halka";

export const sourceRadius = 5;
export const obstacleRadius = 2;
export const sourceToObstacle = 8;
export const shadowConeTip = obstacleRadius * sourceToObstacle / (sourceRadius - obstacleRadius);

export const shadowConeCases = [
  { label: "Uçtan önce", distance: 4 },
  { label: "Tam uçta", distance: shadowConeTip },
  { label: "Uçtan sonra", distance: 9 },
] as const;

export function coneScreenAt(distance: number, luminousRadius = sourceRadius) {
  const inner = obstacleRadius - distance * (luminousRadius - obstacleRadius) / sourceToObstacle;
  const outer = obstacleRadius + distance * (luminousRadius + obstacleRadius) / sourceToObstacle;
  return { inner: Math.max(0, inner), signedInner: inner, outer, atTip: Math.abs(inner) < 1e-10 };
}

export const shadowObserverCases = [
  { label: "K", distance: 4, height: 0 },
  { label: "L", distance: 4, height: 2.5 },
  { label: "M", distance: 9, height: 0 },
] as const;

export function observerAt(index: number) {
  const observer = shadowObserverCases[index] ?? shadowObserverCases[0];
  const maskRadius = obstacleRadius * (sourceToObstacle + observer.distance) / observer.distance;
  const maskOffset = sourceToObstacle * observer.height / observer.distance;
  const relation = maskRadius >= sourceRadius + maskOffset ? "hidden"
    : maskRadius + maskOffset <= sourceRadius ? "ring"
    : "partial";
  return { ...observer, maskRadius, maskOffset, relation } as const;
}

export const shadowConeSection: GuideSection = {
  title: shadowConeTitle,
  figureTitle: shadowConeTitle,
  paragraphs: [
    "Işık veren diskin yarıçapı, önündeki opak diskin yarıçapından büyük olsun. Tam gölge, engelin arkasında daralır. Gölgenin sınırları disklere değen kenar ışınlarıyla bulunur. Bu modelde diskler paralel ve aynı eksendedir.",
    "Perde koninin ucundan önceyse ortada tam gölge, çevresinde yarı gölge vardır. Tam uçta bütün ışığı engelleyen yer bir noktaya iner. Bu nokta bir alan kaplamaz. Perde ucu geçince ışık orada da kaynağın en az bir bölümünden ulaşır.",
    "Gölgenin dış sınırı, kaynağın bir kenarını engelin karşı kenarına bağlayan ışınlarla çizilir. Perde ileri gittikçe bu sınır genişler. Dışarıya kaynağın tamamından ışık ulaşır.",
  ],
};

export const shadowObserverSection: GuideSection = {
  title: shadowObserverTitle,
  figureTitle: shadowObserverTitle,
  paragraphs: [
    "Ekrandaki gölgeyi bu kez gözün bulunduğu yerden incele. Kaynağın tamamı engelin arkasında kaldığında oradan göze ışık ulaşmaz. Kaynağı ve engeli karşılıklı iki disk olarak çiziyoruz. Gerçek küreler de benzer örtülme örüntüsü gösterir.",
    "K eksen üzerinde ve engelin yakınındadır. Engel kaynağın bütününü kaplar. L aynı uzaklıkta fakat eksenin yukarısındadır. Engel alt tarafa kaymış gibi görünür, kaynağın bir bölümü seçilir. M eksen üzerinde daha uzaktadır. Ortadaki örtülü disk küçülür ve kaynağın kenarı halka olarak görünür.",
    "Yan görünüşte gözden engelin iki kenarına uzanan doğrular, kaynağın gözden saklanan aralığını sınırlar. Ön görünüş yalnız kaynağın içinde kalıp engel tarafından örtülen bölgeyi tarar.",
  ],
};

export const shadowObserverExample: WorkedExample = {
  title: "Kaynağın çevresini hangi gözlemci görür?",
  prompt: "Merkezleri aynı doğru üzerindeki ışıklı diskin yarıçapı 5 m, opak diskin yarıçapı 2 m. Araları 8 m. K ve M eksen üzerinde, opak diskten sırasıyla 4 ve 9 m ötede. Kaynağın ortası kapalı kalırken çevresini kim görür?",
  strategy: "Gözden geçen kenar doğrularını kaynak düzlemine uzat. Kaynak düzlemindeki engel izdüşümünün yarıçapını 5 m ile karşılaştır.",
  steps: [
    { label: "K’nın bakışı", expression: "2·(8+4)/4 = 6 m", explanation: "Engelin 6 m yarıçaplı izdüşümü, 5 m yarıçaplı kaynağı bütünüyle örter." },
    { label: "M’nin bakışı", expression: "2·(8+9)/9 = 34/9 m", explanation: "İzdüşüm 5 m’den küçüktür. Merkezler aynı hizada olduğu için kaynak çevresinden ışık görülebilir.", figureTitle: shadowObserverSolutionTitle },
  ],
  answer: "M, ışıklı diskin çevresini bir halka olarak görür.",
  check: "K’da örtülen alan kaynağın tamamıdır. M’de ışık kaynağının r = 34/9 m ile r = 5 m arasındaki bölümü görünür.",
  pitfall: "Gözlemci uzaklaştıkça kaynağı gizleyen disk izdüşümünün büyüdüğünü düşünmek.",
};

export const equalShadowTitle = "Geniş kaynakta görünür kısmı düşün";
export const equalShadowExampleTitle = "Eş boyutlu disklerde hangi gölge genişler?";

export const equalShadowExample: WorkedExample = {
  title: equalShadowExampleTitle,
  prompt: "Aynı eksendeki ışıklı ve opak disklerin yarıçapları 2 m, aralarındaki mesafe 8 m. Perde opak diskten 4 m ötede iken 10 m öteye taşınıyor. Tam gölge yarıçapı ve yarı gölgenin dış yarıçapı nasıl değişir?",
  strategy: "Önce karşılıklı aynı taraftaki kenarları birleştir. Dış kenar için kaynağın öbür tarafındaki kenardan gelen ışını izle.",
  steps: [
    {
      label: "İç sınır",
      expression: "Rtam = 2 m",
      explanation: "İki diskin aynı taraftaki uçlarından geçen sınırlar paralel. Perde ileri gitse de tam karanlık dairenin yarıçapı 2 m kalır.",
      figureTitle: equalShadowTitle,
    },
    {
      label: "Dış sınır",
      expression: "Rdış = 2 + (2 + 2)d/8; d = 4 m iken 4 m, d = 10 m iken 7 m",
      explanation: "Dışa açılan sınır çizgisi, kaynağın bir kenarıyla engelin karşı kenarını birleştirir. Perde uzaklaştıkça bu çizgi eksenden ayrılır.",
    },
  ],
  answer: "Tam gölge yarıçapı 2 m kalır. Yarı gölgenin dış yarıçapı 4 m’den 7 m’ye çıkar.",
  check: "İki konumda da iç daire aynı büyüklükte. Yarı gölge halkasının dışı perdede daha uzağa gider.",
  pitfall: "İç ve dış kenarlar iki farklı ışın çizgisinden gelir. İkisini aynı uzaklıkla birlikte küçültme.",
};

export const equalShadowSupplement = {
  title: equalShadowTitle,
  figureTitle: equalShadowTitle,
  paragraphs: [
    "Işıklı disk ile opak disk aynı büyüklükte ve aynı eksende olsun. Birbirine bakan aynı taraftaki kenarlardan gelen sınır çizgileri paralel gider. Bu yüzden tam gölge silindir biçimindedir ve perde ne kadar ötede olursa olsun iç dairenin yarıçapı değişmez.",
    "Dış sınır karşılıklı kenarlardan çizilir. Bu çizgiler açıldığı için perdeyi ileri taşıdıkça yarı gölge halkası genişler.",
  ],
  summary: "Diskler eş boyutluyken tam gölgenin iç sınırı paralel, yarı gölgenin dış sınırı açıktır. Perdeyi uzaklaştırınca iç daire aynı kalır, dış daire büyür.",
  examples: [equalShadowExample],
};
