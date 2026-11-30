import type { AcademyEpisode } from "./academyEpisodes";
import { pt, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

const section: FigureDef = {
  caption: "Yatay çizgi yeryüzüdür. Kesit gösteriminde üç nokta K, L ve M ile adlandırıldı.",
  alt: "K kırılmanın başladığı iç nokta. L yüzeyde K’nın tam üstünde. M, L’nin sağında başka bir yüzey noktası.",
  maxHeight: 300,
  draw: () => ({ els: [
    seg(v(0, 3), v(8, 3), { tone: "ink" }),
    seg(v(3, 1), v(3, 3), { tone: "muted", dash: true }),
    pt(v(3, 1), "K", "s", "warn"),
    pt(v(3, 3), "L", "n", "a"),
    pt(v(6.8, 3), "M", "n", "a"),
  ] }),
};

const road: FigureDef = {
  caption: "Şemadaki iki ok, fayın iki yanındaki blokların hareket yönlerini gösterir.",
  alt: "Yatay fay çizgisinin kuzeyindeki ok doğuya, güneyindeki ok batıya yöneliyor. Yol çizgisi fayın iki yanında farklı konumlarda.",
  maxHeight: 300,
  draw: () => ({ els: [
    seg(v(0, 2), v(9, 2), { tone: "ink", dash: true }),
    seg(v(6.1, 2), v(6.1, 4), { tone: "muted", bold: true }),
    seg(v(3.1, 0), v(3.1, 2), { tone: "muted", bold: true }),
    vec(v(2.5, 3), v(5.2, 3), { tone: "a", bold: true }),
    vec(v(6.6, 1), v(3.9, 1), { tone: "b", bold: true }),
    txt(v(0.1, 2), "Fay", "nw"),
    txt(v(8, 3.5), "Kuzey", "n"),
  ] }),
};

export const academyTytTectonics = [
  {
    id: "okyanus-sirtinin-cift-damgasi",
    lessonId: "dunyanin-tektonik-olusumu",
    title: "Okyanus Sırtının Çift Damgası",
    place: "İklim Takımadası okyanus tabanı",
    hook: "Levhaların uzaklaştığı yerde oluşan yeni tabanı yaş kanıtıyla tanı.",
    scene: [
      { speaker: "Taban Postacısı", text: "En eski kutuları sırtın tam üstüne koydum. Ortada olunca daha eski görünür." },
      { speaker: "Aion", text: "Yeni malzeme sırtın yakınında oluşur. Sırtın iki yanında yaşları ölçüp postaları yeniden sırala." },
    ],
    method: "Uzaklaşan okyanus levhalarının arasında yükselen malzeme yeni okyanus kabuğu oluşturabilir. Basit ve simetrik bir yayılma modelinde eş uzaklıktaki iki örneğin göreli yaşı benzerdir. Sırttan uzakta ölçülen taban genellikle daha yaşlıdır.",
    activity: { figureTitle: "Uzaklaşan sınır ve tabanın göreli yaşı", instructions: "Sırtın iki yanındaki eş uzaklıklara bak. Yaş değişimini levha yönleriyle birlikte izle." },
    example: { question: "A örneği sırttan 10, B aynı tarafta 50 km uzakta. Modelde hangisi daha eskidir?", steps: ["İki örnek aynı sırtın aynı tarafında oluşmuştur.", "Sırttan uzaklaştıkça tabanın yaşı artar. B daha eskidir."] },
    challenge: {
      title: "İkinci Taban Yaş Tutanağı",
      question: "Bir okyanus sırtında simetrik yayılma gözleniyor. X sırtın 20 km batısında, Y 20 km doğusunda, Z 65 km doğusunda. Hangi yaş sıralaması uygundur?",
      answers: [
        { label: "X ve Y benzer yaşta, Z daha yaşlı.", correct: true, feedback: "X ve Y eksene eş uzaklıktadır. Z daha uzakta olduğu için daha önce oluşmuştur." },
        { label: "X en yaşlı çünkü batıdadır.", feedback: "Batıda olmak yaş için tek başına bilgi sağlamaz. Uzaklıkları karşılaştır." },
        { label: "Z en genç çünkü en uzaktadır.", feedback: "Yeni taban sırta yakın oluşur. Uzak örnek daha eskidir." },
      ],
    },
    ending: "Postacı iki eş yaşlı paketi aynı tarih damgasıyla gönderdi.",
  },
  {
    id: "sarsinti-postasinin-dik-izi",
    lessonId: "ic-kuvvetler",
    title: "Sarsıntı Postasının Dik İzi",
    place: "İklim Takımadası deprem kesiti",
    hook: "Depremin içteki başlangıcıyla onun üzerindeki yüzey noktasını ayrı konumlandır.",
    scene: [
      { speaker: "Kesitçi", text: "Yüzeydeki yıldızın yanına derinlik yazdım. Sarsıntının doğum yeri de burasıdır." },
      { speaker: "Aion", text: "Kesiti aç. Kırılmanın başladığı noktayı, sonra onun tam üzerindeki yeri göster." },
    ],
    method: "Depremin odağı kırılmanın başladığı yer içindeki noktadır. Dış merkez, odağın yeryüzüne dik izdüşümüdür. Odağın derinliği ikisi arasındaki düşey uzaklıktır. En büyük hasarın yeri zemin ve yapı koşullarından da etkilenir.",
    activity: { figureTitle: "Depremde odak ile dış merkezi yerleştir", instructions: "Kesitte içteki noktayı ve yüzeydeki izdüşümü bul. Derinlik çizgisini ikisi arasında izle." },
    example: { question: "Odağın 12 km derinde olduğu kesitte dış merkezin derinliği kaçtır?", steps: ["Dış merkez yeryüzünün üzerindedir.", "Yüzey referans alındığında dış merkezin derinliği 0 km’dir."] },
    challenge: {
      title: "İkinci Kesitin İşaretleri",
      question: "Bir kesitte K kırılmanın başladığı iç nokta, L onun tam üstündeki yüzey noktası, M ise yanda başka bir yüzey noktasıdır. Hangisi doğru eşlemedir?",
      figure: section,
      answers: [
        { label: "K dış merkez, L odaktır.", feedback: "K yerin içindeki başlangıçtır. Dış merkez yüzeyde olmalıdır." },
        { label: "K odak, L dış merkezdir.", correct: true, feedback: "K başlangıç noktasıdır. L bu noktanın dik yüzey izdüşümüdür." },
        { label: "K odak, M dış merkezdir.", feedback: "M yüzeydedir ama K’nın tam üzerinde bulunmaz." },
      ],
    },
    ending: "Kesitçi derinliği yeryüzündeki yıldızdan değil, yıldızla odak arasından okudu.",
  },
  {
    id: "kaya-firininin-erimeyen-fisi",
    lessonId: "cografya-kayaclar",
    title: "Kaya Fırınının Erimeyen Fişi",
    place: "İklim Takımadası kayaç laboratuvarı",
    hook: "Mevcut kayaç erimeden dönüşürken hangi süreçte olduğunu ayır.",
    scene: [
      { speaker: "Fırıncı", text: "Taşa ısı değdi. Fişine doğrudan ‘magma’ damgası vurdum." },
      { speaker: "Aion", text: "Kayaç katı mı kaldı? Önce süreçte gerçekten ne olduğunu oku." },
    ],
    method: "Başkalaşmada mevcut kayaç değişen sıcaklık ve basınç altında katı halde dönüşür. Magmatik kayaç eriyik soğuyup katılaştığında, tortul kayaç ise örneğin biriken kırıntılar sıkışıp çimentolandığında oluşabilir.",
    activity: { figureTitle: "Başkalaşma erime değildir", instructions: "Katı dönüşüm ile eriyip yeniden katılaşma yollarını modelde karşılaştır." },
    example: { question: "Kireçtaşı erimeden yeniden kristallenip mermer oluşturuyor. Hangi süreçtir?", steps: ["Başlangıçta ve sonunda kayaç katıdır.", "Yeniden kristallenme bu örnekte başkalaşmadır."] },
    challenge: {
      title: "İkinci Kaya Deneyi",
      question: "Bir kayaç artan ısı ve basınç altında erimeden yeni mineral düzeni kazanıyor. Çökelme ve çimentolanma gözlenmiyor. Hangi süreç açıklayıcıdır?",
      answers: [
        { label: "Lavın yüzeyde soğuması", feedback: "Bu süreç eriyik gerektirir. Verilen kayaç katı kalıyor." },
        { label: "Kırıntıların tortul kayaç oluşturması", feedback: "Soruda birikim, sıkışma veya çimentolanma yok." },
        { label: "Katı halde başkalaşma", correct: true, feedback: "Kayaç erimeden mineral yapısını değiştirdiği için başkalaşmıştır." },
      ],
    },
    ending: "Fırıncı ocağa magma damgasını ancak eriyik gördüğünde vurmayı öğrendi.",
  },
  {
    id: "fayin-yan-kayan-kaldirimlari",
    lessonId: "turkiye-ic-kuvvetler",
    title: "Fayın Yan Kayan Kaldırımları",
    place: "İklim Takımadası Türkiye fay haritası",
    hook: "İki fay bloğunun başlıca hareketini bir harita kanıtıyla tanı.",
    scene: [
      { speaker: "Haritacı", text: "Yolun iki ucu yana kaydı. Kaldırım yalnızca yükselmiş yazayım mı?" },
      { speaker: "Aion", text: "Okları ve yol çizgisini ayrı izle. Hareketin baskın yönünü verilen harita söylüyor." },
    ],
    method: "Doğrultu atımlı fayda hareket özellikle fay çizgisine paralel, yatay yöndedir. Harita okları birbirine göre kaymayı gösterir. Kuzey Anadolu Fayı ve Doğu Anadolu Fayı, Türkiye’de yanal hareketin önemli örnekleridir.",
    activity: { figureTitle: "Kuzey ve doğuda yanal hareket", instructions: "Haritada iki fay boyunca okların yönünü incele. Yer değiştirmeyi haritanın yönleriyle birlikte oku." },
    example: { question: "Bir fayın iki yanında eskiden birleşen yol, şimdi çizgiye paralel iki yöne ötelenmiş. Hangi hareket baskındır?", steps: ["Yolun iki ucu yatay düzlemde birbirine göre kaymıştır.", "Baskın hareket doğrultu atımıyla uyumludur."] },
    challenge: {
      title: "İkinci Yol Kaydı",
      question: "Bir haritada fay iki doğu–batı doğrultulu bloğu ayırıyor. Oklar fay çizgisine paralel ve karşıt yönlü. Hangi yorum doğrudan desteklenir?",
      figure: road,
      answers: [
        { label: "Yalnız yükselme ve alçalma var.", feedback: "Oklar yatay ve fay çizgisine paralel. Burada yanal göreli hareket gözleniyor." },
        { label: "Baskın hareket yatay doğrultu atımıdır.", correct: true, feedback: "İki blok çizgi boyunca karşıt yönlere kaymaktadır." },
        { label: "Harita tek başına bir sonraki depremin gününü verir.", feedback: "Oklar göreli hareketi gösterir. Bunlardan kesin deprem tarihi çıkmaz." },
      ],
    },
    ending: "Haritacı iki kaldırım çizgisini yeniden izledi ve okları doğru eksene yerleştirdi.",
  },
] satisfies AcademyEpisode[];
