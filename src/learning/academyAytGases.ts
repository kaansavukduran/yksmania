import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytGases = [
  {
    id: "kelvin-termometresinin-ters-makasi",
    lessonId: "ayt-gaz-ozellikleri",
    title: "Kelvin Termometresinin Ters Makası",
    place: "Kimya Atölyesi sıcaklık masası",
    hook: "Gaz hesabındaki sıcaklık oranını mutlak sıcaklık üzerinden kur.",
    scene: [
      { speaker: "Ölçümcü", text: "27’den 54’e çıktım. Gazın sıcaklığını ikiye katladığımı yazdım." },
      { speaker: "Aion", text: "Oran için termometrenin mutlak sıfırdan başlayan ölçeğini kullan." },
    ],
    method: "Gaz yasalarında sıcaklık Kelvin cinsinden alınır. Kelvin değerini bulmak için Celsius değerine 273,15 eklenir. Öğretim sorularında yaklaşık 273 kullanılması verilmişse işlemi buna göre yap. Sıcaklık farkı ile sıcaklık oranı ayrı anlam taşır.",
    activity: { figureTitle: "Sıcaklıkta mutlak ölçek", instructions: "Celsius ve Kelvin okumalarını karşılaştır. Hacim oranına hangi sıcaklıkların girildiğini bul." },
    example: { question: "27 °C ve 327 °C yaklaşık kaç K'dir?", steps: ["Yaklaşık 273 ekle.", "300 K ve 600 K elde edilir. İkinci değer ilkinin iki katıdır."] },
    challenge: {
      title: "İkinci Termometre Fişi",
      question: "Sabit basınç ve sabit miktardaki ideal gaz 27 °C’den 127 °C’ye ısıtılıyor. Yaklaşık 273 eklenirse son hacmin ilk hacme oranı nedir?",
      answers: [
        { label: "4/3", correct: true, feedback: "Mutlak sıcaklıklar 300 K ve 400 K. Hacim oranı 400/300 = 4/3." },
        { label: "127/27", feedback: "Celsius değerleri doğrudan orana koyulmuş. Mutlak sıcaklığa dönüştür." },
        { label: "3/4", feedback: "Son hacmin ilk hacme oranı isteniyor. Son Kelvin değerini paya yaz." },
      ],
    },
    ending: "Ölçümcü oran fişine iki uygun Kelvin değeri bastı.",
  },
  {
    id: "pistonun-sikisan-basinci",
    lessonId: "ayt-gaz-yasalari",
    title: "Pistonun Sıkışan Basıncı",
    place: "Kimya Atölyesi ideal gaz modeli",
    hook: "Hacim iki katına çıkarken sabit miktar ve sıcaklıkta basıncın hangi oranda değiştiğini bul.",
    scene: [
      { speaker: "Pistoncu", text: "Hacmin alanı daha büyük. Basıncı da iki kat yazayım." },
      { speaker: "Aion", text: "Aynı sayıda tanecik daha geniş yerde. Duvara çarpma sıklığına bak." },
    ],
    method: "Sabit mol sayısı ve mutlak sıcaklıkta ideal gaz için P·V sabittir. Hacim büyürse basınç azalır. Durumları P₁V₁ = P₂V₂ eşitliğiyle kur ve basınç ile hacim birimlerini kendi içinde eşleştir.",
    activity: { figureTitle: "Boyle: sabit n ve T", instructions: "Hacmi artır. Basınç ve hacmin çarpımının nasıl korunduğunu grafikten izle." },
    example: { question: "2 atm ve 3 L olan gaz sabit sıcaklıkta 6 L’ye genişliyor. Son basınç nedir?", steps: ["P₁V₁ = 6 atm·L.", "6/6 = 1 atm."] },
    challenge: {
      title: "İkinci Piston Kaydı",
      question: "1,2 atm basınçta 3 L yer kaplayan ideal gaz, sabit sıcaklıkta 6 L’ye genişliyor. Gaz miktarı sabit. Son basınç kaç atm?",
      answers: [
        { label: "0,6 atm", correct: true, feedback: "Hacim iki katına çıkınca basınç yarıya iner." },
        { label: "2,4 atm", feedback: "Ters orantıda iki kat hacim basıncı iki katına çıkarmaz." },
        { label: "1,2 atm", feedback: "Sıcaklık sabit. Hacimle birlikte basınç değişir." },
      ],
    },
    ending: "Pistoncu hacim ve basınç arasına ters yönlü iki ok koydu.",
  },
  {
    id: "gaz-terazisinin-ayni-hacmi",
    lessonId: "ayt-kinetik-yogunluk",
    title: "Gaz Terazisinin Aynı Hacmi",
    place: "Kimya Atölyesi tanecik terazisi",
    hook: "Aynı basınç ve sıcaklıkta birim hacimdeki gaz kütlesini mol kütlesine bağla.",
    scene: [
      { speaker: "Terazici", text: "İki kap aynı hacimde. Tanecik sayısı da aynı, o zaman ağırlıkları eşit." },
      { speaker: "Aion", text: "Sayıyı eşitledin. Her molün kütlesi de eşit mi?" },
    ],
    method: "PV = nRT bağıntısında n = m/M yazılırsa ideal gaz yoğunluğu d = PM/(RT) olur. P ve T sabit olduğunda mol kütlesi büyük gazın yoğunluğu daha büyüktür. Yoğunluk kütle bölü hacimdir.",
    activity: { figureTitle: "Yoğunluk: denklemden yeni bir okuma", instructions: "Mol kütlesi ile yoğunluğun ilişkisini diğer değişkenleri ayırarak izle." },
    example: { question: "Aynı P ve T’de mol kütleleri 10 ve 20 g/mol olan ideal gazların yoğunluk oranı nedir?", steps: ["Ortak P/(RT) çarpanı sadeleşir.", "İkinci gaz birincinin iki katı yoğunluktadır."] },
    challenge: {
      title: "İkinci Gaz Terazisi",
      question: "Aynı basınç ve sıcaklıkta ideal O₂ (32 g/mol) ve He (4 g/mol) için O₂ yoğunluğunun He yoğunluğuna oranı kaçtır?",
      answers: [
        { label: "8", correct: true, feedback: "Aynı P ve T’de d oranı M oranına eşittir. 32/4 = 8." },
        { label: "1", feedback: "Aynı koşullarda birim hacimdeki mol sayısı aynı olabilir. Bir molün kütlesi farklı." },
        { label: "1/8", feedback: "Oran O₂/He istendiği için 32 sayısı paya yazılır." },
      ],
    },
    ending: "Terazici tanecik sayısının yanına mol başına kütleyi de yazdı.",
  },
  {
    id: "islak-gaz-fisinin-su-payi",
    lessonId: "ayt-kismi-basinci-suustu",
    title: "Islak Gaz Fişinin Su Payı",
    place: "Kimya Atölyesi buhar fişi masası",
    hook: "Islak gaz karışımının toplam basıncından su buharının katkısını ayır.",
    scene: [
      { speaker: "Kayıtçı", text: "Toplanan gazın fişindeki bütün basıncı tek türe yazdım. Su görünürde altta duruyor." },
      { speaker: "Aion", text: "Yukarıda su buharı da olabilir. Gaz boşluğundaki iki katkıyı yaz." },
    ],
    method: "Su üzerinde toplanan bir gaz dengeye geldiğinde üst hacimde hedef gaz ve su buharı bulunur. İdeal karışımda toplam basınç kısmi basınçların toplamıdır. Sıcaklıkta verilen su buharı basıncı toplamdan çıkarılınca kuru hedef gaz basıncı bulunur.",
    activity: { figureTitle: "Islak gaz ile kuru hedef gaz", instructions: "Gaz karışımının iki basınç katkısını izle. Ölçülen toplam ile hedef gaz payını ayır." },
    example: { question: "Toplam 760 mmHg, su buharı 20 mmHg. Kuru gazın basıncı nedir?", steps: ["Toplam iki katkıyı içerir.", "760 − 20 = 740 mmHg." ] },
    challenge: {
      title: "İkinci Buhar Fişi",
      question: "Bir ideal karışım su üzerinde dengede. Toplam basınç 752 mmHg, sıcaklıktaki su buharı basıncı 22 mmHg. Hedef gazın kısmi basıncı kaç mmHg?",
      answers: [
        { label: "730 mmHg", correct: true, feedback: "Hedef gaz ve su buharının katkıları toplam basıncı oluşturur. 752 − 22 = 730." },
        { label: "774 mmHg", feedback: "22 mmHg toplamda zaten var. Hedef gazı ayırmak için çıkar." },
        { label: "752 mmHg", feedback: "Bu toplam ölçümdür. 22 mmHg su buharına aittir." },
      ],
    },
    ending: "Kayıtçı ölçüm fişine su buharı için ayrı bir satır açtı.",
  },
  {
    id: "faz-haritasinin-biten-yolu",
    lessonId: "ayt-gercek-gaz-faz",
    title: "Faz Haritasının Biten Yolu",
    place: "Kimya Atölyesi faz haritası",
    hook: "Kritik sıcaklığın üzerinde basınç artışının ayrı bir sıvı-gaz geçişi oluşturmadığını yorumla.",
    scene: [
      { speaker: "Haritacı", text: "Basınç yolunu uzattıkça sıvı bölgesine geçerim. Eğrinin ucunu da tebeşirle uzattım." },
      { speaker: "Aion", text: "Kritik noktaya gelince iki fazı ayıran çizgi gerçekten sürüyor mu?" },
    ],
    method: "Bir saf maddenin sıvı-gaz denge eğrisi kritik noktada sona erer. Bu sıcaklığın üzerinde yalnız basınç artırarak ayrı sıvı fazına bir yoğuşma geçişi oluşturulamaz. Uygun sıcaklık ve basınçta yoğun bir süperkritik akışkan oluşabilir.",
    activity: { figureTitle: "Kritik nokta eğrinin sonudur", instructions: "Sıvı-gaz sınırının sonunu bul. Kritik sıcaklığın altından ve üstünden geçen yolları karşılaştır." },
    example: { question: "Saf madde kritik sıcaklığının üzerinde ve sıcaklık sabit. Basınç artırılırken sıvı-gaz denge çizgisi kesilir mi?", steps: ["Denge çizgisi kritik noktada bitmiş.", "Kritik sıcaklığın üstünde ayrı bir sıvı-gaz sınırı kesilmez."] },
    challenge: {
      title: "İkinci Kritik Yol",
      question: "Saf bir akışkan kritik sıcaklığının üstünde tutuluyor. Yalnız basınç artırılırsa hangisi beklenir?",
      answers: [
        { label: "Ayrı bir sıvı-gaz denge sınırından geçilmez.", correct: true, feedback: "Denge eğrisi kritik noktada bitmiştir. Sabit ve daha yüksek sıcaklıkta o sınır yok." },
        { label: "Yeterince basınçla mutlaka klasik yoğuşma başlar.", feedback: "Bu yaklaşım denge çizgisini kritik sıcaklığın ötesine uzatır. Çizgi orada sona ermiş." },
        { label: "Basınç artırmak için sıcaklık da mutlaka artmalı.", feedback: "Soruda sıcaklığın sabit tutulduğu bir süreç veriliyor. Basınç ayrı değiştirilebilir." },
      ],
    },
    ending: "Haritacı eğrinin bittiği yeri işaretledi ve o sınırı uzatmadı.",
  },
] satisfies AcademyEpisode[];
