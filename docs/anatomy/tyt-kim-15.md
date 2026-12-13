# TYT-KIM-15 · Önce elek mi, mıknatıs mı?

[Karışımları ayırma](https://kaansavukduran.github.io/yksmania/#/lesson?id=koligatif-ayirma) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-186)

## Kaynak ve sınır

[TTKB 2026 YKS](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=191) fiziksel ve basılı s. 191, 10.2.2.1 (a) ile MEBİ TYT Kimya Konu Özetleri fiziksel s. 79, basılı s. 77 metin ve görselleri incelendi. “Ayırma ve Saflaştırma Teknikleri” sayfasında mıknatısın demiri çekmesi ve elemenin boyut farkına dayanması anlatılıyor. Bilye türleri ve ölçüleri özgün örneklerdir. Bu çalışma iki fiziksel ayırma ilkesini işler. Diğer yöntemlerin ve deney kazanımının tamamlanma durumunu değiştirmez.

## Öğrencinin kararı

İdeal kuru kürelerden oluşan modelde her türden iki tane var. Mıknatısa yalnız demir çekilir. Tel aralığı ve bilye çapları her milimetrede üç çizim birimiyle gösterilir. 1 mm açıklık hepsini tutar, 10 mm açıklık hepsini geçirir. 5 mm elekte 8 mm cam kalır. Geçen eş çaplı 3 mm demir ve ahşabı ikinci bir elek ayıramaz. Mıknatıs demiri çekince üç ayrı grup elde edilir. Mıknatısla başlanırsa 5 mm elek kalan ahşap ve camı ayırır. Bu iki sıranın eşdeğerliği verilen özelliklere bağlıdır.

Kopya Kağıdı iki aşamayı sabit kesitlerle yan yana veya dar ekranda alt alta gösterir. Aktarım örneğinde 4 mm demir ve plastik, 9 mm cam ve 6 mm elek kullanılır. Keşif puan veya ustalık yazmaz. Süreye bağlı hareket yoktur.

- `tests/grain-sort.test.ts` iki geçerli sırayı, tekrarı, sonuçsuz araçları, tüm grupların korunmasını ve kağıttaki iki kesiti denetler.
- `tests/e2e/grain-sort.spec.ts` 320 px ve azaltılmış harekette çevrimdışı dersi, elek açıklığını, klavye kontrolünü, araç değişimini, kayıt durumunu ve kağıdın yeniden açılışını sınar.
