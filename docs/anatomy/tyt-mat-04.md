# TYT-MAT-04 · Karo duvarında bölen arama

[Asal sayılar](https://kaansavukduran.github.io/yksmania/#/lesson?id=asal-sayilar) · [Kopya Kağıdı 197](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-197)
[Bölme ve bölünebilme](https://kaansavukduran.github.io/yksmania/#/lesson?id=bolme-bolunebilme) · [Kopya Kağıdı 200](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-200)

[TTKB 2026 YKS, fiziksel s. 127](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127) 9.3.2.1 bölünebilme kurallarını içerir. [Fiziksel s. 150](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=150) 11. sınıf temel düzey TD.11.1.2.1 ve TD.11.1.2.2 bölünebilme, pozitif bölen sayısı, asallık ve asal çarpanları kapsar. İki sayfa metin ve görüntü olarak incelendi. Karo örnekleri özgün öğretim çalışmasıdır.

## Öğrenci hangi kararı veriyor?

[Mevcut çizim](../../src/learning/sectionFigures/mathFigures064Sheets.ts) 1–30 için bütün doğru dikdörtgenleri gösterir. [032 eleği](../../src/learning/PrimeSource032Lab.tsx) 1–50 arasındaki sayıları eler, doğru çiftleri seçtirir ve 25’e kadar kareleri çizer. [Bölme laboratuvarı](../../src/learning/Forge026MathLab.tsx) bölüm ve kalanı inceler. Üçü de korunur.

İki dersteki ortak sahnede öğrenci kısa kenarı kendisi seçer. [Bölme](../../src/learning/forge026Math.ts) sonucu tam sütunları ve çizgili fazla karoları, [032 modeli](../../src/learning/primeSource032Model.ts) bulunan çiftleri ve son bölen listesini belirler. Ölçü işaretleri yalnız dolu dikdörtgeni çevreler. Kesik çerçeveler sonraki sütundaki boş yerlerdir. Tek sıra her zaman mümkündür. İkinci bir çift bileşikliği hemen kanıtlar. Asallık kararı için kısa kenarlar karekök sınırı dahil denenir.

| Girdi | Öğrencinin gözlemi |
|---|---|
| 1 ve 2 | Tek düzen iki durumda da var. 1 × 1 yalnız bir farklı bölen verir. |
| 13 karo, 2 ve 3 sıra | İki denemede de tek karo artar. Son sütunda önce bir, sonra iki boş yer kalır. |
| 16 karo, 3 ve 4 sıra | İki kağıtta da kalanı olan dizilimle kare yan yana incelenir. Dört bir kez sayılır. |
| 25 karo, 2, 4 ve 5 sıra | Yeni denemede 5 × 5 karesi bileşikliği kanıtlar. |
| 50 karo, 7 sıra | 49 kare dolu dikdörtgende, bir karo dışarıda ve son sütunda altı boş yer vardır. |

[Model denetimi](../../tests/factor-tiles.test.ts) her tam sayıyı 1–50 arasında bütün olası kısa kenarlarda karşılaştırır. [Çevrimdışı denetim](../../tests/e2e/factor-tiles.spec.ts) iki ders ve iki kağıtta klavye, dar ekran, azaltılmış hareket, çizim, ilerleme ve XP kontrolünü içerir. Denemeler yalnız sahne açıkken tutulur.

Bu eşleme tek sahneyi iki kez saymaz. Negatif bölünenler, rakamlarla bölünebilme kuralları ve asal çarpanlara ayırmanın tamamı bu sahnenin kapsamı dışında kalır. Özel kaynak defterinin tamlık durumunu değiştirmez.
