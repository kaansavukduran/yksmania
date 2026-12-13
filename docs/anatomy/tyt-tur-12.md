# TYT-TUR-12 · Zamir ve zarf

Dersin **Araçlar ve içindekiler** bölümünden **“Ne” sözcüğü hangi bilgiyi istiyor?** başlığına git. İki derste aynı dört konuşma kullanılır. Bu ortak etkinlik bir ana başlığa aittir.

| Konu | Ders | Kopya Kağıdı |
|---|---|---|
| Zamirler | [zamirler](https://kaansavukduran.github.io/yksmania/#/lesson?id=zamirler) | [detail-254](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-254) |
| Zarflar | [zarflar](https://kaansavukduran.github.io/yksmania/#/lesson?id=zarflar) | [detail-255](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-255) |

Bunlar mevcut konu adresleridir. Yeni bölümün her iki sunucuda da açıldığını sürüm yayımlandığında ayrıca denetle.

## Kaynak denetimi

- TTKB 2026 YKS dosyasının [8. sayfası](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=8) ve [12. sayfası](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=12) metin ve görüntü olarak incelendi. A.2.16 ve A.4.15 metinden hareketle dil bilgisi çalışmasını kapsar. 581 sayfalık dosyanın SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Bu genel kazanımlardan 2027 sınav kapsamı çıkarılamaz.
- [TDK Güncel Türkçe Sözlük, ne](https://sozluk.gov.tr/gts?ara=ne) maddesinde 49318 numaralı kaydın 1. anlamı zamir, 6. anlamı neden soran zarftır. Aynı kayıtta sıfat ve başka zarf kullanımları da yer alır. Etkinlik iki görevle sınırlıdır. Kaynak denetimi 13 Aralık 2026 tarihinde yapıldı.
- Öğrenci [soru zamirleri](../../src/learning/forge093Turkish.ts#L483) ile [soru zarfları](../../src/learning/forge011Turkish.ts#L67) anlatımındaki yanıtı yerine koyma yöntemini uygular. Konuşmalar ve çizimler özgündür. Resmî sınav sorusu aktarılmaz.

## Öğrenciyle deneme

Solda soru durumu, sağda seçilen yanıtın resmi bulunur. Yanıtı değiştirince resim, türü değiştirince iki konuşma arasındaki bağın konumu değişir. **Bağı kontrol et** iki seçimi birlikte sınar. Önce yanıtın anlamı, sonra sözcüğün türü incelenir. İşaretin yanında yazılı gerekçe verilir. Hatayı bulup yeni seçim yapınca önceki denetim sonucu kalkar.

| Yer | Soru | Beklenen yanıt | Kanıt |
|---|---|---|---|
| Kamp | Ne koydun? | Bir pusula koydum. | Adın yerini tutar, nesnedir. |
| Kamp | Ne titriyorsun? | Üşüdüğüm için titriyorum. | Arkadaşı titremenin nedenini sorar. |
| Tiyatro | Ne gülüyorsun? | Palyaço takla attığı için gülüyorum. | Arkadaşı gülmenin nedenini sorar. |
| Tiyatro | Ne kırıldı? | Bir fincan kırıldı. | Adın yerini tutar, öznedir. |

Kopya Kağıtları dört çizimi de çözülmüş hâlde gösterir. [Birim denetimi](../../tests/question-role.test.ts) · [Eski metinleri ve örnekleri koruma](../../tests/turkish-sheet-figures630.test.ts) · [Çevrimdışı ders, kağıt ve kayıt denetimi](../../tests/e2e/question-role.spec.ts)
