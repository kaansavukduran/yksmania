import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytReligionBelief = [
  {
    id: "uc-damgali-haber",
    lessonId: "bilgi-ve-inanc",
    title: "Üç Damgalı Haber",
    place: "Kavram Arşivi haber tezgâhı",
    hook: "Duyu, akıl ve doğru haberin aynı olayda üstlendiği farklı işleri ayır.",
    scene: [
      { speaker: "Damgacı", text: "Pencereyi gördüm, defteri okudum, iki bilgiyi bağladım. Üçüne de göz damgası vurdum." },
      { speaker: "Aion", text: "Gözün gördüğü yazıyla, yazının başkasından aktardığı bilgiyi ayrı izle." },
    ],
    method: "DKAB dersinde bilgi yolları arasında salim duyular, selim akıl ve doğru haber sayılır. Duyular olayın gözlenen yönüne ulaşır. Akıl karşılaştırma ve çıkarım yapabilir. Doğru haber, bilgiyi güvenilir aktarım yoluyla ulaştırır. Bir olayda bu yollar birlikte çalışabilir.",
    activity: { figureTitle: "Üç kaynak birlikte iş görebilir", instructions: "Üç dalı sırayla aç. Bir bilginin duyulmasıyla haberin güvenilirliğinin nasıl değerlendirildiğini ayır." },
    example: { question: "Pencereden kar gördün ve önceki güne göre kar örtüsünün arttığını ölçümlerden çıkardın. İki iş hangi yollara örnektir?", steps: ["Karın görülmesi duyuyla gözlemdir.", "İki ölçümden artış sonucunu çıkarmak akıl yürütmedir."] },
    challenge: {
      title: "İkinci Haber Fişi",
      question: "Deniz, bir olayı doğrudan görmedi. Olayın nerede gerçekleştiğini güvenilir bir kaynaktan öğrendi. Olayın konumuna ilişkin bilgi hangi yolla geldi?",
      answers: [
        { label: "Doğrudan duyu gözlemi", feedback: "Deniz kaynağı okuyabilir veya dinleyebilir. Olayı kendisi gözlemlemedi." },
        { label: "Güvenilir haber", correct: true, feedback: "Konumu bildiren bilgi güvenilir bir aktarımdan geldi." },
        { label: "Konumu yalnızca akıl yürüterek bulma", feedback: "Soruda konum bir haberle veriliyor. Deniz'in yalnızca çıkarım yaptığı söylenmiyor." },
      ],
    },
    ending: "Damgacı tek defterde üç ayrı işin izini bıraktı.",
  },
  {
    id: "iki-cekmeceli-ibadet-defteri",
    lessonId: "din-ve-islam",
    title: "İki Çekmeceli İbadet Defteri",
    place: "Kavram Arşivi sınıflandırma masası",
    hook: "İman esaslarıyla İslam'ın şartlarının soruda hangi yönü anlattığını belirle.",
    scene: [
      { speaker: "Kâtip", text: "İçinde ‘şart’ ya da ‘esas’ geçen her kâğıdı aynı çekmeceye koyuyorum." },
      { speaker: "Aion", text: "Kâğıdın başlığına bak. Burada inanç esası mı, uygulamayı da gösteren İslam şartı mı soruluyor?" },
    ],
    method: "Ders, iman esaslarını inanılan hususlar olarak ele alır. İslam'ın beş şartı kelimeişehadet, namaz, oruç, zekât ve hacdır. İki liste ilişkilidir. Sınıflandırma sorusunda bir öğenin hangi listede nasıl adlandırıldığına bakılır.",
    activity: { figureTitle: "İslam’ın beş şartı", instructions: "İki listeyi aç. Namazın hangi listede, meleklere imanın hangi listede bulunduğunu kontrol et." },
    example: { question: "Oruç ve ahirete iman aynı listede mi yer alır?", steps: ["Oruç, İslam'ın beş şartı içindedir.", "Ahirete iman, iman esasları içindedir."] },
    challenge: {
      title: "İkinci Çekmece Fişi",
      question: "Aşağıdakilerden hangisi iman esasları arasında sayılır?",
      answers: [
        { label: "Zekât vermek", feedback: "Zekât, İslam'ın beş şartından biridir." },
        { label: "Hacca gitmek", feedback: "Hac, İslam'ın beş şartı arasında yer alır." },
        { label: "Meleklere iman", correct: true, feedback: "Meleklere iman, inanılan hususları sıralayan iman esaslarındandır." },
      ],
    },
    ending: "Kâtip çekmeceleri ayırıp aralarındaki ilişkiyi etiketledi.",
  },
  {
    id: "yankisiz-mikrofon",
    lessonId: "allah-ve-insan-iliskisi",
    title: "Yankısız Mikrofon",
    place: "Kavram Arşivi anlam atölyesi",
    hook: "Alîm, Basîr ve Semî isimlerini örnekte vurgulanan anlam üzerinden ayır.",
    scene: [
      { speaker: "Etiketçi", text: "Bütün isimleri aynı etikete sığdırırım. Vurgu için başka satıra gerek var mı?" },
      { speaker: "Aion", text: "Örnek neyi vurguluyor? Bilmeyi, görmeyi ve işitmeyi ayrı oku." },
    ],
    method: "İslam öğretisinde Alîm Allah'ın her şeyi bilmesini, Basîr her şeyi görmesini, Semî her şeyi işitmesini ifade eder. İnsan duyularının sınırları bu isimlerle Allah'a atfedilmez. Bir eşleştirme sorusunda verilen ifadenin vurguladığı anlam aranır.",
    activity: { figureTitle: "Alîm, Basîr ve Semî: fiilleri ayrı tanı", instructions: "Üç ismin açıklamasını aç. Her birini vurguladığı anlamla eşleştir." },
    example: { question: "‘Allah'ın her şeyi bilmesi’ ifadesi hangi isimle doğrudan ilişkilidir?", steps: ["Örneğin vurgusu bilme fiilidir.", "Bu vurguyu karşılayan isim Alîm'dir."] },
    challenge: {
      title: "İkinci Anlam Etiketi",
      question: "Verilen açıklamada Allah'ın her şeyi işitmesi vurgulanıyor. Hangi isim bu vurguyu doğrudan karşılar?",
      answers: [
        { label: "Semî", correct: true, feedback: "Verilen ifadenin odaklandığı işitme anlamını Semî karşılar." },
        { label: "Basîr", feedback: "Basîr görme anlamını vurgular." },
        { label: "Alîm", feedback: "Alîm bilme anlamını vurgular. Buradaki doğrudan vurgu işitmedir." },
      ],
    },
    ending: "Etiketçi örneğin hangi anlama işaret ettiğini ilk satıra yazdı.",
  },
  {
    id: "kararsiz-pusulanin-iki-sorusu",
    lessonId: "inanc-ile-ilgili-meseleler",
    title: "Kararsız Pusulanın İki Sorusu",
    place: "Kavram Arşivi görüş karşılaştırma odası",
    hook: "‘Vardır’ ve ‘bilinebilir’ iddialarının farklı soruları yanıtladığını fark et.",
    scene: [
      { speaker: "Pusulacı", text: "‘Bunu bilemeyiz’ yazanı, ‘yoktur’ rafına kaldırdım." },
      { speaker: "Aion", text: "Önce cümlenin varlık hakkında mı, bilgimizin sınırı hakkında mı konuştuğuna bak." },
    ],
    method: "Varlık sorusu bir şeyin var olup olmadığını sorar. Bilgi sorusu onun hakkında güvenilir bilginin mümkün olup olmadığını sorar. Agnostisizm başlığı altında Tanrı'nın varlığı veya yokluğuna ilişkin bilginin sınırlarını tartışan yaklaşımlar bulunur. İfadeyi kendi sözleriyle ele almak genellemeyi önler.",
    activity: { figureTitle: "Agnostisizm: bilmenin sınırı", instructions: "Açılan önermeleri oku. Hangisinin bilgi sınırı, hangisinin varlık iddiası olduğunu belirle." },
    example: { question: "‘Bu konuda kesin bilgiye ulaşamayız’ cümlesi ne hakkında hüküm verir?", steps: ["Cümle, varlık ya da yokluk sonucunu doğrudan ilan etmiyor.", "Kesin bilgiye ulaşma imkânı hakkında konuşuyor."] },
    challenge: {
      title: "İkinci Pusula Kartı",
      question: "Bir yazar ‘Tanrı'nın varlığını veya yokluğunu kesin olarak bilemeyiz’ diyor. Bu cümlenin doğrudan iddiası nedir?",
      answers: [
        { label: "Tanrı'nın kesinlikle var olduğu", feedback: "Cümle var oluşu kesin bir sonuç olarak ileri sürmüyor." },
        { label: "Bu konuda kesin bilgiye erişilemeyeceği", correct: true, feedback: "‘Bilemeyiz’ ifadesi bilginin sınırı hakkında iddia kuruyor." },
        { label: "Tanrı'nın kesinlikle var olmadığı", feedback: "Bilginin sınırlı olduğunu savunmak, yokluğu kesin olarak ileri sürmekten farklıdır." },
      ],
    },
    ending: "Pusulacı iki sorunun kartını ayrı askıya taktı.",
  },
] satisfies AcademyEpisode[];
