# TYT-FIZ-06 · Kuvvet ve sürtünme

[Aynı itişte iki kasa neden farklı davranır?](https://kaansavukduran.github.io/yksmania/#/lesson?id=newton) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-117)

[Ünite sırası](../ANATOMY_UNITELER.md) ve [ders çizelgesi](calisma-konulari.csv) bu çalışmayı Newton hareket yasaları dersine bağlar. [Önceki eşik modeli](../../src/learning/newtonFrictionThreshold.ts) ve ivme grafiği korunur. Yeni sahne, aynı itişte duran kasa ile önceden sağa kayan kasanın ilk saniyesini karşılaştırır. Konum cetvelinin altında yalnız kasaya etki eden kuvvetler aynı ölçekte çizilir.

Kasa 5 kg, yer çekimi alan şiddeti 10 N/kg. Yatay zeminde destek ve ağırlık 50 N. Statik sürtünme en çok 25 N, kayarken kinetik sürtünme 20 N. Her itiş ayarı 0 m’den başlayan bağımsız denemedir. Duran kasa tam 25 N’de dengede kalabilir. Önceden sağa 5 m/s ile kayan kasa, itiş sıfır olsa bile ilk saniyenin sonunda hâlâ sağa 1 m/s ile kayar. Bu süre içinde durma veya yön değiştirme yoktur. Kağıtta 20 N itişle net kuvvet iki kasada da sıfırken biri yerinde kalır, diğeri 5 m yol alır.

[MEB TTKB 2026 YKS Fizik](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=158) fiziksel ve basılı s. 158 metin ve görseli incelendi. 9.3.4.1 (a, b, c, ç) uyarınca yatay yüzeyde statik ve kinetik sürtünmeyi, serbest cisim diyagramını ve gözlemi öne çıkarır. Öğrenciden sürtünme hesabı istenmez. Örnek özgündür. 21.896.317 baytlık PDF’nin SHA-256 özeti `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Birim testi](../../tests/cargo-slide.test.ts) iki başlangıçta 41 itiş ve iki gözlem anı için konumu ve kuvvet oklarını ölçer. [Tarayıcı testi](../../tests/e2e/cargo-slide.spec.ts) çevrimdışı eşik geçişini, klavyeyi, dar ekranı, kağıdı ve kayıtları denetler. Yayın sonucu ayrıca izlenir.
