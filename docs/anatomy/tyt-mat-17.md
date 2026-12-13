# TYT-MAT-17 · Karışım problemleri

[Ders](#/lesson?id=karisim-problemleri) · [Kopya Kağıdı](#/cheatsheets?topic=detail-216) · **İki şurubu hangi oranda karıştırmalı?**

- MEB TTKB [2026 YKS kapsamı, fiziksel ve basılı s. 128](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) metni ve görüntüsü kontrol edildi. 9.3.5.1 oran bilgisini, 9.3.5.2 (a, b) sözlü durumların sayısal ve grafiksel temsillerini, yüzde ve karışım problemlerini kapsar. Pastane örneği ve çizimler özgündür. Bu kayıt tek sayfaya ilişkindir.
- Mevcut 120 g ve 80 g örneği, su ekleme ve buharlaştırma deneyi ile hedef yüzdeden eklenecek kütleyi çıkaran Source023 korundu. Yeni deneyde iki kütle bağımsız değişir. Bir satır 25 g, bir eşkenar dörtgen 5 g şeker, bir daire 5 g su gösterir. İşaretler kütleyi sayar. Sıvı hacmi ve parçacık konumu hakkında bilgi vermez.
- İki şurubun da yalnız su ve şeker içerdiği, karıştırırken kayıp olmadığı kabul edilir. A kütlece %20, B %40 şekerlidir. Sırasıyla 150 g ve 50 g alındığında 30 + 20 = 50 g şeker elde edilir. 50/200 = 1/4. Kütleleri ters çevirince 70/200 = %35 çıkar. Kütleler eşit ve pozitifse oran %30 olur. İkisi de sıfırsa cetvel işareti yoktur.
- Çözümlü örnekte toplamı değiştirmeden 25 g A ile 25 g B yer değiştirir. Yeni denemede eşit şeker miktarını sağlayan farklı şurup kütleleri aranır. Deney bağımsız sınav sonucu üretmez.
- `tests/syrup-mixer.test.ts` 81 tartımdaki işaretleri ve cetvel konumunu bağımsız hesapla karşılaştırır. `tests/e2e/syrup-mixer.spec.ts` çevrimdışı ders ile kağıdı, klavye adımlarını, şeker ve toplam kütle ilişkisini, dar ekranı, erişilebilirliği ve öğrenme kayıtlarını sınar. Tarayıcı ve canlı yayın sonuçları sürüm kaydında ayrıca izlenir.
