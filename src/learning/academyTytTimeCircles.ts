import type { AcademyEpisode } from "./academyEpisodes";
import { ang, ball, circle, pol, poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const diameterChallenge: FigureDef = {
  caption: "AB çemberin merkezinden geçiyor, C çemberin üzerinde.",
  alt: "Çemberin çapı AB. C çember üzerinde. CA ve CB kirişleri C’de birleşiyor. A’daki açı elli iki derece. B’deki açı x ile etiketli.",
  maxHeight: 280,
  draw: () => {
    const o = v(0, 0);
    const a = v(-3, 0);
    const b = v(3, 0);
    const c = pol(3, 104);
    return {
      els: [
        circle(o, 3, { tone: "b" }),
        poly([a, b, c], { tone: "a", bold: true }),
        ball(o, 0.1, "b"),
        txt(a, "A", "w"),
        txt(b, "B", "e"),
        txt(c, "C", "n"),
        ang(a, b, c, "52°", { tone: "a", r: 25 }),
        ang(b, c, a, "x", { tone: "a", r: 25 }),
      ],
    };
  },
};

const sectorChallenge: FigureDef = {
  caption: "Boyalı bölge iki yarıçap ve bir yay arasında.",
  alt: "Dairenin yarıçapı altı santimetre. Merkezdeki yüz yirmi derecelik açı, alanı sorulan dilimi sınırlıyor.",
  maxHeight: 280,
  draw: () => {
    const o = v(0, 0);
    const radius = 6;
    const start = 15;
    const sweep = 120;
    const arc = Array.from({ length: 41 }, (_, i) => pol(radius, start + sweep * i / 40));
    return {
      els: [
        circle(o, radius, { tone: "b" }),
        poly([o, ...arc], { tone: "a", fill: "a" }),
        seg(o, arc[0], { tone: "a" }),
        txt(v(4, 0.45), "6 cm", "s", { bold: true }),
        ang(o, arc[0], arc.at(-1)!, "120°", { tone: "a", r: 28 }),
      ],
    };
  },
};

export const academyTytTimeCircles = [
  {
    id: "yas-farki-saatcisi",
    lessonId: "yas-problemleri",
    title: "Yaş Farkı Saatçisi",
    place: "Sayılar Karnavalı saat kulesi",
    hook: "Herkesin yaşına aynı süreyi ekleyip farkı kontrol et.",
    scene: [
      { speaker: "Saatçi", text: "İki kişiyi beş yıl ileri aldım. Aralarındaki yaş farkına da beş ekledim." },
      { speaker: "Aion", text: "Her iki yaşa beş ekledin. Farkı alırken iki beş birbirini götürür." },
    ],
    method: "Aynı anda doğum tarihleri sabit olduğundan herkesin yaşına aynı süre eklenir. İki kişinin yaş farkı değişmez. İki yaşın toplamı ise geçen sürenin iki katı kadar artar.",
    activity: {
      figureTitle: "Aynı anda herkes aynı süre yaşlanır",
      instructions: "Zamanı ileri ve geri al. İki yaşın farkını ve toplamını ayrı izle.",
    },
    example: {
      question: "Ece 12, Deniz 19 yaşında. Beş yıl sonra yaş farkı ve toplamı nedir?",
      steps: ["Yeni yaşlar 17 ve 24. Fark 24 − 17 = 7.", "Toplam 17 + 24 = 41. Başlangıç toplamına 2 × 5 eklendi."],
    },
    challenge: {
      title: "Saatçi Dükkanı",
      question: "İki kişinin bugünkü yaşları toplamı 42. Dört yıl sonra toplam kaç olur?",
      answers: [
        { label: "46", feedback: "Dört yıl iki kişinin de yaşına eklenir. Toplama iki kez dört eklemelisin." },
        { label: "50", correct: true, feedback: "Toplam 42 + 4 + 4 = 50 olur." },
        { label: "34", feedback: "Dört yıl öncesi için iki kez dört çıkarılır. Soru dört yıl sonrasını soruyor." },
      ],
    },
    ending: "Saatçi fark ve toplam için ayrı göstergeler taktı. Kule ilerlerken yalnız toplam sayacı yükseldi.",
  },
  {
    id: "usta-hiz-takimi",
    lessonId: "isci-problemleri",
    title: "Ustaların Hız Takımı",
    place: "Sayılar Karnavalı oyuncak atölyesi",
    hook: "Her ustanın bir saatte bitirdiği iş payını topla.",
    scene: [
      { speaker: "Usta", text: "Ben altı saatte, arkadaşım üç saatte bitiriyor. Birlikte dokuz saat yazdım." },
      { speaker: "Aion", text: "İkisi aynı saat içinde ayrı iş payı bitiriyor. O payları toplamak gerekiyor." },
    ],
    method: "Bir işi t saatte yapan sabit hızlı birinin saatteki payı 1/t’dir. İkisi aynı anda çalışınca payları toplanır. Bir işi bitirmek için 1’i toplam saate düşen iş payına böl.",
    activity: {
      figureTitle: "Birlikte hızlar toplanır, süreler değil",
      instructions: "Bir saatin sonunda her ustanın yaptığı payı oku. İkisi aynı anda çalışınca bir saatte ne kadar parça tamamlanıyor?",
    },
    example: {
      question: "Bir işi tek başına 6 ve 3 saatte bitiren iki usta birlikte kaç saatte bitirir?",
      steps: ["Bir saatte yapılan toplam iş 1/6 + 1/3 = 1/2.", "Tam iş için iki saat gerekir."],
    },
    challenge: {
      title: "Son Dikiş",
      question: "Sekiz ve on iki saatte ayrı ayrı biten aynı işi iki usta birlikte kaç saatte bitirir?",
      answers: [
        { label: "10 saat", feedback: "Sürelerin ortalaması hızın karşılığı değildir. Bir saatteki iş paylarını topla." },
        { label: "5/24 saat", feedback: "5/24, bir saatte tamamlanan işin kesri. Süre bunun çarpmaya göre tersi." },
        { label: "24/5 saat", correct: true, feedback: "1/8 + 1/12 = 5/24 iş/saat. Süre 1 ÷ (5/24) = 24/5 saat." },
      ],
    },
    ending: "Atölye iki ayrı iş payını tek çizelgeye geçirdi. Son dikiş biter bitmez kapıyı açtılar.",
  },
  {
    id: "kacakli-havuz",
    lessonId: "havuz-problemleri",
    title: "Kaçaklı Havuz Nöbeti",
    place: "Sayılar Karnavalı su parkı",
    hook: "Giren su ile çıkan suyu ayrı işaretlerle say.",
    scopeNote: "Ek pratik. 2026 TTKB’nin 9.3.5.2 maddesi havuz problemlerini kapsam dışında tutuyor.",
    scene: [
      { speaker: "Görevli", text: "Giriş açık, kaçak da açık. İkisi de suyu hareket ettiriyor diye debilerini topladım." },
      { speaker: "Aion", text: "Giriş havuzu dolduruyor, kaçak ise azaltıyor. Birinden diğerini çıkar." },
    ],
    method: "Aynı birimdeki giriş hızı pozitif, çıkış hızı negatif katkıdır. Net dolum pozitifse süre, doldurulacak hacmin net hıza bölümüdür. Kaçak bir havuzu saatte boşaltma payıyla verilirse, onu zamanın tersiyle yaz.",
    activity: {
      figureTitle: "Giriş ekler, çıkış azaltır",
      instructions: "Giriş ve çıkış hızını ayrı oku. Çıkışı artırdığında net dolumun nasıl değiştiğini izle.",
    },
    example: {
      question: "Giriş 12 L/dk, çıkış 4 L/dk. Boş havuza 40 L eklemek kaç dakika?",
      steps: ["Net hız 12 − 4 = 8 L/dk.", "40 ÷ 8 = 5 dakika."],
    },
    challenge: {
      title: "Vana Açık",
      question: "Havuz boşken giriş 15 L/dk ve çıkış 5 L/dk sabit. 60 litreye kaç dakikada ulaşılır?",
      answers: [
        { label: "3", feedback: "Pozitif girişe çıkışı da ekledin. Havuzdan eksilen 5 L/dk çıkarılmalı." },
        { label: "6", correct: true, feedback: "Net 15 − 5 = 10 L/dk. 60 ÷ 10 = 6 dakika." },
        { label: "4", feedback: "Bu süre kaçak yokken doğru. İki vana da açık olduğundan yalnız giriş hızı kullanılamaz." },
      ],
    },
    ending: "Görevli giriş ve kaçak için iki sayaç taktı. Ekrandaki net dolum hedefi tam zamanında gördü.",
  },
  {
    id: "iki-trenin-randevusu",
    lessonId: "hiz-problemleri",
    title: "İki Trenin Randevusu",
    place: "Sayılar Karnavalı karşılıklı tren hattı",
    hook: "Trenlerin birlikte kapattığı mesafeyi hesapla.",
    scene: [
      { speaker: "Sinyalci", text: "Trenler ters yönlerde. Hızlarından birini çıkarıp karşılaşma vaktini buldum." },
      { speaker: "Aion", text: "İkisi birbirine yaklaşıyor. Bir saatte her ikisinin aldığı yol aradaki boşluğu azaltıyor." },
    ],
    method: "Aynı anda sabit hızla birbirine yaklaşan iki aracın aradaki mesafeyi azaltma hızı, hız büyüklüklerinin toplamıdır. Karşılaşma süresi başlangıç mesafesi ÷ hızların toplamıdır.",
    activity: {
      figureTitle: "Birbirine gelenler aralığı birlikte kapatır",
      instructions: "Zamanı ilerlet. Aralığın küçülmesiyle iki aracın ayrı aldığı yolları karşılaştır.",
    },
    example: {
      question: "240 km uzaktaki iki araç saatte 70 km ve 50 km hızla birbirine gidiyor. Ne zaman buluşur?",
      steps: ["Aralık her saat 70 + 50 = 120 km küçülür.", "240 ÷ 120 = 2 saat."],
    },
    challenge: {
      title: "İkinci Tren Hattı",
      question: "Aralarında 330 km olan iki araç aynı anda 65 km/sa ve 45 km/sa ile birbirine ilerliyor. Kaç saatte buluşurlar?",
      answers: [
        { label: "16,5", feedback: "Hız farkı aynı yöndeki yetişme problemlerinde işe yarar. Burada iki hız da aralığı kapatır." },
        { label: "6", feedback: "Ortalama hız 55 km/sa. Boşluk, her iki aracın da aldığı yol kadar kapanır." },
        { label: "3", correct: true, feedback: "Kapanma hızı 65 + 45 = 110 km/sa. 330 ÷ 110 = 3 saat." },
      ],
    },
    ending: "İki tren hat üzerinde aynı noktada buluştu. Sinyalci ayrı yolların toplamını ilk mesafeyle kontrol etti.",
  },
  {
    id: "capin-kalkani",
    lessonId: "tyt-geo-cember-aci-040",
    title: "Çapın Kalkanı",
    place: "Geometri İstasyonu çember arenası",
    hook: "Çapın gördüğü yayı takip edip çember üzerindeki açıyı bul.",
    scene: [
      { speaker: "Bekçi", text: "C noktasını tepeye çektim, şimdi açı dik. Yan tarafa giderse bozulur." },
      { speaker: "Aion", text: "Nereye giderse gitsin C, AB çapının ayırdığı karşı yarım çemberi görür." },
    ],
    method: "Çevre açının köşesi çember üzerindedir ve gördüğü yayın derece ölçüsünün yarısına eşittir. Uçları çapın uçlarıysa karşı yay bir yarım çemberdir. 180°’nin yarısı 90° olur.",
    activity: {
      figureTitle: "Çapı gören çevre açı dik açıdır",
      instructions: "C’nin konumunu değiştir. AB’nin çap kalmasıyla açının 90° kalması arasındaki ilişkiyi izle.",
    },
    example: {
      question: "AB çap ve D çember üzerinde, A ile B’den farklı. ADB açısı kaç derece?",
      steps: ["D’nin karşısındaki AB yayı 180°.", "Çevre açı yarısını görür. 180° ÷ 2 = 90°."],
    },
    challenge: {
      title: "Gezgin Kalkan",
      question: "Şekilde AB çap ve A iç açısı 52°. B’deki x açısı kaç derece?",
      figure: diameterChallenge,
      answers: [
        { label: "90°", feedback: "90°, çapı gören C açısıdır. x, B köşesinde." },
        { label: "38°", correct: true, feedback: "C açısı çapı gördüğü için 90°. B açısı 180° − 90° − 52° = 38°." },
        { label: "52°", feedback: "52° A açısı. İki dar açının toplamı 90° olduğundan B açısı farklı." },
      ],
    },
    ending: "Bekçi C’yi yana kaydırdı. Çapın uçları aynı kalınca kalkan açısı da değişmedi.",
  },
  {
    id: "pizza-dilimci",
    lessonId: "tyt-geo-daire-040",
    title: "Dairenin Dilimci Ustası",
    place: "Geometri İstasyonu fırını",
    hook: "Dilim açısını bütün daireye oranlayıp boyalı alanı bul.",
    scene: [
      { speaker: "Usta", text: "Dilim 120°. Etikete daire kadar alan yazıyorum, yarıçap aynı çünkü." },
      { speaker: "Aion", text: "Bütün daire 360°. Dilimin açısı bunun ne kadarıysa alanı da o kadar." },
    ],
    method: "Yarıçapı r olan dairenin alanı πr². Merkez açısı θ olan dilim, tam dairenin θ/360 payıdır. Dilim alanı πr² × θ/360 olur. Yay uzunluğu için aynı payı tam çevreye uygula.",
    activity: {
      figureTitle: "Daire dilimi alanı da aynı oranla bulunur",
      instructions: "Merkez açısını değiştir. Daire alanı sabitken dilim alanının açı oranıyla değiştiğini gör.",
    },
    example: {
      question: "Yarıçap 4 cm ve merkez açısı 90°. Dilim alanı kaç cm²?",
      steps: ["Tam alan π × 4² = 16π cm².", "90/360 = 1/4. Dilimin alanı 4π cm²."],
    },
    challenge: {
      title: "Fırının Boyalı Dilimi",
      question: "Şekildeki boyalı dilimin alanı kaç cm²?",
      figure: sectorChallenge,
      answers: [
        { label: "36π", feedback: "36π tam daire alanı. Yalnız 120°’lik bölge soruluyor." },
        { label: "12π", correct: true, feedback: "Açı tam dairenin 120/360 = 1/3’ü. Alan 36π ÷ 3 = 12π cm²." },
        { label: "4π", feedback: "Bu değer yayın uzunluğu, birimi cm. Alan için yarıçapın karesi kullanılır." },
      ],
    },
    ending: "Usta dilimi tam dairenin üçte biri olarak kesti. Yay uzunluğunu ayrı satıra yazdı.",
  },
] satisfies AcademyEpisode[];
