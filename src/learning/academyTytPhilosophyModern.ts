import { philosopherMapTitle } from "./philosopherPlaces";
import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytPhilosophyModern = [
  {
    id: "akil-fenerinin-kendi-prizi",
    lessonId: "aydinlanma-felsefesi",
    title: "Akıl Fenerinin Kendi Prizi",
    place: "Felsefe Meydanı Aydınlanma tezgâhı",
    hook: "Bir görüşü, sırf söylendiği için kabul etmekle gerekçesini denetlemeyi ayır.",
    scene: [
      { speaker: "Fenerci", text: "Usta öyle dedi, hemen imzaladım. Kendi aklımı kullandığımın kanıtı imzam!" },
      { speaker: "Aion", text: "İmza yetmez. Dayanakları anladın mı, kararı neden kabul ettiğini söyleyebilir misin?" },
    ],
    method: "Aydınlanma bağlamında özerklik, kişinin bir görüşü sorgulayıp gerekçelerini değerlendirebilmesiyle ilişkilidir. Bu, her uzman görüşünü reddetmek veya gelişigüzel karar vermek anlamına gelmez. Önemli olan dayanağı sınayabilmektir.",
    activity: { figureTitle: "Özerklik ve keyfîlik", instructions: "Özerklik satırını aç. Gerekçeli değerlendirme ile sırf canın öyle istediği için seçmeyi karşılaştır." },
    example: { question: "Bir öğrenci güvenilir uzmanın sonucunu, yöntemi ve kanıt zincirini inceleyip kabul ediyor. Bu davranış aklını kullanmasına engel mi?", steps: ["Öğrenci görüşün dayanaklarını değerlendiriyor.", "Uzmandan yararlanmak ile sorgulamadan boyun eğmek farklı davranışlardır."] },
    challenge: {
      title: "İkinci Akıl Fişi",
      question: "Hangisi özerk düşünmeye en uygun davranıştır?",
      answers: [
        { label: "Görüşü yalnız en güçlü ses söylediği için kabul etmek", feedback: "Sesin gücü görüşün gerekçesi hakkında bilgi sağlamaz." },
        { label: "Görüşün dayanaklarını inceleyip kabul veya itiraz gerekçesini açıklamak", correct: true, feedback: "Öğrenci kararını değerlendirebildiği dayanaklara bağlar." },
        { label: "Uzman sözü duyunca kanıta bakmadan tersini savunmak", feedback: "Sırf tersini seçmek gerekçe incelemesi anlamına gelmez." },
      ],
    },
    ending: "Fenerci imzadan önce dayanak fişini masaya koydu.",
  },
  {
    id: "uc-anahtarin-ayri-kapisi",
    lessonId: "18-19-yuzyil-felsefesi",
    title: "Üç Anahtarın Ayrı Kapısı",
    place: "Felsefe Meydanı kamu işlevleri odası",
    hook: "Kural koyma, uygulama ve yargılama işlevlerinin farkını bir olayla göster.",
    scene: [
      { speaker: "Anahtarcı", text: "Üç kapı da kamu kapısı. Tek anahtar yaptım, hepsini aynı kişi açacak." },
      { speaker: "Aion", text: "Kuralı yapan, yürüten ve anlaşmazlığı çözen işlevleri ayrı izle." },
    ],
    method: "Güçler ayrılığı yaklaşımı yasama, yürütme ve yargı işlevlerini ayırır. Yasama genel kuralları oluşturur, yürütme bunları uygular ve yönetir, yargı hukuki uyuşmazlıkları çözer. Kurumsal ayrıntılar ülkeye göre değişebilir.",
    activity: { figureTitle: "Montesquieu: üç işlev", instructions: "Üç işlevi aç. Aynı olayda hangi adım kural koyuyor, uyguluyor veya anlaşmazlığı çözüyor?" },
    example: { question: "Bir organ genel kuralı düzenliyor. Başka bir organ, bir olayın kurala uygunluğunu bağımsız biçimde karara bağlıyor. İkinci işlev hangisidir?", steps: ["İkinci organ usule göre uyuşmazlığı inceler.", "Hukuki uyuşmazlığı karara bağlama yargı işlevidir."] },
    challenge: {
      title: "İkinci İşlev Kartı",
      question: "Bir kurul genel bir yasa çıkarıyor, yönetim yasayı uyguluyor, bağımsız mahkeme bir uyuşmazlığa hüküm veriyor. İşlevler sırasıyla nedir?",
      answers: [
        { label: "Yasama, yürütme, yargı", correct: true, feedback: "Genel kural koyma, uygulama ve uyuşmazlık çözümü sırayla bu üç işlevdir." },
        { label: "Yargı, yasama, yürütme", feedback: "İlk adım uyuşmazlığı çözmüyor. Genel kural çıkarıyor." },
        { label: "Yürütme, yargı, yasama", feedback: "Mahkeme son adımda genel yasa çıkarmıyor. Uyuşmazlığı karara bağlıyor." },
      ],
    },
    ending: "Anahtarcı kapıların görevini yazmadan kimseye anahtar vermedi.",
  },
  {
    id: "bos-kartin-ilk-karari",
    lessonId: "cagdas-felsefe",
    title: "Boş Kartın İlk Kararı",
    place: "Felsefe Meydanı varoluş atölyesi",
    hook: "Bir insanın kendisini seçimleriyle kurması fikrini hazır bir kimlik fikrinden ayır.",
    scene: [
      { speaker: "Kartçı", text: "Doğduğun gün bütün kararların yazılıydı. Büyüyünce kartına bakarsın." },
      { speaker: "Aion", text: "Sartre bu sırayı tartışmaya açar. İnsan önce yaşar, sonra seçimleriyle kendini biçimlendirir." },
    ],
    method: "Sartre’ın varoluşçuluğu, insanın hazır ve değişmez bir özle belirlenmesi fikrine karşı seçim ve sorumluluğu öne çıkarır. Seçimler kişinin kendisini kurmasına katkı verir. Toplumsal koşulların varlığı seçimlerin sonuçlarına ilişkin sorumluluk tartışmasını ortadan kaldırmaz.",
    activity: { figureTitle: "Çağdaş felsefe tek bir görüş değildir", instructions: "Varoluşçuluk satırını aç. Sartre’ın seçim vurgusuyla insanın fiziksel koşullarını ayır." },
    relatedActivity: { figureTitle: philosopherMapTitle, instructions: "Bir düşünürün çalışma kaydını seç. Şehir, kurum ve tarihi ayrı ayrı oku." },
    example: { question: "Bir karakter ‘Kim olacağımı davranışlarım belirleyecek.’ diyor. Hangi fikir öne çıkıyor?", steps: ["Karakter hazır kimliği başlangıç olarak kullanmıyor.", "Seçim ve davranışların kişiyi biçimlendirdiğini savunuyor."] },
    challenge: {
      title: "İkinci Kimlik Kartı",
      question: "Bir metin, insanın hazır bir karakterle dünyaya gelip yalnız o karakteri uyguladığını reddediyor. İnsan kendisini seçimleriyle oluşturur, sonuçlarından sorumludur diyor. Hangi görüşe en yakındır?",
      answers: [
        { label: "Kimlik doğuştan bütünüyle sabittir.", feedback: "Metnin ilk iddiası hazır ve değişmez kimliğe karşı çıkıyor." },
        { label: "İnsanın seçim yapmasının hiçbir önemi yoktur.", feedback: "Metin seçim ve sorumluluğu doğrudan öne çıkarıyor." },
        { label: "Varoluşçu seçim ve sorumluluk anlayışı", correct: true, feedback: "Kişinin kendisini seçimleriyle oluşturması ve sonuçları üstlenmesi varoluşçu yaklaşımı destekler." },
      ],
    },
    ending: "Kartçı öğrencinin yerine karar yazmayı bırakıp boş kartı ona verdi.",
  },
] satisfies AcademyEpisode[];
