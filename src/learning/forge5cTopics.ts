import { txt, type Lesson, type Question } from "../domain/model";
import type { QuestionGuidance } from "../domain/questionHelpModel";
import type { LessonGuide, GuideSection, WorkedExample } from "./guides/types";
import type { CheatSheet } from "./cheatsheetContent";

/*
 * Forge F5c: resmî konu listesinde olup çalışma planında kendi başlığı
 * bulunmayan üç konu. AYT-GEO-07 (katı cisimlerde yüzey alanı ve hacim)
 * için iki AYT düzeyi konu; TYT-GEO-15'teki prizma, piramit, silindir, koni
 * ve küre temel formülleri tekrar edilmez, onların üstüne kesit, iç içe
 * yerleşim, kesik, dönel ve birleşik cisimler kurulur. AYT-MAT-31/32
 * (artma-azalma, ekstremum, maksimum-minimum problemleri) için bir konu;
 * teğet ve normal “Türevin geometrik yorumu” konusunda kalır.
 * Anlatım, örnekler ve sorular özgündür; resmî ÖSYM sorusu değildir. Mevcut
 * ders, soru kimlikleri ve kayıtlı ilerleme değişmez: konular planın sonuna
 * eklenir ve mevcut kullanıcıda başlanmamış görünür.
 */

type Five = readonly [string, string, string, string, string];
interface ItemF5c {
  prompt: string;
  /** options[0] doğru seçenektir; `positions` onu kalıcı yerine taşır. */
  options: Five;
  /** Her seçeneğin gerekçesi; sıra `options` ile aynı, ilki "Doğru:" ile başlar. */
  optionReasons: Five;
  hint: string;
  knowledge: string[];
  strategy: string;
  steps: string[];
  commonError: string;
  check: string;
}
interface PackF5c {
  id: string;
  subjectId: "ayt-geometri" | "ayt-matematik";
  title: string;
  minutes: number;
  tag: string;
  objectives: string[];
  sections: GuideSection[];
  examples: WorkedExample[];
  recall: { prompt: string; answer: string }[];
  items: ItemF5c[];
  /** Doğru seçeneğin kalıcı dizini; her konuda her harf üç kez. */
  positions: readonly number[];
  source: string;
  sheet: { sections: CheatSheet["sections"]; cautions: string[] };
}

