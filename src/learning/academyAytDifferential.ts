import type { AcademyEpisode } from "./academyEpisodes";
import { gardenAreaTitle } from "./gardenArea";

export const academyAytDifferential = [
  {
    id: "delikli-koprude-limit-tutanagi",
    lessonId: "ayt-limit-sureklilik",
    title: "Delikli Köprüde Limit Tutanağı",
    place: "Sembol Laboratuvarı yaklaşma köprüsü",
    hook: "Komşu noktalardaki yaklaşım değerini köprünün eksik tek noktasından ayır.",
    scene: [
      { speaker: "Köprücü", text: "Eksik döşemeye varamıyoruz. Demek ki köprünün o yana yaklaşan yüksekliği de yok." },
      { speaker: "Aion", text: "Döşemeye basmadan iki yandan yaklaş. Yan döşemeler hangi yüksekliğe gidiyor?" },
    ],
    method: "Bir noktadaki limit, komşu girdiler o noktaya yaklaşınca çıktının yaklaştığı değerdir. Fonksiyonun noktadaki değeri farklı olabilir veya hiç bulunmayabilir. Sonlu iki yan limit aynı ise iki yönlü limit vardır. Süreklilik için bu limit noktanın tanımlı değerine eşit olmalıdır.",
    activity: { figureTitle: "Ortak çarpanı silerken deliği koru", instructions: "x’i 2’ye iki taraftan yaklaştır, sonra x = 2 yap. Yaklaşım değerini ve girişin tanım durumunu ayrı oku." },
    example: { question: "g(x) = (x² − 9)/(x − 3) için x → 3 limiti nedir?", steps: ["x ≠ 3 için sadeleşen kural x + 3’tür.", "İki yönden 6’ya yaklaşır. g(3) tanımsız kalır." ] },
    challenge: {
      title: "İkinci Köprü Eksikliği",
      question: "f(x) = (x² − 16)/(x − 4). f(4) ve x → 4 limiti için hangisi doğrudur?",
      answers: [
        { label: "f(4) tanımsız, limit 8", correct: true, feedback: "x ≠ 4 iken kural x + 4. Limit 8, başlangıç kuralında f(4) tanımsız." },
        { label: "f(4) = 8, limit 8", feedback: "Sadeleştirme x ≠ 4 varsayımıyla yapılır. Paydanın sıfır olduğu girdi geri eklenmez." },
        { label: "f(4) tanımsız, limit yok", feedback: "Noktanın eksik olması komşu değerlerin ortak sınıra yaklaşmasını engellemez." },
      ],
    },
    ending: "Köprücü delik için ayrı, yaklaşım için ayrı bir satır açtı.",
  },
  {
    id: "zincirli-hiz-matkabinin-iki-kolu",
    lessonId: "ayt-turev-alma-kurallari",
    title: "Zincirli Hız Matkabının İki Kolu",
    place: "Sembol Laboratuvarı değişim tezgâhı",
    hook: "Bir bileşkede dış kuralın türevinden sonra iç kuralın değişimini de hesaba kat.",
    scene: [
      { speaker: "Usta", text: "Dıştaki dişliyi türevledim. İç dişli 3 kat hızlı ama çizelgede ona yer yok." },
      { speaker: "Aion", text: "Bir çıktı iç girdiye, iç girdi de x’e göre değişiyor. Toplam hız için ikisini bağla." },
    ],
    method: "Türev bir noktadaki anlık değişim oranıdır. g, x noktasında ve f, g(x) noktasında türevlenebilirse (f∘g)′(x) = f′(g(x))·g′(x) yazılır. Dış türevde iç ifade korunur ve iç türev ayrıca çarpılır.",
    activity: { figureTitle: "Türev küçük aralıktaki değişimi ölçer", instructions: "h’yi küçült. Kesen eğiminin teğet eğimine yaklaşmasını izle. Sonra örnekte bu anlık değişimin bileşkede iki çarpana nasıl ayrıldığını incele." },
    example: { question: "y = (2x + 1)³ için türev nedir?", steps: ["Dış u³ kuralının türevi 3u².", "İç u = 2x + 1 kuralının türevi 2.", "Sonuç 6(2x + 1)²." ] },
    challenge: {
      title: "İkinci Zincir Kolu",
      question: "f(x) = (3x − 2)⁴ ise f′(1) kaçtır?",
      answers: [
        { label: "4", feedback: "Bu dış katkıyı verir. İç kuralın 3 olan türevini de çarp." },
        { label: "12", correct: true, feedback: "f′(x) = 4(3x − 2)³·3. x = 1 için iç ifade 1, sonuç 12." },
        { label: "1", feedback: "Bu f(1) değeridir. Soru değişim oranı olan f′(1)’i istiyor." },
      ],
    },
    ending: "Usta matkabın iki dişlisi için tek ortak hız hesabı yaptı.",
  },
  {
    id: "teget-ustasinin-ikinci-civisi",
    lessonId: "turev-teget",
    title: "Teğet Ustasının İkinci Çivisi",
    place: "Sembol Laboratuvarı eğim masası",
    hook: "Teğetin denklemini temas noktası ve türevden gelen eğimle kur.",
    scene: [
      { speaker: "Usta", text: "Eğimi buldum. Doğruyu çivilemek için hep orijini seçiyorum." },
      { speaker: "Aion", text: "Teğet eğrinin seçilen noktasından geçmeli. Çivinin yerini kuraldan oku." },
    ],
    method: "Türevlenebilir y = f(x) eğrisine x = a noktasında çizilen teğet, (a, f(a)) noktasından geçer ve eğimi f′(a)’dır. Denklem y − f(a) = f′(a)(x − a). a değerini, eğimi ve teğetin y kesişimini birbirine karıştırma.",
    activity: { figureTitle: "Yerel doğrusal tahmin ile kesin değeri karşılaştır", instructions: "Girdiyi temas noktasına yaklaştır veya uzaklaştır. Eğri değeri ile teğet üzerindeki tahminin farkını oku." },
    relatedActivity: { figureTitle: gardenAreaTitle, instructions: "Usta bu kez 24 metrelik çiti üç kenara paylaştırıyor. Aion’la bahçe derinliğini değiştir ve alanın hangi noktadan sonra küçüldüğünü grafikten oku." },
    example: { question: "f(x) = x² eğrisine x = 1’deki teğet nedir?", steps: ["Nokta (1, 1), eğim f′(1) = 2.", "y − 1 = 2(x − 1), yani y = 2x − 1." ] },
    challenge: {
      title: "İkinci Teğet Notu",
      question: "f(x) = x² + 1 eğrisine x = −1’de çizilen teğetin denklemi hangisidir?",
      answers: [
        { label: "y = −2x", correct: true, feedback: "Nokta (−1, 2) ve eğim −2. y − 2 = −2(x + 1), yani y = −2x." },
        { label: "y = 2x + 4", feedback: "Noktayı tutturur ama türevin işareti yanlıştır. f′(−1) = −2." },
        { label: "y = −2x + 1", feedback: "Eğim doğru. x = −1 için bu doğru y = 3 verir ve temas noktasından geçmez." },
      ],
    },
    ending: "Usta her teğet fişine bir eğim ve bir temas noktası yazdı.",
  },
] satisfies AcademyEpisode[];
