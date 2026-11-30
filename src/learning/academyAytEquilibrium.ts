import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytEquilibrium = [
  {
    id: "denge-turnikesinin-iki-sayaci",
    lessonId: "kimyasal-denge",
    title: "Denge Turnikesinin İki Sayacı",
    place: "Kimya Atölyesi çift yönlü turnike",
    hook: "Miktarları sabit tutan eşit hızları, miktarların kendisiyle karıştırma.",
    scene: [
      { speaker: "Turnike", text: "İki odanın kişi sayısı farklı. Giriş çıkış sayacı eşit görünemez." },
      { speaker: "Aion", text: "Odaları dolduran sayıyla dakikadaki geçişi ayrı ölç." },
    ],
    method: "Kapalı bir sistemde dinamik dengeye ulaşıldığında ileri ve geri tepkime hızları eşittir. Bu nedenle türlerin derişimleri zamanla sabit kalır. Farklı türlerin derişim değerleri birbirine eşit olmak zorunda değildir.",
    activity: { figureTitle: "Derişim grafiğinde önce etki anını bul", instructions: "Grafiğin yatay bölümlerini bul. Eğrilerin sabit kaldığı düzeyleri kendi aralarında karşılaştır." },
    example: { question: "Dengede A derişimi 0,3 M, B derişimi 0,6 M. İleri ve geri hızlar için ne bilinir?", steps: ["Karışım denge halinde verilmiş.", "İleri ve geri hızlar eşit; miktarlar farklı olabilir."] },
    challenge: {
      title: "İkinci Turnike Kaydı",
      question: "Kapalı, tersinir tepkime dinamik dengede. Giren ve ürün derişimleri sabit fakat farklı. Hangisi doğrudur?",
      answers: [
        { label: "İleri ve geri hızlar eşittir.", correct: true, feedback: "Eşit karşıt hızlar net derişim değişimi bırakmaz." },
        { label: "Yalnız ileri tepkime sürer.", feedback: "Tersinir denge, iki yönün devam ettiği koşuldur." },
        { label: "Derişimler farklı olduğuna göre hızlar da farklıdır.", feedback: "Derişim düzeyi ile denge halinde eşitlenen hız ayrı büyüklüklerdir." },
      ],
    },
    ending: "Turnike her odanın doluluğunu bir, dakikadaki geçişini başka sayaçta tuttu.",
  },
  {
    id: "denge-sabitinin-kareli-karti",
    lessonId: "ayt-denge-hesaplari",
    title: "Denge Sabitinin Kareli Kartı",
    place: "Kimya Atölyesi denge denklem masası",
    hook: "Denge bağıntısında katsayıların derişim üslerine nasıl taşındığını uygula.",
    scene: [
      { speaker: "Muhasebeci", text: "Ürünün önünde iki var. Ürün derişimini ikiyle çarptım." },
      { speaker: "Aion", text: "K hesabında dengelenmiş denklem katsayısını üs olarak yaz." },
    ],
    method: "Homojen ideal denge için Kc kurulurken ürün derişimleri paya, giren derişimleri paydaya yer alır. Her derişim, dengelenmiş denklemdeki katsayısının kuvvetine yükseltilir. Bu işlemde denge derişimleri kullanılır.",
    activity: { figureTitle: "Tabloyu K bağıntısına yerleştir", instructions: "Denge derişimi satırını bul. Takip eden adımda her terimin üssünü denklemin katsayısıyla eşleştir." },
    example: { question: "A ⇌ B için dengede [A] = 0,25 M, [B] = 0,50 M. Kc kaçtır?", steps: ["Denklemin katsayıları birer.", "Kc = 0,50/0,25 = 2."] },
    challenge: {
      title: "İkinci Denge Kartı",
      question: "A(g) ⇌ 2B(g) için dengede [A] = 0,2 M, [B] = 0,6 M. Kc'nin sayısal değeri nedir?",
      answers: [
        { label: "1,8", correct: true, feedback: "Kc = [B]²/[A] = 0,36/0,2 = 1,8." },
        { label: "6", feedback: "Derste katsayı derişimle çarpılmak yerine üs olarak uygulanır." },
        { label: "3", feedback: "Bu [B]/[A] oranıdır. B’nin katsayısı 2 olduğundan [B]² kullanılmalı." },
      ],
    },
    ending: "Muhasebeci iki sayısını derişim sütununun üstüne taşıdı.",
  },
  {
    id: "denge-bufesinin-eklenen-girdisi",
    lessonId: "ayt-denge-derisim",
    title: "Denge Büfesinin Eklenen Girdisi",
    place: "Kimya Atölyesi karışım büfesi",
    hook: "Giren bir tür sonradan eklenince ilk değişimle yeniden dengeye gidişi ayır.",
    scene: [
      { speaker: "Büfeci", text: "A’dan bir kepçe ekledim. B’nin miktarını da aynı anda hemen artırdım." },
      { speaker: "Aion", text: "Önce hangi türün değeri birden değişti? Tepkime daha sonra hangi yönde yanıt veriyor?" },
    ],
    method: "Sıcaklık ve hacim sabitken bir girenin derişimi artırılırsa, onu içeren denge kesrinin paydası büyüyebilir. A ⇌ B gibi bir düzende Q = [B]/[A] azalır, K sabit kalır. Yeni dengede sistem eklenen girenin bir kısmını ürüne çevirir.",
    activity: { figureTitle: "Tek tür eklendiğinde ilk değişim", instructions: "Eklenen türün ilk sıçramasını izle. Gevşeme sürecindeki sonraki eğim ile ani değişimi ayrı oku." },
    example: { question: "A ⇌ B dengesi için sabit ortamda A ekleniyor. Q ilk anda ne yapar?", steps: ["Q = [B]/[A]. İlk anda [A] artar.", "Payda büyür, Q azalır."] },
    challenge: {
      title: "İkinci Büfe Karışımı",
      question: "A(g) ⇌ B(g) dengede. Sıcaklık ve hacim sabitken yalnız A ekleniyor. Sistem nasıl yanıt verir?",
      answers: [
        { label: "Ürün yönüne ilerler, K değişmez.", correct: true, feedback: "Q azalır ve K sabittir. İleri yönde ilerleme Q’yu yeniden artırır." },
        { label: "Giren yönüne ilerler, K azalır.", feedback: "Sıcaklık sabit. Giren ekleme Q’yu değiştirir, K’yi değil." },
        { label: "Hiç yanıt vermez, Q ve K aynı kalır.", feedback: "A eklenince Q’nun paydası büyür. Sistem o anda denge koşulundan ayrılır." },
      ],
    },
    ending: "Büfeci ekleme anını ve yeni dengeyi iki ayrı satıra yazdı.",
  },
  {
    id: "denge-kaynar-kutusunun-yeni-sabiti",
    lessonId: "ayt-denge-sicaklik-kesir",
    title: "Denge Kutusunun Yeni Sabiti",
    place: "Kimya Atölyesi ısıl denge masası",
    hook: "Sıcaklığın yalnız hızları değil, denge sabitini de değiştirebildiğini gör.",
    scene: [
      { speaker: "Kutucu", text: "Sıcaklığı artırdım. İki yön hızlandıysa oranları kesin aynı kalır." },
      { speaker: "Aion", text: "İki hız eşit oranda artmak zorunda değil. Tepkimenin ileri yönü ısı alıyor mu?" },
    ],
    method: "Denge sabiti sıcaklığa bağlıdır. İleri yön endotermik ise sıcaklık arttığında K büyür. Sabit hacimde sıcaklık değişiminin hemen ardından derişimler henüz aynı kaldığından Q ilk anda eski K değerindedir. Yeni durumda Q < K ise ileri yön net baskındır.",
    activity: { figureTitle: "İki hız artarken oran azalabilir", instructions: "Sıcaklık değişiminde ileri ve geri hızların aynı oranda değişip değişmediğini oku. K'nin de değişebildiğini göster." },
    example: { question: "Ekzotermik ileri yön için sıcaklık artarsa K ne yapar?", steps: ["Isı artışı endotermik yönü destekler.", "İleri yön için K küçülür."] },
    challenge: {
      title: "İkinci Sıcaklık Kaydı",
      question: "İleri yön endotermik olan bir denge ısıtılıyor. Yeni sıcaklıkta denge sabiti ve net ilerleme için hangisi doğrudur?",
      answers: [
        { label: "K büyür, denge ürün yönüne kayar.", correct: true, feedback: "Endotermik ileri yön sıcaklık artışıyla daha uygun hale gelir. Yeni K büyür." },
        { label: "K küçülür, denge ürün yönüne kayar.", feedback: "İleri yön endotermik. Isıtma bu yön için denge sabitini büyütür." },
        { label: "K sabit kalır, yalnız hızlar değişir.", feedback: "Sıcaklık değişimi denge sabitini de etkiler." },
      ],
    },
    ending: "Kutucu hız sayacının yanına yeni denge sabitinin fişini iliştirdi.",
  },
  {
    id: "pistonun-az-mollu-odasi",
    lessonId: "ayt-denge-basinc-hacim",
    title: "Pistonun Az Mollü Odası",
    place: "Kimya Atölyesi gaz dengesi modeli",
    hook: "Sıkıştırmada denklemin iki tarafındaki gaz katsayılarını ayrı say.",
    scene: [
      { speaker: "Pistoncu", text: "Hacmi daralttım. Hangi tarafta daha az gaz var diye gerçek şişeleri saydım." },
      { speaker: "Aion", text: "Denklemdeki gaz katsayıları bu dönüşümde kaç molün yer değiştirdiğini söyler." },
    ],
    method: "Sabit sıcaklıkta, gaz tepkimesi dengesindeki hacim küçülmesi kısmi basınçları artırır. Gaz katsayılarının toplamı iki tarafta farklıysa denge daha az toplam gaz katsayısı olan tarafa kayabilir. Eşit gaz katsayılarında ideal yalnız hacim etkisi bu kaymayı oluşturmaz.",
    activity: { figureTitle: "Sıkıştırmada sayıların izini sür", instructions: "İki yandaki gaz katsayılarını topla. Hacim azalırken hangi tarafa yönelme olduğunu ve sıcaklığın sabit kaldığını izle." },
    example: { question: "A(g) ⇌ 2B(g) dengesi sabit sıcaklıkta sıkıştırılıyor. Hangi yöne kayar?", steps: ["Solda bir, sağda iki gaz katsayısı var.", "Denge daha az gaz katsayılı sol tarafa kayar."] },
    challenge: {
      title: "İkinci Piston Dengesi",
      question: "A(g) + B(g) ⇌ C(g) dengesi sabit sıcaklıkta sıkıştırılıyor. İdeal model hangi yönü öngörür?",
      answers: [
        { label: "Ürün yönü", correct: true, feedback: "Gaz katsayısı toplamı solda 2, sağda 1. Sıkıştırma sağ yönü destekler." },
        { label: "Giren yönü", feedback: "Daha çok gaz katsayısı solda. Hacim küçülmesinde az olan taraf tercih edilir." },
        { label: "Kayma olmaz, katsayı toplamları eşit.", feedback: "Sol toplam 1 + 1 = 2, sağ toplam 1." },
      ],
    },
    ending: "Pistoncu denklemin iki tarafına gaz katsayısı sayacı koydu.",
  },
] satisfies AcademyEpisode[];
