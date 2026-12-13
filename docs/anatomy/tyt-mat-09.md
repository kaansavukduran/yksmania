# TYT-MAT-09 · Mutlak değer

**Öğrenci görevi** `#/lesson?id=mutlak-deger` içinde **Cetvelin sıfırını kaydır, uzaklığı ölç** bölümünü aç. Sabit A ve B işaretlerinin altında cetveli yön tuşlarıyla ya da birer birimlik düğmelerle kaydır. Önce doğrudan mesafeyi, sonra sıfıra uğrayan yolun uzunluğunu oku. Sıfırı A’nın üzerine ve B’nin sağına getir. Aradaki fark nereden geliyor?

| Cetvelin başlangıca göre hareketi | A | B | Doğrudan uzaklık | Sıfıra uğrayan yol |
| --- | ---: | ---: | ---: | ---: |
| Başlangıç | −2 | 4 | 6 | 6 |
| 2 birim sola | 0 | 6 | 6 | 6 |
| 6 birim sağa | −8 | −2 | 6 | 10 |

**Gerekçe** Başlangıç konumuna göre cetvel s birim sağa kayınca her iki koordinattan da s çıkar. Fark aynı kalır. Sıfır kapalı AB aralığının dışındaysa en yakın işarete kadar olan kısım iki kez geçilir. [Çizimde](../../src/learning/SlidingRuler.tsx) sabit işaretler hareket etmez. Altlarındaki iki çizgi her birinden sıfıra olan uzaklığı gösterir.

**Mevcut dersle bağı** [Temel ders](../../src/learning/forge093Math.ts#L64) işaretli farkı ve uzaklığı ayırır. [Merkez denetimi](../../src/learning/Forge093MathLab.tsx#L103) bir noktayı çözüm aralığına göre sınar. [038](../../src/learning/AbsoluteValueSource038Lab.tsx#L111) iki noktaya uzaklık toplamını inceler. [Bu çalışma](../../src/learning/movingZero.ts) aynı [abs038Distances hesabını](../../src/learning/absoluteValueSource038Model.ts#L76) kullanarak koordinat başlangıcını değiştirir. Özgün alıştırmada yeni bir işaret çifti vardır. Seçim değiştirilince geri bildirim temizlenir. XP yazılmaz.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-205` başlangıçtaki ve 6 birim sağa kaydırılmış cetveli çözümleriyle karşılaştırır.

**Kaynak ve sınır** [TTKB 2026 YKS Matematik, fiziksel s. 127, 9.3.3.3 a](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127) mutlak değeri ve özelliklerini kapsar. PDF 13 Aralık 2026'da kontrol edildi. 581 sayfa, SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Model bu kazanımın uzaklık yorumuna odaklanır. 2027 sınav kapsamı hakkında çıkarım yapılmadı.

[Model testi](../../tests/moving-zero.test.ts) 12 konumu, uçları ve aktarım sorusunu denetler. [Tarayıcı testi](../../tests/e2e/moving-zero.spec.ts) sabit işaretleri, cetvelin kaymasını, klavye akışını, cevap değişimini, dar ekranı ve çevrimdışı Kopya Kağıdı yolunu sınar.
