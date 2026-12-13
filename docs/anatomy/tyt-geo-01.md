# TYT-GEO-01 · Nokta, doğru, ışın, doğru parçası ve açı

**Öğrenci görevi** `#/lesson?id=tyt-geo-acilar-kaynak-pekitirme-032` içinde **Fener hangi çizginin üzerinde?** bölümünü aç. F(2, 2) sabitken A ve B teknelerini yatay ve düşey taşı. Aynı iki konumdan geçen doğruyu, A’dan B’ye yönelen ışını ve [AB] parçasını karşılaştır.

| A | B | F’yi içerenler | m(∠BAF) |
| --- | --- | --- | --- |
| (0, 2) | (1, 2) | Doğru ve ışın | 0° |
| (1, 2) | (0, 2) | Yalnız doğru | 180° |
| (0, 2) | (4, 2) | Üçü de | 0° |
| (0, 2) | (0, 4) | Hiçbiri | 90° |
| (0, 2) | (0, 3) | Hiçbiri | 90° |

**Dersle bağı** [032 laboratuvarı](../../src/learning/GeometryLanguage032Lab.tsx) yatayda B’yi kaydırır. [Fener modeli](../../src/learning/beaconRay.ts) iki noktayı da düzlemde taşır. [Ortak 031 modelinin](../../src/learning/geometryFoundation031Model.ts) alanı sıfırsa A, B ve F doğrusaldır. A ve B farklıyken yön ve uzaklık, F’nin ışında ve parçada olup olmadığını belirler. Oklar çizim çerçevesine kadar uzanır. A ile B çakıştığında şekil tek bir yön belirlemez. A ile F çakışırsa AF kolu belirlenemez.

**Kopya Kağıdı** `#/cheatsheets?topic=topic-tyt-geo-acilar-kaynak-pekitirme-032` ilk iki durumu karşılaştırır. İki ışının kesişimi [AB] parçasıdır. Dersteki ayrı iskele sorusu başlangıç noktasının ışına ait olduğunu sınar. Açıklama kontrolden sonra açılır, seçim değişince kapanır. XP yazılmaz.

**Kaynak denetimi** [TTKB 2026 YKS, Matematik, fiziksel s. 129, 9.4.1.1(b)](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=129) açı çeşitlerini hatırlatır. Doğru, ışın ve parça ayrımı bu konuya hazırlıktır. [2024 TYT, Temel Matematik 31, fiziksel s. 34](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=34) ortak başlangıçtan çıkan ışınlar arasında açı okumayı kullanır. İki PDF 13 Aralık 2026’da incelendi. Harita ve iskele sorusu özgündür.

[Model testi](../../tests/beacon-ray.test.ts) 625 konum çiftinde üç çizim türünü bağımsız uzunluk toplamlarıyla denetler. [Tarayıcı testi](../../tests/e2e/beacon-ray.spec.ts) klavyeyi, yön oklarını, noktaların çakışmasını, dar ekranı, çevrimdışı kağıdı ve öğrenme kaydını sınar.
