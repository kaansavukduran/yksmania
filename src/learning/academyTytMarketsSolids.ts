import { clubBudgetTitle } from "./clubBudget";
import type { AcademyEpisode } from "./academyEpisodes";
import { dim, pol, poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { prism, proj, pyramid } from "./sectionFigures/solidKit";

const parcel: FigureDef = {
  caption: "Taban dikdörtgen, yan ayrıtlar tabana dik.",
  alt: "Dikdörtgen prizmanın tabanı dört ve beş santimetre. Dik yüksekliği üç santimetre.",
  maxHeight: 280,
  draw: () => {
    const model = prism([[0, 0], [5, 0], [5, 4], [0, 4]], 3, { tone: "b", fills: { 0: "a" } });
    const [a, b, c] = model.vs.map(proj);
    const top = proj(model.vs[4]);
    return { els: [
      ...model.els,
      dim(a, b, "5 cm", c),
      dim(b, c, "4 cm", a),
      dim(a, top, "3 cm", b),
    ] };
  },
};

const pyramidTask: FigureDef = {
  caption: "Kesikli düşey parça tepeden tabana indirilen dik yükseklik.",
  alt: "Kare tabanın bir kenarı altı santimetre. Piramidin taban düzlemine dik yüksekliği dört santimetre.",
  maxHeight: 280,
  draw: () => {
    const model = pyramid([[0, 0], [6, 0], [6, 6], [0, 6]], [3, 4, 3], { tone: "b", fills: { 0: "a" } });
    const [a, b, c, , top] = model.vs.map(proj);
    const h = proj([3, 0, 3]);
    return { els: [
      ...model.els,
      dim(a, b, "6 cm", c),
      seg(h, top, { tone: "warn", dash: true }),
      txt(v(h[0], (h[1] + top[1]) / 2), "4 cm", "w", { bold: true }),
    ] };
  },
};

const chartRows = [{ label: "Pazartesi", value: 18 }, { label: "Salı", value: 11 }, { label: "Çarşamba", value: 17 }];
const soldBars: FigureDef = {
  caption: "Tezgâh her gün sattığı biletlerin adedini yazmış.",
  alt: chartRows.map(({ label, value }) => `${label} ${value} bilet`).join(". ") + ".",
  maxHeight: 250,
  draw: () => ({
    els: [
      seg(v(-1, 0), v(6.1, 0), { tone: "muted" }),
      seg(v(-1, 0), v(-1, 5), { tone: "muted" }),
      ...[0, 5, 10, 15, 20].map((value) => txt(v(-1.12, value / 4), String(value), "w", { small: true })),
      txt(v(-1, 5.12), "Bilet (adet)", "n", { small: true }),
      ...chartRows.flatMap(({ label, value }, index) => {
        const x = 2.6 * index;
        return [
          poly([v(x - 0.55, 0), v(x + 0.55, 0), v(x + 0.55, value / 4), v(x - 0.55, value / 4)], { tone: "b", fill: "b" }),
          txt(v(x, value / 4 + 0.15), String(value), "n", { bold: true }),
          txt(v(x, -0.3), label, "s"),
        ];
      }),
    ],
  }),
};

const coneTask: FigureDef = {
  caption: "Yükseklik tepeyi taban merkezine birleştiriyor.",
  alt: "Dik koninin daire tabanının yarıçapı üç santimetre. Tepe ile daire merkezi arasındaki dik yükseklik dört santimetre.",
  maxHeight: 270,
  draw: () => {
    const radius = 3;
    const height = 4;
    const edge = Array.from({ length: 48 }, (_, i) => {
      const [x, z] = pol(radius, 360 * i / 48);
      return proj([x, 0, z]);
    });
    const base = proj([0, 0, 0]);
    const top = proj([0, height, 0]);
    return { els: [
      poly(edge, { tone: "b", fill: "muted" }),
      seg(top, edge[0], { tone: "b" }),
      seg(top, edge[24], { tone: "b" }),
      seg(top, base, { tone: "a", dash: true }),
      seg(base, edge[0], { tone: "a" }),
      txt(v(0, height / 2), "4 cm", "w", { bold: true }),
      txt(v(radius / 2, 0), "3 cm", "s", { bold: true }),
    ] };
  },
};

export const academyTytMarketsSolids = [
  {
    id: "eski-etiket-yanilgisi",
    lessonId: "yuzde-problemleri",
    title: "Eski Etikete Dönmeyen Pazar",
    place: "Sayılar Karnavalı indirim tezgâhı",
    hook: "Her yüzde işleminin o andaki fiyatını başlangıç al.",
    scene: [
      { speaker: "Satıcı", text: "Önce yüzde 20 indirdim, sonra yüzde 20 artırdım. Fiyat eski yerine döndü." },
      { speaker: "Aion", text: "İkinci yüzdeyi yeni, daha küçük fiyat üzerinden aldın. Değişen tutarları ayrı hesapla." },
    ],
    method: "Yüzde r artış için fiyatı 1 + r/100 ile, yüzde r azalış için 1 − r/100 ile çarp. Arka arkaya değişimlerde her çarpan bir önceki sonuca uygulanır.",
    activity: { figureTitle: "Art arda yüzdelerde her aşama yeni taban alır", instructions: "İki değişimin taban fiyatını ve değişen tutarı ayrı oku." },
    example: { question: "100 TL önce %20 azalıyor, sonra %20 artıyor. Son fiyat?", steps: ["100 × 0,8 = 80 TL.", "80 × 1,2 = 96 TL. İkinci değişimin tutarı 16 TL."] },
    challenge: {
      title: "İkinci Etiket",
      question: "200 TL önce %10 artıyor, sonra %10 azalıyor. Son fiyat kaç TL?",
      answers: [
        { label: "200", feedback: "Yüzde oranları aynı. 220 TL’nin %10’u 200 TL’nin %10’undan büyüktür." },
        { label: "198", correct: true, feedback: "İlk fiyat 220 TL. Son fiyat 220 × 0,9 = 198 TL." },
        { label: "180", feedback: "Bu ilk artışı atlar. Önce 200’e %10 ekle." },
      ],
    },
    ending: "Satıcı yeni etikete her işlemde hangi fiyatı kullandığını da yazdı.",
  },
  {
    id: "duble-etiket-defteri",
    lessonId: "kar-zarar-problemleri",
    title: "Çifte Etiket Defteri",
    place: "Sayılar Karnavalı fatura odası",
    hook: "İndirimi etiket fiyatına, net kârı maliyete göre hesapla.",
    scene: [
      { speaker: "Defter", text: "İndirimi etiketten yaptım. Kâr yüzdesini de etikete böldüm." },
      { speaker: "Aion", text: "İndirimin tabanı etiket. Bir ürünün kâr oranını bulurken farkı maliyete böl." },
    ],
    method: "Önce etiket fiyatına indirim uygula. Son satış fiyatı − maliyet kârı verir. Kâr yüzdesi, kârın maliyete oranının 100 katıdır. Negatif fark zarar gösterir.",
    activity: { figureTitle: "İndirim etiket üzerinde yapılır", instructions: "Maliyeti, etiketi ve satış fiyatını ayrı değerler olarak izle." },
    relatedActivity: { figureTitle: clubBudgetTitle, instructions: "Tek seferlik kitap giderini değiştir. Harcamanın hangi ayın giderini ve hangi bakiyeleri etkilediğini oku." },
    example: { question: "Maliyet 80, etiket 120 TL. %25 indirimle net kâr ve yüzde kâr?", steps: ["Satış 120 × 0,75 = 90 TL. Kâr 10 TL.", "% kâr = 100 × 10/80 = %12,5."] },
    challenge: {
      title: "İkinci Fatura",
      question: "Maliyet 120, etiket 180 TL. Etikete %20 indirim uygulanırsa maliyete göre kâr yüzde kaçtır?",
      answers: [
        { label: "%13,3", feedback: "24 TL kârı etikete bölmüşsün. Net kâr oranının tabanı 120 TL maliyet." },
        { label: "%50", feedback: "Etiketin maliyetin üzerindeki oranını buldun. Satış %20 indirimli." },
        { label: "%20", correct: true, feedback: "Satış 144 TL, kâr 24 TL. 24/120 = 0,2 = %20." },
      ],
    },
    ending: "Defter üç fiyatı üç kutuya yazdı. İndirim ve kâr hesabı yerlerini buldu.",
  },
  {
    id: "faiz-kum-saati",
    lessonId: "faiz-problemleri",
    title: "Basit Faiz Kum Saati",
    place: "Sayılar Karnavalı kumbara gişesi",
    hook: "Ayı yıla çevirip her dönemin anaparadan hesaplanan faizini bul.",
    scopeNote: "Ek pratik. 2026 TTKB’nin 9.3.5.2 maddesi faiz problemlerini kapsam dışında tutuyor.",
    scene: [
      { speaker: "Kumbara", text: "Yıllık yüzde 8’i gördüm. Altı aylık para için tam yıllık faiz yazıyorum." },
      { speaker: "Aion", text: "Altı ay yarım yıl eder. Basit faiz sabit anaparada süreyle orantılı." },
    ],
    method: "Basit faizde artış, dönem boyunca başlangıç anaparasına göre hesaplanır. Yıllık oran r ve yıl cinsinden süre t ise faiz P × r × t. r yüzde verildiyse önce 100’e böl.",
    activity: { figureTitle: "Ayı ve günü oranla aynı döneme çevir", instructions: "Ay sayısını değiştir ve yıllık oranla aynı süre birimine çevrilmesini izle." },
    example: { question: "3000 TL, yıllık %8 basit faizle 6 ayda ne kadar faiz üretir?", steps: ["6 ay = 1/2 yıl, r = 0,08.", "3000 × 0,08 × 1/2 = 120 TL."] },
    challenge: {
      title: "Kısa Vade",
      question: "2000 TL, yıllık %12 basit faizle 3 ayda kaç TL faiz getirir?",
      answers: [
        { label: "60", correct: true, feedback: "3 ay 1/4 yıl. 2000 × 0,12 × 1/4 = 60 TL." },
        { label: "240", feedback: "240 TL bir tam yılın faizi. Üç ay için dörtte birini al." },
        { label: "2060", feedback: "Bu anapara ve faizin toplamı. Soru yalnız faiz tutarını soruyor." },
      ],
    },
    ending: "Kumbara aylık takvimi yıllık orana bağladı. Faiz ve toplam bakiyeyi ayrı gösterdi.",
  },
  {
    id: "serbetin-seker-sayaci",
    lessonId: "karisim-problemleri",
    title: "Şerbetin Şeker Sayacı",
    place: "Sayılar Karnavalı içecek tezgâhı",
    hook: "Karıştırmadan önce kaplardaki şeker miktarlarını ayrı hesapla.",
    scene: [
      { speaker: "Şerbetçi", text: "Kaplar farklı büyüklükte ama yüzdelerin ortalamasını aldım." },
      { speaker: "Aion", text: "Büyük kap toplamda daha çok yer tutar. Önce gram şekerleri ayrı ölç." },
    ],
    method: "Kütlece yüzde için her karışımdaki çözünen kütleyi kendi karışım kütlesiyle hesapla. Kayıp olmadığında çözünen kütleleri ve toplam kütleleri ayrı ayrı topla. Yeni yüzde, toplam çözünenin toplam karışıma oranının 100 katıdır.",
    activity: { figureTitle: "Karışırken şeker ve su kütlesini ayrı topla", instructions: "Kaplardan birinin miktarını değiştir. Karışım yüzdesinin hangi kaba yaklaştığını gör." },
    example: { question: "100 g %10 şekerli ve 300 g %30 şekerli karışım birleşirse yeni yüzde kaç?", steps: ["Şeker 100 × 0,10 + 300 × 0,30 = 10 + 90 = 100 g.", "Toplam 400 g. 100/400 = 0,25, yani %25."] },
    challenge: {
      title: "İkinci Sürahi",
      question: "200 g %15 şekerli ve 100 g %45 şekerli karışım birleşirse yeni karışım kütlece yüzde kaç şeker içerir?",
      answers: [
        { label: "%30", feedback: "Yüzdelerin ortalaması, ancak iki karışım eşit kütledeyse geçerli." },
        { label: "%25", correct: true, feedback: "Şeker 30 + 45 = 75 g. Toplam kütle 300 g. 75/300 = %25." },
        { label: "%75", feedback: "75 g şeker doğru. Yüzdeye dönmek için 300 g toplama böl." },
      ],
    },
    ending: "Şerbetçi şeker ve suyu ayrı tarttı. Son yüzdeyi bütün sürahinin kütlesine göre yazdı.",
  },
  {
    id: "bilet-sutunlari",
    lessonId: "grafik-problemleri",
    title: "Bilet Kulübesinin Sütunları",
    place: "Sayılar Karnavalı bilet gişesi",
    hook: "Sütun etiketlerini okuyup günleri toplamdan ayır.",
    scene: [
      { speaker: "Gişeci", text: "En yüksek sütunu gördüm. Onu üç günün toplamı diye rapora girdim." },
      { speaker: "Aion", text: "Bir sütun bir günü gösterir. Toplam için her günün gerçek adedini oku." },
    ],
    method: "Sütun grafiğinde her sütun bir kategorinin değerini temsil eder. Tam değeri eksenden ya da doğrudan etiketten oku. İstenen toplam, yalnız soruda istenen kategorilerin değerlerinin toplamıdır.",
    activity: { figureTitle: "Sütunlar kategorileri aynı ölçekle karşılaştırır", instructions: "Ölçek değişse de etiketlenen değerlerin aynı kaldığını doğrula." },
    example: { question: "Üç gün için 7, 12 ve 9 bilet var. En yüksek gün ve toplam nedir?", steps: ["En yüksek tek gün 12 bilet.", "Üç günün toplamı 7 + 12 + 9 = 28 bilet."] },
    challenge: {
      title: "İki Günün Toplamı",
      question: "Grafiğe göre Pazartesi ve Çarşamba toplam kaç bilet satıldı?",
      figure: soldBars,
      answers: [
        { label: "46", feedback: "Üç günün toplamı 46. Soru Salı’yı kapsamıyor." },
        { label: "29", feedback: "Bu Pazartesi ve Salı. İkinci günü Çarşamba olarak oku." },
        { label: "35", correct: true, feedback: "Pazartesi 18, Çarşamba 17 bilet. 18 + 17 = 35." },
      ],
    },
    ending: "Gişeci rapora hangi günleri topladığını yazdı. En uzun sütunu ayrı satırda gösterdi.",
  },
  {
    id: "prizma-kargo-labi",
    lessonId: "tyt-geo-dik-prizmalar-032",
    title: "Prizma Kargo Laboratuvarı",
    place: "Geometri İstasyonu paketleme hattı",
    hook: "Bir taban katmanından bütün kutunun hacmine geç.",
    scene: [
      { speaker: "Kargocu", text: "Kutunun önü 5’e 3. Hacmi 15 yazdım." },
      { speaker: "Aion", text: "Bu yüzün alanı. Katmanların sayısını da ölç, hacim üç boyutlu." },
    ],
    method: "Dik prizmada hacim, taban alanı ile iki taban arasındaki dik yüksekliğin çarpımıdır. Taban dikdörtgense iki dik kenarı çarparak taban alanını bul. Hacmin birimi uzunluk biriminin küpüdür.",
    activity: { figureTitle: "Hacmi taban alanından kur", instructions: "Tabanı ve dik yüksekliği ayrı oku. Yükseklik arttığında hacmi katmanlarla izle." },
    example: { question: "Tabanı 3 cm × 4 cm, yüksekliği 6 cm olan dik prizmanın hacmi?", steps: ["Bir tabanın alanı 12 cm².", "Hacim 12 × 6 = 72 cm³."] },
    challenge: {
      title: "Kargonun Hacmi",
      question: "Şekildeki kutunun hacmi kaç cm³?",
      figure: parcel,
      answers: [
        { label: "20", feedback: "20 cm² taban alanı. Kutunun yüksekliğiyle çarpmalısın." },
        { label: "60", correct: true, feedback: "Taban 5 × 4 = 20 cm². Hacim 20 × 3 = 60 cm³." },
        { label: "94", feedback: "94 cm² kutunun yüzey alanı. Hacim taban alanı ile yüksekliğin çarpımı." },
      ],
    },
    ending: "Kargocu kutunun yüzeyi ve iç hacmi için iki birimi ayrı yazdı.",
  },
  {
    id: "piramidin-uc-kabi",
    lessonId: "tyt-geo-piramitler-032",
    title: "Firavunun Üç Kabı",
    place: "Geometri İstasyonu piramit avlusu",
    hook: "Aynı taban alanı ve yüksekliğe sahip prizmayla piramidi karşılaştır.",
    scene: [
      { speaker: "Firavun", text: "Tabanla yükseklik aynı. Prizma ve piramidi aynı hacimde sattım." },
      { speaker: "Aion", text: "Piramidin katmanları tepeye doğru küçülür. Hacim çarpımının üçte birini al." },
    ],
    method: "Piramit hacmi = taban alanı × dik yükseklik ÷ 3. Dik yükseklik tepeden taban düzlemine ölçülür. Yan yüz yüksekliği eğik olduğu için aynı sayı yerine kullanılamaz.",
    activity: { figureTitle: "Hacimde üçte bir neden vardır?", instructions: "Aynı taban ve yükseklikteki prizmayla piramidi karşılaştır. Yanal ayrıtı ölçüye karıştırma." },
    example: { question: "Kare tabanı 4 cm × 4 cm, dik yüksekliği 12 cm olan piramidin hacmi?", steps: ["Taban alanı 16 cm².", "Piramidin hacmi 16 × 12 ÷ 3 = 64 cm³."] },
    challenge: {
      title: "Kare Tabanlı Kap",
      question: "Şekildeki piramidin hacmi kaç cm³?",
      figure: pyramidTask,
      answers: [
        { label: "144", feedback: "Bu aynı taban ve yükseklikteki prizmanın hacmi. Piramit için üçe böl." },
        { label: "36", feedback: "36 cm² taban alanı. Dik yüksekliği ve 1/3 çarpanını kullan." },
        { label: "48", correct: true, feedback: "Taban 6 × 6 = 36 cm². Hacim 36 × 4 ÷ 3 = 48 cm³." },
      ],
    },
    ending: "Firavun dolum çizelgesini güncelledi. Yan uzunlukla dik yüksekliği ayrı renkle işaretledi.",
  },
  {
    id: "konik-roket-kabini",
    lessonId: "tyt-geo-silindir-koni-kure-040",
    title: "Konik Roket Kabini",
    place: "Geometri İstasyonu döner cisimler hangarı",
    hook: "Aynı daire tabanı ve yüksekliğe sahip silindirle koninin hacmini karşılaştır.",
    scene: [
      { speaker: "Roketçi", text: "Koniyle silindir aynı yarıçapta. İkisine de aynı miktarda yakıt sığar." },
      { speaker: "Aion", text: "Koni tepeye doğru daralıyor. Aynı dik yükseklikte silindir hacminin üçte biri." },
    ],
    method: "Daire tabanının alanı πr². Dik dairesel silindirin hacmi πr²h, aynı taban ve dik yüksekliğe sahip koninin hacmi πr²h/3. Eğik ana doğru uzunluğu h yerine geçmez.",
    activity: { figureTitle: "Koni: hacim silindirin üçte biri", instructions: "Çizimde dik yüksekliği seç ve iki cismin tabanlarını karşılaştır." },
    example: { question: "Yarıçap 2 cm, dik yükseklik 6 cm. Koninin hacmi?", steps: ["Silindir hacmi π × 2² × 6 = 24π cm³.", "Koninin hacmi 24π ÷ 3 = 8π cm³."] },
    challenge: {
      title: "İkinci Koni",
      question: "Taban yarıçapı 3 cm ve dik yüksekliği 4 cm olan koninin hacmi kaç cm³?",
      figure: coneTask,
      answers: [
        { label: "36π", feedback: "36π aynı boyutlardaki silindirin hacmi. Koninin hacmi üçte biri." },
        { label: "12π", correct: true, feedback: "π × 3² × 4 ÷ 3 = 12π cm³." },
        { label: "4π", feedback: "πr²’de yarıçap karesini al. Taban 3π değil, 9π cm²." },
      ],
    },
    ending: "Roketçi koni deposunu ayrı doldurdu. Silindir ölçüsünden üçte bir olarak hesapladı.",
  },
] satisfies AcademyEpisode[];
