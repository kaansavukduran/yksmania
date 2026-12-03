import type { AcademyEpisode } from "./academyEpisodes";
import { personalCareTitle } from "./mebiPersonalCare";
import { polymerPatternsTitle } from "./mebiPolymerPatterns";
import { foodLabelComparisonTitle } from "./mebiFoodAndOil";

export const academyTytEverydayChemistry = [
  {
    id: "yagli-tabagin-kacis-tuneli",
    lessonId: "sabun-deterjan-temizlik",
    title: "Yağlı Tabağın Kaçış Tüneli",
    place: "Kimya Atölyesi mutfak finali",
    hook: "Yüzey etkin maddenin hangi ucu suya, hangi ucu yağa yönelir?",
    scene: [
      { speaker: "Baron Köpük", text: "Köpüğü iki katına çıkardım. Kir kesin iki kat hızlı çıkacak." },
      { speaker: "Aion", text: "Köpük saymayı bırak. Önce yağ damlasının çevresindeki baş ve kuyruklara bak." },
    ],
    method: "Bir yüzey etkin maddenin suyla etkileşen hidrofilik başı ve yağla etkileşen hidrofobik kuyruğu vardır. Yağ çevresinde kuyruklar yağa, başlar suya yönelerek yağın suda dağılmasını ve durulamada taşınmasını kolaylaştırır.",
    activity: { figureTitle: "Kirin çevrelenmesinden durulamaya", instructions: "Çevreleme ve durulama adımlarını ayrı izle. Başların ve kuyrukların hangi ortamda durduğunu söyle." },
    relatedActivity: {
      figureTitle: personalCareTitle,
      instructions: "Baron Köpük beş ürünü rafta karıştırdı. Ambalajın gösterdikleriyle ancak etiketten öğrenilen bilgileri ayır.",
    },
    example: { question: "Yağ damlasının çevresindeki baş grupları dıştaki suya mı, içteki yağa mı bakar?", steps: ["Baş grupları hidrofiliktir.", "Suya dönük kalırlar. Yağa doğru uzanan kısımlar kuyruklardır."] },
    challenge: {
      title: "İkinci Tabak Deneyi",
      question: "Yağ damlasının su içinde yüzey etkin maddeyle çevrelenmesinde kuyrukların ve başların yönü hangisidir?",
      answers: [
        { label: "Kuyruklar yağa, başlar suya", correct: true, feedback: "Hidrofobik kuyruklar yağa, hidrofilik başlar suya dönüktür." },
        { label: "Kuyruklar suya, başlar yağa", feedback: "İki bölümün ilgisi ters yazıldı. Hidrofilik baş suyla etkileşir." },
        { label: "Kuyruklar ve başlar yalnız yağa", feedback: "Başların suyla etkileşmesi yağın su içinde taşınabilmesini sağlar." },
      ],
    },
    ending: "Baron köpük kupasını bıraktı. Durulama fişine kirin nerede kaldığını yazdı.",
  },
  {
    id: "polimer-ustasinin-tekrar-kalibi",
    lessonId: "polimer-kozmetik-ilac",
    title: "Polimer Ustasının Tekrar Kalıbı",
    place: "Kimya Atölyesi paketleme tezgâhı",
    hook: "Polimerin zincirinde yeniden görünen yapıyı bul.",
    scene: [
      { speaker: "Usta", text: "Etilen sayısı arttı. Çift bağları zincirin üstüne aynen mühürledim." },
      { speaker: "Aion", text: "Katılmada çift bağdaki bağlardan biri zincir boyunca yeni bağlantılara katılır." },
    ],
    method: "Katılma polimerleşmesinde uygun monomerler tekrar eden bir zincir oluşturur. Etilen CH₂=CH₂ monomerinden polietilenin [−CH₂−CH₂−] n tekrar yapısı oluşur. Zincirin yapısı ve malzemenin özellikleri tek bir monomer molekülünün özelliklerinden farklıdır.",
    relatedActivity: {
      figureTitle: polymerPatternsTitle,
      instructions: "Usta, sekiz parçalı iki zincirin sayısını eşitledi. Dönüşümlü ve bloklu zincirlerin dizilişlerini karşılaştır.",
    },
    activity: { figureTitle: "Etilendeki çift bağ zincirde ne olur?", instructions: "Zincirin oluşumunu izle. Bir tekrar birimini ve onu yanındaki birime bağlayan çizgiyi seç." },
    example: { question: "Polietilenin bir tekrar biriminde kaç C ve H atomu bulunur?", steps: ["Birim −CH₂−CH₂− biçiminde gösterilir.", "İki C ve dört H atomu vardır."] },
    challenge: {
      title: "İkinci Kalıbın Etiketi",
      question: "Etilenin katılma polimerleşmesiyle oluşan zincirin tekrar birimi hangisidir?",
      answers: [
        { label: "−CH₂−CH₂−", correct: true, feedback: "Etilenin iki CH₂ grubu zincire katılır ve karbonlar arasında tek bağ kalır." },
        { label: "CH₂=CH₂", feedback: "Bu serbest etilen monomeri. Zincirde komşu birimlere bağlanan yapıyı seç." },
        { label: "−CH₂−CHCl−", feedback: "Bu tekrar biriminde klor var. Etilen monomeri klor içermez." },
      ],
    },
    ending: "Usta kalıba zincir bağlantı payını da ekledi. Eski monomer etiketini ayrı çekmeceye koydu.",
  },
  {
    id: "kantin-etiketinin-gizli-paydasi",
    lessonId: "polimer-gida-ilac-yag",
    title: "Kantin Etiketinin Gizli Paydası",
    place: "Kimya Atölyesi kantin finali",
    hook: "Besin değerini etiketteki referans miktardan yenen porsiyona çevir.",
    scene: [
      { speaker: "Baron Köpük", text: "Pakette 12 gram yazıyor. Bir ısırıkta da aynı miktarı aldın!" },
      { speaker: "Aion", text: "Satır 100 gram için olabilir. Yenen miktarı önce tartıda ayır." },
    ],
    method: "Etiket 100 g başına bir miktar veriyorsa alınan miktar = etiketteki değer × (yenilen gram ÷ 100 g). Porsiyon başına değer verilmişse referans tek porsiyondur. Mililitreyi grama çevirmek için yoğunluğu kullan.",
    activity: { figureTitle: "Porsiyon hesabında önce referansı işaretle", instructions: "Referansı ve gerçek porsiyonu ayrı bul. Porsiyon büyüdüğünde hesaplanan değeri izle." },
    relatedActivity: {
      figureTitle: foodLabelComparisonTitle,
      instructions: "Baron’un yiyecek çizimine bak. İçerik, besin değeri ve saklama bilgisinden hangileri ayrıca etiketten okunur?",
    },
    example: { question: "100 g üründe 20 g şeker var. 25 g yenirse kaç gram şeker alınır?", steps: ["25 g, referans 100 g’ın dörtte biri.", "20 × 25 ÷ 100 = 5 g şeker."] },
    challenge: {
      title: "İkinci Kantin Fişi",
      question: "100 g üründe 12 g yağ var. 40 g porsiyonda kaç gram yağ bulunur?",
      answers: [
        { label: "12 g", feedback: "Bu 100 g için geçerli değer. Porsiyon 100 g’ın 0,40’ı." },
        { label: "4,8 g", correct: true, feedback: "12 × 40 ÷ 100 = 4,8 g yağ." },
        { label: "30 g", feedback: "12’yi 0,40’a böldün. Daha küçük porsiyon miktarı azaltmalı." },
      ],
    },
    ending: "Baron menüdeki porsiyonla etiketteki 100 gramı ayrı satırlara yazdı. Kantin, Kimya Atölyesi’nin son mührünü verdi.",
  },
] satisfies AcademyEpisode[];
