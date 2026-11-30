import type { AcademyEpisode } from "./academyEpisodes";
import { ang, ball, dim, pol, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

const curtain: FigureDef = {
  caption: "İki ölçü de noktasal kaynaktan başlıyor.",
  alt: "Noktasal kaynak S, kaynaktan 2 metre uzakta 2 metre boyunda engel ve kaynaktan 6 metre uzakta perde. Sınır ışınları engelin uçlarından geçiyor.",
  maxHeight: 285,
  draw: () => {
    const s = v(0, 0);
    const a = v(2, -1);
    const b = v(2, 1);
    return { els: [
      ball(s, 0.1, "c"),
      seg(a, b, { tone: "b", bold: true }),
      seg(v(6, -3.35), v(6, 3.35), { tone: "ink", bold: true }),
      seg(s, v(6, 3), { tone: "a" }),
      seg(s, v(6, -3), { tone: "a" }),
      dim(a, b, "2 m", v(3, 0), "b"),
      dim(v(0, -2.1), v(2, -2.1), "2 m", s),
      dim(v(0, -3.45), v(6, -3.45), "6 m", s),
      txt(s, "S", "w"),
      txt(v(6, 3.48), "Perde", "n"),
    ] };
  },
};

const mirrorAngle: FigureDef = {
  caption: "Kesikli normal ayna yüzeyine dik.",
  alt: "Yatay ayna, gelme noktasında dik normal ve sol üstten gelen ışın. Gelen ışın ayna yüzeyiyle 25 derece yapıyor. Yansıyan ışın normalin sağında. Yansıyan ışınla normal arasındaki açı x.",
  maxHeight: 270,
  draw: () => {
    const p = v(0, 0);
    const a = pol(3.4, 155);
    const b = pol(3.4, 25);
    const normal = v(0, 2.2);
    return { els: [
      seg(v(-3.6, 0), v(3.6, 0), { tone: "ink", bold: true }),
      seg(p, normal, { tone: "muted", dash: true }),
      vec(a, p, { tone: "a", bold: true }),
      vec(p, b, { tone: "b", bold: true }),
      ang(p, v(-1, 0), a, "25°", { tone: "a", r: 36 }),
      ang(p, b, normal, "x", { tone: "b", r: 30 }),
      txt(normal, "Normal", "n"),
    ] };
  },
};

export const academyTytOptics = [
  {
    id: "uzaktaki-luks-lambasi",
    lessonId: "isik-bilgisi",
    title: "Lüks Lambasının Uzaklığı",
    place: "Fizik Garajı karanlık oda",
    hook: "Işık yayılırken aynı enerjinin daha geniş alana dağıldığını izle.",
    scene: [
      { speaker: "Gözcü", text: "Lambayı iki kat uzağa koydum. Aydınlanma da yarıya iner." },
      { speaker: "Aion", text: "Lamba uzaklaşınca ışığı alan yüzeyin iki boyutu da değişir. Kareyi kontrol et." },
    ],
    method: "Noktasal kaynakta, ışına dik yüzeyin aydınlanması uzaklığın karesiyle ters orantılıdır. Aynı kaynak ve yüzey yönünde uzaklık k katına çıkarsa E değeri 1/k² ile çarpılır.",
    activity: { figureTitle: "Ters kareyi geometriden türet", instructions: "Uzaklığı artır ve aynı ışık miktarının kaç kat daha geniş alana yayıldığını gör." },
    example: { question: "2 m’de 36 lx. Aynı yön korunup uzaklık 4 m olursa?", steps: ["Uzaklık 2 kat. Alan etkisi 2² = 4.", "36 ÷ 4 = 9 lx."] },
    challenge: {
      title: "Daha Uzak Gözcü",
      question: "Noktasal kaynaktan 1 m’de 90 lx ölçülüyor. Kaynağın aynı doğrultusunda ve ışına dik konumda 3 m’de kaç lx ölçülür?",
      answers: [
        { label: "30", feedback: "Uzaklığa doğrusal böldün. Noktasal kaynakta uzaklığın karesi gerekir." },
        { label: "10", correct: true, feedback: "Uzaklık 3 kat. Aydınlanma 90 ÷ 3² = 10 lx." },
        { label: "810", feedback: "Uzaklaşınca aydınlanma azalır. 9 ile çarpmak yerine 9’a böl." },
      ],
    },
    ending: "Gözcü ölçüm noktasını işaretledi. Ölçeğe uzaklıkla değişen değeri yazdı.",
  },
  {
    id: "golge-dekorunun-boyu",
    lessonId: "golge-yari-golge",
    title: "Gölge Dekorunun Boyu",
    place: "Fizik Garajı gölge tiyatrosu",
    hook: "Sınır ışınlarının oluşturduğu iki benzer üçgeni bul.",
    scene: [
      { speaker: "Dekorcu", text: "Engelden perdeye olan aralığı oranda kullandım." },
      { speaker: "Aion", text: "İki üçgenin ortak köşesi kaynak. Her iki uzaklığı da kaynaktan ölç." },
    ],
    method: "Noktasal kaynak, engelin uçları ve perdedeki gölgenin uçları benzer üçgenler kurar. Paralel engel ve perdede gölgenin boyu, engel boyunun kaynak–perde uzaklığı / kaynak–engel uzaklığı ile çarpımıdır.",
    activity: { figureTitle: "Tek noktasal kaynakta sınırlar", instructions: "Engeli yaklaştır. Sınır ışınlarının perdede bıraktığı aralığı ve iki uzaklığın nereden başladığını karşılaştır." },
    example: { question: "1 m boylu engel kaynaktan 3 m uzakta. Perde kaynaktan 9 m uzakta. Gölge boyu?", steps: ["Benzerlik oranı 9/3 = 3.", "Gölge 1 × 3 = 3 m."] },
    challenge: {
      title: "İkinci Perde",
      question: "Şekildeki 2 m boylu engelin perdedeki tam gölgesi kaç metre?",
      figure: curtain,
      answers: [
        { label: "4", feedback: "Engel–perde uzaklığı 4 m. Oranın payında kaynaktan perdeye olan 6 m kullanılır." },
        { label: "3", feedback: "6/2 büyütme oranı. Gölge boyu için bunu engel boyuyla çarp." },
        { label: "6", correct: true, feedback: "Kaynağa göre oran 6/2 = 3. Gölge boyu 2 × 3 = 6 m." },
      ],
    },
    ending: "Dekorcu cetveli kaynak çizgisine sıfırladı. Gölge sınırlarını iki ışınla yeniden çizdi.",
  },
  {
    id: "normal-bekcisi",
    lessonId: "duzlem-ayna",
    title: "Aynanın Normal Bekçisi",
    place: "Fizik Garajı ayna gişesi",
    hook: "Gelme ve yansıma açılarının hangi çizgiden ölçüldüğünü öğren.",
    scene: [
      { speaker: "Bekçi", text: "Işının ayna yüzeyiyle açısını gördüm. Bunu yansıma açısı diye okuyorum." },
      { speaker: "Aion", text: "Önce yüzeye dik normal çizgisini bul. Gelme ve yansıma açıları normalin iki yanında ölçülür." },
    ],
    method: "Gelme açısı gelen ışınla normal, yansıma açısı yansıyan ışınla normal arasındadır. Aynı düzlemde bu iki açı eşittir. Yüzeyle verilen açı normalle yapılan açının 90°’ye tümleyenidir.",
    activity: { figureTitle: "Yansıma normalle başlar", instructions: "Işını döndür. Normalden ölçülen iki açının eşit kaldığını ve yüzey açısından nasıl ayrıldığını izle." },
    example: { question: "Gelen ışın yüzeyle 40° yapıyor. Yansıma açısı?", steps: ["Gelme açısı 90° − 40° = 50°.", "Yansıyan ışın normali 50° açıyla görür."] },
    challenge: {
      title: "İkinci Ayna",
      question: "Şekildeki yansıma açısı x kaç derece?",
      figure: mirrorAngle,
      answers: [
        { label: "25°", feedback: "25° yüzeyle yapılan açı. Yansıma açısı normalden ölçülüyor." },
        { label: "65°", correct: true, feedback: "Gelme açısı 90° − 25° = 65°. Yansıma açısı da 65°." },
        { label: "90°", feedback: "Dik açı yüzey ile normal arasında. Işın normalle daha küçük açı yapıyor." },
      ],
    },
    ending: "Bekçi iki ölçeği ayırdı. Normalin başına ortak ölçüm işareti koydu.",
  },
  {
    id: "cukur-aynanin-yeri",
    lessonId: "kuresel-aynalar",
    title: "Çukur Aynanın Değişen Gösterisi",
    place: "Fizik Garajı çukur ayna sahnesi",
    hook: "Cismi odağa yaklaştırınca görüntünün nasıl değiştiğini takip et.",
    scene: [
      { speaker: "Gösterici", text: "Çukur ayna eşyamı büyüttü. Nerede tutarsam tutayım hep büyütür." },
      { speaker: "Aion", text: "Cisim odak noktasına göre yer değiştirince ışınların ve görüntünün yeri de değişir." },
    ],
    method: "İdeal çukur aynada cisim merkezden uzaktaysa görüntü gerçek, ters ve küçüktür. Odak ile ayna arasındaki cisim için yansıyan ışınlar ayrılır. Uzantılar aynanın arkasında sanal, düz ve büyütülmüş görüntü verir.",
    activity: { figureTitle: "Çukur ayna her zaman büyütmez", instructions: "Cismi önce merkezden uzağa, sonra odakla ayna arasına al. Işınların ya da uzantılarının kesişimini izle." },
    example: { question: "Cisim merkez C’den daha uzakta. Görüntü nasıl?", steps: ["Yansıyan gerçek ışınlar F ile C arasında birleşir.", "Görüntü ters ve cisimden küçüktür."] },
    challenge: {
      title: "Aynaya Yakın Nesne",
      question: "Cisim çukur aynanın odağı ile aynanın yüzeyi arasına konuyor. Görüntü nasıl olur?",
      answers: [
        { label: "Sanal, düz ve büyük", correct: true, feedback: "Işınlar aynanın önünde birleşmiyor. Uzantılar arkada düz ve büyütülmüş görüntü oluşturuyor." },
        { label: "Gerçek, ters ve küçük", feedback: "Bu özellikler cisim merkezden daha uzakta olduğunda görülür." },
        { label: "Sanal, düz ve küçük", feedback: "Görüntü sanal ve düz fakat bu çukur ayna konumunda büyütülmüş." },
      ],
    },
    ending: "Gösterici aynaya bir konum cetveli taktı. Her cisim yerinde ışın yollarını tekrar çizdi.",
  },
  {
    id: "normalin-yakinina",
    lessonId: "isigin-kirilmasi",
    title: "Cam Kapısında Yön Değişimi",
    place: "Fizik Garajı cam tüneli",
    hook: "Kırılmada ışının normale yaklaşıp yaklaşmadığını ortamla karşılaştır.",
    scene: [
      { speaker: "Cam", text: "Gelen ışını yavaşlattım. Açısı da büyüyecek sanıyordum." },
      { speaker: "Aion", text: "Işık daha büyük indisli ortama eğik geliyorsa normalle yaptığı açı küçülür." },
    ],
    method: "n₁ sin i = n₂ sin r. i ve r normale göre ölçülür. Işık eğik olarak daha büyük indisli ortama girerse r < i olur. Frekans kaynağa bağlı olduğundan ortam sınırında korunur.",
    activity: { figureTitle: "Normal çizmeden açı seçme", instructions: "Normalin yerini bul. Gelen ve kırılan açıları aynı referans çizgiden ölç." },
    example: { question: "Havadan cama eğik gelen ışın normalden uzaklaşır mı?", steps: ["Camın indisi havadan büyük.", "Kırılma açısı gelme açısından küçük. Işın normale yaklaşır."] },
    challenge: {
      title: "İkinci Geçiş",
      question: "Işık n = 1,4 ortamından n = 1,7 ortamına 35° gelme açısıyla giriyor. Kırılma açısı ve frekans için hangisi doğru?",
      answers: [
        { label: "Açı küçülür, frekans korunur.", correct: true, feedback: "İndis artıyor, normalle açı küçülüyor. Ritim kaynağa bağlı olduğu için frekans değişmez." },
        { label: "Açı büyür, frekans korunur.", feedback: "Daha büyük indisli ortamda ışın normale yaklaşır." },
        { label: "Açı küçülür, frekans azalır.", feedback: "Hız azalır ama kaynak ritmi korunur. Bu durumda dalga boyu küçülür." },
      ],
    },
    ending: "Cam kapısı yön değişimini çizdi. Kaynağın frekans sayacı aynı kaldı.",
  },
  {
    id: "gozlukcunun-yakinsakligi",
    lessonId: "mercekler",
    title: "Gözlükçünün İki Odağı",
    place: "Fizik Garajı mercek dükkânı",
    hook: "Yakınsak mercekte cisim ve odak konumuna göre görüntüyü kur.",
    scene: [
      { speaker: "Gözlükçü", text: "Perdeyi ne kadar oynatsam da yakındaki yazıyı perdeye düşüremedim." },
      { speaker: "Aion", text: "Yazı merceğin odak uzaklığından yakınsa, çıkan ışınların uzantıları geride birleşir." },
    ],
    method: "İnce yakınsak mercekte cisim odak dışında olduğunda karşı tarafta gerçek ve ters görüntü oluşabilir. Cisim odak ile mercek arasındaysa ışınların geriye uzantıları cismin tarafında sanal, düz ve büyük görüntü verir.",
    activity: { figureTitle: "Yakınsak mercekte cismi odakla karşılaştır", instructions: "Nesneyi odak dışında ve içinde karşılaştır. Gerçek ışınların kesişimini kesikli uzantılardan ayır." },
    example: { question: "Cisim yakınsak merceğe 3f uzaklıkta. Görüntü gerçek mi?", steps: ["Cisim odak uzaklığından daha uzakta.", "Çıkan ışınlar merceğin diğer tarafında birleşir. Görüntü gerçek ve ters."] },
    challenge: {
      title: "Yakındaki Yazı",
      question: "Yakınsak merceğin odak uzaklığı 10 cm. Cisim 6 cm’de. Görüntü nasıl?",
      answers: [
        { label: "Gerçek ve ters", feedback: "6 cm, 10 cm odak uzaklığından küçük. Çıkan ışınlar karşı tarafta birleşmez." },
        { label: "Sanal, düz ve büyük", correct: true, feedback: "Cisim odak içinde. Geriye uzantılar cismin tarafında büyütülmüş düz görüntü oluşturur." },
        { label: "Gerçek ve düz", feedback: "Bu yerleşimde görüntü perdeye düşürülemez. Uzantılar sanal görüntü verir." },
      ],
    },
    ending: "Gözlükçü yakın yazıyı mercekten baktığında gördü. Perdeyi gerçek görüntü deneyine ayırdı.",
  },
  {
    id: "filtrenin-renk-defteri",
    lessonId: "prizmalar-renkler",
    title: "Filtrenin Renk Defteri",
    place: "Fizik Garajı ışık tezgâhı",
    hook: "Filtrenin içinden yalnız girişte bulunan uygun renklerin geçebileceğini gör.",
    scene: [
      { speaker: "Kırmızı Filtre", text: "Üzerimde kırmızı yazıyor. Mavi ışık gelse de kırmızıya çevirebilirim." },
      { speaker: "Aion", text: "İdeal filtre yalnız uygun bileşeni geçirir. Girişte kırmızı yoksa yeni kırmızı üretemez." },
    ],
    method: "İdeal renk filtresi seçili ışık bileşenini geçirip diğerini engeller. Seri bağlı filtrelerde bir sonraki filtreye yalnız önceki filtreden çıkan ışık ulaşır. Burada filtrelerin ışığı başka dalga boyuna dönüştürmediği varsayılır.",
    activity: { figureTitle: "Filtre bir bileşen yokken onu üretemez", instructions: "Kaynağın bileşenlerini değiştir. Filtre önünde ve arkasında hangi ışığın kaldığını göster." },
    example: { question: "Kırmızı ve yeşil ışık karışımı ideal kırmızı filtreden geçerse hangi bileşen kalır?", steps: ["Girişte kırmızı ve yeşil bileşen var.", "Filtre kırmızıyı geçirir ve yeşili engeller."] },
    challenge: {
      title: "Mavi Giriş",
      question: "Yalnız mavi ışık ideal kırmızı filtreye geliyor. Çıkışta ne görülür?",
      answers: [
        { label: "Kırmızı ışık", feedback: "Girişte kırmızı bileşen yok. Filtre mavi ışığı kırmızıya dönüştürmez." },
        { label: "Mavi ışık", feedback: "İdeal kırmızı filtre mavi bileşeni geçirmez." },
        { label: "Işık geçmez", correct: true, feedback: "Giriş yalnız mavi. İdeal kırmızı filtre yalnız kırmızı bileşeni geçirir, bu yüzden çıkış karanlık." },
      ],
    },
    ending: "Filtre her gelen bileşeni defterine ayrı yazdı. Geçmeyen rengi yeni bir renk diye kaydetmedi.",
  },
] satisfies AcademyEpisode[];
