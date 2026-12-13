# TYT-MAT-24 · Fonksiyon kavramı ve gösterimi

**Bir girdi hangi noktayı belirler?** aynı girdi için kuralı, eşleme tablosunu ve grafiği birlikte günceller. Kaydırıcı beş örnek girdiye gider. Çizim gerçek sayılarda tanımlı fonksiyonların −2 ile 2 arasındaki kesitini gösterir. Parabol için ikinci dereceden Bézier eğrisinin kontrol yüksekliği uç değerlerle merkezden hesaplanır.

| Ders | Kağıt | Bağ |
| --- | --- | --- |
| [Grafik Problemleri](#/lesson?id=grafik-problemleri) | [220](#/cheatsheets?topic=detail-220) | 2x + 1 ile x koordinatından y değerine geçilir. Yağmur suyu sütunları ayrı bir örnektir. |
| [Çarpanlara Ayırma](#/lesson?id=carpanlara-ayirma) | [221](#/cheatsheets?topic=detail-221) | x² − 1 kuralı seçilidir. (x − 1)(x + 1) çarpımında −1 ile 1 ayrı çarpanları sıfırlar. İki kök grafikte ayrı kesişim verir. |
| [Fonksiyonlar](#/lesson?id=ayt-fonksiyonlar) | [463](#/cheatsheets?topic=detail-463) | Aynı girdiyle iki farklı kural karşılaştırılır. İki girdinin aynı çıktıya gitmesi ile bir girdinin iki farklı çıktıya gitmesi ayırt edilir. |

[Çalışma konuları eşlemesi](calisma-konulari.csv) TYT-MAT-24 için ilk iki satıra işaret eder. Doğrudan fonksiyon öğretimi uygulamada üçüncü derstedir. Bu üç bağlantı bir sahnedir. [Yerleşim denetimindeki](../TTKB2026_TYT_MATEMATIK.md) sınav ayrımı belirsizliği korunur. AYT-MAT-02’nin tanım aralığını değiştirme görevi bu sahneyle kapanmaz.

[MEB TTKB 2026 YKS](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=134) fiziksel ve basılı 134–135. sayfaların metni ile görseli karşılaştırıldı. 10.2.1.1 ve 10.2.1.2 doğrusal fonksiyon, tablo ve grafik ilişkisini, 10.2.1.3 (b, c) düşey doğru ve kök yorumunu destekler. Çarpanlar bağlantısı için 10.3.1.1 polinom ve sıfır kavramıyla ilişkilidir. Sayısal örnekler özgündür.

`tests/input-rule.test.ts` işaret koordinatlarını, iki grafiği ara girdilerle, kökleri ve çözümlü tabloları sınar. `tests/e2e/input-rule.spec.ts` çevrimdışı klavye, dar ekran, eşleme alıştırması, üç kağıt, erişilebilirlik ve öğrenme kaydı denetimidir. Canlı sonuçlar sürüm kaydında ayrıca izlenir.
