# TYT-MAT-29 · Veri analizi

[Veri Analizi](#/lesson?id=veri-analizi) ve [Kopya Kağıdı](#/cheatsheets?topic=detail-225) içinde **Bir gözlem ortadan geçerse ne olur?** bölümünü aç.

- [TTKB 2026 YKS](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=132) fiziksel ve basılı 132. sayfadaki metin ve görüntü kontrol edildi. 9.5.1.1(b) kapsamında ortalama, ortanca, en küçük ve büyük gözlem ve açıklık ele alındı. Veriler özgün, ölçüm birimi dakika.
- Eski 1, 3, 3, x çizimi x’i 5 ile 13 arasında tutar. Yeni deneyde beşinci gözlem sabit dört gözlemin tamamının önüne, arasına ve arkasına geçebilir. Önceki gözlem girişi ve histogram araçları korunur. Hesap için dersin mevcut `describeData` işlevi kullanılır.
- İlk dört süre 4, 8, 12, 16. Son süre x olunca ortalama 8 + x/5, ortanca x’in [8, 12] aralığına sıkıştırılmış değeri, açıklık max(16, x) − min(4, x) olur. Eşit kayıtlar ayrı sayılır. Son gün eşinin hemen ardından gösterilir. Sürenin uçta olması tek başına istatistiksel aykırılık testi sayılmaz.
- Çerçeve son günü, alt çizgi üçüncü sırayı gösterir. Halka ile baklava aynı noktayı paylaşabilsin diye halkanın içi boş. Kağıt 30 ve 10 dakikayı karşılaştırır. Yeni deneme farklı bir dizide sıralamayı yeniden kurdurur.
- `tests/median-track.test.ts` 31 konumda istatistikleri, işaretleri ve sıra ilişkisini, sınırları ve çözümlü görünümü denetler. `tests/e2e/median-track.spec.ts` dar ekranda çevrimdışı ders, klavye, kağıt, erişilebilirlik ve XP denetimidir. Yayın kabulü ayrıca izlenir.
