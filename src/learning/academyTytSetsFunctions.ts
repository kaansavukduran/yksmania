import type { AcademyEpisode } from "./academyEpisodes";
import { circle, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const twoGroups: FigureDef = {
  caption: "Ortak bölgedeki kişiler iki kulübe birden üye.",
  alt: "Yalnız robot kulübünde beş, yalnız harita kulübünde sekiz, her iki kulüpte dört kişi var.",
  maxHeight: 250,
  draw: () => ({
    els: [
      circle(v(-1.15, 0), 2.3, { tone: "b", fill: "b" }),
      circle(v(1.15, 0), 2.3, { tone: "a", fill: "a" }),
      txt(v(-2.55, 1.4), "Robot", "n", { bold: true }),
      txt(v(2.55, 1.4), "Harita", "n", { bold: true }),
      txt(v(-2.18, -0.2), "5", "c", { bold: true }),
      txt(v(0, -0.2), "4", "c", { bold: true }),
      txt(v(2.18, -0.2), "8", "c", { bold: true }),
    ],
  }),
};

export const academyTytSetsFunctions = [
  {
    id: "calisan-kulupler",
    lessonId: "kumeler",
    title: "Venn Labirentindeki İki Kulüp",
    place: "Sayılar Karnavalı kulüp standı",
    hook: "İki kulübe de üye olanları toplamda yalnız bir kez say.",
    scene: [
      { speaker: "Kayıtçı", text: "Robot listesiyle harita listesini topladım. Aynı isimler iki listede de duruyor." },
      { speaker: "Aion", text: "Ortak isimleri ayır. Birleşimde aynı kişi yalnız bir kez sayılır." },
    ],
    method: "A ∩ B iki kümede birden bulunanları, A ∪ B en az bir kümede bulunanları gösterir. Küme toplamlarından başlarken kesişimi bir kez çıkar. Ayrık bölgeler verilmişse her bölgeyi bir kez topla.",
    activity: { figureTitle: "Sözel problemde önce dört ayrık bölgeyi doldur", instructions: "Önce ortak bölgeyi aç. Yalnız A ve yalnız B bölgelerini ayırdıktan sonra birleşimi say." },
    example: { question: "Robot kulübü 12, harita kulübü 9 kişi. 3 kişi ikisinde de. En az birine kaç kişi üye?", steps: ["12 + 9 = 21 sayımda ortak 3 kişi iki kez bulunur.", "21 − 3 = 18 farklı kişi." ] },
    challenge: {
      title: "İki Kulübün Birleşimi",
      question: "Şekle göre en az bir kulübe üye olan kaç farklı kişi var?",
      figure: twoGroups,
      answers: [
        { label: "13", feedback: "Yalnız kulüplerin tekil bölgelerini topladın. Ortak dört kişi de her iki kümenin birleşiminde." },
        { label: "17", correct: true, feedback: "Ayrık üç bölgede 5 + 4 + 8 = 17 kişi." },
        { label: "21", feedback: "Dört ortak üyeyi iki kez saymışsın. Orta bölgeyi yalnız bir kez ekle." },
      ],
    },
    ending: "Kayıtçı ortak üyeleri iki listede tanıdı. Kapıya giren herkes için bir bilet bastı.",
  },
  {
    id: "sirali-capraz",
    lessonId: "kartezyen-carpim",
    title: "Sıralı Bilet Tamircisi",
    place: "Sayılar Karnavalı çift bilet makinesi",
    hook: "İlk seçeneğin hangi kümeden geldiğini bilette denetle.",
    scene: [
      { speaker: "Makine", text: "A ile B’yi birleştirdim. Bileti ters çevirince yine aynı ikili oluyor." },
      { speaker: "Aion", text: "İlk bileti A’dan, ikincisini B’den alıyoruz. Yer değişince hangi seçenek önce geliyor?" },
    ],
    method: "A × B, ilk bileşeni A’dan ve ikinci bileşeni B’den gelen sıralı ikililer kümesidir. Sonlu kümelerde her ilk seçim her ikinci seçimle eşleşir. Eleman sayısı |A| × |B| olur.",
    activity: { figureTitle: "Her ilk seçimi her ikinci seçimle eşleştir", instructions: "İlk ve ikinci seçimin yerlerini değiştir. Aynı eleman sayısıyla farklı sıralı ikililer oluşabileceğini denetle." },
    example: { question: "A = {1, 2}, B = {m, n, p}. A × B’de kaç ikili var?", steps: ["1’in ve 2’nin her biri üç harfle eşleşir.", "2 × 3 = 6 ikili. Örneğin (2, n) kümededir." ] },
    challenge: {
      title: "Doğru Sıra",
      question: "A = {2, 4}, B = {1, 3}. Hangisi A × B’nin bir elemanıdır?",
      answers: [
        { label: "(3, 4)", feedback: "3, A’nın değil B’nin elemanı. Sıra B × A için uygun." },
        { label: "(2, 4)", feedback: "İlk sayı A’dan geliyor. İkinci sayının B’den gelmesi gerekir, B’de 4 yok." },
        { label: "(4, 3)", correct: true, feedback: "4, A kümesinde. 3, B kümesinde. Sıra A × B’ye uyuyor." },
      ],
    },
    ending: "Makine biletin hangi ucunun önce okunacağını işaretledi.",
  },
  {
    id: "mantik-kapi-sarteli",
    lessonId: "mantik-onerme",
    title: "Mantık Kapısının Şalteri",
    place: "Sayılar Karnavalı koşullu giriş kapısı",
    hook: "Bir koşullu kuralı gerçekten bozan durumu seç.",
    scene: [
      { speaker: "Kapı", text: "‘Yağmur varsa şemsiye açılır’ kuralını test ettim. Yağmur yoktu, şemsiye açılmadı. Kuralı bozuk saydım." },
      { speaker: "Aion", text: "Kural yağmur yağdığında ne yapılacağını söylüyor. Yağmur varken şemsiye kapalı mıydı?" },
    ],
    method: "p ⇒ q önermesi yalnız p doğru ve q yanlış olduğunda yanlıştır. p yanlışsa o satır, koşulun yerine getirilmediğine kanıt oluşturmaz.",
    activity: { figureTitle: "İse yalnız doğru öncül ve yanlış sonuçta yanlıştır", instructions: "Dört olası doğruluk çiftini sırayla dene. Yanlış çıkan tek çifti belirle." },
    example: { question: "‘Yağmur varsa şemsiye açılır.’ Yağmur var, şemsiye kapalı. Kural o anda sağlanıyor mu?", steps: ["Öncül doğru, sonuç yanlış.", "Doğru ⇒ yanlış, koşullu kuralı bozar." ] },
    challenge: {
      title: "Müze Kapısı",
      question: "‘Kart okutulursa kapı açılır’ kuralını hangi gözlem yanlışlar?",
      answers: [
        { label: "Kart okutuldu, kapı kapalı kaldı.", correct: true, feedback: "Öncül gerçekleşti ve sonuç gerçekleşmedi. Koşulun yanlış olduğu gözlem bu." },
        { label: "Kart okutulmadı, kapı kapalı kaldı.", feedback: "Öncül yok. Kural kart okutulmadığı durum hakkında şart koymuyor." },
        { label: "Kart okutuldu, kapı açıldı.", feedback: "Öncül ve sonuç gerçekleşti. Bu, kuralın doğru satırlarından biri." },
      ],
    },
    ending: "Kapı test fişinde kartın okutulduğunu ve gerçekten açılıp açılmadığını ayrı yazdı.",
  },
  {
    id: "jeton-dogrusu",
    lessonId: "tyt-mat-dogrusal-denklemler-kaynak-036",
    title: "Jeton Doğrusunun Başlangıcı",
    place: "Sayılar Karnavalı tarife tezgâhı",
    hook: "Doğrunun sabit başlangıcını her birimdeki artıştan ayır.",
    scene: [
      { speaker: "Tarifeci", text: "Her turda aynı ücret artıyor, o yüzden çizgim sıfırdan başlayacak." },
      { speaker: "Aion", text: "Giriş ücreti varsa hiç tur atmadan da ödenir. x sıfırdaki değeri önce bul." },
    ],
    method: "Doğrusal ilişkide y = mx + b. m, x bir birim değiştiğinde y’nin değişimidir. b, x = 0’daki başlangıç değeridir. İki noktadan önce m = (y₂ − y₁)/(x₂ − x₁) bulunur, sonra bir nokta denklemde yerine konur.",
    activity: { figureTitle: "Bir doğruyu iki noktadan çiz", instructions: "Noktaları karşılaştır. x farkına karşılık kaç birim y değiştiğini ve doğrunun başlangıcını oku." },
    example: { question: "İki tur 26, dört tur 42 TL. Tur başı ve giriş ücreti nedir?", steps: ["İki tur farkı 16 TL. Tur başı m = 16/2 = 8 TL.", "İki tur 16 TL. Giriş 26 − 16 = 10 TL. Tarife y = 8x + 10." ] },
    challenge: {
      title: "İkinci Tarife",
      question: "Aynı tarife üç tur için 29, beş tur için 41 TL alıyor. Giriş ücreti kaç TL?",
      answers: [
        { label: "6", feedback: "6 TL tur başı ücreti. Giriş için üç turun ücretini 29 TL’den çıkar." },
        { label: "11", correct: true, feedback: "Artış 12/2 = 6 TL/tur. Giriş 29 − 3 × 6 = 11 TL." },
        { label: "23", feedback: "29’dan yalnız bir turu çıkardın. Giriş ücretini bulmak için üç turun tüm bedelini çıkarmalısın." },
      ],
    },
    ending: "Tarifeci giriş ve tur başı ücreti ayrı yazdı. Doğrunun nerede başladığını kontrol etti.",
  },
  {
    id: "ozdeslik-kazani",
    lessonId: "carpanlara-ayirma",
    title: "Özdeşlik Kazanının Kapağı",
    place: "Sayılar Karnavalı çarpan ocağı",
    hook: "İki kare farkını toplam ve fark olarak ayır.",
    scene: [
      { speaker: "Kazan", text: "64’ü kare olarak gördüm. x² − 64’ün iki çarpanını da x − 8 yazdım." },
      { speaker: "Aion", text: "İkisini çarparsan orta terim çıkar. Birinde artı, birinde eksi olursa orta terimler silinir." },
    ],
    method: "a² − b² = (a − b)(a + b). Açılımda +ab ve −ab birbirini götürür. İki kare toplamına aynı gerçek çarpan kuralı uygulanmaz.",
    activity: { figureTitle: "İki kare farkı: toplam ile farkın çarpımı", instructions: "Kareden çıkarılan parçayı yeniden yerleştir. Bir kenarın a − b, diğerinin a + b olduğunu gör." },
    example: { question: "x² − 64 nasıl çarpanlara ayrılır?", steps: ["64 = 8². İki kare arasında eksi var.", "(x − 8)(x + 8). Çarpınca orta terimler birbirini götürür." ] },
    challenge: {
      title: "İkinci Kapak",
      question: "9y² − 25 ifadesinin çarpanları hangisi?",
      answers: [
        { label: "(3y − 5)(3y + 5)", correct: true, feedback: "9y² = (3y)² ve 25 = 5². Fark ve toplamın çarpımı." },
        { label: "(9y − 5)(y + 5)", feedback: "Baş terimler çarpılıyor ama orta terimler birbirini götürmüyor." },
        { label: "(3y − 5)²", feedback: "Bu çarpım −30y orta terimini ve +25 sabitini getirir." },
      ],
    },
    ending: "Kazan iki kapağı birbirine zıt yerleştirdi. Aion sonucu açarak kontrol etti.",
  },
] satisfies AcademyEpisode[];
