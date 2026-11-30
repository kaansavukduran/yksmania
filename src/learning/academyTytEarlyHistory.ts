import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytEarlyHistory = [
  {
    id: "takvim-gozcusunun-dorduncu-kapisi",
    lessonId: "tarih-zaman",
    title: "Takvim Gözcüsünün Dördüncü Kapısı",
    place: "Tarih Arşivi yüzyıl gişesi",
    hook: "Yılı önce yüzyıl aralığına, sonra doğru çeyreğe yerleştir.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "1790’da bir ferman buldum. İlk iki basamağı 17, muhtemelen 17. yüzyıl!" },
      { speaker: "Aion", text: "Aralık hangi yılda başlıyor, hangi yılda bitiyor? Fermanı çizginin üstünde yerine koy." },
    ],
    method: "Milattan sonra ilk yüzyıl 1–100 yıllarıdır. Örneğin 18. yüzyıl 1701–1800 aralığıdır. Çeyrekleri 25’er yıl olarak say. Son çeyrek 1776–1800, ikinci yarı 1751–1800 aralığıdır.",
    activity: { figureTitle: "Yarı ve çeyrek için kronolojik konumu kullan", instructions: "Yılı çizgide seç. Yüzyıl sınırlarını ve çeyrek kapısının iki ucunu oku." },
    example: { question: "1789 hangi yüzyıl ve çeyrektedir?", steps: ["1789, 1701–1800 arasındadır. 18. yüzyıl.", "1776–1800 son çeyrek olduğu için 1789 dördüncü çeyrektedir."] },
    challenge: {
      title: "İkinci Takvim Damgası",
      question: "1725 yılı 1701–1800 aralığının hangi çeyreğidir?",
      answers: [
        { label: "Birinci çeyrek", correct: true, feedback: "İlk 25 yıl 1701’den 1725’e kadardır. 1725 bu çeyreğin son yılıdır." },
        { label: "İkinci çeyrek", feedback: "İkinci çeyrek 1726’da başlar. 1725 bir önceki aralıkta." },
        { label: "Dördüncü çeyrek", feedback: "Dördüncü çeyrek 1776’da başlar. 1725 çok daha önce." },
      ],
    },
    ending: "Kurye fermanı iki basamağa göre değil çizginin tam noktasına göre sıraladı.",
  },
  {
    id: "kazi-cadirinin-uc-ayri-izi",
    lessonId: "insanligin-ilk-donemleri",
    title: "Kazı Çadırının Üç Ayrı İzi",
    place: "Tarih Arşivi kazı çadırı",
    hook: "Her bulguyu doğrudan desteklediği çıkarımla eşleştir.",
    scene: [
      { speaker: "Kazı Gözcüsü", text: "Bir öğütme taşı çıktı. Tarım, hayvan evcilleştirme ve kalıcı köyün hepsini işaretliyorum!" },
      { speaker: "Aion", text: "Taş işleme hakkında ipucu verir. Öteki çıkarımlar için kendi kanıtlarını ara." },
    ],
    method: "Tarım, evcilleştirme ve yerleşiklik bazı örneklerde birlikte gelişmiş olsa da ayrı olgulardır. Bir alet işleme biçimi, bir ürün kalıntısı beslenme veya üretim, kalıcı yapı kalıntısı yerleşme hakkında farklı kanıtlar sunar.",
    activity: { figureTitle: "Tarım, evcilleştirme ve yerleşiklik aynı kavram değildir", instructions: "Bir bulguyu seç. Hangi olguyu desteklediğini ve hangisi için ek kanıt gerektiğini söyle." },
    example: { question: "Aynı yerde uzun süre kullanıldığına ilişkin izler ve kalıcı ev temelleri var. Hangi çıkarım daha doğrudan?", steps: ["Bulgular mekânın kullanımıyla ilgili.", "Kalıcı yerleşim düşüncesi desteklenir. Hayvan evcilleştirme için ayrı veri gerekir."] },
    challenge: {
      title: "İkinci Kazı Kartı",
      question: "Bir alanda üst üste onarılmış konut katmanları bulundu. Bu bilgi en doğrudan hangisini destekler?",
      answers: [
        { label: "Yazı sisteminin geliştiğini", feedback: "Yazılı bir işaret veya belge verilmedi." },
        { label: "Aynı yerin uzun süre kullanıldığını", correct: true, feedback: "Konutların onarılıp yeniden kullanılması sürekliliğe ilişkin bir bulgudur." },
        { label: "Bütün hayvanların evcilleştirildiğini", feedback: "Konut katmanları hayvanların durumunu göstermez. ‘Bütün’ yargısı için de veri yok." },
      ],
    },
    ending: "Gözcü bir taşla üç dosya kapatmayı bıraktı. Her bulguyu uygun karta bağladı.",
  },
  {
    id: "romanin-iki-ayri-damgasi",
    lessonId: "ortacag-dunya",
    title: "Roma’nın İki Ayrı Damgası",
    place: "Tarih Arşivi Orta Çağ geçidi",
    hook: "Bir yönetimin bölünmesiyle bir kolunun sona ermesini ayrı değerlendir.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "395 ve 476 fişlerine ‘Roma bitti’ dedim. Arşiv sadeleşti." },
      { speaker: "Aion", text: "Fişlerin biri yönetimin ayrılması, diğeri Batı’daki imparatorluğun sonu hakkında." },
    ],
    method: "Okul kronolojisinde 395 yönetsel Doğu–Batı ayrımını, 476 Batı Roma İmparatorluğu’nun geleneksel sonunu gösterir. Doğu Roma siyasi varlığını sürdürür. Tarihleri olay adlarıyla eşleştir.",
    activity: { figureTitle: "Roma’nın bölünmesi ile siyasi sonu ayır", instructions: "İki tarihi seç. Her birinde değişen idareyi ve devam eden yapıyı söyle." },
    example: { question: "395 olayından Doğu Roma’nın da sona erdiği çıkar mı?", steps: ["395 için verilen olay ayrılmadır.", "Bölünme tek başına iki yönetimin de sonu anlamına gelmez."] },
    challenge: {
      title: "İkinci Roma Etiketi",
      question: "Arşivde 395 için Doğu ve Batı yönetimlerinin ayrıldığı yazıyor. 476 kaydında İtalya’daki imparator görevden alınıyor, Doğu’daki imparatorluk yönetimi sürüyor. İkinci kayda hangi etiket uygundur?",
      answers: [
        { label: "Roma yönetiminin Doğu ve Batı olarak ayrılması", feedback: "Bu olay için geleneksel verilen tarih 395’tir." },
        { label: "Doğu Roma’nın siyasi sonu", feedback: "Doğu Roma 476 sonrasında devam etti." },
        { label: "Batı Roma İmparatorluğu’nun geleneksel sonu", correct: true, feedback: "476 Batı Roma için kullanılır. 395’teki idari ayrımdan farklıdır." },
      ],
    },
    ending: "Kurye tek damgayı kaldırdı ve iki tarihte farklı fişler sakladı.",
  },
  {
    id: "otuken-arsivinin-tas-mektubu",
    lessonId: "ilk-turk-dunyasi",
    title: "Ötüken Arşivinin Taş Mektubu",
    place: "Tarih Arşivi yazıt masası",
    hook: "Yazıtın hangi dönemi aydınlattığını içeriği ve tarihiyle eşleştir.",
    scene: [
      { speaker: "Arşivci", text: "Taşta yazı var. Her taş aynı devletin kartı olsun." },
      { speaker: "Aion", text: "Yazının dili, tarihi ve sözünü ettiği kişiler bize ayrı ipuçları verir." },
    ],
    method: "Orhun yazıtları II. Göktürk Devleti dönemini aydınlatan yazılı kaynaklardır. Tarih, ad, dil ve bağlamı birlikte denetle. Bir yazıtın yazarı ve amacı, verdiği bilgiyi yorumlarken önemlidir.",
    activity: { figureTitle: "Devletleri tarih ve belgeyle ayır", instructions: "Bir devlet ile bir belge eşleştir. Seçimini belgenin dönemi veya içeriğiyle destekle." },
    example: { question: "Bilge Kağan adına dikilen Orhun yazıtı hangi siyasi döneme kanıt sunar?", steps: ["Yazıttaki kişi ve tarih dönemi belirlemeye yardım eder.", "II. Göktürk dönemi için yazılı kaynaktır."] },
    challenge: {
      title: "İkinci Yazıt Dosyası",
      question: "Kül Tigin ve Bilge Kağan adlarını taşıyan Orhun yazıtları hangi devlet dönemiyle ilişkilidir?",
      answers: [
        { label: "II. Göktürk Devleti", correct: true, feedback: "İki yazıt II. Göktürk dönemi tarihini aydınlatır." },
        { label: "Anadolu Selçuklu Devleti", feedback: "Coğrafya ve dönem uyuşmuyor. Orhun yazıtları Anadolu Selçuklu dönemine ait değildir." },
        { label: "Avrupa Hun Devleti", feedback: "Orhun yazıtlarının kişileri ve tarih aralığı Avrupa Hun dönemine uymaz." },
      ],
    },
    ending: "Arşivci taşa yalnız malzeme etiketini değil, tarih ve kişi etiketini de ekledi.",
  },
] satisfies AcademyEpisode[];
