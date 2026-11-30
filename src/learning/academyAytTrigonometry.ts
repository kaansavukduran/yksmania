import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytTrigonometry = [
  {
    id: "birim-cemberde-yanlis-isaret",
    lessonId: "ayt-trigonometri",
    title: "Birim Çemberde Yanlış İşaret",
    place: "Sembol Laboratuvarı döner nöbet kulübesi",
    hook: "Çemberin bölgesini okuyup sinüs ve kosinüsün işaretlerini ayrı belirle.",
    scene: [
      { speaker: "Nöbetçi", text: "Sağa bakan ok görünce bütün sayıları artı yazıyorum. Sola bakınca hepsini eksi." },
      { speaker: "Aion", text: "Yatay işaret bir bilgi. Nokta eksenin üstünde mi altında mı?" },
    ],
    method: "Birim çemberde θ açısına karşılık gelen P noktası (cos θ, sin θ) koordinatlarına sahiptir. Kosinüs yatay, sinüs düşey koordinattır. Pozitif yön pozitif x ekseninden saat yönünün tersinedir. Bölge işaretleri iki koordinat ayrı okunarak bulunur.",
    activity: { figureTitle: "Birim çember koordinatları sinüs ve kosinüstür", instructions: "Açıyı 150° ve 240° yap. Yatay ve düşey izdüşümlerden hangisinin işareti değiştiğini bul." },
    example: { question: "θ = 150° için sin θ ve cos θ hangi işaretlere sahiptir?", steps: ["150° ikinci bölgeye düşer. Nokta y ekseninin solunda ve x ekseninin üstündedir.", "sin θ pozitif, cos θ negatiftir."] },
    challenge: {
      title: "İkinci Nöbet Noktası",
      question: "θ = 300° için sırasıyla cos θ ve sin θ işaretleri nedir?",
      answers: [
        { label: "Pozitif, negatif", correct: true, feedback: "300° dördüncü bölgededir. x pozitif, y negatiftir." },
        { label: "Negatif, pozitif", feedback: "Bu işaretler ikinci bölgeyi gösterir. 300° dördüncü bölgeye düşer." },
        { label: "Negatif, negatif", feedback: "Bu üçüncü bölgede olur. 300° için yatay koordinat pozitiftir." },
      ],
    },
    ending: "Nöbetçi her koordinat için ayrı işaret lambası taktı.",
  },
  {
    id: "iki-donusu-toplayan-kapi",
    lessonId: "ayt-toplam-fark-yarim-aci",
    title: "İki Dönüşü Toplayan Kapı",
    place: "Sembol Laboratuvarı döner kapı",
    hook: "Açıları topladıktan sonra sinüsü bulurken iki koordinat bileşeninin nasıl karıştığını gör.",
    scene: [
      { speaker: "Kapı", text: "45° ve 30° iki küçük dönüş. İki sinüsü toplayınca benim sinüsüm 1’i geçti!" },
      { speaker: "Aion", text: "Dönüşleri açı olarak toplarsın. Yeni koordinat için iki çarpımın toplamına bak." },
    ],
    method: "sin(α + β) = sin α cos β + cos α sin β. Aynı formülde β yerine −β yazılırsa cos(−β) = cos β ve sin(−β) = −sin β olduğundan sin(α − β) = sin α cos β − cos α sin β.",
    activity: { figureTitle: "Dönme, iki koordinatı birlikte değiştirir", instructions: "β sürgüsünü oynat. α sabitken oluşan yeni noktanın yatay ve düşey koordinatını izle." },
    example: { question: "sin(30° + 60°) formülle nasıl bulunur?", steps: ["sin 30° cos 60° = (1/2)(1/2) = 1/4.", "cos 30° sin 60° = (√3/2)(√3/2) = 3/4.", "Toplam 1 olur."] },
    challenge: {
      title: "İkinci Kapı Dönüşü",
      question: "sin(45° − 30°) için hangi kesin değer elde edilir?",
      answers: [
        { label: "(√2 − 1)/2", feedback: "Bu iki sinüsü çıkarır. Farkın sinüsü için sinüs ve kosinüsün çarpımları gerekir." },
        { label: "(√6 + √2)/4", feedback: "Artı işareti toplamın sinüsünü verir. Soruda açılar çıkarılıyor." },
        { label: "(√6 − √2)/4", correct: true, feedback: "sin45° cos30° − cos45° sin30° = √6/4 − √2/4." },
      ],
    },
    ending: "Kapı 1’i aşan raporunu kaldırıp dönüşü doğru koordinatlarla ölçtü.",
  },
  {
    id: "ayna-bileti-iki-tur",
    lessonId: "ayt-trigonometrik-denklemler",
    title: "Ayna Bileti ve İki Tur",
    place: "Sembol Laboratuvarı periyot sayacı",
    hook: "Aynı sinüsü veren yansımayı ve tam turun tekrarını birlikte kullan.",
    scene: [
      { speaker: "Biletçi", text: "İlk kesişimi buldum. İkinci kök için yalnız bir tam tur ekliyorum." },
      { speaker: "Aion", text: "Önce aynı turun içindeki öteki noktayı bul. Sonra ikisini de tekrar ettir." },
    ],
    method: "sin θ = c için birim çemberde y = c doğrusu düşün. −1 < c < 1 iken çemberi iki noktada keser. İlk açı α ise diğer açı 180° − α ile aynı yönü verir. Her aile 360° aralıkla tekrar eder. c = ±1 olduğunda iki aile aynı noktaya denk gelir.",
    activity: { figureTitle: "Sinüste iki simetrik aileyi kur", instructions: "İleri ile aynı yükseklikteki iki çember noktasını ve grafikteki ikinci turu aç." },
    example: { question: "sin θ = √3/2 denkleminin 0° ≤ θ < 360° aralığındaki çözümleri nedir?", steps: ["Referans açı 60°, sinüs üst yarım çemberde pozitif.", "İki açı 60° ve 180° − 60° = 120°." ] },
    challenge: {
      title: "İkinci Turun Geçiş Kartı",
      question: "sin θ = −1/2 için 0° ≤ θ < 720° aralığındaki bütün çözümler hangileridir?",
      answers: [
        { label: "210°, 330°, 570°, 690°", correct: true, feedback: "Alt yarımda iki ilk açı 210° ve 330°. Her birine 360° eklenir." },
        { label: "210°, 570°", feedback: "Bir aileyi tekrar ettirdin. İlk turun 330° kökü ve onun tekrarı eksik." },
        { label: "30°, 150°, 390°, 510°", feedback: "Bu açıların sinüsleri +1/2. Sorudaki yükseklik negatiftir." },
      ],
    },
    ending: "Biletçi tur başına iki yer ayırdı ve aralık dışında kalan bileti bastırmadı.",
  },
] satisfies AcademyEpisode[];
