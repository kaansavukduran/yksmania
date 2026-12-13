# TYT-TUR-09 · Ses bilgisi

[Ses bilgisi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ses-bilgisi) → Araçlar ve içindekiler → Ek gelince hangi ünsüz değişiyor? [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-250) iki çözümlü örnek ve on biçimin karşılaştırmasını içerir. Konu adresleri önceden mevcuttu. Yeni bölümün yayını her adreste ayrıca doğrulanır.

## Dayanak

- [TTKB 2026 YKS, fiziksel s. 12](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=12). 13 Aralık 2026 tarihinde sayfa metni ile görüntüsü karşılaştırıldı. 581 sayfalık dosyanın SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. A.4.15 metinden hareketle dil bilgisi çalışması yapılmasını içerir. Belge bu örnekleri veya 2027 kapsamını belirlemez.
- [TDK, Ünsüzlerin Nitelikleri](https://tdk.gov.tr/icerik/yazim-kurallari/unsuzlerin-nitelikleri/). Kitap, kanat, anıt ve süt örnekleri tek tek kontrol edildi. Yumuşama yalnızca son ünsüzden veya hece sayısından çıkarılamaz.
- [TDK, Ünsüz Uyumu](https://tdk.gov.tr/icerik/yazim-kurallari/unsuz-uyumu/). Yol örneği ve sert ünsüzden sonra ekin sert ünsüzle başlaması denetlendi. Dört sert sonlu sözcüğün bulunma ekli biçimleri bu kuraldan türetildi. İki TDK sayfasına da 13 Aralık 2026'da erişildi.
- [Anlatım ve önceki örnekler](../../src/learning/guides/turkishLanguage.ts#L92) korunur. Ekler her örnekte belirtme ya da bulunma göreviyle kullanılır. Mekanizma yazıdaki değişimi izler, ses kaydı veya akustik ölçüm yapmaz.

## Sınama

Önce sözcüğü ve eki seç. Hangi ünsüzün değişeceğini tahmin edip **Eki tak** düğmesine bas. Çizim, okunan biçim, değişen harfin alt çizgisi ve gerekçe aynı çözümlemeden gelir. **Eki ayır** tahmini ve sonucu siler. Sözcük ya da ek değişirse yeni biçim için tekrar tahmin gerekir.

| Sözcük | Belirtme | Bulunma | Dikkat edilecek nokta |
|---|---|---|---|
| kitap | kitabı | kitapta | İlkinde p değişir, ikincisinde ekin başı |
| kanat | kanadı | kanatta | Yan yana duran iki t'den yalnız ikincisi ektedir |
| anıt | anıtı | anıtta | Kanatla aynı son ünsüz, iki hece ve aynı -ı eki. Buna rağmen yumuşama yok |
| süt | sütü | sütte | Belirtme ekindeki ü, ekin kendi ünlüsüdür |
| yol | yolu | yolda | İki biçimde de ünsüz değişmez |

Artı işareti parçaları karşılaştırmak içindir. Bulunma ekinin karşılaştırma biçimi -da veya -de, sözcüğe bağlanan biçimi -da, -de, -ta veya -te olabilir. [Birim denetimi](../../tests/suffix-press.test.ts) · [Çevrimdışı öğrenci akışı](../../tests/e2e/suffix-press.spec.ts)
