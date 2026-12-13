# TYT-FIZ-12 · Mıknatıslar ve manyetik alan

[Pusula aynı alan çizgisinde nasıl döner?](https://kaansavukduran.github.io/yksmania/#/lesson?id=miknatislar-ve-manyetik-alan) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-124)

[Ünite sırası](../ANATOMY_UNITELER.md) ve [ders çizelgesi](calisma-konulari.csv) bu sahneyi Mıknatıslar ve manyetik alan dersine bağlar. [Mevcut laboratuvarın](../../src/learning/Forge093PhysicsLab.tsx) dairesel taramasına ek olarak öğrenci tek bir dış alan çizgisini izler. Sağdan sola geçip aynı hizada teğetleri karşılaştırır.

Mıknatısın N kutbu sayfanın üstüne bakar. Dünya alanı ve pusulanın etkisi ihmal edilir. [Mevcut noktasal dipol yaklaşımında](../../src/learning/forge093Physics.ts) kutup eksenine göre θ açısında çizginin yarıçapı r = R sin²θ olur. Çubuk şematiktir. Yalnız dış alanın yönü incelenir. Sayfaya bakarken aşağı yön, coğrafi güney anlamı taşımaz. İğnenin dolu N ucu her durakta alan çizgisine teğettir. Dördüncü durakta iki yanda da aşağı bakar. Orta hizadan uzaklaşınca simetrik konumlarda yalnız yatay yön bileşeni ters döner.

[MEB TTKB 2026 YKS Fizik](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=162) fiziksel ve basılı s. 162 metin ve görseli incelendi. 10.1.3.1 (a, b, c) kapsamında simülasyon ve alan çizgileriyle çalışılır. Öğrenciden kuvvet hesabı istenmez. Örnek özgündür. 21.896.317 baytlık PDF’nin SHA-256 özeti `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Birim testi](../../tests/needle-walk.test.ts) 14 konumda SVG iğnesinin yönünü çizilen eğrinin yerel teğetiyle karşılaştırır. [Tarayıcı testi](../../tests/e2e/needle-walk.spec.ts) klavyeyi, işaretçiyle seçim yapmayı, dar ekranı, çevrimdışı kağıdı ve öğrenme kayıtlarını denetler. Yayın sonucu ayrıca izlenir.
