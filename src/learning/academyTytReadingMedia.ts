import { posterReadingTitle } from "./posterReading";
import type { AcademyEpisode } from "./academyEpisodes";
import { poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const attendance = [
  { label: "Salı", count: 24 },
  { label: "Çarşamba", count: 36 },
  { label: "Perşembe", count: 30 },
];

const attendanceChart: FigureDef = {
  caption: "Sütunlar, aynı etkinlik için farklı günlerde sayılan katılımcıları gösterir.",
  alt: "Katılımcı sayısı grafiği. " + attendance.map(({ label, count }) => `${label}: ${count}`).join(", ") + ".",
  maxHeight: 350,
  draw: () => ({
    readout: [attendance.map(({ label, count }) => `${label} ${count} kişi`).join(" · ")],
    els: [
      seg(v(0, 0), v(7.8, 0), { tone: "ink" }),
      seg(v(0, 0), v(0, 4.25), { tone: "ink" }),
      txt(v(0, 4.5), "Katılımcı", "w", { small: true }),
      ...[0, 10, 20, 30, 40].flatMap((tick) => [
        seg(v(0, tick / 10), v(7.8, tick / 10), { tone: "muted", thin: true }),
        txt(v(0, tick / 10), String(tick), "w", { small: true }),
      ]),
      ...attendance.flatMap(({ label, count }, index) => {
        const x = 1.35 + index * 2.55;
        const height = count / 10;
        return [
          poly([
            v(x - 0.55, 0),
            v(x + 0.55, 0),
            v(x + 0.55, height),
            v(x - 0.55, height),
          ], { tone: "a", fill: "a" }),
          txt(v(x, -0.25), label, "s", { small: true }),
          txt(v(x, height + 0.18), String(count), "n", { small: true, bold: true }),
        ];
      }),
    ],
  }),
};

export const academyTytReadingMedia = [
  {
    id: "anlatim-kursusunun-iki-feneri",
    lessonId: "paragrafta-anlatim-bicimleri",
    title: "Anlatım Kürsüsünün İki Feneri",
    place: "Türkçe İskelesi konuşma kürsüsü",
    hook: "Parçanın konusundan sonra anlatıcının nasıl bir iş yaptığını incele.",
    scene: [
      { speaker: "Virgül Ninja", text: "Her deniz metnini betimleme rafına attım. Sonuçta konu aynı." },
      { speaker: "Aion", text: "Bir metin denizi resmedebilir. Başka biri bir olay zinciri ya da açıklama kurabilir." },
    ],
    method: "Anlatım biçimini belirlemek için parçanın baskın işlevini oku. Betimleme varlık ve ortamın görünüşünü canlandırır. Öyküleme olayları bir zaman akışında anlatır. Açıklama bilgi verir, tartışma bir görüşü sorgulayıp sav kurar.",
    activity: { figureTitle: "Ne anlatılıyor, nasıl anlatılıyor?", instructions: "Örneğin konusunu ayrı söyle. Sonra baskın anlatım işlevini metindeki ifadeyle gerekçelendir." },
    example: { question: "‘Duvarlar soluk mavi, pencereler ince uzun ve taş merdivenler pürüzlüydü.’ Baskın biçim nedir?", steps: ["Renk, biçim ve yüzey özellikleri öne çıkıyor.", "Okurun gözünde yer canlandırıldığı için betimleme."] },
    challenge: {
      title: "İkinci Anlatım Feneri",
      question: "‘Deniz kabarınca Ali ipi çözdü. Tekne iskeleden ayrıldı ve birkaç dakika sonra kıyının arkasına geçti.’ Parçada baskın anlatım biçimi nedir?",
      answers: [
        { label: "Betimleme", feedback: "Bir ortam resmi kurmaktan çok art arda gerçekleşen olaylar anlatılıyor." },
        { label: "Öyküleme", correct: true, feedback: "İpin çözülmesi, teknenin ayrılması ve ilerlemesi zaman içinde sıralanıyor." },
        { label: "Tartışma", feedback: "Parçada bir görüşe karşı çıkılmıyor. Bir olay akışı kurulmuş." },
      ],
    },
    ending: "Ninja feneri konu etiketinden olayların akışına doğru çevirdi.",
  },
  {
    id: "cevabin-kilitli-cekmecesi",
    lessonId: "paragrafta-soru-cevap",
    title: "Cevabın Kilitli Çekmecesi",
    place: "Türkçe İskelesi soru kasası",
    hook: "Sorunun istediği bilgiyi bul ve metindeki hangi ifadeyle yanıtlandığını göster.",
    scene: [
      { speaker: "Soru yazıcısı", text: "Metinde fırın geçti. Fırının fiyatını da kesin bulursun!" },
      { speaker: "Aion", text: "Anahtar kelime var ama istenen ölçü var mı? Sorunun istediği bilgi türünü ayır." },
    ],
    method: "İstenen bilgi kişi, zaman, neden, yöntem ya da sonuç olabilir. Metinden aynı türde kanıt bul. Yalnız ortak kelimeye bakarak bir soruyu yanıtlanabilir sayma.",
    activity: { figureTitle: "Cevabı olmayan soru için kanıt çizelgesi", instructions: "Sorunun istediği bilgi türünü seç. Metinde bu bilgiyi veren tam sözü işaretle veya eksik olduğunu söyle." },
    example: { question: "‘Sabah sedirler sulandı.’ cümlesi ‘Ne zaman sulandı?’ sorusunu yanıtlar mı?", steps: ["Soru zamanı istiyor.", "Sabah sözcüğü bu bilgiyi verir."] },
    challenge: {
      title: "İkinci Çekmece",
      question: "‘Parkın yeni yürüyüş yolu cumartesi açıldı. Ekip tabelaları geri dönüştürülmüş ahşaptan yaptı.’ Hangi sorunun yanıtı parçada vardır?",
      answers: [
        { label: "Yol kaç metre uzunluktadır?", feedback: "Metin açılışı ve malzemeyi söylüyor. Uzunluk değeri verilmiyor." },
        { label: "Tabelalar hangi malzemeden yapıldı?", correct: true, feedback: "İkinci cümle malzemeyi açıkça verir: geri dönüştürülmüş ahşap." },
        { label: "Açılışa kaç kişi katıldı?", feedback: "Katılımcı sayısı parçada verilmemiş." },
      ],
    },
    ending: "Yazıcı kasaya yalnız kanıtı olan soruların anahtarlarını koydu.",
  },
  {
    id: "roportaj-mikrofonunun-ikinci-sorusu",
    lessonId: "paragrafta-roportaj",
    title: "Röportaj Mikrofonunun İkinci Sorusu",
    place: "Türkçe İskelesi röportaj standı",
    hook: "Takip sorusunu önceki yanıttaki belirli bir ayrıntıya bağla.",
    scene: [
      { speaker: "Muhabir", text: "Usta ilk provada ışık kesildi dedi. Hemen çocukluk mahallesine geçiyorum!" },
      { speaker: "Aion", text: "Önce provada ne yaptığını sorarsan önceki söz derinleşir." },
    ],
    method: "Bir takip sorusu önceki yanıtın bir bölümünü açar, gerekçe veya örnek ister. Yanıtta söylenmeyen bir ayrıntıyı kesin kabul etme. Soruyu, konuşanın kullandığı dayanağa bağla.",
    activity: { figureTitle: "Takip sorusu önceki söze dayanır", instructions: "Bir yanıtı oku. Hangi ayrıntının takip sorusunda gerçekten açıldığını bul." },
    example: { question: "‘Defterleri yağmurdan korumak için kapağı değiştirdik.’ cevabına hangi takip sorusu uyar?", steps: ["Yanıtta kapak değişikliği ve yağmur var.", "‘Yeni kapakta suya karşı hangi malzemeyi kullandınız?’ bu ayrıntıyı açar."] },
    challenge: {
      title: "İkinci Mikrofon",
      question: "Teknisyen ‘İlk deneyde ses uzaklaşınca kayboluyordu.’ diyor. Bu açıklamayı doğrudan derinleştiren soru hangisidir?",
      answers: [
        { label: "İlk duyduğunuz şarkı neydi?", feedback: "Şarkı sorusu ilk deneydeki ses kaybına bağlanmıyor." },
        { label: "Son deney kesin başarısız oldu, değil mi?", feedback: "Yanıt son deneyin sonucunu belirtmiyor. Soru doğrulanmamış bir sonucu varsayıyor." },
        { label: "Sesin hangi mesafede kaybolduğunu nasıl belirlediniz?", correct: true, feedback: "Bu takip sorusu hem ses kaybına hem uzaklığa dayanır ve yöntemi açar." },
      ],
    },
    ending: "Muhabir yeni sorudan önce kaydın son cümlesini bir kez daha dinledi.",
  },
  {
    id: "tek-metnin-iki-isaretcisi",
    lessonId: "paragrafta-coklu-sorular",
    title: "Tek Metnin İki İşaretçisi",
    place: "Türkçe İskelesi kanıt panosu",
    hook: "Her soru için ayrı kanıt seç. Bir ayrıntıyı bütün parçanın savı sanma.",
    scene: [
      { speaker: "Pano görevlisi", text: "Bir doğru cümle bulunca bütün sorulara yapıştırdım." },
      { speaker: "Aion", text: "İlk soru amaç, ikincisi uygulama biçimi istiyor. Etiketleri önce ayrı yaz." },
    ],
    method: "Ortak bir metinde her sorunun görevini ayrı adlandır. Sav için metnin bütününü, ayrıntı için ilgili ifadeyi oku. İki sorunun aynı cümleyle cevaplanması gerekmez.",
    activity: { figureTitle: "Önce soru hedefini adlandır", instructions: "İki soruya ayrı birer hedef etiketi ver. Her hedef için metindeki uygun kanıtı seç." },
    example: { question: "‘Yağmuru ölçen öğrenciler sonuçları her cuma panoya yazdı.’ Kim ve ne zaman sorularını ayır.", steps: ["Kim? Öğrenciler.", "Ne zaman? Her cuma. İki farklı ifade iki soruyu yanıtlar."] },
    challenge: {
      title: "İkinci Çift İşaret",
      question: "‘Topluluk gece bisiklet güvenliğini artırmak istiyordu. Bu yüzden reflektör dağıttı ve karanlık sokakları haritada işaretledi.’ Hem amaç hem bir uygulamayı doğru veren çift hangisidir?",
      answers: [
        { label: "Gece güvenliğini artırmak ve reflektör dağıtmak", correct: true, feedback: "İlk cümle amacı verir. İkinci cümlede sayılan uygulamalardan biri reflektör dağıtımıdır." },
        { label: "Harita çizmek ve bütün sokaklarda yarış yapmak", feedback: "Harita işaretleme uygulama. Yarış düzenlendiği söylenmiyor." },
        { label: "Reflektör satmak ve sokağı kapatmak", feedback: "Satış veya kapatma bilgisi metinde yok." },
      ],
    },
    ending: "Pano görevlisi iki soru için iki ayrı kanıt iğnesi kullandı.",
  },
  {
    id: "infografigin-kayip-olcegi",
    lessonId: "metin-tablo-gorsel-yorumlama",
    title: "İnfografiğin Kayıp Ölçeği",
    place: "Türkçe İskelesi veri gazetesi",
    hook: "Grafik sütununun yüksekliği ile sayı farkını ölçü biriminden doğrula.",
    scene: [
      { speaker: "Gazeteci", text: "Çarşamba sütunu yüksek. Salı’dan iki kat fazla diye yazdım!" },
      { speaker: "Aion", text: "Önce grafiğin sayılarını ölç. ‘Daha yüksek’, belirli bir katı göstermez." },
    ],
    method: "Eksenin birimini ve başlangıcını denetle. Fark için iki sayıyı çıkar, kat karşılaştırması için böl. Görünüşten kesin sayısal sonuç yazmadan önce etiketleri oku.",
    activity: { figureTitle: "Eksen başlangıcı ve görsel uzunluk", instructions: "Başlangıç noktasını değiştir. Görsel fark ile gerçek sayı farkının nasıl ayrıldığını açıkla." },
    relatedActivity: { figureTitle: posterReadingTitle, instructions: "Afişi okurken duyurunun amacını, yaş sınırını ve ön kayıt koşulunu ayrı bul." },
    example: { question: "Bir grafikte iki değer 15 ve 25. ‘25 olan 10 fazladır.’ nasıl denetlenir?", steps: ["Aynı birimdeki 25 ve 15’i al.", "25 − 15 = 10. Bu farktır, kat değildir."] },
    challenge: {
      title: "İkinci Katılım Grafiği",
      question: "Grafiğe göre Çarşamba katılımı Salı katılımından kaç kişi fazladır?",
      figure: attendanceChart,
      answers: [
        { label: "6", feedback: "6, Çarşamba ile Perşembe arasındaki fark. Bu soru Salı ile karşılaştırıyor." },
        { label: "12", correct: true, feedback: "Çarşamba 36, Salı 24 kişi. Fark 36 − 24 = 12." },
        { label: "24", feedback: "24 Salı gününün katılımcı sayısı. İki gün arasındaki farkı bul." },
      ],
    },
    ending: "Gazeteci yazıyı sayı farkıyla düzeltti. Türkçe İskelesi’nin veri sayfası baskıya hazırdı.",
  },
] satisfies AcademyEpisode[];