const packsF5c: PackF5c[] = [
  {
    id: "ayt-geo-kati-kesit-yerlesim-f5c",
    subjectId: "ayt-geometri",
    title: "Katı cisimlerde kesit, iç teğet ve çevrel küre",
    minutes: 60,
    tag: "katı-cisimler",
    objectives: [
      "Küreyi bir düzlemle kesince oluşan dairenin yarıçapını merkez uzaklığından bul.",
      "Küp ve dikdörtgenler prizmasında iç teğet, ayrıtlara teğet ve çevrel kürenin yarıçapını ayır.",
      "Silindir ve koniye iç teğet ya da çevrel küre sorularını eksen kesitindeki çember problemine çevir.",
      "Küpten köşe kesme ve eğik kesit sorularında kesitin biçimini ve alanını belirle.",
    ],
    sections: [
      {
        title: "AYT'de katı cisim: formül yetmez, kesit görmek gerekir",
        paragraphs: [
          "Prizma, piramit, silindir, koni ve kürenin hacim ve alan formülleri TYT konularında kuruldu. AYT soruları bu formülleri bilinen sayar ve iki cismi iç içe koyar, bir cismi düzlemle keser ya da bir köşesini kesip atar. Zorluk formülde değil, hangi uzunluğun hangi dik üçgende saklı olduğunu görmektedir.",
          "Bu konudaki ana araç eksen kesitidir. Dönel bir cismi (silindir, koni, küre) ekseninden geçen bir düzlemle kesersen sırasıyla dikdörtgen, ikizkenar üçgen ve daire elde edersin. Kürenin kesitinde iç bölge daireye, çevresi çembere karşılık gelir. Üç boyutlu soru böylece bilinen bir düzlem geometrisi sorusuna dönüşür.",
        ],
        table: {
          headers: ["Cisim", "Hacim", "Yüzey alanı"],
          rows: [
            ["Küp (ayrıt a)", "a³", "6a²"],
            ["Dikdörtgenler prizması", "abc", "2(ab + bc + ac)"],
            ["Silindir", "πr²h", "2πr² + 2πrh"],
            ["Koni", "πr²h/3", "πr² + πrℓ"],
            ["Küre", "4πr³/3", "4πr²"],
          ],
        },
      },
      {
        title: "Küreyi düzlemle kes: kesit bir dairedir",
        paragraphs: [
          "Yarıçapı R olan küreyi, merkezine uzaklığı d olan bir düzlemle kes (d < R). Kesit her zaman bir dairedir. Merkezden düzleme inen dikme, kesit dairesinin merkezine düşer. 0 < d < R iken kürenin merkezi, kesitin merkezi ve kesit çemberindeki bir nokta bir dik üçgen oluşturur. Pisagor bağıntısı r² + d² = R² olur.",
          "R = 10, d = 6 ise r² = 100 − 36 = 64, r = 8 ve kesit alanı 64π olur. d = 0 iken düzlem merkezden geçer ve en büyük kesit, yarıçapı R olan büyük daire oluşur. d büyüdükçe kesit küçülür; d = R olduğunda düzlem küreye teğettir ve ortak nokta tek kalır.",
        ],
      },
      {
        title: "Aynı uzaklık aynı kesit verir",
        paragraphs: [
          "Kesit yarıçapı yalnız d'ye bağlıdır; düzlemin yönü önemli değildir. Merkezin iki yanında, merkeze eşit uzaklıktaki iki paralel düzlem eş daireler keser. Bu yüzden “merkeze 3 birim uzaklıktaki bütün düzlemler” sorusunun tek bir kesit alanı vardır.",
          "Kesit alanı π(R² − d²) doğrusal değil karesel azalır. d = R/2 iken kesit alanı πR²·3/4 olur; büyük dairenin yarısı değil dörtte üçüdür. Yarı alan için d² = R²/2, yani d = R/√2 gerekir.",
        ],
      },
      {
        title: "Küpün üç küresi: yüzlere, ayrıtlara ve köşelere değen",
        paragraphs: [
          "Ayrıtı a olan küpün merkezi, karşılıklı her iki yüze eşit uzaklıktadır. Merkezden bir yüze uzaklık a/2'dir: iç teğet kürenin yarıçapı r = a/2. Merkezden bir ayrıta uzaklık yüz köşegeninin yarısıdır: ayrıtlara teğet küre a√2/2. Merkezden bir köşeye uzaklık cisim köşegeninin yarısıdır: çevrel küre R = a√3/2.",
          "Üç yarıçapın oranı 1 : √2 : √3 olur. Alan oranı kareleriyle (1 : 2 : 3), hacim oranı küpleriyle (1 : 2√2 : 3√3) gider. a = 6 için iç teğet küre 36π, çevrel küre 4π(3√3)³/3 = 108√3π hacimlidir.",
        ],
        table: {
          headers: ["Küre", "Değdiği yer", "Yarıçap"],
          rows: [
            ["İç teğet", "Yüzlerin merkezleri", "a/2"],
            ["Ayrıtlara teğet", "Ayrıtların orta noktaları", "a√2/2"],
            ["Çevrel", "Sekiz köşe", "a√3/2"],
          ],
        },
      },
      {
        title: "Dikdörtgenler prizmasının çevrel küresi",
        paragraphs: [
          "Ayrıtları a, b, c olan dikdörtgenler prizmasının sekiz köşesi bir küre üzerindedir. Kürenin merkezi prizmanın merkezi, çapı cisim köşegenidir: 2R = √(a² + b² + c²). Ayrıtları 2, 3, 6 olan prizmada cisim köşegeni √49 = 7, çevrel küre yarıçapı 7/2'dir.",
          "Kare olmayan bir prizmanın iç teğet küresi yoktur: bir küre bütün yüzlere aynı anda değemez, çünkü karşılıklı yüz çiftlerinin aralıkları farklıdır. Prizmaya sığan en büyük küre, en kısa ayrıt kadar çaplıdır ve yalnız iki yüze değer.",
        ],
      },
      {
        title: "Silindir ile küre: eksen kesitinde dikdörtgen ve çember",
        paragraphs: [
          "Yarıçapı r, yüksekliği h olan silindirin eksen kesiti r'nin iki katı ile h kenarlı bir dikdörtgendir. Çevrel kürenin merkezi eksenin orta noktasıdır; dikdörtgenin köşegeni kürenin çapıdır: R² = r² + (h/2)². r = 3, h = 8 için R = 5.",
          "Silindirin içine yan yüze ve iki tabana birden değen küre ancak h = 2r iken vardır; o zaman kürenin yarıçapı r'dir. Ters soru da aynı dik üçgeni kullanır: yarıçapı R olan küreye yüksekliği h olan silindir yerleştirilirse silindirin taban yarıçapı r² = R² − (h/2)² ile bulunur.",
        ],
      },
      {
        title: "Koninin iç teğet küresi: üçgenin iç teğet çemberi",
        paragraphs: [
          "Koninin eksen kesiti, tabanı 2r, eş kenarları ℓ olan ikizkenar üçgendir. Koniye tabanından ve yan yüzünden değen kürenin eksen kesiti bir dairedir. Dairenin sınırı, üçgenin iç teğet çemberidir. Üçgende iç teğet çember yarıçapı alan bölü yarı çevredir: ρ = Alan / u.",
          "r = 5, h = 12 olan konide ℓ = 13, üçgenin alanı 10·12/2 = 60, yarı çevresi (10 + 13 + 13)/2 = 18; ρ = 60/18 = 10/3. Aynı sonuç benzer üçgenlerden de çıkar: ρ = r·h/(r + ℓ) = 60/18. Eksen kesiti eşkenar üçgen olan konide ρ, yüksekliğin üçte biridir.",
        ],
      },
      {
        title: "Koninin çevrel küresi: tepe ve taban çemberi aynı kürede",
        paragraphs: [
          "Koninin tepe noktası ve taban çemberi bir küre üzerindeyse kürenin merkezi koninin ekseni üzerindedir. Merkez tabandan yukarıda, tepeden R uzaklıktadır. Taban merkezine uzaklığı h − R olur ve taban çemberindeki bir nokta ile dik üçgen kurulur: (h − R)² + r² = R².",
          "Açınca R = (r² + h²)/(2h) = ℓ²/(2h) bulunur. r = 6, h = 8 için R = 100/16 = 25/4. h < r ise h − R negatif çıkar; bu, merkezin taban düzleminin altında kaldığını gösterir ve formül yine geçerlidir.",
        ],
      },
      {
        title: "Küre içine koni: hangi tarafta kesildiğine dikkat",
        paragraphs: [
          "Yarıçapı R olan küreye tepe noktası kürede, taban çemberi de kürede olan bir koni yerleştirilirse taban, kürenin bir kesit dairesidir. Taban düzleminin merkeze uzaklığı d ise taban yarıçapı r² = R² − d²'dir. Koninin yüksekliği, taban merkezin öbür yanındaysa R + d, aynı yanındaysa R − d olur.",
          "R = 5, d = 3 için r = 4. Yükseklik 8 ise hacim π·16·8/3 = 128π/3, yükseklik 2 ise 32π/3. Soru metni “yüksekliği” ya da “merkezin hangi tarafında” bilgisini verir; ikisini karıştırmak dört kat fark üretir.",
        ],
      },
      {
        title: "Küpten köşe kesmek: dik üç yüzlü piramit",
        paragraphs: [
          "Küpün bir köşesinde birleşen üç ayrıtın öbür uçlarından geçen düzlem, küpten bir piramit ayırır. Bu piramidin tabanını, köşedeki iki dik ayrıtın oluşturduğu dik üçgen say: alan a²/2, yükseklik a. Hacim (a²/2)·a/3 = a³/6 olur; küpün altıda biri.",
          "Kesit üçgeninin üç kenarı da yüz köşegenidir, uzunluğu a√2. Kesit bu yüzden eşkenar üçgendir ve alanı (√3/4)·2a² = (√3/2)a². a = 4 için kesilen parça 32/3 birimküp, kesit alanı 8√3 birimkaredir.",
        ],
      },
      {
        title: "Katı cisimde kesit ve yerleşim sorusunu adım adım çöz",
        paragraphs: [
          "1) Cisimleri ve değme biçimini adlandır: yüze mi, ayrıta mı, köşeye mi değiyor? 2) Ortak simetri eksenini ya da merkezi bul. 3) O eksenden geçen kesiti çiz; üç boyutlu soru bir dikdörtgen, üçgen ya da çembere döner.",
          "4) Bilinmeyen uzunluğu bir dik üçgende yaz (r² + d² = R², 2R = cisim köşegeni, ρ = Alan/u). 5) Hacim ya da alan formülünü en sonda uygula, π'yi sembol olarak tut. 6) Oran sorularında uzunluk oranını önce bul; alan için kare, hacim için küp al.",
        ],
      },
    ],
    examples: [
      {
        title: "Koniye iç teğet küre",
        prompt: "Taban yarıçapı 6 cm, yüksekliği 8 cm olan dik koniye tabanından ve yan yüzünden değen kürenin yarıçapı ve hacmi nedir?",
        strategy: "Eksen kesitindeki ikizkenar üçgenin iç teğet çemberini bul.",
        steps: [
          { label: "Ana doğru", explanation: "ℓ² = 36 + 64 = 100, ℓ = 10 cm." },
          { label: "Eksen kesiti", explanation: "Taban 12, eş kenarlar 10; alan 12·8/2 = 48, yarı çevre (12 + 10 + 10)/2 = 16." },
          { label: "İç teğet yarıçap", explanation: "ρ = 48/16 = 3 cm.", figureTitle: "Koninin iç teğet küresi: üçgenin iç teğet çemberi" },
          { label: "Hacim", explanation: "4π·27/3 = 36π cm³." },
        ],
        answer: "ρ = 3 cm, hacim 36π cm³.",
        check: "Benzerlikten ρ = r·h/(r + ℓ) = 6·8/16 = 3; iki yol aynı sonucu verir.",
        pitfall: "Küre yarıçapını yüksekliğin yarısı (4) sanmak; küre tepeye değil yan yüze değer.",
      },
      {
        title: "Küpün çevrel küresi",
        prompt: "Ayrıtı 4 cm olan küpün sekiz köşesinden geçen kürenin yüzey alanı kaç cm²'dir?",
        strategy: "Çevrel kürenin çapı cisim köşegenidir.",
        steps: [
          { label: "Cisim köşegeni", explanation: "a√3 = 4√3 cm." },
          { label: "Yarıçap", explanation: "R = 2√3 cm, R² = 12.", figureTitle: "Küpün üç küresi: yüzlere, ayrıtlara ve köşelere değen" },
          { label: "Yüzey alanı", explanation: "4π·12 = 48π cm²." },
        ],
        answer: "48π cm²",
        check: "İç teğet kürenin alanı 4π·4 = 16π; oran 3, yani (√3)² olmalı ve öyle.",
        pitfall: "Yüz köşegenini (4√2) çap sanmak; o, ayrıtlara teğet kürenin çapıdır.",
      },
      {
        title: "Küre kesitinden uzaklık",
        prompt: "Yarıçapı 13 cm olan bir küre, bir düzlemle kesiliyor ve kesit dairesinin alanı 25π cm² oluyor. Düzlemin küre merkezine uzaklığı kaç cm'dir?",
        strategy: "Kesit yarıçapını bul, sonra r² + d² = R² kullan.",
        steps: [
          { label: "Kesit yarıçapı", explanation: "πr² = 25π, r = 5 cm." },
          { label: "Dik üçgen", explanation: "d² = 169 − 25 = 144.", figureTitle: "Küreyi düzlemle kes: kesit bir dairedir" },
          { label: "Uzaklık", explanation: "d = 12 cm." },
        ],
        answer: "12 cm",
        check: "5–12–13 dik üçgeni; d < R olduğu için düzlem küreyi gerçekten keser.",
        pitfall: "R − r = 8'i uzaklık sanmak; uzaklık dik üçgenin dik kenarıdır.",
      },
    ],
    recall: [
      { prompt: "Küre kesitinde kesit yarıçapı, küre yarıçapı ve merkez uzaklığı nasıl bağlanır?", answer: "r² + d² = R²; kesit alanı π(R² − d²)." },
      { prompt: "Ayrıtı a olan küpün iç teğet, ayrıtlara teğet ve çevrel küre yarıçapları nedir?", answer: "a/2, a√2/2, a√3/2; oran 1 : √2 : √3." },
      { prompt: "Koninin iç teğet küresinin yarıçapı nasıl bulunur?", answer: "Eksen kesitindeki ikizkenar üçgende alan bölü yarı çevre; ya da r·h/(r + ℓ)." },
      { prompt: "Koninin çevrel küresinin yarıçapı?", answer: "(h − R)² + r² = R² ⇒ R = (r² + h²)/(2h)." },
    ],
    positions: [2, 0, 4, 1, 3, 0, 3, 1, 4, 2, 4, 2, 0, 3, 1],
    items: [
      {
        prompt: "Yarıçapı 10 cm olan bir küre, merkezine uzaklığı 6 cm olan bir düzlemle kesiliyor. Kesit dairesinin alanı kaç cm²'dir?",
        options: ["64π", "36π", "100π", "16π", "8π"],
        optionReasons: [
          "Doğru: r² = 10² − 6² = 64, alan 64π.",
          "36π, merkez uzaklığının karesini (6²) kesit yarıçapının karesi sanar.",
          "100π, merkezden geçen büyük dairenin alanıdır; düzlem merkezden geçmiyor.",
          "16π, yarıçapları çıkarıp (10 − 6 = 4) karesini alır; dik üçgen yerine fark kullanır.",
          "8π, kesit yarıçapını bulup karesini almayı unutur.",
        ],
        hint: "Küre merkezi, kesit merkezi ve kesit çemberindeki bir nokta dik üçgen kurar.",
        knowledge: ["Küre kesiti: r² + d² = R²."],
        strategy: "Kesit yarıçapının karesini bul, π ile çarp.",
        steps: ["Küre yarıçapı R = 10, merkez uzaklığı d = 6.", "r² = 100 − 36 = 64.", "Alan = πr² = 64π cm²."],
        commonError: "Kesit yarıçapını R − d sanmak.",
        check: "r = 8: 6–8–10 dik üçgeni oluşur.",
      },
      {
        prompt: "Yarıçapı 13 cm olan bir küreyi kesen bir düzlemin oluşturduğu kesit dairesinin alanı 25π cm²'dir. Bu düzlemin küre merkezine uzaklığı kaç cm'dir?",
        options: ["12", "8", "5", "18", "√69"],
        optionReasons: [
          "Doğru: r = 5, d² = 169 − 25 = 144, d = 12.",
          "8, yarıçapların farkını (13 − 5) uzaklık sanar.",
          "5, kesit yarıçapının kendisidir.",
          "18, yarıçapları toplar (13 + 5).",
          "√69, kesit dairesinin çapını (10) yarıçap gibi kullanır: 169 − 100.",
        ],
        hint: "Önce alandan kesit yarıçapını çıkar.",
        knowledge: ["Kesit alanı πr² ise r = √(alan/π).", "r² + d² = R²."],
        strategy: "r'yi bul, sonra dik üçgende d'yi hesapla.",
        steps: ["πr² = 25π ⇒ r = 5.", "d² = 13² − 5² = 144.", "d = 12 cm."],
        commonError: "R − r farkını merkez uzaklığı sanmak.",
        check: "5² + 12² = 169 = 13².",
      },
      {
        prompt: "Ayrıtı 6 cm olan bir küpün sekiz köşesinden geçen kürenin hacmi kaç cm³'tür?",
        options: ["108√3π", "36π", "72√2π", "288π", "36√3π"],
        optionReasons: [
          "Doğru: R = 6√3/2 = 3√3, R³ = 81√3, hacim 4π·81√3/3 = 108√3π.",
          "36π, yarıçapı a/2 = 3 alır; bu, yüzlere değen iç teğet küredir.",
          "72√2π, yarıçapı 3√2 alır; bu, ayrıtlara teğet küredir.",
          "288π, yarıçapı ayrıt uzunluğu (6) sanır.",
          "36√3π, R³'ü 27√3 hesaplar; (3√3)³ = 27·3√3 = 81√3'tür.",
        ],
        hint: "Çevrel kürenin çapı küpün cisim köşegenidir.",
        knowledge: ["Küpün cisim köşegeni a√3.", "Küre hacmi 4πR³/3."],
        strategy: "Yarıçapı cisim köşegeninin yarısı olarak al.",
        steps: ["Cisim köşegeni 6√3, R = 3√3.", "R³ = 27·3√3 = 81√3.", "V = 4π·81√3/3 = 108√3π."],
        commonError: "Köşelere değen küreyi yüzlere değen küreyle karıştırmak.",
        check: "İç teğet küre 36π; hacim oranı (√3)³ = 3√3 olmalı: 36π·3√3 = 108√3π.",
      },
      {
        prompt: "Ayrıtları 2 cm, 3 cm ve 6 cm olan dikdörtgenler prizmasının bütün köşeleri bir küre üzerindedir. Bu kürenin yüzey alanı kaç cm²'dir?",
        options: ["49π", "196π", "121π", "36π", "49π/4"],
        optionReasons: [
          "Doğru: 2R = √(4 + 9 + 36) = 7, R² = 49/4, alan 4π·49/4 = 49π.",
          "196π, cisim köşegenini (7) yarıçap sanar.",
          "121π, köşegen yerine ayrıtların toplamını (11) çap alır.",
          "36π, çapı en uzun ayrıt (6) sanar.",
          "49π/4, yalnız πR² hesaplar; bu, kürenin büyük dairesinin alanıdır.",
        ],
        hint: "Prizmanın çevrel küresinin çapı cisim köşegenidir.",
        knowledge: ["Cisim köşegeni √(a² + b² + c²).", "Küre yüzey alanı 4πR²."],
        strategy: "Köşegeni bul, yarıya böl, alana geç.",
        steps: ["Köşegen √49 = 7.", "R = 7/2.", "4π·(49/4) = 49π."],
        commonError: "Köşegeni yarıçap olarak kullanmak.",
        check: "Yüzey alanı πd² olarak da yazılır: π·7² = 49π.",
      },
      {
        prompt: "Taban yarıçapı 3 cm, yüksekliği 8 cm olan dik silindirin iki taban çemberi de bir küre üzerindedir. Bu kürenin yarıçapı kaç cm'dir?",
        options: ["5", "√73", "4", "3", "11/2"],
        optionReasons: [
          "Doğru: R² = 3² + (8/2)² = 25, R = 5.",
          "√73, yüksekliğin yarısı yerine tamamını kullanır: 9 + 64.",
          "4, yüksekliğin yarısıdır; merkezden tabana uzaklık, kürenin yarıçapı değildir.",
          "3, silindirin taban yarıçapıdır.",
          "11/2, taban yarıçapı ile yüksekliği toplayıp ikiye böler; uzunluklar dik üçgende birleşir.",
        ],
        hint: "Eksen kesitindeki dikdörtgenin köşegeni kürenin çapıdır.",
        knowledge: ["Silindirin çevrel küresi: R² = r² + (h/2)²."],
        strategy: "Merkezi eksenin orta noktasına koy ve dik üçgen kur.",
        steps: ["Merkezden tabana 4 cm.", "R² = 9 + 16 = 25.", "R = 5 cm."],
        commonError: "h/2 yerine h kullanmak.",
        check: "Dikdörtgen 6 × 8, köşegeni 10 = 2R.",
      },
      {
        prompt: "Taban yarıçapı 5 cm, yüksekliği 12 cm olan dik koniye tabanından ve yan yüzünden değen kürenin yarıçapı kaç cm'dir?",
        options: ["10/3", "5/2", "60/13", "4", "6"],
        optionReasons: [
          "Doğru: ℓ = 13, eksen kesitinde alan 60, yarı çevre 18; ρ = 60/18 = 10/3.",
          "5/2, taban yarıçapının yarısıdır; küre tabana ve yan yüze birlikte değmelidir.",
          "60/13, taban merkezinin yan yüze uzaklığıdır (r·h/ℓ); bu, kürenin çapı da değildir.",
          "4, yüksekliğin üçte biridir; bu kural yalnız eksen kesiti eşkenar olan konide geçerlidir.",
          "6, yüksekliğin yarısıdır; küre tepeye değmez.",
        ],
        hint: "Eksen kesitindeki ikizkenar üçgenin iç teğet çemberini düşün.",
        knowledge: ["İç teğet çember yarıçapı = Alan / yarı çevre.", "ℓ² = r² + h²."],
        strategy: "Eksen kesitini kur: taban 10, eş kenarlar 13.",
        steps: ["ℓ = √(25 + 144) = 13.", "Alan = 10·12/2 = 60; u = (10 + 13 + 13)/2 = 18.", "ρ = 60/18 = 10/3 cm."],
        commonError: "Eşkenar üçgendeki h/3 kuralını her koniye uygulamak.",
        check: "Benzerlikle ρ = r·h/(r + ℓ) = 60/18 = 10/3.",
      },
      {
        prompt: "Taban yarıçapı 6 cm, yüksekliği 8 cm olan dik koninin tepe noktası ve taban çemberi aynı küre üzerindedir. Bu kürenin yarıçapı kaç cm'dir?",
        options: ["25/4", "5", "10", "4", "3"],
        optionReasons: [
          "Doğru: (8 − R)² + 36 = R² ⇒ 100 − 16R = 0 ⇒ R = 25/4.",
          "5, ana doğrunun yarısıdır; merkez eksen üzerinde, tepeden R uzaklıktadır.",
          "10, ana doğrudur; kürenin çapı da değildir.",
          "4, yüksekliğin yarısıdır; merkez eksenin orta noktasında değildir.",
          "3, taban yarıçapının yarısıdır.",
        ],
        hint: "Merkez eksen üzerinde; tepeye ve taban çemberine uzaklığı eşit.",
        knowledge: ["(h − R)² + r² = R² ⇒ R = (r² + h²)/(2h)."],
        strategy: "Merkezi eksene koy, tepeye ve taban çemberine uzaklıkları eşitle.",
        steps: ["Merkezin taban merkezine uzaklığı 8 − R.", "(8 − R)² + 6² = R² ⇒ 64 − 16R + 36 = 0.", "R = 100/16 = 25/4 cm."],
        commonError: "Merkezi yüksekliğin ortasına koymak.",
        check: "R = ℓ²/(2h) = 100/16; merkez tabandan 8 − 6,25 = 1,75 yukarıda ve 1,75² + 36 = 39,0625 = 6,25².",
      },
      {
        prompt: "Yarıçapı 5 cm olan bir kürenin içine, iki taban çemberi de küre üzerinde olacak biçimde yüksekliği 8 cm olan bir dik silindir yerleştiriliyor. Silindirin hacmi kaç cm³'tür?",
        options: ["72π", "24π", "36π", "8π", "328π"],
        optionReasons: [
          "Doğru: r² = 25 − 4² = 9, hacim π·9·8 = 72π.",
          "24π, silindir yerine aynı ölçülü koninin hacmini (1/3 çarpanıyla) verir.",
          "36π, yüksekliği de yarıya bölüp π·9·4 hesaplar.",
          "8π, taban yarıçapını 5 − 4 = 1 alır; dik üçgen yerine fark kullanır.",
          "328π, r² = 25 + 16 = 41 alır; dik kenar için kareler çıkarılır.",
        ],
        hint: "Kürenin merkezi silindir ekseninin orta noktasıdır.",
        knowledge: ["r² + (h/2)² = R²."],
        strategy: "Taban yarıçapını dik üçgenden bul, sonra hacmi hesapla.",
        steps: ["h/2 = 4.", "r² = 25 − 16 = 9.", "V = π·9·8 = 72π cm³."],
        commonError: "Yarıçap için R − h/2 farkını almak.",
        check: "Eksen kesiti 6 × 8 dikdörtgen; köşegen 10 = 2R.",
      },
      {
        prompt: "Ayrıtı 4 cm olan bir küpün bir köşesinde birleşen üç ayrıtın öbür uç noktalarından geçen düzlem, küpten bir parça kesip ayırıyor. Kesilen parçanın hacmi kaç cm³'tür?",
        options: ["32/3", "64/3", "32", "16/3", "8"],
        optionReasons: [
          "Doğru: taban a²/2 = 8, yükseklik 4; hacim 8·4/3 = 32/3.",
          "64/3, tabanı dik üçgen yerine kare (16) alır.",
          "32, piramit yerine prizma gibi 1/3 çarpanını unutur (8·4).",
          "16/3, hacmi a³/12 hesaplar; taban alanını iki kez yarıya böler.",
          "8, taban alanını hacim sanar.",
        ],
        hint: "Kesilen parça, köşesinde üç dik ayrıtı olan bir piramittir.",
        knowledge: ["Piramit hacmi = taban alanı × yükseklik / 3."],
        strategy: "Köşedeki dik üçgeni taban, üçüncü ayrıtı yükseklik al.",
        steps: ["Taban: 4·4/2 = 8.", "Yükseklik 4.", "V = 8·4/3 = 32/3 cm³."],
        commonError: "1/3 çarpanını unutmak.",
        check: "a³/6 = 64/6 = 32/3; kalan parça 64 − 32/3 = 160/3.",
      },
      {
        prompt: "Ayrıtı 4 cm olan bir küpün bir köşesinde birleşen üç ayrıtın öbür uç noktalarından geçen düzlemin küpte oluşturduğu kesitin alanı kaç cm²'dir?",
        options: ["8√3", "8", "16", "16√3", "4√3"],
        optionReasons: [
          "Doğru: kesit kenarı 4√2 olan eşkenar üçgendir; alan (√3/4)·32 = 8√3.",
          "8, kesiti köşedeki dik üçgen sanar.",
          "16, küpün bir yüzünün alanıdır.",
          "16√3, eşkenar üçgen alanında 4'e bölmek yerine 2'ye böler.",
          "4√3, kenarı yüz köşegeni yerine ayrıt (4) alır.",
        ],
        hint: "Kesit üçgeninin her kenarı bir yüz köşegenidir.",
        knowledge: ["Yüz köşegeni a√2.", "Eşkenar üçgen alanı (√3/4)·kenar²."],
        strategy: "Kenarı bul, eşkenar üçgen alan formülünü uygula.",
        steps: ["Üç uç nokta üç yüz köşegeninin uçlarıdır; kesit eşkenar üçgendir.", "Kenar 4√2, kenar² = 32.", "Alan = (√3/4)·32 = 8√3 cm²."],
        commonError: "Kesitin dik üçgen olduğunu sanmak.",
        check: "Genel sonuç (√3/2)a² = (√3/2)·16 = 8√3.",
      },
      {
        prompt: "Bir küpün yüzlerine değen kürenin hacmi, aynı küpün köşelerinden geçen kürenin hacminin kaç katıdır?",
        options: ["√3/9", "√3/3", "1/3", "1/9", "√2/4"],
        optionReasons: [
          "Doğru: yarıçap oranı 1/√3, hacim oranı (1/√3)³ = 1/(3√3) = √3/9.",
          "√3/3, yalnız yarıçap oranıdır; hacimde küp alınır.",
          "1/3, alan oranıdır (kare); hacimde küp alınır.",
          "1/9, oranın karesini alır, köklü çarpanı kaybeder.",
          "√2/4, ayrıtlara teğet küre ile karşılaştırır: (1/√2)³.",
        ],
        hint: "Önce yarıçap oranını bul.",
        knowledge: ["İç teğet a/2, çevrel a√3/2.", "Benzer cisimlerde hacim oranı uzunluk oranının küpü."],
        strategy: "Yarıçap oranının küpünü al.",
        steps: ["(a/2)/(a√3/2) = 1/√3.", "(1/√3)³ = 1/(3√3).", "Paydayı rasyonel yap: √3/9."],
        commonError: "Hacim oranında kare almak.",
        check: "a = 2 için hacimler 4π/3 ve 4π√3; oran 1/(3√3).",
      },
      {
        prompt: "Eksen kesiti eşkenar üçgen olan bir dik koninin yüksekliği 9 cm'dir. Bu koniye tabanından ve yan yüzünden değen kürenin hacmi kaç cm³'tür?",
        options: ["36π", "288π", "27π", "243π/2", "12π"],
        optionReasons: [
          "Doğru: eşkenar üçgende iç teğet yarıçap h/3 = 3; hacim 4π·27/3 = 36π.",
          "288π, yarıçapı 2h/3 = 6 alır; bu, çevrel çemberin yarıçapıdır.",
          "27π, 4/3 çarpanını unutur (πr³).",
          "243π/2, yarıçapı h/2 = 9/2 alır.",
          "12π, r³ yerine r² kullanır: 4π·9/3.",
        ],
        hint: "Eşkenar üçgende iç teğet çemberin merkezi ağırlık merkezidir.",
        knowledge: ["Eşkenar üçgende iç teğet yarıçap yüksekliğin 1/3'ü."],
        strategy: "Yarıçapı h/3 al, hacmi hesapla.",
        steps: ["Eksen kesitinde küre, eşkenar üçgenin iç teğet çemberi olarak görünür.", "ρ = 9/3 = 3 cm.", "V = 4π·3³/3 = 36π cm³."],
        commonError: "İç teğet ile çevrel çember yarıçapını karıştırmak.",
        check: "Kenar 6√3, alan 27√3, yarı çevre 9√3: ρ = 27√3/(9√3) = 3.",
      },
      {
        prompt: "Yarıçapı 5 cm olan bir kürenin içine, tepe noktası ve taban çemberi küre üzerinde olan, yüksekliği 8 cm olan bir dik koni yerleştiriliyor. Koninin hacmi kaç cm³'tür?",
        options: ["128π/3", "128π", "32π/3", "200π/3", "50π/3"],
        optionReasons: [
          "Doğru: taban düzlemi merkezden 8 − 5 = 3 uzakta, r² = 25 − 9 = 16; hacim π·16·8/3 = 128π/3.",
          "128π, koni hacmindeki 1/3 çarpanını unutur.",
          "32π/3, yüksekliği 2 alır; bu, taban düzlemi merkezin tepe tarafında kalan öbür konidir.",
          "200π/3, taban yarıçapını küre yarıçapı (5) sanar.",
          "50π/3, hem taban yarıçapını 5 hem yüksekliği 2 alır.",
        ],
        hint: "Taban dairesi, kürenin merkezden 3 cm uzaktaki kesitidir.",
        knowledge: ["Kesit: r² + d² = R².", "Koni hacmi πr²h/3."],
        strategy: "Taban düzleminin merkeze uzaklığını yükseklikten bul.",
        steps: ["Tepe kürede, yükseklik 8 > 5 ⇒ taban merkezin öbür yanında, d = 3.", "r² = 25 − 9 = 16.", "V = π·16·8/3 = 128π/3 cm³."],
        commonError: "Taban yarıçapını küre yarıçapı sanmak.",
        check: "Eksen kesitinde tepe (0; 5), taban ucu (4; −3): 16 + 9 = 25, nokta küre üzerinde.",
      },
      {
        prompt: "Yarıçapı R olan bir küre için\nI. Merkezden geçen düzlemin oluşturduğu kesit, en büyük alanlı kesittir.\nII. Merkeze uzaklığı R/2 olan bir düzlemin kesit alanı, büyük daire alanının yarısıdır.\nIII. Merkeze uzaklıkları eşit olan iki düzlemin kesit alanları eşittir.\nifadelerinden hangileri doğrudur?",
        options: ["I ve III", "Yalnız I", "I ve II", "II ve III", "I, II ve III"],
        optionReasons: [
          "Doğru: I ve III sağlanır; II'de kesit alanı π(R² − R²/4) = 3πR²/4'tür.",
          "Yalnız I, III'ün de doğru olduğunu atlar; kesit yalnız uzaklığa bağlıdır.",
          "I ve II, kesit alanının uzaklıkla doğrusal azaldığını varsayar.",
          "II ve III, I'i reddeder; oysa d = 0 en büyük r'yi verir.",
          "I, II ve III, II'deki 3/4 oranını 1/2 sanır.",
        ],
        hint: "Kesit alanını π(R² − d²) olarak yaz ve her öncülü sına.",
        knowledge: ["Kesit alanı π(R² − d²)."],
        strategy: "d = 0, d = R/2 ve eşit d durumlarını formülde dene.",
        steps: ["I: d = 0 iken alan πR², en büyük değer.", "II: d = R/2 ⇒ alan 3πR²/4; yarısı değil.", "III: alan yalnız d'ye bağlı; eşit d eşit alan verir."],
        commonError: "Kesit alanının d ile doğrusal azaldığını sanmak.",
        check: "Yarı alan için d = R/√2 gerekir; R/2 bundan küçüktür.",
      },
      {
        prompt: "Bir küpün içine yerleştirilebilen en büyük kürenin yüzey alanı 36π cm²'dir. Aynı küpün köşelerinden geçen kürenin yüzey alanı kaç cm²'dir?",
        options: ["108π", "72π", "36√3π", "324π", "54π"],
        optionReasons: [
          "Doğru: 4πr² = 36π ⇒ r = 3, a = 6, R = 3√3; alan 4π·27 = 108π.",
          "72π, yarıçapı 3√2 alır; bu, ayrıtlara teğet küredir.",
          "36√3π, alanı yarıçap oranı √3 ile çarpar; alan oranı (√3)² = 3'tür.",
          "324π, alanı 9 ile çarpar; R'yi 3√3 yerine 9 sanır.",
          "54π, alan oranını 3/2 alır.",
        ],
        hint: "İç teğet küre ile çevrel kürenin yarıçap oranı 1 : √3.",
        knowledge: ["İç teğet a/2, çevrel a√3/2.", "Alan oranı uzunluk oranının karesi."],
        strategy: "Alan oranını (√3)² = 3 olarak kullan ya da a'yı bul.",
        steps: ["r = 3 ⇒ a = 6.", "R = 6√3/2 = 3√3, R² = 27.", "4π·27 = 108π cm²."],
        commonError: "Alan oranında kare almayı unutmak.",
        check: "36π·3 = 108π; iki yol aynı.",
      },
    ],
    source:
      "Resmî konu listesi AYT-GEO-07 (katı cisimlerde yüzey alanı ve hacim) ve MEB ortaöğretim matematik dersi uzay geometri kazanımlarından kavramlar. Anlatım, örnekler ve sorular özgündür; resmî ÖSYM sorusu değildir.",
    sheet: {
      sections: [
        { title: "Küre kesiti", figureTitle: "Küreyi düzlemle kes: kesit bir dairedir", text: ["r² + d² = R²; kesit alanı π(R² − d²). d = 0 büyük daire; eşit d eşit kesit. d = R/2 iken alan büyük dairenin 3/4'ü."] },
        { title: "Küp ve prizma", figureTitle: "Küpün üç küresi: yüzlere, ayrıtlara ve köşelere değen", text: ["Küp: iç teğet a/2, ayrıtlara teğet a√2/2, çevrel a√3/2. Prizmanın çevrel küresi: 2R = √(a² + b² + c²)."] },
        { title: "Silindir ve koni", figureTitle: "Koninin iç teğet küresi: üçgenin iç teğet çemberi", text: ["Silindir: R² = r² + (h/2)²; içine küre için h = 2r. Koni iç teğet küre ρ = Alan/u = r·h/(r + ℓ). Koni çevrel küre R = (r² + h²)/(2h)."] },
        { title: "Köşe kesme", figureTitle: "Küpten köşe kesmek: dik üç yüzlü piramit", text: ["Küpten köşe kesen düzlem: kesilen piramit a³/6, kesit kenarı a√2 olan eşkenar üçgen, alanı (√3/2)a²."] },
      ],
      cautions: ["Kesit yarıçapı R − d değildir; dik üçgen kur.", "Çevrel kürenin çapı cisim köşegenidir, yüz köşegeni değildir.", "Eşkenar üçgendeki h/3 kuralı yalnız eksen kesiti eşkenar olan konide geçerlidir."],
    },
  },
  {
    id: "ayt-geo-kesik-donel-birlesik-f5c",
    subjectId: "ayt-geometri",
    title: "Kesik koni, dönel ve birleşik cisimler",
    minutes: 60,
    tag: "katı-cisimler",
    objectives: [
      "Kesik koni ve kesik piramidin hacmini büyük cisimden küçüğü çıkararak ve kısa formülle hesapla.",
      "Kesik koninin ana doğrusunu ve yanal alanını yarıçap farkından kur.",
      "Dik üçgen, dikdörtgen, dik yamuk ve daire parçalarının bir eksen etrafında dönmesiyle oluşan cismi tanı.",
      "Birleşik cisimlerde hacimleri topla, yüzey alanında ortak yüzü çıkar; ters koni kapta sıvı hacmini oranla bul.",
    ],
    sections: [
      {
        title: "Kesik koni: büyük koniden küçüğü çıkar",
        paragraphs: [
          "Bir koniyi tabanına paralel bir düzlemle kesip tepedeki küçük koniyi atarsan kalan parça kesik konidir. Alt taban yarıçapı R, üst taban yarıçapı r, iki taban arası dik uzaklık h'dir. Hacmi bulmanın en güvenli yolu büyük koniyi tamamlayıp küçük koniyi çıkarmaktır.",
          "R = 6, r = 3, h = 4 olsun. Küçük koni ile büyük koni benzerdir ve yarıçap oranı 1/2'dir; küçük koninin yüksekliği 4, büyüğünkü 8 olur. Hacim π·36·8/3 − π·9·4/3 = 96π − 12π = 84π.",
        ],
      },
      {
        title: "Kesik koni hacmi için kısa formül",
        paragraphs: [
          "Çıkarma işlemini genel olarak yapınca V = πh(R² + Rr + r²)/3 elde edilir. Parantezde iki taban alanının yanında ortada Rr terimi vardır; bu terim iki tabanın “geometrik ortalama” alanından gelir. Aynı örnekte π·4·(36 + 18 + 9)/3 = 84π.",
          "İki yaygın hata: Rr terimini atlamak (π·4·45/3 = 60π) ve taban alanlarının ortalamasını yükseklikle çarpmak (π·4·45/2 = 90π). İkisi de yanlıştır; kısa formülü unutursan tamamlayıp çıkarma yöntemine dön.",
        ],
      },
      {
        title: "Kesik koninin ana doğrusu ve yanal alanı",
        paragraphs: [
          "Kesik koninin eksen kesiti ikizkenar yamuktur. Üst tabanın ucundan alt tabana dikme indirince kenarları h ve R − r olan dik üçgen oluşur; hipotenüs kesik koninin ana doğrusudur: ℓ² = h² + (R − r)².",
          "Yanal alan π(R + r)ℓ'dir; büyük koninin yanal alanından küçüğünkü çıkarılarak da bulunur. R = 7, r = 4, h = 4 için ℓ = 5 ve yanal alan π·11·5 = 55π. Toplam alana iki taban dairesi eklenir: 55π + 49π + 16π = 120π.",
        ],
      },
      {
        title: "Kesik piramit aynı kalıbı izler",
        paragraphs: [
          "Kare ya da herhangi bir tabanlı piramit tabana paralel kesilirse kesik piramit kalır. Taban alanları A₁ ve A₂ ise V = h(A₁ + √(A₁A₂) + A₂)/3. Bu, kesik koni formülünün aynısıdır: πR² ve πr² taban alanları, πRr ise onların geometrik ortalamasıdır.",
          "Kenarları 8 ve 4 olan kare tabanlı, yüksekliği 6 olan kesik piramitte V = 6(64 + 32 + 16)/3 = 224. Denetim: büyük piramit yüksekliği 12, hacmi 64·12/3 = 256; küçük piramit 16·6/3 = 32; fark 224.",
        ],
      },
      {
        title: "Dik üçgeni hipotenüs etrafında döndür: iki koni",
        paragraphs: [
          "Dik üçgen bir dik kenarı etrafında dönerse tek koni oluşur. Hipotenüs etrafında dönerse dik açının köşesi bir çember çizer ve tabanları ortak iki koni elde edilir. Ortak taban yarıçapı, dik köşeden hipotenüse inen yüksekliktir: r = ab/c.",
          "Kenarları 3, 4, 5 olan üçgende r = 12/5. İki koninin yükseklikleri toplamı hipotenüse eşit olduğundan V = πr²·c/3 = π·(144/25)·5/3 = 48π/5. Yüzey, iki koninin yanal alanıdır: πr·a + πr·b = π·(12/5)·7 = 84π/5.",
        ],
      },
      {
        title: "Dikdörtgeni dışındaki eksen etrafında döndür: boru",
        paragraphs: [
          "Dikdörtgen kendi kenarı etrafında dönerse dolu silindir oluşur. Eksen dikdörtgenin dışında ve bir kenarına paralelse ortası boş bir boru (halka silindir) oluşur. Eksene uzak kenar dış yarıçap R, yakın kenar iç yarıçap r olur.",
          "Hacim iki silindirin farkıdır: V = πh(R² − r²). Yatay kenarı 2, düşey kenarı 5 olan dikdörtgen, düşey kenarına 1 birim uzaklıktaki eksen etrafında dönerse R = 3, r = 1 ve V = π·5·(9 − 1) = 40π.",
        ],
      },
      {
        title: "Dik yamuk hangi kenar etrafında döndü?",
        paragraphs: [
          "Paralel kenarları a < b, dik kenarı h olan dik yamuğu düşün. Dik kenar etrafında dönerse yarıçapları a ve b olan kesik koni oluşur. Uzun taban (b) etrafında dönerse yarıçapı h olan silindir ile ona yapışık bir koni oluşur: silindirin uzunluğu a, koninin yüksekliği b − a.",
          "Kısa taban (a) etrafında dönerse yarıçapı h, uzunluğu b olan silindirden yüksekliği b − a olan bir koni oyulmuş olur. a = 2, b = 5, h = 3 için üç sonuç: dik kenar etrafında 39π, uzun taban etrafında 18π + 9π = 27π, kısa taban etrafında 45π − 9π = 36π. Ekseni doğru okumak her şeydir.",
        ],
      },
      {
        title: "Daire parçalarını döndürmek",
        paragraphs: [
          "Yarım daire, çapı etrafında 360° dönerse küre oluşur. Çeyrek daire, sınırındaki yarıçaplardan biri etrafında dönerse yarım küre oluşur. Yarım kürenin hacmi 2πr³/3, eğri yüzeyi 2πr², kapalı toplam alanı 3πr²'dir.",
          "Daire dilimi (açısı 90°'den küçük) bir sınır yarıçapı etrafında dönerse bir koni ile bir küre parçası birleşir; AYT soruları genellikle çeyrek, yarım ya da tam daire ile sınırlı kalır. Döndürülen bölgenin eksenden en uzak noktası cismin en büyük yarıçapını verir.",
        ],
      },
      {
        title: "Birleşik cisim: hacim toplanır, ortak yüz alana girmez",
        paragraphs: [
          "İki cisim bir yüzleriyle yapıştırılırsa hacimler toplanır. Yüzey alanında ise yapışan ortak yüz dışarıda kalmadığı için iki kez de sayılmaz. Örneğin taban yarıçapı 3, yüksekliği 4 olan koninin tabanına yarıçapı 3 olan yarım küre yapıştırılırsa hacim 12π + 18π = 30π olur.",
          "Aynı cismin dış yüzeyi, koninin yanal alanı (π·3·5 = 15π) ile yarım kürenin eğri yüzeyidir (2π·9 = 18π): 33π. Taban dairesi (9π) iç yüzeydir, eklenmez. Oyma sorularında ise tersi olur: çıkarılan parçanın yüzeyi yeni bir iç yüzey olarak alana eklenir.",
        ],
      },
      {
        title: "Ters koni kapta sıvı: hacim oranı yükseklik oranının küpü",
        paragraphs: [
          "Tepe noktası aşağıda duran koni biçimli bir kapta sıvının kendisi de kabın benzeri olan küçük bir konidir. Sıvı yüksekliğinin kap yüksekliğine oranı k ise sıvı hacmi kap hacminin k³ katıdır.",
          "Yüksekliği 12 cm, hacmi 216 cm³ olan ters koni kapta sıvı yüksekliği 8 cm ise k = 2/3 ve sıvı hacmi 216·8/27 = 64 cm³. Kap tepesi yukarıda dururken sıvı bir kesik koni oluşturur; o zaman boş kalan tepe konisi k³ ile hesaplanır ve kap hacminden çıkarılır.",
        ],
      },
      {
        title: "Kesik, dönel ve birleşik cisim sorusunu adım adım çöz",
        paragraphs: [
          "1) Dönme varsa ekseni kalın çiz ve döndürülen bölgenin eksene en uzak ve en yakın kenarını işaretle. 2) Oluşan cismi bilinen parçalara ayır: silindir, koni, küre, boru. 3) Kesik cisimde büyük cismi tamamla; benzerlik oranını yarıçaplardan bul.",
          "4) Hacimde parçaları topla ya da çıkar. 5) Yüzey alanında yalnız dışta kalan yüzeyleri say; ortak yüzü çıkar, oyulan yüzeyi ekle. 6) Denetim için ikinci bir yol kullan: kısa formül ile tamamla–çıkar ya da benzerlik oranı ile doğrudan hesap.",
        ],
      },
    ],
    examples: [
      {
        title: "Kesik koni iki yoldan",
        prompt: "Alt taban yarıçapı 6 cm, üst taban yarıçapı 3 cm ve yüksekliği 4 cm olan kesik koninin hacmini iki yoldan hesapla.",
        strategy: "Önce büyük koniyi tamamla, sonra kısa formülle doğrula.",
        steps: [
          { label: "Benzerlik", explanation: "3/6 = 1/2; küçük koni yüksekliği 4, büyük koni 8 cm." },
          { label: "Tamamla–çıkar", explanation: "π·36·8/3 − π·9·4/3 = 96π − 12π = 84π.", figureTitle: "Kesik koni: büyük koniden küçüğü çıkar" },
          { label: "Kısa formül", explanation: "π·4·(36 + 18 + 9)/3 = 84π." },
        ],
        answer: "84π cm³",
        check: "İki yol aynı sonucu verir.",
        pitfall: "Ortadaki Rr = 18 terimini atlamak 60π verir.",
      },
      {
        title: "Hipotenüs etrafında dönme",
        prompt: "Dik kenarları 6 cm ve 8 cm olan dik üçgen, hipotenüsü etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür?",
        strategy: "Ortak taban yarıçapı hipotenüse ait yüksekliktir.",
        steps: [
          { label: "Hipotenüs", explanation: "c = 10 cm." },
          { label: "Yarıçap", explanation: "r = 6·8/10 = 24/5 cm.", figureTitle: "Dik üçgeni hipotenüs etrafında döndür: iki koni" },
          { label: "Hacim", explanation: "π·(576/25)·10/3 = 384π/5 cm³." },
        ],
        answer: "384π/5 cm³",
        check: "3–4–5 üçgeninde sonuç 48π/5'ti; uzunluklar 2 katına çıkınca hacim 8 katına çıkar: 48·8/5 = 384/5.",
        pitfall: "Bir dik kenarı yükseklik sanıp tek koni hesaplamak.",
      },
      {
        title: "Dik yamukta eksen seçimi",
        prompt: "Paralel kenarları 2 cm ve 5 cm, dik kenarı 3 cm olan dik yamuk uzun tabanı etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür?",
        strategy: "Cismi silindir ve koni olarak ikiye ayır.",
        steps: [
          { label: "Silindir", explanation: "Yarıçap 3, uzunluk 2: π·9·2 = 18π." },
          { label: "Koni", explanation: "Yarıçap 3, yükseklik 5 − 2 = 3: π·9·3/3 = 9π.", figureTitle: "Dik yamuk hangi kenar etrafında döndü?" },
          { label: "Toplam", explanation: "18π + 9π = 27π." },
        ],
        answer: "27π cm³",
        check: "Pappus denetimi: alan 10,5; ağırlık merkezinin eksene uzaklığı 9/7; 2π·(9/7)·10,5 = 27π.",
        pitfall: "Kısa taban etrafında dönmüş gibi koniyi çıkarmak 36π verir.",
      },
    ],
    recall: [
      { prompt: "Kesik koninin hacim formülü nedir?", answer: "V = πh(R² + Rr + r²)/3; ya da büyük koni − küçük koni." },
      { prompt: "Kesik koninin ana doğrusu ve yanal alanı?", answer: "ℓ² = h² + (R − r)², yanal alan π(R + r)ℓ." },
      { prompt: "Dik üçgen hipotenüs etrafında dönünce ortak taban yarıçapı nedir?", answer: "Hipotenüse ait yükseklik: r = ab/c." },
      { prompt: "Birleşik cisimde yüzey alanı nasıl bulunur?", answer: "Yalnız dışta kalan yüzeyler toplanır; yapışan ortak yüz sayılmaz, oyulan yüzey eklenir." },
    ],
    positions: [1, 3, 0, 4, 2, 3, 0, 2, 1, 4, 2, 4, 1, 0, 3],
    items: [
      {
        prompt: "Alt taban yarıçapı 6 cm, üst taban yarıçapı 3 cm ve yüksekliği 4 cm olan kesik koninin hacmi kaç cm³'tür?",
        options: ["84π", "96π", "90π", "252π", "108π"],
        optionReasons: [
          "Doğru: π·4·(36 + 18 + 9)/3 = 84π.",
          "96π, tamamlanan büyük koninin hacmidir; küçük koni çıkarılmamıştır.",
          "90π, taban alanlarının ortalamasını yükseklikle çarpar: π·4·45/2.",
          "252π, kısa formüldeki 1/3 çarpanını unutur.",
          "108π, parantezi (R + r)² = 81 alır; ortadaki terim 2Rr değil Rr'dir.",
        ],
        hint: "Büyük koniyi tamamla ya da πh(R² + Rr + r²)/3 kullan.",
        knowledge: ["Kesik koni: V = πh(R² + Rr + r²)/3."],
        strategy: "Kısa formülü uygula, tamamla–çıkar ile denetle.",
        steps: ["R = 6, r = 3, h = 4.", "R² + Rr + r² = 36 + 18 + 9 = 63.", "V = π·4·63/3 = 84π cm³."],
        commonError: "Rr terimini atlamak ya da taban alanlarının ortalamasını almak.",
        check: "Büyük koni 96π, küçük koni 12π; fark 84π.",
      },
      {
        prompt: "Alt taban yarıçapı 7 cm, üst taban yarıçapı 4 cm ve yüksekliği 4 cm olan kesik koninin yanal alanı kaç cm²'dir?",
        options: ["55π", "44π", "110π", "120π", "35π"],
        optionReasons: [
          "Doğru: ℓ² = 16 + 9 = 25, ℓ = 5; π(7 + 4)·5 = 55π.",
          "44π, ana doğru yerine yüksekliği (4) kullanır.",
          "110π, π(R + r)ℓ yerine 2π(R + r)ℓ alır.",
          "120π, yanal alana iki taban dairesini de ekler; bu, toplam alandır.",
          "35π, yalnız alt yarıçapla πRℓ hesaplar.",
        ],
        hint: "Ana doğru, kenarları h ve R − r olan dik üçgenin hipotenüsüdür.",
        knowledge: ["ℓ² = h² + (R − r)².", "Yanal alan π(R + r)ℓ."],
        strategy: "Önce ℓ'yi bul, sonra yanal alan formülünü uygula.",
        steps: ["R − r = 7 − 4 = 3.", "ℓ = √(3² + 4²) = 5.", "π·(7 + 4)·5 = 55π cm²."],
        commonError: "Yanal alanda yüksekliği kullanmak.",
        check: "Büyük koni: r 7, ℓ 35/3; küçük koni: r 4, ℓ 20/3. π(7·35 − 4·20)/3 = 165π/3 = 55π.",
      },
      {
        prompt: "Bir dik koni, tepe noktasından itibaren yüksekliğinin 1/3'ü uzaklıkta tabanına paralel bir düzlemle kesiliyor. Alttaki kesik koninin hacmi, tepedeki küçük koninin hacminin kaç katıdır?",
        options: ["26", "27", "8", "9", "2"],
        optionReasons: [
          "Doğru: k = 1/3, küçük koni büyüğün 1/27'si; kesik koni 26/27. Oran 26.",
          "27, büyük koninin küçük koniye oranıdır; kesik koni için küçük koni çıkarılır.",
          "8, oranı alan oranıyla (9) bulup 1 çıkarır; hacimde küp alınır.",
          "9, alan oranıdır.",
          "2, uzunluk oranından (3) 1 çıkarır.",
        ],
        hint: "Benzer konilerde hacim oranı yükseklik oranının küpüdür.",
        knowledge: ["Benzerlikte uzunluk k, alan k², hacim k³."],
        strategy: "Küçük koniyi 1 birim al; büyüğü 27 birim olur.",
        steps: ["Küçük : büyük = 1 : 27.", "Kesik koni 27 − 1 = 26 birim.", "Oran 26."],
        commonError: "Büyük koni ile kesik koniyi karıştırmak.",
        check: "1 + 26 = 27 = 3³.",
      },
      {
        prompt: "Alt tabanı 8 cm, üst tabanı 4 cm kenarlı karelerden oluşan ve yüksekliği 6 cm olan kesik piramidin hacmi kaç cm³'tür?",
        options: ["224", "256", "160", "240", "672"],
        optionReasons: [
          "Doğru: 6·(64 + 32 + 16)/3 = 224.",
          "256, tamamlanan büyük piramidin hacmidir.",
          "160, ortadaki √(A₁A₂) = 32 terimini atlar: 6·80/3.",
          "240, taban alanlarının ortalamasını yükseklikle çarpar: 6·40.",
          "672, 1/3 çarpanını unutur.",
        ],
        hint: "V = h(A₁ + √(A₁A₂) + A₂)/3.",
        knowledge: ["Kesik piramit hacmi kesik koni formülüyle aynı kalıptadır."],
        strategy: "Taban alanlarını ve geometrik ortalamalarını yaz.",
        steps: ["A₁ = 64, A₂ = 16.", "√(A₁A₂) = 32; toplam 64 + 32 + 16 = 112.", "V = 6·112/3 = 224 cm³."],
        commonError: "Ortadaki terimi atlamak.",
        check: "Büyük piramit 64·12/3 = 256, küçük 16·6/3 = 32; fark 224.",
      },
      {
        prompt: "Kenar uzunlukları 3 cm, 4 cm ve 5 cm olan dik üçgen, hipotenüsü etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür?",
        options: ["48π/5", "12π", "16π", "28π", "144π/25"],
        optionReasons: [
          "Doğru: r = 3·4/5 = 12/5; V = π·(144/25)·5/3 = 48π/5.",
          "12π, üçgeni 4 cm'lik dik kenar etrafında döndürür.",
          "16π, üçgeni 3 cm'lik dik kenar etrafında döndürür.",
          "28π, iki dik kenar etrafındaki dönmeleri toplar.",
          "144π/25, yalnız πr²'yi hesaplar; yükseklikle çarpmaz.",
        ],
        hint: "Ortak taban yarıçapı hipotenüse ait yüksekliktir.",
        knowledge: ["r = ab/c.", "İki koninin yükseklikleri toplamı c."],
        strategy: "İki koniyi tek bir πr²c/3 ifadesinde birleştir.",
        steps: ["Hipotenüse ait yükseklik r = 3·4/5 = 12/5; r² = 144/25.", "İki koninin yükseklikleri toplamı 5 cm.", "V = π·(144/25)·5/3 = 48π/5 cm³."],
        commonError: "Bir dik kenarı dönme ekseni sanmak.",
        check: "Yükseklikler 9/5 ve 16/5: π·(144/25)·(9/5 + 16/5)/3 = 48π/5.",
      },
      {
        prompt: "Kenar uzunlukları 3 cm, 4 cm ve 5 cm olan dik üçgen, hipotenüsü etrafında 360° döndürülüyor. Oluşan cismin yüzey alanı kaç cm²'dir?",
        options: ["84π/5", "36π/5", "15π", "20π", "35π"],
        optionReasons: [
          "Doğru: iki koninin yanal alanı πr·3 + πr·4 = π·(12/5)·7 = 84π/5.",
          "36π/5, yalnız 3 cm ana doğrulu koninin yanal alanını sayar.",
          "15π, üçgeni 4 cm'lik kenar etrafında döndürüp yanal alan hesaplar.",
          "20π, üçgeni 3 cm'lik kenar etrafında döndürüp yanal alan hesaplar.",
          "35π, iki dik kenar etrafındaki yanal alanları toplar.",
        ],
        hint: "Cismin yüzeyi iki koninin yan yüzlerinden oluşur; ortak taban içte kalır.",
        knowledge: ["Koni yanal alanı πrℓ.", "Burada ana doğrular 3 ve 4 cm'dir."],
        strategy: "Ortak yarıçap 12/5 ile iki yanal alanı topla.",
        steps: ["r = 3·4/5 = 12/5.", "Ana doğrular dik kenarlardır: 3 ve 4 cm.", "π·(12/5)·3 + π·(12/5)·4 = π·(12/5)·7 = 84π/5 cm²."],
        commonError: "Ortak taban dairesini yüzeye eklemek.",
        check: "Kenarlar 6, 8, 10 olsaydı alan 4 katı, 336π/5 olurdu; uzunluk kare oranı.",
      },
      {
        prompt: "Yatay kenarı 2 cm, düşey kenarı 5 cm olan bir dikdörtgen, düşey kenarına paralel ve bu kenara 1 cm uzaklıktaki (dikdörtgenin dışında kalan) bir eksen etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür?",
        options: ["40π", "45π", "20π", "50π", "5π"],
        optionReasons: [
          "Doğru: dış yarıçap 3, iç yarıçap 1; π·5·(9 − 1) = 40π.",
          "45π, ortadaki boşluğu çıkarmaz; dolu silindir sayar.",
          "20π, dikdörtgeni kendi kenarı etrafında döndürür (r = 2).",
          "50π, iç silindiri çıkarmak yerine ekler: π·5·(9 + 1).",
          "5π, yalnız ortadaki boşluğun hacmidir.",
        ],
        hint: "Eksene yakın kenar iç yarıçap, uzak kenar dış yarıçap olur.",
        knowledge: ["Boru hacmi πh(R² − r²)."],
        strategy: "Dış silindirden iç silindiri çıkar.",
        steps: ["Dış yarıçap R = 1 + 2 = 3, iç yarıçap r = 1.", "Yükseklik düşey kenardır: h = 5.", "V = π·5·(9 − 1) = 40π cm³."],
        commonError: "Ortadaki boşluğu unutmak.",
        check: "Pappus: alan 10, ağırlık merkezinin eksene uzaklığı 2; 2π·2·10 = 40π.",
      },
      {
        prompt: "Paralel kenarları 2 cm ve 5 cm, tabanlara dik olan kenarı 3 cm olan dik yamuk, bu dik kenarı etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür?",
        options: ["39π", "117π", "125π/3", "87π/2", "49π"],
        optionReasons: [
          "Doğru: kesik koni, π·3·(25 + 10 + 4)/3 = 39π.",
          "117π, kesik koni formülündeki 1/3 çarpanını unutur.",
          "125π/3, yalnız tamamlanan büyük koninin hacmidir.",
          "87π/2, taban alanlarının ortalamasını yükseklikle çarpar.",
          "49π, parantezi (R + r)² alır.",
        ],
        hint: "Dik kenar etrafında dönen dik yamuk kesik koni oluşturur.",
        knowledge: ["Kesik koni: πh(R² + Rr + r²)/3."],
        strategy: "R = 5, r = 2, h = 3 ile kısa formülü uygula.",
        steps: ["Dönme ekseni dik kenar: h = 3, R = 5, r = 2.", "R² + Rr + r² = 25 + 10 + 4 = 39.", "V = π·3·39/3 = 39π cm³."],
        commonError: "Kesik koniyi silindir gibi hesaplamak.",
        check: "Büyük koni h 5: 125π/3; küçük koni h 2: 8π/3; fark 117π/3 = 39π.",
      },
      {
        prompt: "Paralel kenarları 2 cm ve 5 cm, tabanlara dik olan kenarı 3 cm olan dik yamuk, uzun tabanı etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür?",
        options: ["27π", "45π", "18π", "9π", "36π"],
        optionReasons: [
          "Doğru: silindir π·9·2 = 18π ile koni π·9·3/3 = 9π toplamı 27π.",
          "45π, yarıçapı 3, uzunluğu 5 olan dolu silindirdir; koninin yerindeki boşluk dolu sayılmıştır.",
          "18π, yalnız silindir parçasını sayar.",
          "9π, yalnız koni parçasını sayar.",
          "36π, kısa taban etrafında döndürür: 45π − 9π.",
        ],
        hint: "Kısa tabanın karşısındaki kısım silindir, eğik kenarın süpürdüğü kısım konidir.",
        knowledge: ["Silindir πr²h, koni πr²h/3."],
        strategy: "Cismi silindir + koni olarak ayır.",
        steps: ["Silindir: r = 3, uzunluk 2 ⇒ 18π.", "Koni: r = 3, yükseklik 3 ⇒ 9π.", "Toplam 27π cm³."],
        commonError: "Dönme eksenini yanlış tabana koymak.",
        check: "Pappus: alan 10,5, ağırlık merkezi eksene 9/7 uzaklıkta; 2π·(9/7)·10,5 = 27π.",
      },
      {
        prompt: "Taban yarıçapı 3 cm, yüksekliği 4 cm olan dik koninin tabanına, yarıçapı 3 cm olan yarım küre tabanından yapıştırılıyor. Oluşan cismin hacmi kaç cm³'tür?",
        options: ["30π", "48π", "54π", "21π", "18π"],
        optionReasons: [
          "Doğru: koni π·9·4/3 = 12π, yarım küre 2π·27/3 = 18π; toplam 30π.",
          "48π, yarım küre yerine tam küre (36π) ekler.",
          "54π, koninin 1/3 çarpanını unutur (36π + 18π).",
          "21π, yarım küre hacmini πr³/3 = 9π alır.",
          "18π, yalnız yarım kürenin hacmidir.",
        ],
        hint: "Birleşik cisimde hacimler toplanır.",
        knowledge: ["Koni πr²h/3, yarım küre 2πr³/3."],
        strategy: "İki parçanın hacmini ayrı bul ve topla.",
        steps: ["Koni 12π.", "Yarım küre 18π.", "Toplam 30π cm³."],
        commonError: "Yarım küre yerine tam küre almak.",
        check: "Yarım küre, aynı yarıçap ve yükseklikteki koninin 2 katıdır: r = h = 3 konisi 9π, yarım küre 18π.",
      },
      {
        prompt: "Taban yarıçapı 3 cm, yüksekliği 4 cm olan dik koninin tabanına, yarıçapı 3 cm olan yarım küre tabanından yapıştırılıyor. Oluşan cismin dış yüzey alanı kaç cm²'dir?",
        options: ["33π", "42π", "51π", "30π", "24π"],
        optionReasons: [
          "Doğru: koni yanal alanı π·3·5 = 15π, yarım küre eğri yüzeyi 2π·9 = 18π; toplam 33π.",
          "42π, içte kalan ortak taban dairesini (9π) de ekler.",
          "51π, yarım küre yerine tam küre yüzeyi (36π) ekler.",
          "30π, koni yanal alanında ana doğru yerine yüksekliği kullanır: 12π + 18π.",
          "24π, yarım küre yerine yalnız taban dairesini ekler: 15π + 9π.",
        ],
        hint: "Yapışan ortak yüz dış yüzeyin parçası değildir.",
        knowledge: ["Koni yanal alanı πrℓ, ℓ² = r² + h².", "Yarım kürenin eğri yüzeyi 2πr²."],
        strategy: "Yalnız dışta kalan iki yüzeyi topla.",
        steps: ["ℓ = 5, koni yanal alanı 15π.", "Yarım küre eğri yüzeyi 18π.", "Toplam 33π cm²."],
        commonError: "Ortak tabanı alana eklemek.",
        check: "Parçaların ayrı toplam alanları (24π ve 27π) toplamından iki ortak taban çıkar: 51π − 18π = 33π.",
      },
      {
        prompt: "Tepe noktası aşağıda duran, yüksekliği 12 cm ve tam dolu hacmi 216 cm³ olan koni biçimli bir kapta 8 cm yüksekliğinde su vardır. Kaptaki suyun hacmi kaç cm³'tür?",
        options: ["64", "144", "96", "152", "27"],
        optionReasons: [
          "Doğru: k = 8/12 = 2/3, su hacmi 216·(2/3)³ = 64.",
          "144, hacmi yükseklikle doğru orantılı sanır: 216·2/3.",
          "96, oranın karesini alır: 216·4/9.",
          "152, boş kalan kısmı bulur: 216 − 64.",
          "27, oranı 1/8 sanıp 216/8 hesaplar; bu, yarı yükseklik durumudur.",
        ],
        hint: "Su, kabın benzeri olan küçük bir konidir.",
        knowledge: ["Benzer cisimlerde hacim oranı k³."],
        strategy: "Yükseklik oranının küpünü kap hacmiyle çarp.",
        steps: ["k = 2/3.", "k³ = 8/27.", "216·8/27 = 64 cm³."],
        commonError: "Hacmin yükseklikle doğrusal arttığını sanmak.",
        check: "Suyun yarıçapı kabınkinin 2/3'ü; π r² h oranı (4/9)(2/3) = 8/27.",
      },
      {
        prompt: "Yarıçapı 6 cm olan bir çeyrek daire, sınırındaki yarıçaplardan biri etrafında 360° döndürülüyor. Oluşan cismin toplam yüzey alanı kaç cm²'dir?",
        options: ["108π", "72π", "144π", "36π", "180π"],
        optionReasons: [
          "Doğru: yarım küre; eğri yüzey 2π·36 = 72π, taban dairesi 36π; toplam 108π.",
          "72π, yalnız eğri yüzeyi sayar; taban dairesi de cismin sınırıdır.",
          "144π, tam kürenin yüzey alanıdır.",
          "36π, yalnız taban dairesidir.",
          "180π, tam küre yüzeyine taban dairesini ekler.",
        ],
        hint: "Çeyrek daire bir yarıçapı etrafında dönünce yarım küre oluşur.",
        knowledge: ["Kapalı yarım küre toplam alanı 3πr²."],
        strategy: "Eğri yüzey ile düz taban dairesini topla.",
        steps: ["Eğri yüzey 2πr² = 72π.", "Taban πr² = 36π.", "Toplam 108π cm²."],
        commonError: "Taban dairesini unutmak.",
        check: "3πr² = 3π·36 = 108π.",
      },
      {
        prompt: "Taban yarıçapı 3 cm, yüksekliği 6 cm olan dolu bir silindirin alt tabanından, aynı taban ve yükseklikte bir koni oyularak çıkarılıyor. Kalan cismin toplam yüzey alanı kaç cm²'dir?",
        options: ["45π + 9√5π", "54π + 9√5π", "63π", "36π + 9√5π", "54π"],
        optionReasons: [
          "Doğru: silindir yanal alanı 36π, üst taban 9π ve oyuktan gelen koni yanal alanı π·3·3√5 = 9√5π.",
          "54π + 9√5π, oyulan alt tabanı da sayar; o daire artık yoktur.",
          "63π, koninin yanal alanında ana doğru yerine yüksekliği kullanır: 45π + 18π.",
          "36π + 9√5π, üst tabanı unutur.",
          "54π, oyma yokmuş gibi silindirin toplam alanını verir.",
        ],
        hint: "Oyulan koninin yan yüzü yeni bir iç yüzey olur; alt taban dairesi kaybolur.",
        knowledge: ["Silindir yanal alanı 2πrh.", "Koni yanal alanı πrℓ, ℓ² = r² + h²."],
        strategy: "Kalan yüzeyleri tek tek say: yan yüz, üst taban, oyuk yüzeyi.",
        steps: ["Yan yüz 2π·3·6 = 36π; üst taban 9π.", "ℓ = √(9 + 36) = 3√5; oyuk yüzeyi π·3·3√5 = 9√5π.", "Toplam 45π + 9√5π cm²."],
        commonError: "Oyulan yüzeyi eklememek ya da kaybolan tabanı saymak.",
        check: "Hacim denetimi ayrı: kalan hacim 54π − 18π = 36π; yüzeyde alt daire yerine koni yüzü vardır ve 9√5π > 9π.",
      },
      {
        prompt: "Aşağıdaki dönme işlemleri için\nI. Bir dikdörtgen bir kenarı etrafında 360° döndürülürse silindir oluşur.\nII. Bir dik üçgen hipotenüsü etrafında 360° döndürülürse tabanları ortak iki koni oluşur.\nIII. Bir kare bir köşegeni etrafında 360° döndürülürse silindir oluşur.\nifadelerinden hangileri doğrudur?",
        options: ["I ve II", "Yalnız I", "Yalnız II", "I ve III", "I, II ve III"],
        optionReasons: [
          "Doğru: I ve II sağlanır; kare köşegeni etrafında dönünce tabanları ortak iki koni oluşur, silindir oluşmaz.",
          "Yalnız I, hipotenüs etrafındaki dönmeyi tek koni sanar.",
          "Yalnız II, dikdörtgenin dönmesini reddeder; oysa kenar etrafında silindir oluşur.",
          "I ve III, karenin köşegen etrafındaki dönmesini silindir sanar.",
          "I, II ve III, III'teki cismin iki koni olduğunu gözden kaçırır.",
        ],
        hint: "Her şeklin eksene en uzak noktasının çizdiği çembere bak.",
        knowledge: ["Eksene paralel kenar silindir yüzeyi, eksenle açı yapan kenar koni yüzeyi süpürür."],
        strategy: "Her öncülde eksene göre kenarların konumunu incele.",
        steps: ["I: eksene paralel kenar silindir yüzeyi çizer; doğru.", "II: dik köşe bir çember çizer, iki dik kenar iki koni yüzeyi; doğru.", "III: karenin kenarları köşegenle 45° yapar; iki koni oluşur, yanlış."],
        commonError: "Köşegen etrafında dönen kareyi silindir sanmak.",
        check: "Kare köşegen etrafında dönünce yarıçap köşegenin yarısı, her koninin yüksekliği de köşegenin yarısıdır.",
      },
    ],
    source:
      "Resmî konu listesi AYT-GEO-07 (katı cisimlerde yüzey alanı ve hacim) ve MEB ortaöğretim matematik dersi uzay geometri kazanımlarından kavramlar. Anlatım, örnekler ve sorular özgündür; resmî ÖSYM sorusu değildir.",
    sheet: {
      sections: [
        { title: "Kesik koni ve piramit", figureTitle: "Kesik koni: büyük koniden küçüğü çıkar", text: ["V = πh(R² + Rr + r²)/3 = büyük − küçük. ℓ² = h² + (R − r)², yanal alan π(R + r)ℓ. Kesik piramit h(A₁ + √(A₁A₂) + A₂)/3."] },
        { title: "Dönel cisimler", figureTitle: "Dik üçgeni hipotenüs etrafında döndür: iki koni", text: ["Dikdörtgen kenarı etrafında silindir, dışındaki eksen etrafında boru πh(R² − r²). Dik üçgen hipotenüs etrafında iki koni, r = ab/c, V = πr²c/3. Çeyrek daire yarıçapı etrafında yarım küre."] },
        { title: "Dik yamuk (a < b, dik kenar h)", figureTitle: "Dik yamuk hangi kenar etrafında döndü?", text: ["Dik kenar etrafında kesik koni. Uzun taban etrafında silindir (uzunluk a) + koni. Kısa taban etrafında silindir (uzunluk b) − koni."] },
        { title: "Birleşik cisim ve sıvı", figureTitle: "Birleşik cisim: hacim toplanır, ortak yüz alana girmez", text: ["Hacimler toplanır; ortak yüz alana girmez, oyulan yüzey eklenir. Ters koni kapta sıvı hacmi kap hacminin k³ katı (k yükseklik oranı)."] },
      ],
      cautions: ["Kesik koni hacminde ortadaki Rr terimini unutma.", "Dönme eksenini işaretlemeden cisim adı koyma.", "Birleşik cisimde yapışan yüzü yüzeye ekleme."],
    },
  },
  {
    id: "ayt-mat-turev-uygulamalari-f5c",
    subjectId: "ayt-matematik",
    title: "Türevin uygulamaları: artma-azalma, ekstremum ve optimizasyon",
    minutes: 70,
    tag: "türev",
    objectives: [
      "Türevin işaretinden fonksiyonun arttığı ve azaldığı aralıkları işaret tablosuyla belirle.",
      "Birinci türev testiyle yerel maksimum ve minimum noktalarını bul; işaret değiştirmeyen kritik noktayı ayır.",
      "Kapalı aralıkta mutlak maksimum ve minimumu kritik noktalar ile uç noktaları karşılaştırarak bul.",
      "Maksimum-minimum problemlerinde değişkeni seç, kısıtla tek değişkene indir ve sonucu tanım aralığında denetle.",
    ],
    sections: [
      {
        title: "Türevin işareti grafiğin yönünü söyler",
        paragraphs: [
          "Bir aralıkta f′(x) > 0 ise f o aralıkta artandır: x büyüdükçe f(x) de büyür. f′(x) < 0 ise f azalandır. Türev, grafiğin her noktadaki eğimidir; eğimin işareti, grafiğin o noktada yukarı mı aşağı mı gittiğini söyler.",
          "Türevin tek tek noktalarda sıfır olması artanlığı bozmaz. f(x) = x³ için f′(x) = 3x² ≥ 0 ve yalnız x = 0'da sıfırdır; f yine bütün gerçek sayılarda artandır. Bu konu, “Türevin geometrik yorumu” konusundaki teğet eğimi fikrini bir aralığa yayar; teğet ve normal denklemi o konuda kalır.",
        ],
      },
      {
        title: "İşaret tablosu kur: kritik noktalar",
        paragraphs: [
          "f′(x) = 0 olan ya da f′'nin tanımsız olduğu, tanım kümesindeki noktalara kritik nokta denir. Kritik noktalar sayı doğrusunu aralıklara böler; her aralıkta türevin işareti sabittir. Bir deneme değeri seçip işareti bulmak yeterlidir.",
          "f(x) = x³ − 3x² − 9x + 2 için f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1). Kökler −1 ve 3. (−∞, −1) aralığında f′ > 0, (−1, 3) aralığında f′ < 0, (3, ∞) aralığında f′ > 0. Demek ki f, (−1, 3) aralığında azalan, öbür iki aralıkta artandır.",
        ],
        table: {
          headers: ["Aralık", "(−∞, −1)", "(−1, 3)", "(3, ∞)"],
          rows: [
            ["f′(x) işareti", "+", "−", "+"],
            ["f", "artan", "azalan", "artan"],
          ],
        },
      },
      {
        title: "Birinci türev testi: işaret değişimi ekstremum verir",
        paragraphs: [
          "Türev bir kritik noktada + işaretinden − işaretine geçiyorsa fonksiyon önce artıp sonra azalır; orada yerel maksimum vardır. − işaretinden + işaretine geçiyorsa yerel minimum vardır. Yerel ekstremum değeri, o noktadaki f değeridir.",
          "Önceki örnekte f′, x = −1'de + → − geçer: yerel maksimum f(−1) = −1 − 3 + 9 + 2 = 7. x = 3'te − → + geçer: yerel minimum f(3) = 27 − 27 − 27 + 2 = −25. Apsis (x) ile ekstremum değerini (f(x)) karıştırma; soru hangisini istiyorsa onu yaz.",
        ],
      },
      {
        title: "İşaret değişmezse ekstremum yoktur",
        paragraphs: [
          "f′(a) = 0 tek başına ekstremum demek değildir. f(x) = x³'te f′(0) = 0 ama türev 0'ın iki yanında da pozitiftir; x = 0'da ekstremum yoktur. Çift katlı kök işaret değiştirmez, tek katlı kök değiştirir.",
          "f′(x) = (x + 2)(x − 1)²(x − 4) ise x = 1 çift katlıdır ve orada ekstremum oluşmaz; x = −2 ve x = 4 tek katlıdır. Tersi de önemlidir: türevlenebilir bir fonksiyon iç bir noktada yerel ekstremuma sahipse orada türev sıfırdır. Yani f′(a) = 0 gerekli koşuldur, yeterli değildir.",
        ],
      },
      {
        title: "Kapalı aralıkta mutlak ekstremum: adayları karşılaştır",
        paragraphs: [
          "[a, b] kapalı aralığında sürekli bir fonksiyon en büyük ve en küçük değerini mutlaka alır. Adaylar iki türlüdür: aralığın içindeki kritik noktalar ve uç noktalar a ile b. Bütün adaylarda f değerini hesapla; en büyüğü mutlak maksimum, en küçüğü mutlak minimumdur.",
          "f(x) = 2x³ − 9x² + 12x için [0, 3] aralığında f′(x) = 6(x − 1)(x − 2). Adaylar: f(0) = 0, f(1) = 5, f(2) = 4, f(3) = 9. Mutlak maksimum 9 (uçta), mutlak minimum 0 (uçta). Yerel maksimum 5 olsa da mutlak maksimum değildir; uç noktaları unutmak en sık hatadır.",
        ],
      },
      {
        title: "Parametreli fonksiyon her yerde artan olsun",
        paragraphs: [
          "“f her x için artandır” koşulu, türevin hiçbir aralıkta negatif olmamasıdır: her x için f′(x) ≥ 0. f′ ikinci dereceden bir polinomsa baş katsayının pozitif ve diskriminantın sıfır ya da negatif olması gerekir.",
          "f(x) = x³ + ax² + 3x + 1 için f′(x) = 3x² + 2ax + 3. Δ = 4a² − 36 ≤ 0 ⇒ −3 ≤ a ≤ 3. Sınır değerlerde (a = ±3) türev tam karedir, yalnız bir noktada sıfır olur ve f yine artandır. Bu yüzden eşitlik dahil edilir.",
        ],
      },
      {
        title: "Ekstremum noktası verilince iki denklem yaz",
        paragraphs: [
          "Soru “f, x = a'da yerel ekstremuma sahip ve bu değer b'dir” diyorsa iki bilgi vardır: f′(a) = 0 ve f(a) = b. Bilinmeyen iki katsayı bu iki denklemle bulunur.",
          "f(x) = x³ + ax² + bx için x = 1'de ekstremum değeri −2 olsun. f′(1) = 3 + 2a + b = 0 ve f(1) = 1 + a + b = −2. Denklemleri çıkarınca a = 0, sonra b = −3 çıkar: f(x) = x³ − 3x. Son adımda işaret tablosuyla x = 1'in gerçekten ekstremum olduğunu denetle: f′ = 3(x − 1)(x + 1), x = 1'de − → +, yerel minimum.",
        ],
      },
      {
        title: "f′'nin bilgisinden f'yi oku",
        paragraphs: [
          "Bazı sorular f'yi değil f′'yi verir: bir işaret tablosu, bir çarpanlı ifade ya da sözel bir tarif. Bu durumda f′'nin sıfır olduğu ve işaret değiştirdiği yerler f'nin ekstremumlarıdır; f′'nin kendi maksimum noktaları ise f'nin ekstremumu değildir, f'nin en hızlı değiştiği yerdir.",
          "Bileşkede zincir kuralı kullanılır: g(x) = f(x²) ise g′(x) = 2x·f′(x²). f′(x) = (x − 1)(x − 4) ise g′(x) = 2x(x² − 1)(x² − 4); tek katlı beş kök (0, ±1, ±2) vardır ve g'nin beş yerel ekstremum noktası olur.",
        ],
      },
      {
        title: "Optimizasyon: değişkeni seç, kısıtı kullan",
        paragraphs: [
          "Maksimum-minimum probleminde önce en büyük ya da en küçük yapılacak niceliği (alan, hacim, maliyet, uzaklık) adlandır. Sonra verilen kısıtla (sabit çevre, sabit hacim, toplam) değişkenlerden birini öbürü cinsinden yaz. Böylece amaç fonksiyonu tek değişkenli olur.",
          "Bir kenarı duvar olan dikdörtgen bahçeye 40 m çit çekilsin. Duvara dik kenarlar x, paralel kenar 40 − 2x. Alan A(x) = x(40 − 2x), A′(x) = 40 − 4x = 0 ⇒ x = 10. Kenarlar 10 ve 20 m, en büyük alan 200 m². Tanım aralığı 0 < x < 20'dir; uçlarda alan sıfırdır, bulunan nokta gerçekten en büyüktür.",
        ],
      },
      {
        title: "Kutu, silindir ve uzaklık problemleri",
        paragraphs: [
          "12 × 12 cm kartonun köşelerinden kenarı x olan kareler kesilip kapaksız kutu yapılırsa V(x) = x(12 − 2x)². V′(x) = (12 − 2x)(12 − 6x) ⇒ x = 2 (x = 6 kutuyu yok eder). En büyük hacim 2·8² = 128 cm³.",
          "Hacmi sabit kapalı silindirde yüzey alanı S(r) = 2πr² + 2V/r yazılır; S′ = 0 noktası h = 2r verir. Bir eğrinin bir noktaya en yakın noktası için uzaklığın karesini en küçük yapmak yeterlidir; karekök artan olduğundan aynı noktayı verir ve türev daha kolaydır.",
        ],
      },
      {
        title: "Türev uygulaması sorusunu adım adım çöz",
        paragraphs: [
          "1) Tanım kümesini yaz. 2) f′'yi hesapla ve çarpanlarına ayır. 3) Kritik noktaları bul, katlılıklarını not et. 4) İşaret tablosunu kur; artan ve azalan aralıkları, işaret değişimlerinden ekstremumları oku.",
          "5) Mutlak ekstremumda uç noktaları adaylara ekle. 6) Optimizasyonda amaç fonksiyonunu tek değişkene indir ve değişkenin anlamlı aralığını belirle. 7) Sonucu soruya geri taşı: istenen apsis mi, değer mi, boyut mu, alan mı?",
        ],
      },
    ],
    examples: [
      {
        title: "İşaret tablosu ve yerel ekstremumlar",
        prompt: "f(x) = x³ − 3x² − 9x + 2 fonksiyonunun artan ve azalan olduğu aralıkları, yerel maksimum ve minimum değerlerini bul.",
        strategy: "Türevi çarpanlarına ayır, işaret tablosunu kur.",
        steps: [
          { label: "Türev", explanation: "f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1)." },
          { label: "İşaret", explanation: "(−∞, −1): +, (−1, 3): −, (3, ∞): +." },
          { label: "Ekstremum", explanation: "x = −1'de yerel maksimum f(−1) = 7; x = 3'te yerel minimum f(3) = −25.", figureTitle: "Birinci türev testi: işaret değişimi ekstremum verir" },
        ],
        answer: "Artan: (−∞, −1) ve (3, ∞); azalan: (−1, 3). Yerel maksimum 7, yerel minimum −25.",
        check: "f(0) = 2, 7 ile −25 arasında; azalan aralıkta kalır.",
        pitfall: "Apsisleri (−1 ve 3) ekstremum değeri diye yazmak.",
      },
      {
        title: "Kapalı aralıkta adaylar",
        prompt: "f(x) = x³ − 3x fonksiyonunun [−2, 3] aralığındaki mutlak maksimum ve mutlak minimum değerleri nedir?",
        strategy: "Kritik noktaları ve uç noktaları karşılaştır.",
        steps: [
          { label: "Kritik noktalar", explanation: "f′(x) = 3x² − 3 = 0 ⇒ x = ±1, ikisi de aralıkta.", figureTitle: "İşaret değişmezse ekstremum yoktur" },
          { label: "Değerler", explanation: "f(−2) = −2, f(−1) = 2, f(1) = −2, f(3) = 18." },
          { label: "Karşılaştır", explanation: "En büyük 18, en küçük −2." },
        ],
        answer: "Mutlak maksimum 18 (x = 3), mutlak minimum −2 (x = −2 ve x = 1).",
        check: "Yerel maksimum 2, mutlak maksimum değildir; sağ uç daha yüksektir.",
        pitfall: "Yalnız kritik noktalara bakıp uçtaki 18'i kaçırmak.",
      },
      {
        title: "Kapaksız kutu",
        prompt: "Kenarı 12 cm olan kare kartonun dört köşesinden eş kareler kesilip kenarlar kaldırılarak kapaksız bir kutu yapılıyor. Kutunun hacmi en çok kaç cm³ olur?",
        strategy: "Kesilen karenin kenarını x seç, hacmi tek değişkenle yaz.",
        steps: [
          { label: "Model", explanation: "V(x) = x(12 − 2x)², 0 < x < 6." },
          { label: "Türev", explanation: "V′(x) = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x)." },
          { label: "Kritik nokta", explanation: "x = 2 (x = 6 aralık dışında).", figureTitle: "Kutu, silindir ve uzaklık problemleri" },
          { label: "Değer", explanation: "V(2) = 2·64 = 128." },
        ],
        answer: "128 cm³ (x = 2 cm).",
        check: "V(1) = 100, V(3) = 108; ikisi de 128'den küçük.",
        pitfall: "Cevap olarak x = 2'yi yazmak; soru hacmi istiyor.",
      },
    ],
    recall: [
      { prompt: "f′ > 0 ve f′ < 0 neyi gösterir?", answer: "f′ > 0 aralığında f artan, f′ < 0 aralığında azalandır." },
      { prompt: "f′(a) = 0 ise x = a'da ekstremum var mıdır?", answer: "Kesin değil; türev a'da işaret değiştirmeli. x³ örneğinde değiştirmez." },
      { prompt: "Kapalı aralıkta mutlak ekstremumun adayları nelerdir?", answer: "Aralığın içindeki kritik noktalar ve iki uç nokta." },
      { prompt: "Optimizasyon sorusunun ilk adımı nedir?", answer: "Amaç niceliğini adlandırıp kısıtla tek değişkene indirmek." },
    ],
    positions: [4, 1, 3, 0, 2, 1, 4, 0, 2, 3, 0, 2, 3, 4, 1],
    items: [
      {
        prompt: "f(x) = x³ − 3x² − 9x + 1 fonksiyonunun azalan olduğu en geniş aralık hangisidir?",
        options: ["(−1, 3)", "(−3, 1)", "(−∞, −1)", "(3, ∞)", "(−1, ∞)"],
        optionReasons: [
          "Doğru: f′(x) = 3(x − 3)(x + 1) < 0 yalnız −1 < x < 3 iken.",
          "(−3, 1), türevin köklerini işaretleri ters alarak bulur.",
          "(−∞, −1), türevin pozitif olduğu, yani f'nin artan olduğu aralıktır.",
          "(3, ∞), f'nin artan olduğu öbür aralıktır.",
          "(−1, ∞), x = 3'ten sonra türevin yeniden pozitif olduğunu atlar.",
        ],
        hint: "Türevi çarpanlarına ayır ve negatif olduğu aralığı bul.",
        knowledge: ["f′ < 0 olan aralıkta f azalandır."],
        strategy: "İşaret tablosu kur.",
        steps: ["f′(x) = 3x² − 6x − 9 = 3(x − 3)(x + 1).", "Kökler −1 ve 3; aralarında türev negatif.", "Azalan aralık (−1, 3)."],
        commonError: "Köklerin işaretini ters almak.",
        check: "x = 0'da f′(0) = −9 < 0; 0 aralığın içinde.",
      },
      {
        prompt: "f(x) = x³ − 3x² − 9x + 1 fonksiyonunun yerel maksimum değeri kaçtır?",
        options: ["6", "−26", "1", "−1", "3"],
        optionReasons: [
          "Doğru: x = −1'de f′ + → − geçer; f(−1) = −1 − 3 + 9 + 1 = 6.",
          "−26, x = 3'teki yerel minimum değeridir.",
          "1, f(0) değeridir; x = 0 kritik nokta değildir.",
          "−1, yerel maksimum noktasının apsisidir, değeri değil.",
          "3, yerel minimum noktasının apsisidir.",
        ],
        hint: "Türevin + işaretinden − işaretine geçtiği noktayı bul, f değerini hesapla.",
        knowledge: ["Birinci türev testi: + → − yerel maksimum."],
        strategy: "Kritik noktaları bul, işaret değişimine bak, değeri hesapla.",
        steps: ["Kritik noktalar −1 ve 3.", "x = −1'de + → −: yerel maksimum.", "f(−1) = 6."],
        commonError: "Apsisi değer diye yazmak.",
        check: "f(−2) = −8 − 12 + 18 + 1 = −1 ve f(0) = 1; ikisi de 6'dan küçük.",
      },
      {
        prompt: "f(x) = x³ + ax² + 3x + 1 fonksiyonu bütün gerçek sayılarda artan olduğuna göre a'nın alabileceği kaç tam sayı değeri vardır?",
        options: ["7", "5", "6", "3", "4"],
        optionReasons: [
          "Doğru: f′(x) = 3x² + 2ax + 3 ≥ 0 ⇔ Δ = 4a² − 36 ≤ 0 ⇔ −3 ≤ a ≤ 3; yedi tam sayı.",
          "5, sınır değerleri (a = ±3) dışarıda bırakır; o değerlerde türev tek noktada sıfırdır ve f yine artandır.",
          "6, aralığın bir ucunu dahil edip öbürünü dışarıda bırakır.",
          "3, yalnız pozitif a değerlerini sayar.",
          "4, yalnız negatif olmayan değerleri (0, 1, 2, 3) sayar.",
        ],
        hint: "Her yerde artan için türev hiçbir yerde negatif olmamalı.",
        knowledge: ["ax² + bx + c ≥ 0 her x için ⇔ a > 0 ve Δ ≤ 0."],
        strategy: "Türevin diskriminantını sıfır ya da negatif yap.",
        steps: ["f′(x) = 3x² + 2ax + 3.", "Δ = 4a² − 36 ≤ 0 ⇒ a² ≤ 9.", "a ∈ {−3, …, 3}: 7 değer."],
        commonError: "Eşitlik durumunu dışarıda bırakmak.",
        check: "a = 3 için f′ = 3(x + 1)² ≥ 0; f artandır.",
      },
      {
        prompt: "f(x) = 2x³ − 9x² + 12x fonksiyonunun [0, 3] aralığındaki mutlak maksimum değeri kaçtır?",
        options: ["9", "5", "4", "0", "3"],
        optionReasons: [
          "Doğru: adaylar f(0) = 0, f(1) = 5, f(2) = 4, f(3) = 9; en büyüğü 9.",
          "5, x = 1'deki yerel maksimumdur; sağ uçtaki değer daha büyüktür.",
          "4, x = 2'deki yerel minimumdur.",
          "0, aralıktaki mutlak minimumdur.",
          "3, mutlak maksimumun apsisidir.",
        ],
        hint: "Kritik noktalarla birlikte uç noktaları da hesapla.",
        knowledge: ["Kapalı aralıkta mutlak ekstremum adayları: kritik noktalar ve uçlar."],
        strategy: "Bütün adaylarda f'yi hesapla, en büyüğü seç.",
        steps: ["f′(x) = 6(x − 1)(x − 2).", "f(0) = 0, f(1) = 5, f(2) = 4, f(3) = 54 − 81 + 36 = 9.", "Mutlak maksimum 9."],
        commonError: "Uç noktaları adaylara katmamak.",
        check: "f, (2, 3) aralığında artan; f(3) > f(2) olmalı ve öyle.",
      },
      {
        prompt: "f(x) = x⁴ − 4x³ fonksiyonunun kaç tane yerel ekstremum noktası vardır?",
        options: ["1", "2", "3", "0", "4"],
        optionReasons: [
          "Doğru: f′(x) = 4x²(x − 3); x = 0 çift katlı, işaret değişmez. Yalnız x = 3'te yerel minimum vardır.",
          "2, x = 0'ı da ekstremum sayar; orada türev iki yanda da negatiftir.",
          "3, x = 0'ı iki kez sayar.",
          "0, x = 3'teki − → + geçişini görmez.",
          "4, türevin derecesini ekstremum sayısı sanar.",
        ],
        hint: "Kritik noktalarda türevin işaret değiştirip değiştirmediğine bak.",
        knowledge: ["Çift katlı kökte türev işaret değiştirmez."],
        strategy: "Türevi çarpanlarına ayır, katlılıkları not et.",
        steps: ["f′(x) = 4x³ − 12x² = 4x²(x − 3).", "x < 3 iken (x ≠ 0) f′ < 0; x > 3 iken f′ > 0.", "Tek ekstremum x = 3 (yerel minimum)."],
        commonError: "f′(a) = 0 olan her noktayı ekstremum saymak.",
        check: "f(−1) = 5, f(0) = 0, f(1) = −3: x = 0 çevresinde f azalmaya devam eder.",
      },
      {
        prompt: "Türevi f′(x) = (x + 2)(x − 1)²(x − 4) olan f fonksiyonu için aşağıdakilerden hangisi doğrudur?",
        options: [
          "x = −2'de yerel maksimum, x = 4'te yerel minimum vardır.",
          "f'nin x = 1 noktasında bir yerel minimumu bulunmaktadır.",
          "x = −2'de yerel minimum, x = 4'te yerel maksimum vardır.",
          "f, (1, 4) aralığında artan, (4, ∞) aralığında azalandır.",
          "f'nin x = −2, x = 1 ve x = 4 noktalarının üçünde de yerel ekstremumu vardır.",
        ],
        optionReasons: [
          "Doğru: işaretler (−∞, −2): +, (−2, 1): −, (1, 4): −, (4, ∞): +. x = −2'de + → −, x = 4'te − → +.",
          "x = 1 çift katlı köktür; türev iki yanda da negatiftir, ekstremum yoktur.",
          "Maksimum ve minimum yer değiştirmiştir; x = −2'de türev + işaretinden − işaretine geçer.",
          "(1, 4) aralığında türev negatiftir; f orada azalandır.",
          "x = 1'de işaret değişmediği için yalnız iki ekstremum vardır.",
        ],
        hint: "Her kökün katlılığını yaz ve işaret tablosu kur.",
        knowledge: ["Tek katlı kökte işaret değişir, çift katlıda değişmez."],
        strategy: "Sağdan başla: büyük x'te bütün çarpanlar pozitif.",
        steps: ["x > 4: +. (1, 4): (x − 4) < 0 ⇒ −.", "(−2, 1): (x − 1)² > 0 olduğundan yine −. x < −2: +.", "−2'de + → − maksimum, 4'te − → + minimum."],
        commonError: "Çift katlı kökte de işaret değiştirmek.",
        check: "x = 0 için f′(0) = 2·1·(−4) = −8 < 0: (−2, 1) aralığı negatif.",
      },
      {
        prompt: "f(x) = x³ + ax² + bx fonksiyonu x = 1'de yerel ekstremuma sahiptir ve bu ekstremum değeri −2'dir. Buna göre f(2) kaçtır?",
        options: ["2", "−2", "0", "8", "−6"],
        optionReasons: [
          "Doğru: 3 + 2a + b = 0 ve 1 + a + b = −2 ⇒ a = 0, b = −3; f(2) = 8 − 6 = 2.",
          "−2, verilen ekstremum değeri f(1)'dir; f(2) istenmiştir.",
          "0, a·b çarpımını verir.",
          "8, yalnız x³ terimini hesaplar; bx terimi unutulmuştur.",
          "−6, yalnız bx terimini hesaplar.",
        ],
        hint: "İki bilgi iki denklem verir: f′(1) = 0 ve f(1) = −2.",
        knowledge: ["Türevlenebilir fonksiyonda iç noktadaki ekstremumda türev sıfırdır."],
        strategy: "Denklem sistemini çöz, sonra f(2)'yi hesapla.",
        steps: ["f′(1) = 3 + 2a + b = 0; f(1) = 1 + a + b = −2.", "Farkları: a + 2 = 3 − 3 ⇒ a = 0; b = −3.", "f(x) = x³ − 3x, f(2) = 2."],
        commonError: "Yalnız f′(1) = 0 denklemini kullanmak.",
        check: "f′(x) = 3(x − 1)(x + 1): x = 1'de − → +, gerçekten yerel minimum ve f(1) = −2.",
      },
      {
        prompt: "Bir kenarı düz bir duvar olan dikdörtgen biçimli bir bahçenin öbür üç kenarına toplam 40 m çit çekilecektir. Bahçenin alanı en çok kaç m² olabilir?",
        options: ["200", "100", "400", "20", "10"],
        optionReasons: [
          "Doğru: A(x) = x(40 − 2x), A′ = 40 − 4x = 0 ⇒ x = 10; alan 10·20 = 200.",
          "100, dört kenara çit çekilen kare bahçeyi (10 × 10) hesaplar; duvar kenarı çitsizdir.",
          "400, iki dik kenar yerine tek kenar sayar: A = x(40 − x).",
          "20, duvara paralel kenarın uzunluğudur.",
          "10, duvara dik kenarın uzunluğudur.",
        ],
        hint: "Duvara dik kenarlar x ise paralel kenar 40 − 2x olur.",
        knowledge: ["Optimizasyon: amaç fonksiyonunu tek değişkenle yaz, türevi sıfırla."],
        strategy: "Alanı x cinsinden yaz ve en büyük yap.",
        steps: ["A(x) = 40x − 2x², 0 < x < 20.", "A′(x) = 40 − 4x = 0 ⇒ x = 10.", "A(10) = 200 m²."],
        commonError: "Duvar kenarına da çit saymak.",
        check: "A(9) = 198, A(11) = 198: 200 en büyüktür.",
      },
      {
        prompt: "Kenarı 12 cm olan kare biçimli bir kartonun dört köşesinden eş kareler kesilip kenarlar kaldırılarak kapaksız bir kutu yapılıyor. Kutunun hacmi en çok kaç cm³ olur?",
        options: ["128", "108", "100", "2", "144"],
        optionReasons: [
          "Doğru: V(x) = x(12 − 2x)², V′ = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2; V(2) = 128.",
          "108, kesilen kenarı 3 alır: 3·6² = 108.",
          "100, kesilen kenarı 1 alır: 1·10² = 100.",
          "2, hacmi en büyük yapan kesilen karenin kenarıdır.",
          "144, kartonun alanını hacim sanar.",
        ],
        hint: "Kesilen karenin kenarı x ise taban kenarı 12 − 2x, yükseklik x olur.",
        knowledge: ["Çarpım türevi.", "Değişkenin anlamlı aralığı 0 < x < 6."],
        strategy: "Hacmi x cinsinden yaz, türevi çarpanlarına ayır.",
        steps: ["V(x) = x(12 − 2x)².", "V′(x) = (12 − 2x)(12 − 6x).", "x = 2 ⇒ V = 2·64 = 128 cm³."],
        commonError: "x değerini cevap sanmak.",
        check: "x = 2,5 için 2,5·49 = 122,5 < 128.",
      },
      {
        prompt: "x ve y pozitif gerçek sayılar ve x + y = 12'dir. x·y² çarpımının alabileceği en büyük değer kaçtır?",
        options: ["256", "216", "243", "200", "8"],
        optionReasons: [
          "Doğru: P(y) = (12 − y)y², P′ = 24y − 3y² = 0 ⇒ y = 8, x = 4; 4·64 = 256.",
          "216, x = y = 6 alır; bu, x·y çarpımı için uygun eşit bölmedir, x·y² için değil.",
          "243, y = 9, x = 3 dener; tam en büyük nokta değildir.",
          "200, y = 10, x = 2 dener.",
          "8, en büyük değeri veren y'nin kendisidir.",
        ],
        hint: "x'i 12 − y olarak yaz ve tek değişkenli fonksiyonu türevle.",
        knowledge: ["Optimizasyonda kısıtla değişken azaltılır."],
        strategy: "P(y) = (12 − y)y² fonksiyonunu (0, 12) aralığında en büyük yap.",
        steps: ["P(y) = 12y² − y³.", "P′(y) = 24y − 3y² = 3y(8 − y) ⇒ y = 8.", "x = 4, P = 4·64 = 256."],
        commonError: "Sayıları eşit bölmenin her çarpımda en iyi sonuç verdiğini sanmak.",
        check: "y = 7 için 5·49 = 245, y = 9 için 243; ikisi de 256'dan küçük.",
      },
      {
        prompt: "y = √x eğrisi üzerindeki noktalardan A(3, 0) noktasına en yakın olanın A'ya uzaklığı kaç birimdir?",
        options: ["√11/2", "√3", "5/2", "11/4", "3"],
        optionReasons: [
          "Doğru: d² = (x − 3)² + x, türevi 2(x − 3) + 1 = 0 ⇒ x = 5/2; d² = 1/4 + 5/2 = 11/4, d = √11/2.",
          "√3, eğrinin x = 3'teki noktasına uzaklıktır; en yakın nokta o değildir.",
          "5/2, en yakın noktanın apsisidir.",
          "11/4, uzaklığın karesidir; karekök alınmamıştır.",
          "3, A'nın orijine uzaklığıdır.",
        ],
        hint: "Uzaklık yerine uzaklığın karesini en küçük yap.",
        knowledge: ["Karekök artan olduğundan d ve d² aynı noktada en küçüktür."],
        strategy: "Eğri üzerindeki noktayı (x, √x) al, d²'yi x cinsinden yaz.",
        steps: ["d²(x) = (x − 3)² + x = x² − 5x + 9.", "Türev 2x − 5 = 0 ⇒ x = 5/2.", "d² = 25/4 − 25/2 + 9 = 11/4 ⇒ d = √11/2."],
        commonError: "Uzaklığın karesini cevap diye yazmak.",
        check: "x² − 5x + 9 parabolünün tepe değeri 9 − 25/4 = 11/4 ile aynı.",
      },
      {
        prompt: "Türevi f′(x) = (x − 1)(x − 4) olan bir f fonksiyonu için g(x) = f(x²) fonksiyonunun kaç tane yerel ekstremum noktası vardır?",
        options: ["5", "2", "3", "4", "1"],
        optionReasons: [
          "Doğru: g′(x) = 2x(x² − 1)(x² − 4); kökler 0, ±1, ±2 tek katlı, hepsinde işaret değişir.",
          "2, yalnız f′'nin köklerini (1 ve 4) sayar; bileşkenin türevi farklıdır.",
          "3, yalnız negatif olmayan kökleri (0, 1, 2) sayar.",
          "4, iç türevden gelen x = 0 kökünü unutur.",
          "1, yalnız x = 0'ı sayar.",
        ],
        hint: "Zincir kuralı: g′(x) = 2x·f′(x²).",
        knowledge: ["Bileşke türevi: (f∘h)′ = f′(h)·h′."],
        strategy: "g′'yi çarpanlara ayır ve tek katlı kökleri say.",
        steps: ["g′(x) = 2x·(x² − 1)(x² − 4).", "= 2x(x − 1)(x + 1)(x − 2)(x + 2).", "Beş tek katlı kök: beş ekstremum."],
        commonError: "İç fonksiyonun türevinden gelen kökü unutmak.",
        check: "g çift fonksiyondur; ekstremumlar 0'a göre simetrik: ±1, ±2 ve 0.",
      },
      {
        prompt: "f(x) = x² − 4x + k fonksiyonunun [0, 3] aralığındaki mutlak minimum değeri −1'dir. Bu fonksiyonun aynı aralıktaki mutlak maksimum değeri kaçtır?",
        options: ["3", "0", "−1", "4", "2"],
        optionReasons: [
          "Doğru: tepe x = 2 aralıkta, f(2) = k − 4 = −1 ⇒ k = 3; f(0) = 3, f(3) = 0; en büyük 3.",
          "0, sağ uçtaki f(3) değeridir; sol uç daha büyüktür.",
          "−1, mutlak minimumdur.",
          "4, mutlak maksimum ile mutlak minimum arasındaki farktır.",
          "2, minimumu sağ uçta (x = 3) sanıp k = 2 bulur; tepe noktası aralığın içindedir.",
        ],
        hint: "Minimum, aralıktaki kritik noktada mı uçta mı?",
        knowledge: ["Kapalı aralıkta adaylar kritik noktalar ve uçlardır."],
        strategy: "Önce k'yi bul, sonra adayları karşılaştır.",
        steps: ["f′(x) = 2x − 4 = 0 ⇒ x = 2 ∈ [0, 3].", "f(2) = 4 − 8 + k = −1 ⇒ k = 3.", "f(0) = 3, f(3) = 0: mutlak maksimum 3."],
        commonError: "Yalnız bir uç noktayı kontrol etmek.",
        check: "x = 0 tepe noktasına (x = 2) x = 3'ten daha uzaktır; parabol yukarı açık olduğundan değeri daha büyüktür.",
      },
      {
        prompt: "Hacmi 54π cm³ olan kapalı dik silindirlerden yüzey alanı en küçük olanın yüzey alanı kaç cm²'dir?",
        options: ["54π", "45π", "36π", "90π", "27π"],
        optionReasons: [
          "Doğru: S(r) = 2πr² + 108π/r, S′ = 4πr − 108π/r² = 0 ⇒ r = 3, h = 6; S = 18π + 36π = 54π.",
          "45π, doğru ölçülerle yalnız bir taban sayar: 9π + 36π.",
          "36π, yalnız yanal alandır.",
          "90π, r = 6, h = 3/2 silindirini alır; bu, en küçük alan değildir.",
          "27π, toplam alanın yarısıdır.",
        ],
        hint: "h'yi r cinsinden yaz: πr²h = 54π ⇒ h = 54/r².",
        knowledge: ["Sabit hacimli kapalı silindirde alan en küçükken h = 2r."],
        strategy: "Yüzey alanını r'ye bağlı yaz, türevi sıfırla.",
        steps: ["S(r) = 2πr² + 2πr·54/r² = 2πr² + 108π/r.", "S′ = 0 ⇒ r³ = 27 ⇒ r = 3, h = 6.", "S = 2π·9 + 2π·3·6 = 54π cm²."],
        commonError: "Kapalı silindirde tabanlardan birini unutmak.",
        check: "h = 2r koşulu sağlanır; r = 2 için S = 8π + 54π = 62π > 54π.",
      },
      {
        prompt: "Bütün gerçek sayılarda türevlenebilir bir f fonksiyonu ve bir a gerçek sayısı için\nI. f′(a) = 0 ise f, x = a'da yerel ekstremuma sahiptir.\nII. f, x = a'da yerel ekstremuma sahipse f′(a) = 0'dır.\nIII. f′, x = a'da işaret değiştiriyorsa f, x = a'da yerel ekstremuma sahiptir.\nifadelerinden hangileri her zaman doğrudur?",
        options: ["II ve III", "Yalnız II", "I ve II", "Yalnız III", "I, II ve III"],
        optionReasons: [
          "Doğru: II gerekli koşuldur, III birinci türev testidir; I için f(x) = x³, a = 0 karşı örnektir.",
          "Yalnız II, III'teki birinci türev testini reddeder.",
          "I ve II, f′(a) = 0 koşulunu yeterli sanır; x³ bunun yanlış olduğunu gösterir.",
          "Yalnız III, türevlenebilir fonksiyonda ekstremumda türevin sıfır olduğunu atlar.",
          "I, II ve III, I'deki karşı örneği gözden kaçırır.",
        ],
        hint: "f(x) = x³ fonksiyonunu x = 0'da dene.",
        knowledge: ["f′(a) = 0 gerekli ama yeterli değil.", "İşaret değişimi yerel ekstremum verir."],
        strategy: "Her öncül için kural ya da karşı örnek bul.",
        steps: ["I: x³, f′(0) = 0 ama ekstremum yok; yanlış.", "II: türevlenebilir fonksiyonun iç ekstremumunda türev sıfırdır; doğru.", "III: + → − ya da − → + geçiş ekstremum verir; doğru."],
        commonError: "Türevin sıfır olmasını ekstremum için yeterli sanmak.",
        check: "x³ − 3x: f′(1) = 0 ve işaret değişir, ekstremum vardır; x³ ile fark işaret değişimidir.",
      },
    ],
    source:
      "Resmî konu listesi AYT-MAT-31 (artma/azalma, ekstremum ve grafik) ve AYT-MAT-32 (maksimum-minimum problemleri) ile MEB ortaöğretim matematik dersi türev uygulamaları kazanımlarından kavramlar. Anlatım, örnekler ve sorular özgündür; resmî ÖSYM sorusu değildir.",
    sheet: {
      sections: [
        { title: "Artma ve azalma", figureTitle: "Türevin işareti grafiğin yönünü söyler", text: ["f′ > 0 aralığında artan, f′ < 0 aralığında azalan. Tek noktada f′ = 0 artanlığı bozmaz (x³). Her yerde artan: f′ ≥ 0, ikinci derece f′ için Δ ≤ 0."] },
        { title: "Yerel ekstremum", figureTitle: "Birinci türev testi: işaret değişimi ekstremum verir", text: ["Kritik nokta: f′ = 0 ya da tanımsız. + → − yerel maksimum, − → + yerel minimum. Çift katlı kökte işaret değişmez, ekstremum yok. Ekstremum verilince f′(a) = 0 ve f(a) = b."] },
        { title: "Mutlak ekstremum", figureTitle: "Kapalı aralıkta mutlak ekstremum: adayları karşılaştır", text: ["[a, b] üzerinde adaylar: içteki kritik noktalar ve uçlar. Hepsinde f'yi hesapla, en büyüğü ve en küçüğü seç."] },
        { title: "Optimizasyon", figureTitle: "Optimizasyon: değişkeni seç, kısıtı kullan", text: ["Amaç niceliğini adlandır, kısıtla tek değişkene indir, anlamlı aralığı yaz, türevi sıfırla, uçlarla karşılaştır. Uzaklıkta d² kullan. Sabit hacimli kapalı silindirde h = 2r."] },
      ],
      cautions: ["f′(a) = 0 ekstremum için yeterli değildir; işaret değişimine bak.", "Kapalı aralıkta uç noktaları unutma.", "Soru apsis mi, değer mi istiyor? Cevabı soruya geri taşı."],
    },
  },
];

