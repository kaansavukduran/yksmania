# Soru görsellerinin kaynak denetimi

## Dik üçgen ve mol

0.341.0 adayı, TYT Geometri’deki Dik Üçgen alıştırmasının 10 kartını ve TYT Kimya’daki Mol Kavramı dersinin 36 g su kartını kapsar. Soru kimlikleri, metinleri, şık dizilimi ve cevap anahtarları korunur. İlk dik üçgen kartındaki dik kenar oranı korunur. Büyük yazıda 7 cm etiketi ile sol kenar ve C ile 24 cm arasındaki boşluk artırıldı. [Dik Üçgen dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-dik-ucgen-031) · [Mol Kavramı dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=mol)

Geometri kartlarında işlevi olan dik açı, hipotenüs, dikme, yükseklik izdüşümleri ve orta nokta işaretleri bulunur. Kenar üçlülerini karşılaştıran kartta her seçenek kendi uzunluklarını taşır. Beş şık, sonucu görünüşünden ele vermeyen aynı ölçeksiz üçgeni kullanır. Mol sorusunda verilen kütleler erişilebilir bir tabloda yer alır. İpucu (n=m/M) bağıntısını gösterir. Sonuç ilgili işlem adımında açılır. [Önceki kaynak çalışması ve görsel önerisi](https://github.com/kaansavukduran/yksmania/pull/3)

Doğrulama, görselleri gerçek soru, şık ve yardım revizyonlarıyla karşılaştırır. Özgün kartlar ÖSYM sorusu olarak etiketlenmez. Çözülen 10 geometri sorusunun sonuç kaydına görünür figür revizyonu yazılır. Eski bir soru veya açıklama revizyonu güncel görseli devralmaz. [İçerik kapısı](../tests/content-quality-052.test.ts) · [Gerçek öğrenci akışı](../tests/e2e/existing-question-figures341.spec.ts)

MEBİ TYT Matematik’te fiziksel 130 (basılı 128) kenarortayı, 134 (basılı 132) Pisagor ve özel açıları, 135 (basılı 133) Öklid bağıntılarını şemayla verir. MEBİ TYT Kimya’da fiziksel 63 (basılı 61) mol ve molar kütleyi, 65 (basılı 63) kütle, madde miktarı ve (n=m/M) ilişkisini tablo ve formülle verir. Kaynaktaki görsel işlevler bu özgün alıştırmalarda verilen sayılara göre uyarlanır. [Matematik s.130](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/d648463f-11d3-42ce-a80c-acac3207f6c5/pdf.pdf#page=130) · [Matematik s.134–135](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/d648463f-11d3-42ce-a80c-acac3207f6c5/pdf.pdf#page=134) · [Kimya s.63–65](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/e731758a-66ff-4442-87e0-d484df9ea508/pdf.pdf#page=63)

1 Aralık 2026 tarihli aday sayımı, normal ders alıştırmalarında en az bir kayıtlı görsel rolü bulunan kartları ölçer. TYT Geometri’de 11/231, TYT Kimya’da 1/535, TYT Coğrafya’da 1/400. Bu ölçüm, hangi kartların kaynaktaki bir görseli gerektirdiğini tek başına belirlemez. Deneme ve resmî arşiv sayıları bu paydalara girmez.

## Derslere göre kayıtlı görseller

Ölçüm tarihi 1 Aralık 2026. Payda, uygulamanın 6.669 normal ders alıştırmasıdır. Bir kart birden çok rol taşıyabilir. Bir görselin kaynaktaki eşleşmesi, kayıtlı rol sayısından ayrı incelenir.

| Ders | Kart | En az bir görsel | Soru | Şık | İpucu | Çözüm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| TYT Matematik | 912 | 6 | 6 | 0 | 6 | 6 |
| TYT Geometri | 231 | 11 | 11 | 1 | 11 | 11 |
| TYT Fizik | 319 | 24 | 23 | 1 | 22 | 22 |
| TYT Kimya | 535 | 1 | 1 | 0 | 1 | 1 |
| TYT Biyoloji | 515 | 0 | 0 | 0 | 0 | 0 |
| TYT Türkçe | 380 | 0 | 0 | 0 | 0 | 0 |
| TYT Tarih | 390 | 0 | 0 | 0 | 0 | 0 |
| TYT Coğrafya | 400 | 1 | 1 | 0 | 1 | 1 |
| TYT Felsefe | 190 | 0 | 0 | 0 | 0 | 0 |
| TYT Din Kültürü | 371 | 0 | 0 | 0 | 0 | 0 |
| AYT Matematik | 253 | 0 | 0 | 0 | 0 | 0 |
| AYT Geometri | 45 | 6 | 6 | 0 | 6 | 6 |
| AYT Fizik | 541 | 0 | 0 | 0 | 0 | 0 |
| AYT Kimya | 680 | 0 | 0 | 0 | 0 | 0 |
| AYT Biyoloji | 907 | 0 | 0 | 0 | 0 | 0 |
| **Toplam** | **6.669** | **49** | **48** | **2** | **47** | **47** |

Sayımlar, kaynak görseli şartı kodda kayıtlı olan 26 kartın tüm rollerini de denetler. Diğer kartların kaynak karşılaştırmaları açık. [Ölçüm kodu](../tests/content-quality-052.test.ts) · [Konu envanteri](KONU_KAPSAMI.md)
