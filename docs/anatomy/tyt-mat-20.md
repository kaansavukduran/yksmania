# TYT-MAT-20 · Tablo ve grafik problemleri

[Ders](#/lesson?id=grafik-problemleri) · [Kopya Kağıdı](#/cheatsheets?topic=detail-220) · **Yağmur suyunu tablodan grafiğe taşı**

- MEB TTKB [2026 YKS kapsamı, fiziksel ve basılı s. 132](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=132) metni ve sayfa görüntüsü denetlendi. 9.5.2.2 kapsamında bir veri grubunu uygun grafikle temsil edip yorumlama, teknolojiyle çizim ve su tasarrufu bağlamı ele alındı. 9.5.2.2(b) uyarınca sütun grafiği kullanıldı. Veriler özgündür.
- Eski eğim ve kesişim deneyleri korundu. Yeni deneyde yatayda her aralık 2 gün, düşeyde her küçük aralık 5 L. Günlük kullanım ölçüleri 2, 4, 6 ve 8. günlerde sırasıyla 20, 35, 25 ve 10 L. Ölçülmeyen günler için çıkarım yapılamaz.
- Tablodan grafiğe giderken seçili sütunun tepe noktası kaydırıcıyla ayarlanır. Tersi yönde sütun sabittir, tahmin tablo hücresine işlenir. Doğrulama aralık sayısını sınar. Veri değişince önceki geri bildirim temizlenir. Çözümlü kağıt 4. ve 6. günleri karşılaştırır. Ayrı alıştırmada iki kaydın ortalamasını eksik günün ölçümü sanma hatası ele alınır.
- `tests/rain-chart.test.ts` iki yönde 4 gün ve 9 konum için 72 ayarı, çizimi, tabloyu ve sınırları karşılaştırır. `tests/e2e/rain-chart.spec.ts` çevrimdışı yeniden açılış, dar ekranda klavye, erişilebilirlik, XP ve öğrenme kayıtlarını sınar. Tarayıcı ve yayın kanıtı ayrıca sürümde izlenir.