export const forge5cIds = packsF5c.map((p) => p.id);
export const forge5cGuides: LessonGuide[] = packsF5c.map(
  ({ id, minutes, objectives, sections, examples, recall, source }) => ({ id, minutes, objectives, sections, examples, recall, source }),
);
export const forge5cLessons: Lesson[] = packsF5c.map((p) => ({
  id: p.id,
  subjectId: p.subjectId,
  title: txt(p.title),
  minutes: p.minutes,
  objectives: p.objectives.map(txt),
  source: txt(p.source),
  tags: [p.tag, "Özgün öğretim soruları"],
  body: p.sections.map((s) => ({ title: txt(s.title), text: txt(s.paragraphs.join("\n\n")) })),
  questions: p.items.map((item, index): Question => {
    const answer = p.positions[index];
    const rotate = <T,>(values: readonly T[]) => values.map((_, n) => values[(n - answer + 5) % 5]);
    const guidance: QuestionGuidance = {
      knowledge: item.knowledge,
      strategy: item.strategy,
      steps: item.steps,
      optionReasons: rotate(item.optionReasons),
      commonError: item.commonError,
      check: item.check,
    };
    return {
      id: `f5c-${p.id}-${index + 1}`,
      prompt: txt(item.prompt),
      options: rotate(item.options).map(txt),
      answer,
      hint: txt(item.hint),
      explanation: txt(item.steps.join(" ") + " Denetim: " + item.check),
      skill: p.id,
      guidance,
    };
  }),
}));
export const forge5cSheets: CheatSheet[] = packsF5c.map((p) => ({
  topicId: `topic-${p.id}`,
  lessonId: p.id,
  subjectId: p.subjectId,
  title: p.title,
  sections: p.sheet.sections,
  cautions: p.sheet.cautions,
  examples: p.examples.map((e) => ({ title: e.title, prompt: e.prompt, steps: e.steps.map((s) => s.explanation), stepFigures: e.steps.map((s) => s.figureTitle), answer: e.answer })),
  recall: p.recall,
  source: p.source,
}));
export const supplementalTopicsF5c = packsF5c.map((p) => ({ id: `topic-${p.id}`, subjectId: p.subjectId, title: p.title }));
export const forge5cTopicMap: Record<string, string> = Object.fromEntries(packsF5c.map((p) => [p.id, `topic-${p.id}`]));
