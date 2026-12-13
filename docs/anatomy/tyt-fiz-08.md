# TYT-FIZ-08 · Isı köprüsü

[Isı ve sıcaklık](https://kaansavukduran.github.io/yksmania/#/lesson?id=isi-ve-sicaklik) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-119)

[TTKB 2026 YKS, fiziksel ve basılı s. 159–160](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=159) 9.5.1.5 ve 9.5.3.1 ile [MEBİ TYT Fizik Konu Özetleri, fiziksel s. 72–73, basılı s. 70–71](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=72) metni ve sayfa görselleri incelendi. TTKB, sıcaklık değişimi ve ısı ilişkisini deney ya da simülasyonla inceletir. Öğrenciden denge hesabı istenmez. MEBİ’de sıcak taraftan soğuk tarafa çizilen ok ve eşit ısı sığası koşulu deneyin dayanağıdır.

## Yalıtkanın etkisini sınama

[Mevcut laboratuvar](../../src/learning/HeatTemperatureLab.tsx) malzeme ve kütleyle denge sıcaklığını karşılaştırır. Burada [aynı enerji modeli](../../src/learning/heatTemperature.ts) kullanılır. İki özdeş bloğun aralarındaki tek aktarım yolu üzerinde ideal bir yalıtkan denenir. Köprünün ısı sığası, çevreyle alışveriş ve diğer aktarım yolları ihmal edilir. Her blok kendi içinde tek sıcaklıkta kalır. Beş eşit enerji adımı aktarım hızını veya süreyi temsil etmez.

1. A 70 °C, B 20 °C iken ok A’dan B’ye bakar. İki adımda A 50 J verir ve B 50 J alır. Isı sığaları 5 J/°C olduğundan okumalar 60 °C ile 30 °C olur.
2. Bölmeyi takınca ok kaybolur ve fark 30 °C kalır. Çıkarınca aynı ok geri gelir. Bu durum, iki sıcaklığın eşitlendiği son kesitten ayrılır. Orada daha önce 125 J aktarılmış olsa da iki blok 45 °C olduğu için artık net ısı aktarımı yoktur. Kağıt bu iki durumu karşılaştırır.
3. A 10 °C, B 90 °C iken yön tersine döner. Bir adımda okumalar 18 °C ile 82 °C olur. A ve B baştan 10 °C ise aktarım hiç başlamaz.

[Deney](../../src/learning/heatBridge.ts) · [Çizim](../../src/learning/HeatBridgeFigure.tsx) · [Birim testi](../../tests/heat-bridge.test.ts) · [Tarayıcı testi](../../tests/e2e/heat-bridge.spec.ts)

Birim testi 81 başlangıç çifti ve altı konumda her iki bölme durumunu, aktarım yönünü, enerji korunumunu ve kağıdı sınar. Tarayıcı testi 320 px genişlikte çevrimdışı ders ve kağıt, termometre seviyeleri, okun dönüşü, klavye, azaltılmış hareket ve kazanım kayıtlarını denetler. Yayın doğrulaması ayrı izlenir.
