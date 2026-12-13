# TYT-GEO-16 · Analitik düzlemde nokta, uzaklık ve doğru

[İki nokta arasında eğim ve uzaklık](https://kaansavukduran.github.io/yksmania/#/lesson?id=noktanin-analitigi) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-138)

[Ünite sırası](../ANATOMY_UNITELER.md) ve [ders çizelgesi](calisma-konulari.csv) bu sahneyi Noktanın Analitiği dersine bağlar. İki duraklı özgün kareli haritada her iki eksende bir birim 1 km. A ve B sürüklenebilir. Durak seçimi ve iki kaydırıcı aynı konumlara klavyeden ulaşmayı sağlar. Önceki menzil ve ölçek çalışmaları korunur.

A(−2; 2) ve B(2; −1) için dik kenarlar 4 km ve 3 km. A’dan B’ye düşey değişim −3 km olduğundan eğim −3/4. Kuş uçuşu uzaklık 5 km. Düşey doğruda sıfıra bölme yapılamaz. Çakışan noktalar tek bir doğru belirlemez. Kağıtta aynı başlangıç haritası ve iki sınır durumu okunur.

[MEB TTKB 2026 YKS Matematik](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=140) fiziksel ve basılı s. 140 metin ve görseli incelendi. 11.2.1.1 iki nokta arasındaki uzaklığı, 11.2.1.3 (a, c, d) eğimi, eksenlere paralel doğruları ve teknoloji kullanımını kapsar. TYT-GEO-16 uygulamanın ünite kodudur. 21.896.317 baytlık PDF’nin SHA-256 özeti `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Birim testi](../../tests/slope-ruler.test.ts) 2.401 sıralı nokta çiftinde modeli denetler ve örnek SVG çizgilerini ölçer. [Tarayıcı testi](../../tests/e2e/slope-ruler.spec.ts) çevrimdışı sürüklemeyi, klavyeyi, dar ekranı, kağıdı ve öğrenme kayıtlarını sınar. Yayın sonucu ayrıca izlenir.
