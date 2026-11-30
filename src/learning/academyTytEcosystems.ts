import type { AcademyEpisode } from "./academyEpisodes";
import { ball, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

const foodWeb: FigureDef = {
  caption: "Ok, tüketilen canlıdan onu tüketen canlıya doğru çizilir.",
  alt: "Oklar yosundan su piresine, su piresinden balığa ve yosundan salyangoza gider.",
  maxHeight: 235,
  draw: () => {
    const algae = v(0, 1.8);
    const flea = v(1.8, 0.35);
    const fish = v(3.7, 0.35);
    const snail = v(1.8, 2.5);
    return {
      els: [
        vec(algae, flea, { tone: "a" }),
        vec(flea, fish, { tone: "a" }),
        vec(algae, snail, { tone: "b" }),
        ball(algae, 0.095, "a"), ball(flea, 0.095, "a"),
        ball(fish, 0.095, "a"), ball(snail, 0.095, "b"),
        txt(algae, "Yosun", "w", { small: true }),
        txt(flea, "Su piresi", "s", { small: true }),
        txt(fish, "Balık", "e", { small: true }),
        txt(snail, "Salyangoz", "n", { small: true }),
      ],
    };
  },
};

export const academyTytEcosystems = [
  {
    id: "gol-sayacinin-dort-cercevesi",
    lessonId: "ekoloji-giris",
    title: "Göl Sayacının Dört Çerçevesi",
    place: "BİYO-KAOS Yeşil Jöle Gölü",
    hook: "Araştırma sorusunun sınırına göre ekolojik birimi seç.",
    scene: [
      { speaker: "Mikro-Bot", text: "Gölde iki farklı balığı saydım. Popülasyon kimliği tek olsun." },
      { speaker: "Aion", text: "Popülasyonda aynı türü izlersin. Farklı türler ve ortam eklenince çerçeve değişir." },
    ],
    method: "Belirli yer ve zamandaki aynı türün bireyleri popülasyon oluşturur. Farklı türlerin popülasyonları komüniteyi oluşturur. Komünite ve cansız çevrenin etkileşimi ekosistem düzeyinde incelenir.",
    activity: { figureTitle: "Önce araştırılan birimi seç", instructions: "Örnek sorulara bak. Yalnız aynı türü sayan ve su sıcaklığını da içeren soruların çerçevelerini birbirinden ayır." },
    example: { question: "Bir gölde aynı gün yalnız bir kurbağa türünün bireyleri sayılıyor. İncelenen birim nedir?", steps: ["Yer ve zaman belirli, tür aynı.", "İncelenen birim popülasyondur."] },
    challenge: {
      title: "İkinci Göl Ölçümü",
      question: "Bir ekip göldeki farklı türlerin popülasyonlarını, sıcaklığı ve çözünmüş oksijenle etkileşimlerini birlikte inceliyor. Hangi düzeyde çalışır?",
      answers: [
        { label: "Popülasyon", feedback: "Bir popülasyon aynı tür bireyleridir. Veri birden fazla tür ve cansız koşul içeriyor." },
        { label: "Ekosistem", correct: true, feedback: "Canlı topluluğu ile cansız çevrenin etkileşimi ekosistem düzeyidir." },
        { label: "Tek birey", feedback: "Ölçüm bir bireyi aşar. Birden fazla tür ve çevre koşulu birlikte izleniyor." },
      ],
    },
    ending: "Mikro-Bot sayaca çerçeve düğmesi ekledi. Her düğme ayrı soru sordu.",
  },
  {
    id: "enerji-merdiveninin-eksik-jetonlari",
    lessonId: "besin-piramidi",
    title: "Enerji Merdiveninin Eksik Jetonları",
    place: "BİYO-KAOS göl enerji istasyonu",
    hook: "Yüzdeyi varsaymadan verilen enerji aktarım oranını uygula.",
    scene: [
      { speaker: "Bekçi", text: "Basamak ne olursa olsun hep yüzde onu geçer." },
      { speaker: "Aion", text: "Yüzde on sık kullanılan bir örnek. Bu istasyonun kartında başka oran yazıyor." },
    ],
    method: "Enerji bir beslenme düzeyinden sonrakine aktarılırken tamamı geçmez. Soruda oran verilirse sonraki enerji = mevcut enerji × oran. Birden fazla geçişte her basamak için belirtilen oran ayrı uygulanır.",
    activity: { figureTitle: "Yüzde on bir modeldir; verilen verimi kullan", instructions: "Aktarım yüzdesini değiştir ve iki basamakta enerjinin nasıl azaldığını oku." },
    example: { question: "Üreticiler için 500 birim enerji, ilk aktarım %20. Birincil tüketiciye kaç birim ulaşır?", steps: ["%20 = 0,20.", "500 × 0,20 = 100 birim."] },
    challenge: {
      title: "İkinci Enerji Sayımı",
      question: "Üretici düzeyinde 2.000 enerji birimi var. İlk aktarım %15, ikinci aktarım %10. İkinci aktarımın sonundaki enerji kaç birim?",
      answers: [
        { label: "300", feedback: "Bu yalnız ilk aktarımın sonucudur. %10 ile bir basamak daha ilerle." },
        { label: "500", feedback: "Yüzdeleri toplayamazsın. Her oran kendi önceki basamağında uygulanır." },
        { label: "30", correct: true, feedback: "2.000 × 0,15 = 300. Ardından 300 × 0,10 = 30 birim." },
      ],
    },
    ending: "Bekçi oranları basamaklara tek tek yazdı. Merdiven jetonları hesabıyla açıldı.",
  },
  {
    id: "besin-aginin-ters-levhasi",
    lessonId: "besin-zinciri-agi",
    title: "Besin Ağının Ters Levhası",
    place: "BİYO-KAOS göl yol ayrımı",
    hook: "Birden fazla yol arasında okların veri yönünü izle.",
    scene: [
      { speaker: "Mikro-Bot", text: "Balık avına bakıyor. O hâlde oku balıktan ava çevireyim." },
      { speaker: "Aion", text: "Bu şema bakış yönünü göstermiyor. Besinden tüketiciye enerji aktarımını gösteriyor." },
    ],
    method: "Bu modelde ok besin olan canlıdan onu tüketen canlıya gider. Bir zincir, ağdaki ardışık tek yoldur. Aynı canlı birden fazla zincirde yer alabilir.",
    activity: { figureTitle: "Ağ, kesişen zincirleri bir arada gösterir", instructions: "Bir üreticiden başlayıp iki farklı yolu izle. Ok yönünü ve son tüketiciyi ayrı söyle." },
    example: { question: "Çim → çekirge → kurbağa yolunda kurbağanın doğrudan besini nedir?", steps: ["Kurbağaya giren oka bak.", "Ok çekirgeden gelir. Doğrudan besin çekirgedir."] },
    challenge: {
      title: "İkinci Göl Haritası",
      question: "Şekilde balığa doğru ilerleyen besin zinciri hangisidir?",
      figure: foodWeb,
      answers: [
        { label: "Yosun → su piresi → balık", correct: true, feedback: "İki ok da kendi yönünde izlendi. Yosundan su piresine ve oradan balığa gidilir." },
        { label: "Balık → su piresi → yosun", feedback: "Bu sıra şemadaki iki okun tersine gider." },
        { label: "Yosun → salyangoz → balık", feedback: "İlk ok çizilmiş. Şekilde salyangozdan balığa ok yok." },
      ],
    },
    ending: "Mikro-Bot levhayı çevirdi. Balığın bakışını kendi oklarından ayrı bıraktı.",
  },
  {
    id: "su-dongusunun-bulut-makbuzu",
    lessonId: "madde-donguleri",
    title: "Su Döngüsünün Bulut Makbuzu",
    place: "BİYO-KAOS gölün bulut istasyonu",
    hook: "Suyun yer değiştirmesiyle hâl değiştirmesini ayır.",
    scene: [
      { speaker: "Bulutçu", text: "Su göle geri dönünce aynı anda buharlaştı diye işaretledim." },
      { speaker: "Aion", text: "Önce oku oku. Buhardan damlaya geçiş ile damlanın düşüşü farklı olaylar." },
    ],
    method: "Sıvı sudan gaz hâline geçiş buharlaşmadır. Su buharı sıvı damlalara dönerse yoğuşma olur. Yağışta su atmosferden yüzeye taşınır. Aynı madde farklı yerlerde ve hâllerde dolaşabilir.",
    activity: { figureTitle: "Su döngüsünde fiziksel hâl ve güzergâhı ayır", instructions: "Bir hâl değişimi ve bir taşıma oku seç. Her birinde neyin değiştiğini söyle." },
    example: { question: "Su buharı soğurken sıvı damlalar oluşturuyor. Hangi olay?", steps: ["Başlangıç gaz, son sıvı.", "Bu değişim yoğuşmadır."] },
    challenge: {
      title: "İkinci Bulut Kaydı",
      question: "Göl suyunun havaya buhar olarak karışması ve daha sonra buharın sıvı damlacıklara dönüşmesi hangi sıra ile gerçekleşir?",
      answers: [
        { label: "Yoğuşma → buharlaşma", feedback: "İlk geçiş sıvıdan gaza. Yoğuşma ters yöndedir." },
        { label: "Buharlaşma → yoğuşma", correct: true, feedback: "Önce sıvıdan gaza, sonra gazdan sıvıya geçer." },
        { label: "Donma → erime", feedback: "Verilen iki değişimde katı su yok. Sıvı ve gaz hâllerini izle." },
      ],
    },
    ending: "Bulutçu taşıma ve hâl değişimi makbuzlarını iki ayrı dosyada tuttu.",
  },
  {
    id: "yesil-jole-golunun-oksijen-alarmi",
    lessonId: "guncel-cevre-sorunlari",
    title: "Yeşil Jöle Gölünün Oksijen Alarmı",
    place: "BİYO-KAOS göl finali",
    hook: "Alg patlamasıyla oksijen azalması arasındaki basamakları kur.",
    scene: [
      { speaker: "Gözlemci", text: "Göl yeşil köpürdü. Balıklar için harika, sonsuz oksijen!" },
      { speaker: "Aion", text: "Gün boyu yalnız köpüğü izlemedik. Ayrışma dönemindeki oksijen ölçümünü de oku." },
    ],
    method: "Besin tuzu girişi alg artışına yol açabilir. Alg ve diğer organik maddeler ayrışırken oksijen tüketilebilir. Sonuç, oksijen ölçümleri ve zaman sırasıyla desteklenir. Alg artışı tek başına oksijen düşüşünün hangi anda olacağını söylemez.",
    activity: { figureTitle: "Ötrofikasyonu tek sıçramayla değil basamak basamak açıkla", instructions: "Besin tuzu girişi, artış ve ayrışma basamaklarını aç. Çözünmüş oksijenin hangi aşamada tüketildiğini göster." },
    example: { question: "Çok sayıda alg öldükten sonra çözünmüş oksijen düşüyor. En doğrudan tüketim süreci ne olabilir?", steps: ["Ölü alg organik madde sağlar.", "Ayrıştırıcı solunumu çözünmüş oksijeni tüketebilir."] },
    challenge: {
      title: "İkinci Göl Kaydı",
      question: "Besin tuzu artışı sonrası alg çoğalması görülüyor. Ayrışma döneminde balıklar için risk yaratan ölçüm hangisidir?",
      answers: [
        { label: "Yalnız suyun yeşil görünmesi", feedback: "Bu gözlem alg artışını gösterebilir. Balığın solunumuyla ilişkili ölçümü seç." },
        { label: "Besin tuzunun kayıtlara yazılması", feedback: "Bu araştırmanın bir girdisi. Soruda balıkları doğrudan etkileyebilecek ölçüm aranıyor." },
        { label: "Çözünmüş oksijenin belirgin düşmesi", correct: true, feedback: "Suda azalan oksijen balıkların solunumunu zorlaştırabilir. Renk tek başına aynı bilgiyi vermez." },
      ],
    },
    ending: "Gözlemci alarmı renk kamerasına değil oksijen ölçerine bağladı.",
  },
  {
    id: "gol-butcesinin-sizinti-defteri",
    lessonId: "dogal-kaynaklar-surdurulebilirlik",
    title: "Göl Bütçesinin Sızıntı Defteri",
    place: "BİYO-KAOS kaynak istasyonu",
    hook: "Kaynak miktarını aynı zaman aralığındaki giriş ve çıkışlarla hesapla.",
    scene: [
      { speaker: "Sayaç", text: "Göl her yıl 90 birim kazanıyor. Ne kadar çeksek yine dolu!" },
      { speaker: "Aion", text: "Çıkış defterini aç. Kazancı tek başına görmek stokun yönünü söylemez." },
    ],
    method: "Basit bütçede dönem sonu − dönem başı = giriş − çıkış. Aynı birimleri ve dönemi kullan. Kaynak sürekli yenilenme hızından fazla çekilirse, diğer koşullar sabitken stok azalır.",
    activity: { figureTitle: "Kaynak bütçesini giriş ve çıkışla kur", instructions: "Giriş ile çıkışı ayrı değiştir. Hangi durumda stokun artmadığını ve azalmadığını bul." },
    example: { question: "Bir su kaynağı yılda 100 birim yenileniyor ve 120 birim çıkış oluyor. Net değişim nedir?", steps: ["Aynı dönem için 100 − 120.", "Stok 20 birim azalır."] },
    challenge: {
      title: "İkinci Kaynak Bütçesi",
      question: "Bir yıl boyunca 85 birim su girişi ve 95 birim çıkış ölçülüyor. Başka akış yoksa stokta ne olur?",
      answers: [
        { label: "10 birim azalır", correct: true, feedback: "85 − 95 = −10. Stok 10 birim düşer." },
        { label: "10 birim artar", feedback: "Farkın büyüklüğü 10. Ancak çıkış girişten daha büyük." },
        { label: "180 birim artar", feedback: "Çıkışı da artış olarak topladın. Bütçede çıkışı çıkar." },
      ],
    },
    ending: "Sayaç defteri kapattı. Gölün finalinde karar çıkışı, girişi ve ölçülen stoku birlikte okudu.",
  },
] satisfies AcademyEpisode[];
