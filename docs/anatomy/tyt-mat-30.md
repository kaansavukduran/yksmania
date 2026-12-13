# TYT-MAT-30 · Polinomlar ve işlemleri

[Aynı kuvvetleri alt alta getir](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-polinomlar) ve [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-464)

[Ünite isteği](../ANATOMY_UNITELER.md) TYT-MAT-30 için terimleri üslerine göre hizalamayı istiyor. [Çalışma çizelgesinde](calisma-konulari.csv) bu kimliğin doğrudan TYT dersi yok. Mevcut Polinomlar dersi AYT altında, `ayt-polinomlar` ve `detail-464` kimlikleriyle kayıtlı. AYT-MAT-06 ile ortak beceri tek sahnede çalışılır. [Sınav yerleşimi](../TTKB2026_TYT_MATEMATIK.md) açık kalır.

[TTKB 2026 YKS Matematik](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=135) belgesinin basılı ve fiziksel 135 ve 136. sayfaları metin ve görüntüden incelendi. 10.3.1.1(a,b) katsayı, derece, sabit ve sıfır polinomunu, 10.3.1.2 dört işlemi kapsar. Bu çalışma toplama ve çıkarmayı ele alır. Çarpma, bölme veya 2027 sınav yerleşimi için tamlık beyanı içermez. 13 Aralık 2026 tarihli indirme 21.896.317 bayt, SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

Öğrenci Q terimlerini sırayla x, sabit ve x² yuvalarına koyar. Yanlış seçim yuvayı boş bırakır ve üs ipucu verir. Üst iki satırdaki işaretler korunurken işlem seçimi alt satırı değiştirir. P(x) = 2x² − 3x + 4 için ilk örnekte toplam 3, fark 4x² − 6x + 5 olur. İkinci örnekte toplam 2x + 3, üçüncüde sıfır polinomudur. Çözümlü kağıt ilk örneğin iki işlemini yan yana değerlendirmek için ikisini de gösterir.

[Birim testi](../../tests/polynomial-press.test.ts) üç örneği iki işlemle ve beş bağımsız girdiyle denetler. [Tarayıcı testi](../../tests/e2e/polynomial-press.spec.ts) gerçek derste klavyeyle yerleştirmeyi, dar ekranda çizimi, çevrimdışı kağıdı ve öğrenme kayıtlarının sabit kalmasını sınar. Yayın kanıtları sürüm kaydında izlenir.
