# TYT-FIZ-20 · Prizmalar ve renkler

| Ders | Konu | Atölye |
| --- | --- | --- |
| `prizmalar-renkler` | `detail-137` | Dönen prizmada hangi ışın sağ yüzden çıkar? |

## Sağ yüzdeki gözlem

Eşkenar cam prizma giriş yüzünün orta noktası etrafında döner. Kaynak yerinde kalır. İki ince demet aynı giriş noktasına ulaşır. Öğrenci tablayı −20° ile +5° arasında döndürür ve iki rengi birlikte veya ayrı izler. Kırmızı düz çizgi, mor kesikli çizgi ile gösterilir. Oklar ışığın ilerleme yönünü verir. İkinci yüzde tam yansıma olursa ışın, tabana ilk değdiği yere kadar izlenir.

−10° konumunda sağ yüzden kırmızı 58,5°, mor 62,9° ile havaya geçer. 0° konumunda kırmızı 77,1° ile çıkar. Mor için içeride 41,1° geliş, 40,5° sınır açısını aştığından ışın tam yansır. +5° konumunda iki renk de sağ yüzde tam yansır. Çıkış açıları sağ yüzün normalinden ölçülür. Kopya Kağıdı ilk iki konumun ışınlarını aynı modelden üretir. Mobil derste kaydırıcı ve renk düğmeleri klavyeyle kullanılabilir.

## Kaynak ve kapsam

TTKB 2026 YKS fizik kazanımları, s. 167–168, 10.4.8.1(a–b) prizmadaki tek renkli ışının yolunun çizilmesini ve beyaz ışığın ayrışmasının gözlemlenmesini ister. 10.4.8.1(ç) prizma için matematiksel model verilmemesini, 10.4.6.1(c) Snell yasasıyla hesap sorulmamasını belirtir. Öğrenciye verilen görev izleri gözlemlemek ve karşılaştırmaktır. Açısal hesaplar simülasyona aittir. Teknik açıklama öğrencinin isteğiyle açılır. [TTKB, s. 167–168](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=167)

OpenStax, University Physics Volume 3, §1.3 iki ortamın indisleri ile normale göre ölçülen açılar arasındaki bağıntıyı, §1.5 prizmanın farklı dalga boylarını farklı doğrultulara saptırmasını açıklar. Bu özgün düzende hava için 1 ve iki renk için 1,50 ile 1,54 örnek indisleri kullanılır. Bunlar belirli bir camın ölçülmüş verileri değildir. Kısmi yansımalar ve ışık şiddeti modellenmez. [Kırılma](https://openstax.org/books/university-physics-volume-3/pages/1-3-refraction) · [Renk ayrışması](https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion)

## Doğrulama

`tests/prism-dial.test.ts` her tam derece konumunda kırılmayı, sağ yüzle kesişimi, yansımanın tabana ulaşmasını ve sınır açısındaki teğet çıkışı sınar. `tests/e2e/prism-dial.spec.ts` çevrimdışı 320 px ders ve kopya kâğıdı rotalarında klavyeyi, renk seçimini, açı okumalarını, erişilebilirliği ve ilerleme kayıtlarını denetler.
