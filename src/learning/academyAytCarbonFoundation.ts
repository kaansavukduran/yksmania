import type { AcademyEpisode } from "./academyEpisodes";
import { etheneStructureTitle } from "./mebiStructureYield";

export const academyAytCarbonFoundation = [
  {
    id: "karbonun-sehir-planlari",
    lessonId: "karbon-kimyasina-giris",
    title: "Karbonun Şehir Planları",
    place: "Kimya Atölyesi allotrop müzesi",
    hook: "Aynı elementin farklı bağ ağlarıyla farklı özellik göstermesini açıkla.",
    scene: [
      { speaker: "Müzeci", text: "İkisi de karbon yazıyor. Elmasları kurşun kalem rafına, grafiti matkap ucuna koydum." },
      { speaker: "Aion", text: "Etiketteki elementi okudun. Şimdi komşuların nasıl bağlandığını çizimde say." },
    ],
    method: "Aynı element atomları farklı bağ düzenlerinde allotroplar oluşturabilir. Elmasta her karbon dört komşuya bağlanır ve üç boyutlu ağ oluşur. Grafitte her karbon tabaka içinde üç komşuya bağlıdır. Tabakalar kolayca kayabilir; tabaka içinde hareket edebilen elektronlar iletime katkı verir.",
    activity: { figureTitle: "Grafitte bağlar ve tabakalar farklı roller taşır", instructions: "İşaretli karbonun bağlarını say. Sürgüyle alt tabakayı kaydır ve üstteki bağları tekrar say." },
    example: { question: "Grafit kâğıda iz bırakırken hangi yapı özelliği işe yarar?", steps: ["Tabakaların içinde güçlü bağlar var.", "Tabakalar birbirine göre kayabilir ve küçük parçalar kâğıda kalabilir."] },
    challenge: {
      title: "Gizli Karbon Maketi",
      question: "Makette her karbon dört ayrı karbona bağlanmış ve ağ üç boyutta sürüyor. Bu model hangi allotropu ve özelliğini açıklar?",
      answers: [
        { label: "Elmas, güçlü üç boyutlu ağla sertlik", correct: true, feedback: "Dört komşulu üç boyutlu ağ elmasla uyumlu. Güçlü bağların her yöne uzanması sertliğe katkı verir." },
        { label: "Grafit, zayıf tabakalar arasında kayma", feedback: "Grafitin tabakasında her karbon üç komşuya bağlıdır. Maket dört komşulu bir ağ." },
        { label: "İkisi de. Aynı element her zaman aynı özelliktedir.", feedback: "Allotroplerde element aynı kalır fakat yapısal bağ ağı değişir." },
      ],
    },
    ending: "Müzeci çekmeceleri element adına göre değil, bağ haritasını da okuyarak yerleştirdi.",
  },
  {
    id: "basit-formulun-kucuk-fisi",
    lessonId: "basit-ve-molekul-formul",
    title: "Basit Formülün Küçük Fişi",
    place: "Kimya Atölyesi formül yazıcısı",
    hook: "En küçük atom oranından moleküldeki gerçek atom sayısına ortak katla geç.",
    scene: [
      { speaker: "Yazıcı", text: "Bütün formülleri sadeleştiriyorum. Bugün iki C’yi tek C yaparak toner kazandım." },
      { speaker: "Aion", text: "Oranı kısaltabilirsin ama molekül kaydındaki gerçek atom sayısı için molar kütleyi kullan." },
    ],
    method: "Basit formül element atomlarının en küçük tam sayı oranıdır. Molekül formülü bu oranın pozitif tam sayı katıdır. Ortak kat k = molekülün molar kütlesi / basit formülün molar kütlesi. Her alt indis aynı k ile çarpılır.",
    activity: { figureTitle: "Molekül formülüne geçişin ortak katı", instructions: "Molar kütle ile formül birimi kütlesinin ayrıldığı adımı aç. Ortak katın bütün alt indislere uygulandığını doğrula." },
    relatedActivity: {
      figureTitle: etheneStructureTitle,
      instructions: "Yazıcı bu kez eteni üç ayrı biçimde yazdırdı. Hangi fişte iki karbon arasındaki bağı görebiliyorsun?",
    },
    example: { question: "Basit formül CH₂, basit formül kütlesi 14 g/mol ve molekül molar kütlesi 42 g/mol. Molekül formülü?", steps: ["k = 42/14 = 3.", "C ve H alt indislerini 3 ile çarp. C₃H₆ elde edilir."] },
    challenge: {
      title: "Genişleyen Oksijen Fişi",
      question: "Bir bileşiğin basit formülü CH₂O ve ölçülen molar kütlesi 90 g/mol. C = 12, H = 1, O = 16 g/mol. Molekül formülü nedir?",
      answers: [
        { label: "C₃H₆O₃", correct: true, feedback: "Basit formül 30 g/mol. 90/30 = 3 olduğundan bütün alt indisler üç katına çıkar." },
        { label: "CH₂O", feedback: "Bu en küçük oran. Ölçülen molar kütle 30 g/mol’ün üç katı." },
        { label: "C₃H₂O", feedback: "Yalnız karbonu büyütürsen C, H ve O arasındaki oranı değiştirirsin." },
      ],
    },
    ending: "Yazıcıya ikinci kâğıt gözü eklendi. Biri oran, biri molekül fişi basıyor.",
  },
  {
    id: "p-orbitalinin-yan-koltugu",
    lessonId: "hibritlesme",
    title: "p Orbitalinin Yan Koltuğu",
    place: "Kimya Atölyesi orbital otobüsü",
    hook: "Bir çift bağı sigma ve pi olarak ayırıp hangi orbitalin hibritleşmeden kaldığını gör.",
    scene: [
      { speaker: "Şoför", text: "Çift bağ için üst üste iki aynı koltuk çizdim. Koridorda p orbitaline yer kalmadı." },
      { speaker: "Aion", text: "Bir örtüşme çekirdekleri birleştiren eksende, öteki yanda. Aynı koltuk olmayacak." },
    ],
    method: "Tek bağ bir σ bağıdır. Çift bağ bir σ ve bir π bağı içerir. Etenin her karbonunda üç σ yönü için sp² hibrit orbitalleri bulunur. Kalan hibritleşmemiş p orbitalleri yanal örtüşerek π bağını oluşturur.",
    activity: { figureTitle: "sp²: üç düzlemsel yön ve bir p", instructions: "Düzlem içindeki üç hibrit yönü say. Düzleme dik kalan p orbitalinin pi bağına nasıl katıldığını izle." },
    example: { question: "Eten molekülünde yalnız C=C bağı kaç σ ve π içerir?", steps: ["Çekirdekler arası eksendeki ilk bağ σ.", "p orbitallerinin yanal örtüşmesi bir π verir."] },
    challenge: {
      title: "Etenin Bütün Koltukları",
      question: "H₂C=CH₂ yapısında C–H tek bağlarını da saydığında toplam kaç σ ve π bağı vardır?",
      answers: [
        { label: "5 σ, 1 π", correct: true, feedback: "Dört C–H bağı dört σ verir. C=C bir σ daha ve bir π sağlar." },
        { label: "6 σ, 0 π", feedback: "Çift bağın ikinci bileşeni σ değildir. Yandaki p örtüşmesi π verir." },
        { label: "1 σ, 1 π", feedback: "Bu yalnız C=C sayımı. Molekülün dört C–H bağı da σ’dır." },
      ],
    },
    ending: "Şoför σ koltuklarını düzene dizdi. p orbitalinin yana açılan yeri artık çizimde var.",
  },
  {
    id: "amonyak-fotografina-girmeyen-cift",
    lessonId: "molekul-geometrisi",
    title: "Amonyak Fotoğrafına Girmeyen Çift",
    place: "Kimya Atölyesi molekül stüdyosu",
    hook: "Elektron bölgelerinin düzeni ile atomların oluşturduğu molekül şeklini ayrı çiz.",
    scene: [
      { speaker: "Fotoğrafçı", text: "Amonyakta dört bölge gördüm. Kadraja dört bağlı atom yazıp bastım." },
      { speaker: "Aion", text: "Ortaklanmamış çift yer kaplar, ama molekül şeklinde yeni bir çekirdek gibi görünmez." },
    ],
    method: "Merkez atomun çevresinde tek, çift veya üçlü bağ, VSEPR modelinde bir bağ bölgesi sayılır. Ortaklanmamış çift ayrı bir elektron bölgesidir. Elektron bölgelerinin düzeni bütün bölgeleri, molekül şekli ise sadece atom çekirdeklerinin konumunu adlandırır.",
    activity: { figureTitle: "Ortaklanmamış çiftler görünür şekle dahil edilmez", instructions: "CH₄, NH₃ ve H₂O’da dört bölgenin hangilerinin gerçek atom içerdiğini bul. Her adımda sadece atomların çizdiği şekle bak." },
    example: { question: "NH₃’te üç bağ ve bir ortaklanmamış çift var. Molekül şekli nedir?", steps: ["Dört elektron bölgesi var.", "Üç bağlı H ve merkez N, üçgen piramit oluşturur."] },
    challenge: {
      title: "Suyun Portresi",
      question: "H₂O’nun merkez O atomunda iki bağ ve iki ortaklanmamış çift vardır. Elektron bölgesi sayısı ve molekül şekli nedir?",
      answers: [
        { label: "Dört bölge, açısal", correct: true, feedback: "İki bağ ile iki çift dört bölge eder. Yalnız H–O–H atom konumları açısal görünür." },
        { label: "Dört bölge, düzgün dört yüzlü molekül", feedback: "Dört bölgeli düzen elektron çiftlerini içerir. İki çiftin ucunda bağlı atom yok." },
        { label: "İki bölge, doğrusal", feedback: "Bu sayım ortaklanmamış çiftleri yok sayıyor. İki çift de şekli etkiler." },
      ],
    },
    ending: "Fotoğrafçı elektron bölgesi çizimini portreden ayrı bastı.",
  },
] satisfies AcademyEpisode[];
