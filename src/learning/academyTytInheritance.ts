import { academyCrossFigure } from "./sectionFigures/mendelCrossFigure";
import type { AcademyEpisode } from "./academyEpisodes";
import { circle, poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const childMark = { x: 0, y: -0.8, radius: 0.23 };
const affectedChild: FigureDef = {
  caption: "Dolgulu işaret özelliği gösteren kişiyi belirtir. Kare erkek, daire kadındır.",
  alt: "Bir çizgiyle birbirine bağlı boş kare ve boş daire ebeveynler. Çizginin ortasından aşağı, dolu kare çocuğa inen dal.",
  maxHeight: 215,
  draw: () => ({
    els: [
      poly([v(-1.6, 0.7), v(-1.1, 0.7), v(-1.1, 1.2), v(-1.6, 1.2)], { tone: "ink", bold: true }),
      circle(v(1.35, 0.95), 0.25, { tone: "ink", bold: true }),
      seg(v(-1.1, 0.95), v(1.1, 0.95), { tone: "ink" }),
      seg(v(0, 0.95), v(0, childMark.y + childMark.radius), { tone: "ink" }),
      poly([
        v(childMark.x - childMark.radius, childMark.y - childMark.radius),
        v(childMark.x + childMark.radius, childMark.y - childMark.radius),
        v(childMark.x + childMark.radius, childMark.y + childMark.radius),
        v(childMark.x - childMark.radius, childMark.y + childMark.radius),
      ], { tone: "a", fill: "a", bold: true }),
      txt(v(-1.35, 1.5), "Baba", "n", { small: true }),
      txt(v(1.35, 1.5), "Anne", "n", { small: true }),
      txt(v(0, -1.25), "Çocuk", "s", { small: true }),
    ],
  }),
};

export const academyTytInheritance = [
  {
    id: "lokus-kutuphane-numarasi",
    lessonId: "kalitima-giris",
    title: "Lokusun Kütüphane Numarası",
    place: "BİYO-KAOS kalıtım kütüphanesi",
    hook: "Genin kromozomdaki yerini, o yerde bulunabilen sürümden ayır.",
    scene: [
      { speaker: "Kütüphaneci", text: "Raf numarası aynıysa iki kitabın baskısı da aynıdır." },
      { speaker: "Aion", text: "Aynı adreste iki homologda aynı genin farklı sürümleri olabilir." },
    ],
    method: "Lokus, bir dizinin kromozomdaki yeridir. Alel, o genin farklı biçimlerinden biridir. Diploit bir modelde aynı lokus için iki alel varsa eşit olanlar homozigot, farklı olanlar heterozigot yazılır.",
    activity: { figureTitle: "Lokus yer, alel sürümdür", instructions: "İki homologu karşılaştır. Aynı yerdeki harflerin ne zaman farklı olduğunu söyle." },
    example: { question: "Homolog kromozomların aynı lokusunda A ve a yer alıyor. Genotip nasıl tanımlanır?", steps: ["Lokus aynı. Aleller A ve a olarak farklı.", "Aa heterozigot genotiptir."] },
    challenge: {
      title: "İkinci Raf Araması",
      question: "Bir diploit örneğin homolog kromozomlarında aynı gen için B ve b alelleri bulunuyor. Genotip hangi sınıftadır?",
      answers: [
        { label: "Homozigot", feedback: "Homozigot olsaydı iki alel eşit olurdu. B ve b farklıdır." },
        { label: "Heterozigot", correct: true, feedback: "Aynı lokusta iki farklı alel birlikte bulunuyor." },
        { label: "İki farklı lokus", feedback: "Soruda aynı lokus belirtiliyor. İki harf genin sürümlerini gösteriyor." },
      ],
    },
    ending: "Kütüphaneci raf numarasına bir satır, baskıya ayrı bir satır açtı.",
  },
  {
    id: "bezelyenin-dort-kutulu-daveti",
    lessonId: "mendel-genetigi",
    title: "Bezelyenin Dört Kutulu Daveti",
    place: "BİYO-KAOS bezelye çekilişi",
    hook: "Her ebeveynden bir alel gelecek şekilde olasılık kutularını kur.",
    scene: [
      { speaker: "Mikro-Bot", text: "A ve a gördüm. Her çocuk tek seferde A ile a’yı aynı ebeveynden alır!" },
      { speaker: "Aion", text: "Her gamet bu lokus için bir alel taşır. İki ebeveynin gametlerini ayrı kenarlara yaz." },
    ],
    method: "Aa ebeveyni okul modelinde eşit olasılıkla A veya a gameti verir. Punnett karesi iki ebeveynden gelen alelleri birleştirir. Bir özellik tam baskınlıkla kalıtılıyorsa genotip ve görünüş oranları farklı olabilir.",
    activity: {
      figureTitle: "Punnett karesini ebeveynlerden kur",
      figure: academyCrossFigure,
      instructions: "Ebeveyn çiftini değiştir. Kutu sürgüsünü ilerletip her ebeveynden gelen birer aleli izle.",
    },
    example: { question: "AA ile aa çaprazlanıyor. Yavruların genotipi ne olur?", steps: ["İlk ebeveyn yalnız A, ikinci yalnız a gameti verir.", "Bu modelde her kutu Aa olur."] },
    challenge: {
      title: "İkinci Bezelye Çekilişi",
      question: "Aa × Aa çaprazlamasında, eşit olasılıklı gametler kabul edilirse aa yavru olasılığı kaçtır?",
      answers: [
        { label: "%50", feedback: "%50 bir ebeveynin a verme olasılığı. İkisi birden a vermeli." },
        { label: "%75", feedback: "Bu tam baskın modelde A taşıyanların oranı. aa tek kutudadır." },
        { label: "%25", correct: true, feedback: "aa, dört eşit olasılıklı birleşimin birinde görülür." },
      ],
    },
    ending: "Mikro-Bot davet listesini dört kutuya ayırdı. Çift aleli bir gamete sığdırmaya çalışmadı.",
  },
  {
    id: "cicegin-uc-renkli-kurali",
    lessonId: "mendelden-sapmalar",
    title: "Çiçeğin Üç Renkli Kuralı",
    place: "BİYO-KAOS çiçek boyacısı",
    hook: "Heterozigotun hangi fenotipi verdiğini modelden oku.",
    scopeNote: "Ek pratik. TTKB 2026 YKS listesinin 10.2.1.1 maddesi eksik baskınlığı kapsam dışında bırakır.",
    scene: [
      { speaker: "Boyacı", text: "R varsa her çiçek kırmızı. Ara rengi veritabanından siliyorum." },
      { speaker: "Aion", text: "Bu modelde heterozigotun fenotipi pembe. Gametlerdeki alelleri yine ayrı izle." },
    ],
    method: "Eksik baskınlıkta heterozigot fenotip iki homozigotun arasında olabilir. Bu görünüş, iki alelin gametlerde birbirinden ayrılmasını engellemez. Eş baskınlıkta ise iki alelin fenotipik katkısı birlikte görülebilir.",
    activity: { figureTitle: "Eksik baskınlıkta ara fenotip", instructions: "İki homozigot ile heterozigot fenotipini karşılaştır. Renk ve genotip eşlemesini modelden oku." },
    example: { question: "RR kırmızı, rr beyaz, Rr pembe. RR × rr yavrularının görünümü nedir?", steps: ["RR yalnız R, rr yalnız r verir.", "Yavruların hepsi Rr, bu modelde pembe."] },
    challenge: {
      title: "İkinci Renk Vardiyası",
      question: "RR kırmızı, rr beyaz, Rr pembe. İki pembe çiçek çaprazlanınca pembe yavru olasılığı nedir?",
      answers: [
        { label: "%25", feedback: "%25 her homozigotun ayrı olasılığı. İki kutu Rr verir." },
        { label: "%50", correct: true, feedback: "Dört eşit birleşimin ikisi heterozigot Rr. Pembe olasılığı %50." },
        { label: "%100", feedback: "İki ebeveyn pembe olsa da R ve r gametleri ayrı. RR ve rr de oluşabilir." },
      ],
    },
    ending: "Boyacı pembe etiketini geri koydu. Alellerin ayrılışını renk paletinden ayrı tuttu.",
  },
  {
    id: "kan-labinin-uc-anahtari",
    lessonId: "kan-gruplari",
    title: "Kan Labının Üç Anahtarı",
    place: "BİYO-KAOS AB0 kayıt laboratuvarı",
    hook: "Toplumdaki yaygın alelleri, bir kişinin taşıdığı iki alelden ayır.",
    scene: [
      { speaker: "Mikro-Bot", text: "Üç kapı var. Bir kişiye üç anahtar atıyorum!" },
      { speaker: "Aion", text: "Toplumda üç yaygın alel var. Bu okul modelinde her kişi iki alel alır." },
    ],
    method: "AB0 okul modelinde Iᴬ, Iᴮ ve i üç yaygın aleldir. Iᴬ ile Iᴮ birlikteyse AB görülür. İkisi de i’ye baskındır. i/i genotipi 0 kan grubu fenotipini verir.",
    activity: { figureTitle: "AB0 bir lokus, üç yaygın alel", instructions: "İki gösterimde genotiplerin yazılışını karşılaştır. Yazım değiştiğinde kan grubunun aynı kaldığını gözle." },
    example: { question: "Iᴬi ile ii çaprazlanırsa hangi fenotipler mümkün?", steps: ["İlk ebeveyn Iᴬ veya i, ikinci yalnız i gameti verir.", "Iᴬi → A, ii → 0."] },
    challenge: {
      title: "İkinci AB0 Dosyası",
      question: "AB0 okul modelinde Iᴬi ve Iᴮi genotipli ebeveynlerden 0 fenotipli çocuk olasılığı kaçtır?",
      answers: [
        { label: "%25", correct: true, feedback: "Yalnız i/i birleşimi 0 verir. Dört eşit olasılıklı kutudan biri." },
        { label: "%50", feedback: "Her ebeveyn kendi i alelini %50 olasılıkla verir. İkisinin birlikte i vermesi gerekir." },
        { label: "%0", feedback: "A ve B fenotipli ebeveynlerin ikisi de i taşıyor. Çocuk ikisini alabilir." },
      ],
    },
    ending: "Mikro-Bot üç anahtarı seçenek kutusunda bıraktı. Her dosyaya iki alel yazdı.",
  },
  {
    id: "x-y-postasinin-ayri-rotalari",
    lessonId: "eseyin-belirlenmesi",
    title: "X ve Y Postasının Ayrı Rotaları",
    place: "BİYO-KAOS kromozom postası",
    hook: "XX–XY modelinde bir kromozomun hangi gametle geldiğini izle.",
    scene: [
      { speaker: "Postacı", text: "Y paketini yumurtadan geldi diye işaretledim." },
      { speaker: "Aion", text: "XX–XY okul modelinde yumurta X taşır. Y’nin hangi rotadan geldiğini tekrar izle." },
    ],
    method: "İnsanda temel XX–XY okul modelinde yumurta X, sperm X ya da Y taşır. Döllenmede birer kromozom birleşip XX veya XY dizilimi oluşturabilir. Bu model kalıtsal çeşitlenmelerin ayrıntılarına girmez.",
    activity: { figureTitle: "Yumurta ile sperm kromozomları", instructions: "İki sperm seçeneğini sırayla modelle. X ve Y’nin kaynak gametini her birleşimde söyle." },
    example: { question: "Bir X taşıyan yumurta Y taşıyan spermle birleşiyor. Kromozom birleşimi ne?", steps: ["Yumurta X, sperm Y katkısı yapar.", "Birleşim XY olur."] },
    challenge: {
      title: "İkinci Posta Teslimi",
      question: "XX–XY okul modelinde XY diziliminde Y kromozomunu hangi gamet getirmiştir?",
      answers: [
        { label: "Yumurta", feedback: "Bu modelde yumurta X taşır. Y’yi diğer gamette ara." },
        { label: "Her ikisi", feedback: "Her gametin katkısını tek tek izle. XY’de bir adet Y bulunur." },
        { label: "Sperm", correct: true, feedback: "Bu modelde Y taşıyabilen gamet spermdir." },
      ],
    },
    ending: "Postacı Y hattını sperm yoluna bağladı. İki gametin etiketlerini artık karıştırmıyor.",
  },
  {
    id: "soy-agacinin-bos-isaretleri",
    lessonId: "soy-agaclari",
    title: "Soy Ağacının Boş İşaretleri",
    place: "BİYO-KAOS aile arşivi",
    hook: "Fenotip simgesi ile çıkarılabilecek genotipi birbirinden ayır.",
    scene: [
      { speaker: "Arşivci", text: "İşaret boş. O zaman iki alel de büyük harf!" },
      { speaker: "Aion", text: "Boş işaret özelliğin görülmediğini söyler. Çocuğun dolu işaretiyle birlikte yorumla." },
    ],
    method: "Tam belirgin otozomal çekinik okul modelinde özelliği gösteren birey aa’dır. Boş işaret AA veya Aa olabilir. Çocuk aa ise bir a aleli her ebeveynden gelmiştir. Özelliği göstermeyen iki ebeveyn bu koşulda taşıyıcıdır.",
    activity: { figureTitle: "Otozomal çekinikte dolu aa", instructions: "Dolu çocuğun genotipinden geriye doğru git. Her ebeveyne hangi alelin yazılmak zorunda olduğunu söyle." },
    example: { question: "Anne özelliği gösteriyor. Özellik otozomal çekinik ve tam belirgin. Annenin genotipi ne?", steps: ["Dolu işaret özelliğin görüldüğünü anlatır.", "Otozomal çekinik modele göre genotip aa’dır."] },
    challenge: {
      title: "İkinci Aile Kaydı",
      question: "Şekildeki özellik otozomal çekinik ve tam belirgindir. Yeni mutasyon varsayılmıyor. İki ebeveynin genotipi ne olmalıdır?",
      figure: affectedChild,
      answers: [
        { label: "AA ve AA", feedback: "İki AA ebeveyn de a veremez. Özelliği gösteren çocuk aa olmalı." },
        { label: "Aa ve Aa", correct: true, feedback: "Çocuğun iki a alelinin biri anneden, biri babadan gelir. Boş ebeveynler bu nedenle Aa’dır." },
        { label: "aa ve aa", feedback: "aa ebeveynler bu modelde özelliği gösterirdi. Şekilde ikisi de boş." },
      ],
    },
    ending: "Arşivci boş işaretin bir veri, taşıyıcı sonucunun ayrı bir çıkarım olduğunu kaydetti.",
  },
] satisfies AcademyEpisode[];
