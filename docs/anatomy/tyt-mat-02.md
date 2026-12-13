# TYT-MAT-02 · Ardışık bloklar

| Ders | Kopya Kağıdı | Öğrenci neyi deniyor? |
| --- | --- | --- |
| `tek-cift-isaret` | `detail-195` | −3, −2, −1 toplamına 0 ve 1 ekleyerek işareti ve tekliği ayrı izler. |
| `ardisik-sayilar` | `detail-196` | −3, −1, 1, 3 dizisine 5 ekler. İlk terimi −2 yapınca aynı adımla neden hep çift sonuç aldığını açıklar. |

Derslerdeki çarpım ve tersten eşleme örnekleri korunur. Yeni bölümler, ikililerden artan işaretli birimleri gösterir. İlk terim −6 ile 3 arasında seçilebilir. Birer veya ikişer artan dizilerde 1 ile 7 arası terim kullanılır. Her sütun bir terimi, çizginin üstü artı birimleri, altı eksi birimleri gösterir. Bir sütunda 0 varsa çizgiye boş halka konur. Alttaki bağlar iki tek sayının artan birimlerini eşler. İki artığın toplamı −2, 0 veya 2 olabilir. Eşleşmeden kalan tek birim, sonucun tek olduğunu gösterir.

`mathModels.sequence` ile `numberKind` aynı dizinin toplamını ve sayı türünü üretir. Öğrenci klavyeyle ilk terimi ayarlayıp yeni terim ekleyebilir. İki ayrı deneme başka dizilere geçer. İşlemler puan veya çalışma kaydı üretmez. Kopya Kağıtlarında her örneğin ilk ve son durumu sabit çizimler ve çözümle yer alır.

## Kapsam dayanağı

[TTKB 2026 YKS konu ve kazanımları](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127), fiziksel ve basılı s. 127. 9.3.1.1 kapsamında sayı kümeleri ve toplama özellikleri, 9.3.2.1 kapsamında tam sayılarda 2 ile bölünebilme bu modelin dayanağıdır. Ardışık blok deneyi ve iki deneme özgün uygulamalardır. Bu sahne, diğer bölünebilme kurallarının veya tüm ünite kaynaklarının incelendiği anlamına gelmez.

## Denetim

- `tests/signed-blocks.test.ts` içinde 140 dizinin her birinde toplam, tek terimlerin sayısı ve çizilen işaretli birimlerin toplamı bağımsız olarak karşılaştırılır. İki ders ve iki kağıdın bağlantısı sınanır.
- `tests/e2e/signed-blocks.spec.ts` iki çevrimdışı derste klavye, şekil, işlem ve açıklama uyumunu, yeni denemeyi, 320 piksel genişliği, erişilebilirliği, kağıdın yeniden açılmasını ve XP ile öğrenme kaydının korunmasını sınar.
