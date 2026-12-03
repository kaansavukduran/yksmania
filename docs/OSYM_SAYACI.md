# 99_ÖSYM işleme sayacı

Eski ÖSYM sınavları arşivi (Drive `02_YKS / 99_ÖSYM`) OGM/MEBİ arşivinden ayrı sayılır; çift sayım yapılmaz.
Yalnız TYT (10 ders) ve AYT Sayısal (5 ders) güncel müfredatına uyan soru kalıpları alınır. Ham PDF,
Drive kimliği ve bağlantısı depoya girmez. Çıkmış sorular uygulamada resmî soru olarak sunulmaz:
kalıp, tuzak ve öncül yapısı özgün anlatım, taktik ve özgün sorulara dönüştürülür. Kayıt yıl, sınav, test ve soru numarası taşır. Asıl kitapçıkta kontrol edilen fiziksel sayfa ayrıca bağlantı olarak açılır.

Bu bölüm 20 Kasım 2026 tarihli arşiv sayımını korur. Payda o gün Drive'da klasör klasör sayılarak doğrulandı: 10 klasör, 1.001 PDF; beyan edilen
sayıyla fark yok. Arşiv kataloğu (13 sütun, 1.001 satır) ve rehber PDF'i kökte durur, sayıya dahil değildir.
YKS dönemi kitapçıkları: 2018–2026 arası her yıl TYT ve AYT (cevap anahtarı aynı dosyada); ayrıca 2018 örnek
soru kitapçığı. 1999–2009 ÖSS, 2010–2017 YGS ve LYS aynı klasördedir.

3 Aralık 2026 salt okunur Drive envanterinde 99_ÖSYM altında 1.002 ayrı PDF sayıldı. 20 Kasım aktarım sayıları o tarihe ait. Güncel kaynak sürümleri için tamlık doğrulaması açık. [Fiziksel PDF envanteri](ISLEME_SAYACI.md)

<!-- sayac:osym-pdf islenen=18 toplam=1001 -->

| Klasör | Öncelik | PDF (sayım) | İşlenen | Kapsam notu |
| --- | --- | ---: | ---: | --- |
| 01 Üniversite (ÖSS, ÖYS, YGS, LYS, YKS) | 1 | 245 | 18 | TYT ve AYT Sayısal kalıplarının ana kaynağı. Figür ve taktiklerde yıl + soru numarasıyla atıf yapılan sorular buradandır. |
| 06 MSÜ, ALS ve askeri sınavlar | 1 | 40 | 0 | TYT düzeyi kalıplar. |
| 09 Çözümler ve MEB derlemeleri | 1 | 91 | 0 | 2018–2019 TYT ve AYT matematik yazılı çözümleri; 2018–2026 MEB derlemeleri. |
| 04 ALES ve LES | 2 | 87 | 0 | Paragraf, sayısal mantık ve problem kalıpları. |
| 05 DGS | 2 | 41 | 0 | TYT Matematik ve Türkçe hız kalıpları. |
| 03 ÖABT ve MEB AGS | 2 | 252 | 0 | Yalnız AYT Sayısal kazanımlarına uyan soru tipleri. |
| 02 KPSS, DMS, KMS | 2 | 86 | 0 | Yalnız güncel TYT müfredatına uyan kalıplar. |
| 07 EKPSS ve ÖMSS | 2 | 79 | 0 | Yalnız güncel TYT müfredatına uyan kalıplar. |
| 08 Diğer ilgili sınavlar | 2 | 74 | 0 | Müfredat süzgecinden geçenler. |
| 10 Resmî olmayan eski sınav derlemeleri | 2 | 6 | 0 | Yalnız kalıp karşılaştırması için. |
| **Toplam** | | **1.001** | **18** | |

## Bağlantılı geçmiş sorular

Uygulamadaki figür ve taktiklerde atıf yapılan farklı geçmiş soru sayısı koddan sayılır
(`tests/progress-table.test.ts`); güncel değer `docs/ILERLEME.md` içindedir.

## Derslere göre soru yerleşimi

0.613.0 çalışma ağacındaki 2018–2026 YKS veri dizini. Bir satırın `topic` veya `topic2` alanı varsa doğrudan konu bağı sayıldı. Ortak ders bağı, AYT sorusunun ölçtüğü beceriyi mevcut TYT dersine bağlar. İki tür burada çakışmıyor. Tarihsel TYT sorusundan ilgili AYT dersine verilen yardımcı bağlantılar bu iki sütunun dışındadır. Fiziksel sayfa sütunu resmî PDF’de soru sayfası kaydedilen satırları sayar. Tablo uygulama dizinini ölçer. Drive PDF sayımı, çözümlü soru sayısı ve bütün soru görsellerinin denetimi ayrı kapsamlar. [Soru dizini](../src/learning/osym/) · [2023–2026 AYT doğrulaması](OSYM_2025_2026_AYT_KITAPCIKLARI.md)

| Ders | Soru kaydı | Doğrudan konu bağı | Ortak ders bağı | Doğrudan veya ortak bağı olmayan | Fiziksel sayfa |
| --- | ---: | ---: | ---: | ---: | ---: |
| TYT Türkçe | 360 | 360 | 0 | 0 | 360 |
| TYT Matematik | 269 | 260 | 0 | 9 | 269 |
| TYT Geometri | 91 | 91 | 0 | 0 | 91 |
| TYT Fizik | 63 | 63 | 0 | 0 | 63 |
| TYT Kimya | 63 | 63 | 0 | 0 | 63 |
| TYT Biyoloji | 54 | 54 | 0 | 0 | 54 |
| TYT Tarih | 45 | 45 | 0 | 0 | 45 |
| TYT Coğrafya | 45 | 45 | 0 | 0 | 45 |
| TYT Felsefe | 90 | 90 | 0 | 0 | 90 |
| TYT Din Kültürü | 45 | 45 | 0 | 0 | 45 |
| AYT Matematik | 273 | 183 | 90 | 0 | 273 |
| AYT Geometri | 87 | 44 | 43 | 0 | 87 |
| AYT Fizik | 126 | 126 | 0 | 0 | 126 |
| AYT Kimya | 117 | 115 | 2 | 0 | 117 |
| AYT Biyoloji | 117 | 116 | 1 | 0 | 117 |
| **Toplam** | **1.845** | **1.700** | **136** | **9** | **1.845** |

TYT Matematikte doğrudan ya da ortak bağı olmayan dokuz tarihsel kayıt ilgili AYT dersine bağlıdır. 0.606.0’da TYT Matematik → ÖSYM sıklık haritası bu dokuz kaydı kendi başlığı altında gösterir. Her satır resmî fiziksel soru sayfasına ve ilgili AYT dersine gider. Dersin içinde TYT’deki tarihsel görünüm açılır. Dokuz kaydın tümü 320 px ve çevrimdışı arşiv akışında bağlantılarıyla denendi. [Tarayıcı kabulü](../tests/e2e/tyt-math-historical-archive606.spec.ts)

TYT Geometri dizinindeki 91 soru bir dersle eşleşir ve fiziksel soru sayfasını açar. 2024’ün 31 ve 32. soruları, ders dizini ile mevcut çözümlü örnekte aynı soru sayfasına bağlanır. Fiziksel sayfa sütunundaki sıfır, bu dizinde sayfa bilgisi bulunmadığını gösterir. [TYT Geometri kaynak eşleşmeleri](OSYM_TYT_GEOMETRI_SORU_SAYFALARI.md)


### 2020–2026 TYT Türkçe soru sayfaları

Her yılın Türkçe testindeki 40 soru için başlangıç numarası ve fiziksel PDF sayfası doğrulandı. 97 soru sayfasının numaralı başlangıçları ve yedi cevap anahtarı görüntülendi. 280 yeni sayfa bağlantısı mevcut derslere eklendi. 2018 ve 2019’la birlikte 360/360 Türkçe kaydı hem dersine hem fiziksel soru sayfasına bağlanır. Önceki cevaplar ve ders yerleşimleri korundu. Bu denetim Türkçe sorularının başlangıç sayfalarını ve cevap anahtarlarını kapsar. [Öğrenci akışı](../tests/e2e/tyt-turkce-pages609.spec.ts)

| Yıl | Fiziksel Türkçe sayfaları | Basılı sayfalar | Anahtar ve kaynak özeti |
| --- | --- | --- | --- |
| 2020 | [3–16](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=3) | 1–14 | [Fiziksel 44](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=44) · SHA-256 `cb221da0c0e474d1958426635c1a607349a4b76a27e27f0b0ea69528c857883d` |
| 2021 | [3–17](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=3) | 1–15 | [Fiziksel 45](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=45) · SHA-256 `c9220ca9ffdee89ba220bf3cdd3f34ce02f8c0e2b1a3a20b42d7ff810f73d95b` |
| 2022 | [3–16](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=3) | 1–14 | [Fiziksel 45](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=45) · SHA-256 `52dcd45bdcc11b9ce170f473b1a9a73a7fbe3c025cba74cbd5a3ccb99a1384cf` |
| 2023 | [3–15](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=3) | 1–13 | [Fiziksel 42](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=42) · SHA-256 `0dc9541d881211c8fa0b27524a061b37e61838c13d3f7bf4feceee549e45d1ff` |
| 2024 | [3–15](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=3) | 1–13 | [Fiziksel 43](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=43) · SHA-256 `5b517eba3f596ed1e9d2073e84023696c40a1f6a2347d7db0aa8c20ece63b64e` |
| 2025 | [3–16](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=3) | 1–14 | [Fiziksel 43](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=43) · SHA-256 `f14164d59354dc92098b3c1722e44380b1465e6ebbef7bcaed1c0cbd8e15a1b9` |
| 2026 | [3–16](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=3) | 1–14 | [Fiziksel 45](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=45) · SHA-256 `5216b6fa034f6a50258670527f78f636b1d783b0b8530aee23bf7f7384594347` |

### 2020–2026 TYT Sosyal Bilimler soru sayfaları

Yedi kitapçıkta 175 soru başlangıcı, bunların yer aldığı 53 fiziksel sayfadaki numaralı girişler ve yedi cevap anahtarı kontrol edildi. Mevcut bağlantıya 174 sayfa bağı eklendi. 2018 ve 2019 dahil olmak üzere 225 Sosyal Bilimler kaydının tümü dersine ve kitapçık sayfasına gider. Kontrol soru başlangıçlarını ve anahtarları kapsar. [Öğrenci akışı](../tests/e2e/tyt-sosyal-pages611.spec.ts)

| Yıl | Fiziksel soru başlangıçları | Cevap anahtarı |
| --- | --- | --- |
| 2020 | [17–23](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=17) | [44](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=44) |
| 2021 | [18–25](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=18) | [45](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=45) |
| 2022 | [17–24](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=17) | [45](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=45) |
| 2023 | [16–22](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=16) | [42](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=42) |
| 2024 | [16–23](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=16) | [43](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=43) |
| 2025 | [17–23](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=17) | [43](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=43) |
| 2026 | [17–24](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=17) | [45](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=45) |

### 2020–2026 TYT Temel Matematik ve Fen Bilimleri soru sayfaları

Yedi kitapçıkta 420 soru kaydı, 129 fiziksel sayfadaki numaralı soru girişleri ve yedi cevap anahtarıyla karşılaştırıldı. TYT Matematik’e 180, Kimya’ya 42, Biyoloji’ye 36 olmak üzere 258 yeni sayfa bağlantısı eklendi. Önceki sayfa bağları, cevaplar ve konu adresleri korundu. 2018–2026 YKS dizinindeki 1.845 kaydın tümü ilgili derse ve soru sayfasına gider. Bu sayı mevcut dizinin bağlantı kapsamını gösterir. [Öğrenci akışı](../tests/e2e/tyt-sayisal-pages613.spec.ts)

| Yıl | Fiziksel Matematik başlangıçları | Fiziksel Fen başlangıçları | Cevap anahtarı |
| --- | --- | --- | --- |
| 2020 | [24–35](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=24) | [36–42](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=36) | [44](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=44) |
| 2021 | [26–37](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=26) | [38–43](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=38) | [45](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=45) |
| 2022 | [25–37](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=25) | [38–43](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=38) | [45](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=45) |
| 2023 | [23–34](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=23) | [35–40](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=35) | [42](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=42) |
| 2024 | [24–36](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=24) | [37–41](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=37) | [43](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=43) |
| 2025 | [24–35](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=24) | [36–41](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=36) | [43](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=43) |
| 2026 | [25–36](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=25) | [37–43](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=37) | [45](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=45) |

### Zaman, takvim ve tarihsel fonksiyon bağlantıları

Dört zaman problemi Sayı Problemleri dersine bağlandı. Örtüşen işlem süreleri, haftalık çizelge, ilk hedef günü ve gece yarısı geçişi özgün etkileşimlerde açılır. İki tarihsel fonksiyon ve polinom sorusu ilgili AYT derslerinden erişilir.

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar sayfası / şık | Ders karşılığı |
| --- | --- | --- | --- | --- |
| 2018 / 15 | [25](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=25) | 23 | 42 / B | AYT Polinomlar ve Fonksiyonlar, bileşkenin kökü |
| 2022 / 12 | [28](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=28) | 26 | 45 / B | AYT Fonksiyonlar, iki grafiği aynı apsislerden okuma |
| 2022 / 26 | [31](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=31) | 29 | 45 / A | Sayı Problemleri, örtüşen süreler |
| 2022 / 28 | [32](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=32) | 30 | 45 / D | Sayı Problemleri, haftalık birikim ve ilk eşik |
| 2025 / 26 | [31](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=31) | 29 | 43 / B | Sayı Problemleri, haftalık çizelgede artan günler |
| 2025 / 28 | [32](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=32) | 30 | 43 / A | Sayı Problemleri, geri sayım ve tarih sınırı |

### 2020–2021 TYT sayma, olasılık ve tarihsel fonksiyon soruları

Altı soru için Temel Matematik cevap sütunu ve fiziksel sayfa karşılaştırıldı. Dört kayıt ilgili TYT dersine doğrudan bağlı. 2020 TYT 13 ve 14, AYT Fonksiyonlar dersinde tarihsel TYT başlığı altında görünür.

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar sayfası / şık | Ders karşılığı |
| --- | --- | --- | --- | --- |
| 2020 / 13 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=27) | 25 | 44 / B | AYT Fonksiyonlar, grafikte tam sayı noktalarını karşılaştırma |
| 2020 / 14 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=27) | 25 | 44 / A | AYT Fonksiyonlar, bileşkeden değer bulma |
| 2020 / 29 | [32](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=32) | 30 | 44 / B | Permütasyon, kısıtlı eşleştirmeleri sayma |
| 2020 / 30 | [32](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=32) | 30 | 44 / B | Olasılık ve Permütasyon, şekilden satır ve sütun koşulu okuma |
| 2021 / 29 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=34) | 32 | 45 / B | Kombinasyon, tümleyen seçimle eleman sayısı |
| 2021 / 30 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=35) | 33 | 45 / E | Olasılık ve Kombinasyon, görseldeki kareleri seçme |

### 2022–2024 TYT sayma, olasılık ve tarihsel fonksiyon sorusu

Sekiz sorunun fiziksel sayfası ve Temel Matematik cevap sütunu doğrulandı. Yedi kayıt Kombinasyon veya Olasılık dersine taşındı. 2023 TYT 12, fonksiyonların noktasal toplamı ve çarpımını ölçer. AYT Fonksiyonlar dersinde tarihsel TYT bağlantısı olarak açılır.

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar sayfası / şık | Ders karşılığı |
| --- | --- | --- | --- | --- |
| 2022 / 29 | [32](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=32) | 30 | 45 / A | Kombinasyon, ortak öğesi olmayan çiftleri sayma |
| 2022 / 30 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=33) | 31 | 45 / B | Olasılık, bağımsız adımları çarpma |
| 2023 / 12 | [26](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=26) | 24 | 42 / B | AYT Fonksiyonlar, tarihsel TYT bağlantısı |
| 2023 / 29 | [31](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=31) | 29 | 42 / C | Kombinasyon, süre tablosundan koşullu seçim |
| 2023 / 30 | [31](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=31) | 29 | 42 / B | Olasılık ve Kombinasyon, şekilden ikili örnek uzay |
| 2024 / 25 | [32](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=32) | 30 | 43 / C | Kombinasyon, karşılaşma çiftleri |
| 2024 / 29 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=33) | 31 | 43 / E | Kombinasyon, bir kişiyi sabitleme |
| 2024 / 30 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf#page=34) | 32 | 43 / B | Olasılık ve Kombinasyon, kısıtlı dağıtım |

### 2018–2026 AYT Fen Bilimleri soru sayfaları

126 Fizik, 117 Kimya ve 117 Biyoloji kaydının 360’ı dersine ve fiziksel kitapçık sayfasına gider. Dokuz resmî kitapçıkta 101 fiziksel sayfadaki numaralı soru girişleri ve dokuz cevap anahtarı kontrol edildi. Önceki 164 sayfa bilgisi doğrulandı ve 196 yeni bağlantı eklendi. Cevaplar, doğrudan ve ortak ders bağları korundu. [Öğrenci akışı](../tests/e2e/ayt-fen-pages612.spec.ts)

| Yıl | Fiziksel soru başlangıçları | Cevap anahtarı |
| --- | --- | --- |
| 2018 | [37–48](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=37) | [50](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) |
| 2019 | [37–47](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=37) | [49](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=49) |
| 2020 | [36–46](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=36) | [48](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=48) |
| 2021 | [37–47](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=37) | [49](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=49) |
| 2022 | [38–48](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=38) | [50](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=50) |
| 2023 | [37–48](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=37) | [50](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=50) |
| 2024 | [37–47](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=37) | [49](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=49) |
| 2025 | [37–48](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_ayt_2025_kitapcik_st12.pdf#page=37) | [50](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_ayt_2025_kitapcik_st12.pdf#page=50) |
| 2026 | [39–48](https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=39) | [50](https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=50) |

### Eski AYT Fen bağlantılarındaki ders örnekleri

Beş soru fiziksel sayfa ve Fen Bilimleri cevap sütunuyla karşılaştırıldı. 2018 ve 2021 kitapçıklarının SHA-256 değerleri kaynak kataloğunda. Bu beş örnek, tam sayfa dizinindeki ders ilişkilerini ayrıntılandırır. [Kaynak kataloğu](../src/data/official-booklets.json)

| Yıl ve soru | Fiziksel PDF · cevap | Öğretim karşılığı |
| --- | --- | --- |
| 2018 · 16 | [42](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=42) · C | TYT Denklemli Miktar Geçişi. Verilen tepkimede tam tüketim, mol oranı ve ürün kütlesi. TTKB fiziksel 189 · 10.1.4.1. |
| 2018 · 26 | [44](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=44) · C | TYT Proteinler. Amino asit, peptit bağı ve oluşan ürünün türü. TTKB fiziksel 208 · 9.1.2.1(c). |
| 2018 · 34 | [46](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=46) · D | Klasik koşullanmanın dört deneyli şekli tarihsel kitapçıkta. Sinir Sistemi Omurilik dersi öğrenilmiş ve doğuştan gelen tepkileri karşılaştırır. Kapsam notu, 2026 TTKB fiziksel 215’teki temel refleks yayı çalışmasıyla farkı açıklar. |
| 2021 · 30 | [45](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=45) · D | AYT Endokrin Sistem Hipotalamus. Hormonun taşınması, hedef hücredeki reseptör ve sinirsel yanıtla karşılaştırma. TTKB fiziksel 215 · 11.1.1.2. |
| 2023 · 30 | [45](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=45) · A | TYT Proteinler ve Enzimler. Protein yapılı olabilme özelliği. 2026 AYT Endokrin kazanımı hormon yapısını kapsam dışında bırakır. TTKB fiziksel 208 ve 215. |

### 2018 AYT kare ve eşkenar dörtgen

2018 AYT Matematik 32, fiziksel 33 (basılı 31), kare çerçevenin kenar uzunlukları korunurken azalan alanı sorar. Çerçevenin iki durumu kaynak görselinde verilir. Fiziksel 50’deki Matematik anahtarı **B**. Soru, TTKB fiziksel 137, 10.5.3.1 kapsamındaki ortak TYT özel dörtgen dersine bağlandı. Özgün örnekte 13 ve 5 birim kullanılır. Model, Kopya Kağıdı ve mevcut paralelkenar alıştırmasının şekil, ipucu ve çözümü uygulamada açılır. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=33) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 137](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=137)

### 2018 AYT pusula ve üçgen

2018 AYT Matematik 30, fiziksel 33 (basılı 31), adalar, iki verilen kuzey açısı ve görselli dönüş şıkları içerir. Fiziksel 50’de Matematik anahtarı **A**. Özgün uygulama 90° ve 230° gidiş yönlerini kullanır. Dönüş yönü, ekranda aynı ikizkenar üçgenin noktalarından üretilir. TYT Üçgende Açılar’da 9.4.1.1 kapsamındaki eşit açılar ve AYT’deki yönlü açı bağı 11.1.1.1 karşılaştırıldı. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=33) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 129](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=129) · [TTKB fiziksel 139](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=139)

### 2018 AYT birim küpler

2018 AYT Matematik 39, fiziksel 36 (basılı 34), eş küplerin yüz yüze birleştirilmesi ve köşeler arasındaki olası uzaklıkları sorar. Fiziksel 50’de Matematik anahtarı **A**. Birim küplerde farklar tam sayıdır. Üç farkın kareleri toplamı 7 olamaz. Düz diziliş, farkları 3, 1, 1 olan örneği verir. L biçimi, farkları 2, 1, 2 olan başka bir örneği verir. Bu iki düzen ve farklı ayrıt uzunlukları, TTKB fiziksel 138, 10.6.1.1 ile ilişkili ortak Dik Prizmalar dersinde özgün bir modelde açılır. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=36) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 138](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=138)

### 2018 AYT mantık ve karşı örnek

2018 AYT Matematik 5 ve 6, fiziksel 26 (basılı 24). Fiziksel 50’deki Matematik anahtarında cevaplar sırasıyla **A** ve **D**. Beşinci soruda bir eşitlik ile iki eşitsizlikten kurulan koşul yanlış. Altıncı soruda öncülleri sağlayan ve sonucu bozan satır bir tabloda seçiliyor. İki beceri, TTKB fiziksel 125, 9.1.1.2–3 ve 9.1.1.5 kapsamındaki ortak Mantık Önerme dersine örnek, seçilebilir doğruluk satırı ve okunabilir tabloyla bağlandı. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=26) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 125](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=125)

### 2018 AYT çemberde kalan

2018 AYT Matematik 4, fiziksel 26 (basılı 24), beş oyuncunun saat yönündeki dizilişini bir çemberde gösterir. Başlangıçtan 99 geçişte üçer konum, 297 toplam konum ve 5’e bölümden kalan 2. Fiziksel 50’de Matematik anahtarı **C**. Özgün model altı istasyon ve değiştirilebilir geçiş kullanır. Kalan üzerinden yer belirleme, TTKB fiziksel 127’deki 9.3.2.3 kazanımına bağlandı. Tam tur ve kalanla çözülür. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=26) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 127](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127)

### 2018 AYT asal bölen ve tanımlı işlem

2018 AYT Matematik 2 ve 3, fiziksel 25 (basılı 23). Fiziksel 50’de Matematik cevapları **B** ve **C**. İkinci soruda iki eşitliği sağlayan farklı asalların toplamı 19. Üçüncüde eşitliğin 12 ve 20 adayları kendi bölünebilme koşullarını sağlar, toplam 32. İki beceri 9.3.2.1 kapsamındaki Asal Sayılar ve Bölme Bölünebilme derslerinde farklı sayılarla, karşılaştırılabilir modeller ve Kopya Kağıtlarıyla açılır. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=25) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 127](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127)

### 2018 AYT ayna çiftleriyle sayma

2018 AYT Matematik 15, fiziksel 29 (basılı 27), tekrar kullanılabilen 3 sesli ve 4 sessiz harften beşli ayna dizilişi ister. İki sesli veya iki sessiz yan yana gelmez. İki başlangıç için 36 ve 48 diziliş çıkar. Fiziksel 50’de Matematik anahtarı **B**. Özgün örnekte iki sesli ve üç sessiz kullanılır. Ayna bağları ve seçim sayıları Permütasyon dersinde 10.1.1.1’in çarpma ve toplama yöntemleriyle açılır. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=29) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 133](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=133)

### 2018 AYT dörtyüzlüde karşılaşma

2018 AYT Matematik 16, fiziksel 29 (basılı 27). Kaynak şekli düzgün dörtyüzlünün iki başlangıç köşesini ve arkadaki üç ayrıtı gösterir. Dokuz eş olası seçim çiftinin birinde aynı ayrıt, ikisinde ortak hedef seçilir. Fiziksel 50’de Matematik anahtarı **A**. Olasılık dersi, aynı ilişkileri iki robotun seçilebilir okları ve dokuz hücreli tabloyla gösterir. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=29) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 134](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=134)

### 2018 AYT ortak limit ve süreklilik

2018 AYT Matematik 17 ve 18, fiziksel 29 (basılı 27). On yedinci soruda ortak limit farkı sıfır yapar. Nokta değerleri eşit olmak zorunda değildir. Ortak limit sıfır olabilir, dolayısıyla bölümün 1 olması da zorunlu değildir. On sekizinci soruda iki birleşim 0 ve 3’tedir. Eşitlikler b = 10 ve 3a + b = 4’ü verir. Buradan a = −2 ve a + b = 8. Fiziksel 50’de Matematik anahtarı **B** ve **E**. Dersin ve Kopya Kağıdı’nın ayrı örnekleri, farklı değerlerle iki düşünme biçimini grafiğe bağlar. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=29) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 146](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=146)

### 2018 AYT türev grafiğinden sıralama

2018 AYT Matematik 19, fiziksel 30 (basılı 28). Türev grafiği (0; 2), (1; 0) ve (2; 1) noktalarından geçer. 0 ile 1 arasında ve 1 ile 2 arasında pozitif olduğundan f(0) < f(1) < f(2). Fiziksel 50’deki Matematik anahtarı **A**. Özgün ders örneği farklı koordinatlarla önce türev grafiğini, sonra ilgili fonksiyonu gösterir. Türev grafiği aşağı kaydırılınca negatif aralık oluşur. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=30) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 147](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=147)

### 2018 AYT rasyonel eğriye teğet

2018 AYT Matematik 21, fiziksel 30 (basılı 28). Bölüm kuralı temas noktasındaki eğimi −1/(4a) verir. Verilen −1/8 ile a = 2. Temas yüksekliği 1/2, teğetin y kesişimi 3/4. Toplam 13/4 eşleşir. Fiziksel 50’de Matematik anahtarı **C**. Özgün ders örneği farklı katsayı kullanır ve parametre değişince temasın ve iki ayrı eksen kesişiminin davranışını gösterir. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=30) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 147](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=147)

### 2018 AYT fiyat adımlarında gelir

2018 AYT Matematik 22, fiziksel 30 (basılı 28). Kaynak başlangıç ücretini 40 TL, abone sayısını 1.000 ve 5 TL başına kaybı 50 abone verir. Gelir (40 + 5k)(1.000 − 50k) fonksiyonunda en büyük değeri k = 6, yani 70 TL’de alır. Fiziksel 50’deki Matematik anahtarı **D**. Özgün örnekte sürekli tepe tam sayılar arasındadır. Model ve tablo iki komşu fiyatı ayrıca karşılaştırır. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=30) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 147](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=147)

### 2018 AYT integral sınırları ve ortak alan

2018 AYT Matematik 23–25, fiziksel 31 (basılı 29). Fiziksel 50’deki Matematik anahtarı sırasıyla **C, B, B**. 23. soruda iki aralığın uç yükseklikleri integrali 5 ile 7 arasına sınırlar. 25. sorudaki boyalı A₂ ilk farkta eksi, ikincisinde artı yer alır. A₃ − A₁ = 8 kalır. İki özgün model aynı akıl yürütmeyi farklı verilerle ders ve Kopya Kağıdı’nda uygular. 24. sorudaki kısmi integrasyon tarihsel soru olarak işaretlendi. 2026 TTKB belirsiz integral maddeleri temel kurallar ve değişken değiştirmeyi listeler. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=31) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB fiziksel 147](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=147) · [TTKB fiziksel 148](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=148)

### 2018 AYT parabol bölgesi ve trigonometri

2018 AYT Matematik 26–29, fiziksel 32 (basılı 30). Fiziksel 50’deki Matematik anahtarı sırasıyla **C, D, B, E**. 26. soruda alttaki üçgen b, üstteki alan b + 8a/3, oran 3 olduğundan a/b = 3/4. 27. soruda tümler ve iki kat açıyla 4 cos 34°, 28. soruda tanım koşulu denetlendikten sonra 3π/8 ve 7π/8 bulunur. 29. soruda yarım çemberdeki iki benzer üçgen hem dik hem eğik uzunluklar için 1/cos x katsayısını verir. Alan oranı ve üçgenler dersler ile Kopya Kağıtları’nda farklı verilerle yeniden çizildi. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=32) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB trigonometri](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=139) · [TTKB alan](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=148)

### 2018 AYT analitik geometri ve kare dönüşümü

Matematik 31 fiziksel 33 (basılı 31), 33–35 fiziksel 34 (basılı 32). Fiziksel 50 Matematik anahtarı sırasıyla **C, E, D, B**. 31’de ağırlık merkezinden köşeler (9; 9) ve (−3; 3) bulunur. 33’te doğru kare merkezinden geçer ve x eksenini 20’de keser. 34’te en yakın noktalar (2; 0) ve (0; 4), uzaklık 2√5. 35’te üç dönüşümün bileşkesi y = x aynası, sabit köşeler A ve C. Kareli iki örnek, farklı boyut ve değiştirilebilir değerlerle ders ve Kopya Kağıdı’nda açılır. [Birinci sayfa](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=33) · [İkinci sayfa](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=34) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [TTKB doğru](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=140) · [TTKB dönüşümler](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=145)

### 2018 AYT Matematik kitapçığının 40 sorusu

2018 AYT Matematik testinin fiziksel 25–36 (basılı 23–34) sayfalarındaki 40 sorusu fiziksel 50’deki Matematik cevap sütunuyla doğrulandı. Her kayıt kendi soru sayfasını açar. 14 yeni fiziksel bağlantı eklendi. Kapsam notları 20 ve 24’teki tarihsel türev ve integral yöntemleri ile 36–38 ve 40’taki elips, iç çarpım ve izdüşüm için görünür. Geometri olarak dizinlenen 11 soru ilgili dersleri açar. [Matematik testinin başı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=25) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50)

Fiziksel 27’deki 10. soruda üst ve alt cetveldeki çakışmalar 42/28 = 33/x oranını verir. Özgün ders örneği 36 ve 24 hizasını 27 ve 18 ile karşılaştırır. Cetveldeki tüm işaretler aynı logaritmik ölçekle çizilir. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=27) · [TTKB logaritma](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=144)

### 2018 AYT elipste odak uzaklıkları

Matematik 36, fiziksel 35 ve basılı 33’te, bir düşey doğruyu ve elipsin iki odağını birlikte gösterir. K noktasının odaklara uzaklıkları 2 ve 2√2 olduğundan uzun yarı eksen 1 + √2’dir. Fiziksel 50’deki Matematik anahtarı A. Çemberin Analitiği dersinde tarihsel kapsam notuyla açılır. Özgün örnekte odak uzaklığı ve K’nın yüksekliği değiştirilebilir. Odaklar birleştiğinde elips çembere dönüşür. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=35) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [Konu anlatımı](https://kaansavukduran.github.io/yksmania/#/lesson?id=cemberin-analitigi) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-407)

### 2018 AYT kenar vektörleri ve dik izdüşümler

Matematik 37 ve 38 fiziksel 35’te, basılı 33’te. Matematik anahtarında sırasıyla A ve B. 37’de düzgün beşgenin komşu kenarları 72° yapar. On sırasız çiftin beşinde iç çarpım pozitiftir. Öteleme ve Dönme dersindeki özgün örnek altıgenden başlar, kenar sayısı ve iki kenar arasındaki adım değiştirilebilir.

38’de iki doğrultu birbirine diktir. İzdüşüm boyları 3 ve 1 olduğundan vektörün boyu √10’dur. Doğrunun Analitiği’ndeki özgün model 4 ve 2 bileşenlerinden başlar. İşaret değişince izdüşümün yönü, uzaklık değişince vektörün boyu değişir. İki ders eşlemesi tarihsel kapsam notunu korur. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=35) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [Öteleme ve Dönme](https://kaansavukduran.github.io/yksmania/#/lesson?id=donusum-oteleme-donme) · [Doğrunun Analitiği](https://kaansavukduran.github.io/yksmania/#/lesson?id=dogrunun-analitigi)

### 2018 AYT düzlemde iz ve uzayda uzunluk

Matematik 40 fiziksel 36’da, basılı 34’te. Kaynak şekli bir düzlemi, iki eğik parçayı ve dış noktayı gösterir. Düzlemdeki her izdüşüm 2 birim, ortak dik yükseklik 4 birim olduğu için iki uzaklığın çarpımı 2² + 4² = 20. Matematik anahtarı fiziksel 50’de E. Dik Prizmalar’daki özgün örnekte düzlemdeki kenar 3 birim. Ortak yüksekliği değiştirip ikisini düzlemsel iki dik üçgen olarak açmak mümkündür. AYT Geometri dizininde ilgili dersi ve fiziksel soru sayfasını açabilen 87 kayıt var. [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=36) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50) · [Dik Prizmalar](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-dik-prizmalar-032) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-dik-prizmalar-032)

### 2018 TYT düşey okuma ve iki daire grafiği

Temel Matematik 13–15 fiziksel 25 (basılı 23), 20–22 fiziksel 27 (basılı 25). Fiziksel 42’deki Temel Matematik anahtarı **C, A, B** ve **E, E, A**. 14’te üç çizginin sırası aynı yatay konumda ölçülür. 21’de grup başına toplam kütle payı adet payına bölünür. Özgün uygulama, düşey kılavuzu ve iki dairedeki aynı harfli dilimleri ders ve ayrı Kopya Kağıdı’nda etkileşimli gösterir. 15’in tarihsel TYT soru yeri korunur ve bileşke öğretimi için uygulamadaki AYT dersi belirtilir. [Üç çizginin sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=25) · [İki dairenin sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=27) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42) · [TTKB fiziksel 132](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=132)

### 2018 TYT dilimin payı ve köklü yükseklik

Temel Matematik 1–12 fiziksel 22–24 (basılı 20–22). Fiziksel 42 Temel Matematik anahtarı sayfa sırasıyla **D, E, B, C**, **B, C, D, A**, **B, E, B, D**. Birinci soruda bütünün 1/4’ü üçe bölünür ve bir pay 1/12 olur. Üçüncü soruda yükseklik sınırları 1,5 m ve 2 m. Verilen adaylardan √3 bu aralıktadır. Özgün ders örneklerinde altı dilim ve 1,6–2,2 metre aralığı kullanılır. İki model anlatım, örnek adımı ve ayrı Kopya Kağıdı’nda açılır. [Fiziksel 22](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=22) · [Fiziksel 23](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=23) · [Fiziksel 24](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=24) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

### 2018 TYT cetvel ve terazi

Temel Matematik 7 fiziksel 23 (basılı 21), 10 fiziksel 24 (basılı 22). Fiziksel 42’de doğrulanan cevaplar **D** ve **E**. Cetvel sorusunda üst gövdenin 11,6 cm’lik sağ ucu ile ikinci alt cetvelin 6,6 cm’deki sıfırı arasında 5 cm var. Terazi sorusunda 20 g sağdan sola geçince sağ kefeye 40 g eklemek dengeyi kurar. Uygulamadaki özgün modeller, aynı ilişkileri değiştirilebilir cetvel boşluğu ve iki farklı ağırlıkla Temel Kavramlar, Birinci Dereceden Denklemler ve ilgili Kopya Kağıtlarında gösterir. [Cetvel](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=23) · [Terazi](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=24) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

### 2018 TYT Matematik kitapçığının 40 sorusu

Fiziksel 22–33 (basılı 20–31) arasındaki bütün Temel Matematik sayfaları ile fiziksel 42’deki yanıt sütunu görsel olarak karşılaştırıldı. Son 13 soru adresi eklendi. 27. sorunun oklarla sıralaması Basit Eşitsizlikler’e, 29. sorunun birlikte gerçekleşen iki tartım sonucu Olasılık’a bağlandı. 28. sorunun basamaklı yol sayısında ders ve çizim çalışması açık.

18. soruda 150 m² konutun satış geliri 480.000 TL, bu bedelle alınan 24 dönüm arsanın kârı 120.000 TL. 25. sorudaki 6 ve 9 bardaklı kulelerin toplamını 18 bardak paylaşınca ilk bardağın boyu, sonraki her artışın dört katı olur. Buna göre 8 ve 12 bardak 23 bardaklı kuleyle aynı toplam yüksekliği verir. Uygulamadaki özgün tablo ve kule çizimi farklı sayılarla aynı becerileri anlatımda ve ayrı Kopya Kağıtlarında işler. [Birim fiyat tablosu](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=26) · [Bardak kuleleri](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=28) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

### 2018 TYT oklarla sıra ve basamak yolları

Temel Matematik 27 fiziksel 29 (basılı 27), 28 fiziksel 30 (basılı 28). Fiziksel 42 anahtarında sırasıyla **E** ve **C**. Ok sorusunda A ve E, 6 ile 7’yi iki sırada alabilir. G = 4 olduğundan A + E + G her iki durumda 17. Basamak sorusundaki dört inişin her birinde iki geçerli yol seçeneği var. Toplam 16 yol, varışa göre 1, 4, 6, 4 ve 1 olarak dağılır. Derslerde özgün örnekler bu iki yapıyı etkileşimli çizim ve ayrı Kopya Kağıdı çözümüyle anlatır. [Ok çizimi](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=29) · [Basamak çizimi](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=30) · [Anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

### 2018 TYT tuş konumları ve iki tartım

Temel Matematik 23 fiziksel 28 (basılı 26), 29 fiziksel 30 (basılı 28). Fiziksel 42 anahtarında ikisi de **D**. 23. sorudaki tuş eşlemesinde 29 ikinci makinede 83 olur. 95 − 83 = 12, ilk makinede 78’e döner. İlk toplam 29 + 78 = 107. 29. sorunun eşit ölçüm çiftleri, daha hafif kişinin fazla ve ötekinin doğru ölçülmesi veya birincinin doğru ve ötekinin eksik ölçülmesidir. İki bağımsız çiftin toplamı %10 + %15 = %25. Konu anlatımı ve ayrı Kopya Kağıdı, yeni sayılarla iki tuş düzenini ve üçe üç olasılık tablosunu açar. [Tuş düzenleri](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=28) · [Tartım sorusu](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=30) · [Anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

### 2018 TYT iki gölge ve katlanan alan

Temel Matematik 31 fiziksel 30 (basılı 28), 34 fiziksel 31 (basılı 29). Fiziksel 42 anahtarı **C** ve **D**. 31. soruda ortak gölge uzunluğu s ise sol lambaya uzaklık 2s, sağ lambaya uzaklık 4s. Direkler arası 9 m olduğundan s = 1,5 m. 34. soruda üst sağ A tek kat, üst sol B ve alt sağ D ikişer kat, alt sol C dört kattır. İlk alan a + 2b + 4c + 2d. Uygulamadaki özgün modellerde çubuğun yeri ve kat genişliği değiştirilebilir. Ölçüler ile çizim aynı bağıntıdan üretilir. [İki lamba](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=30) · [Katlama](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=31) · [Anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

### 2018 TYT Fen kitapçığının 20 sorusu

Fen Bilimleri testinin fiziksel 34–40 (basılı 32–38) arasındaki yedi sayfası ve fiziksel 42 cevap sütunu karşılaştırıldı. Kimya ve Biyoloji’deki son 13 soru adresi kodda yerini aldı. Bağ türlerini karşılaştıran 10. soruda fiziksel 37’deki tablo A seçeneğine çıkar. İki zarlı taşıma çizimi olan 16. soruda fiziksel 39’daki ortak özellik zar proteinidir, cevap B. Özgün modeller ve çözümlü Kopya Kağıtları aynı becerileri farklı taneciklerle çalıştırır. [Bağ tablosu](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=37) · [Zar çizimi](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=39) · [Anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

### 2018 TYT kitapçığının 125 soru kaydı

Kitapçığın 42 fiziksel sayfası kontrol edildi. Kapak ve açıklama 1–2, Türkçe 3–15, Sosyal Bilimler 16–21, Temel Matematik 22–33, Fen Bilimleri 34–40, sınav kuralları 41, cevaplar 42. Dört testte sırasıyla 40, 25, 40 ve 20 olmak üzere 125 fiziksel soru adresi ve anahtar uyuşuyor. Sosyal 21–25, kitapçığın din dersini yasal olarak almak zorunda olmayan veya farklı müfredatla alan adaylara açtığı ek felsefe sorularıdır. Bu 125 kayıt 125 soruluk tek aday oturumu anlamına gelmez.

Sosyal 8’de fiziksel 17’deki 12 aylık yağış/sıcaklık grafiğinin yanıtı A, Kayseri. Uygulama, MGM’nin ayrı 1991–2020 Kayseri normalleriyle aynı grafik okuma becerisini öğretir. Resmî sorunun görseli kendi kitapçık sayfasından açılır. Bu çalışma soru sayfalarını ve anahtarı doğrular. Kitapçığın bütün özgün öğretim karşılıklarının ve soru görsellerinin aktarımı açık. [Kitapçık](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf) · [İklim grafiği](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=17) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

[Derslere göre şekil, grafik, tablo ve harita biçimleri](KONU_KAPSAMI.md#ösym-kitapçıklarındaki-görsel-soru-kayıtları)

### 2019 TYT Türkçe sayfaları

2019 TYT Türkçe’nin 40 kaydı fiziksel 3–16, basılı 1–14 ve fiziksel 43’teki cevap anahtarıyla karşılaştırıldı. Fiziksel 6’daki 13. sorunun seçenekleri dört sözcük türünü sütun sırasına göre verir. Fiziksel 8’deki 21. soru aynı olgunun ayrıntıları ile odak dışı cümleyi ayırmayı ölçer, anahtar A. İlgili özgün ders ve Kopya Kağıdı, bir cümle çıkarıldığında kalan gönderme bağlarını gösterir. [İlk Türkçe sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=3) · [13. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=6) · [21. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=8) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=43)

### 2019 TYT Sosyal Bilimler sayfaları

Sosyal Bilimler’in 25 kaydı fiziksel 17–23, basılı 15–21 ve fiziksel 43’teki cevap anahtarıyla karşılaştırıldı. Fiziksel 18’deki 7. soruda Kaliforniya ve güneybatı Avustralya I ve IV, anahtar B. Özgün ders haritasında dört kıyı ayrı seçilir. Kaliforniya ve güneybatı Avustralya’da yaz kuraklığının takvimi farklıdır, bitki yapısı benzerdir. 125 kitapçık adresi doğrulandı. Görsel rolleri ve uygulama karşılıkları için denetim sürüyor. [İlk sosyal sayfa](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=17) · [7. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=18) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=43)

Fiziksel 18’deki 6. sorunun boş iki kutusu nüfus ve siyasi coğrafyadır, anahtar A. Özgün şema, fiziki ve beşerî dalları aynı havzadaki altı araştırma sorusuyla karşılaştırır. Bir kutu seçildiğinde ilgili araştırma açılır. Aynı şema Kopya Kağıdı’nda ve çözümlü örnekte de bulunur. [6. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=18) · [TTKB 9.1.1–9.1.2](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=112)

Fiziksel 19’daki 9. sorunun lejantında Umman 75–79 yıl sınıfında, anahtar C. Altı ülkenin renk sınıfı temel alınarak ülke sınırı ve aralık okuma örneği hazırlandı. Bu, 2019 kitapçığındaki 2020–2025 tarihli erkeklerde doğuşta beklenen yaşam süresi tahminidir. Aynı sınıfta iki ülkenin kesin değerini karşılaştırmak için ek veri gerekir. Ülke sınırları Natural Earth v5.1.2 kamu malı verisinden alınmıştır. [9. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=19) · [Natural Earth veri sürümü](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson)

### 2019 TYT Matematik sayfaları

43 sayfalık 2019 TYT kitapçığı SHA-256 e6c3e63b42aa50a2eb1358f6a3dad83db289e5670a83d0dad9c1a38cdfce98e5. Temel Matematik’in 40 kaydı fiziksel 24–34, basılı 22–32 ve fiziksel 43’teki cevap anahtarıyla karşılaştırıldı. 32 yeni fiziksel adres eklendi. 7. soru kaynak anahtarındaki iptal durumunu korur. 33. soru Kümeler’e bağlandı. Ön yüzün 4 açık büyük karesinin her birinde arka dama deseninden 2 açık küçük kare vardır. 28 kapalı karenin 35 birim²’lik alanı verildiğinde 8 açık karenin alanı 10 birim² olur, anahtar E. Öğretim örneğinde arka desen ters çevrilince açık karelerin yeri değişir ve toplamları korunur. [İlk matematik sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=24) · [33. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=32) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=43)

Fiziksel 31’deki 29. soru Kombinasyon’a bağlandı. Sabah için 70 ekip seçimi arasından en deneyimli üçünün birlikte olduğu 10 durum çıkarılır. Sonuç 60, anahtar D. 30. soru Olasılık’a bağlandı. Dört sayı kartı altı eş olası çift verir. Kaynaktaki iki çiftin toplamı 18, anahtar C. Özgün alıştırma farklı dört değer kullanır. Kartlar kökte, ilk eşleşmeler ipucunda ve tüm çiftler çözümde açılır. [29. ve 30. sorular](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=31) · [TTKB 10.1.1–10.1.2](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=133)

Fiziksel 25’teki 6. soru Mutlak Değer’e bağlandı. Ana caddeye dik uzaklıklar ağaçları tanımlar. Ara sokağa dik uzaklıklar armut, elma, ceviz sırasını verir, anahtar B. Özgün bahçe modelinde koordinatlar verilidir. C yatay hareket ederken ana yola uzaklığı değişir ve ara yola uzaklığı sabit kalır. [6. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=25) · [TTKB 9.3.3.3](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127)

Fiziksel 30’daki 25. soru Sayı Problemleri’ne bağlandı. Kaynakta dıştaki sarı ve mavi sayılarının farkı 9 − 4 = 5. İç fark 2 eklenince yedi tekrar ve 42 boncuk çıkar, anahtar C. Özgün model iki ucu, bir tekrarı ve iç farkı ayrı adımda gösterir. [25. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=30)

Fiziksel 27’deki 14 ve 15. soruların ikisi de A anahtarıyla doğrulandı. 14’te verilen iki eşitlik g(1) = 0 ve f(2) = 0 verir. 15’te önce iç fonksiyon okunur, çıktı öbür grafiğin girdisi olur. 2019 TYT kayıtları AYT Fonksiyonlar’da ayrı geçmiş TYT başlığıyla açılır. Özgün çizim ve örnek iki hesap sırasını farklı doğrularla gösterir. 2027 için TYT kapsam yerleşimi açık. [14–15. sorular](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=27) · [TTKB 10.2.2](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=135)

Fiziksel 31’deki 31. sorunun açık ve katlı kâğıt şekilleri ile D anahtarı kontrol edildi. Kat izi üzerindeki D için |DA| = |DB|. Kaynakta ∠BAD = 40°, ∠CAD = 40° ve ∠ACD = 60° olduğundan ∠ADC = 80°. Böylece |AE| < |AD| = |BD| < |AC|. Üçgende Açılar’daki özgün dik üçgen, açı değiştikçe bu sıralamanın hangi koşulda değiştiğini gösterir. [İki kaynak şekli](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=31) · [Anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=43)

### 2019 TYT Fen sayfaları

Fen Bilimleri’nin 20 kaydı fiziksel 35–41, basılı 33–39 ve fiziksel 43’teki cevap anahtarıyla karşılaştırıldı. Kimya ve Biyoloji için 13 fiziksel adres eklendi. 19. soru fiziksel 41’deki soy ağacı ve D anahtarıyla doğrulandı. Soy Ağaçları öğretim örneğinde iki olası anne genotipi ayrı seçilir. Taşıyıcı annede çocuğun olasılığı 1/2, diğerinde 0 ve iki dalın birleşik olasılığı 1/4. [İlk fen sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=35) · [19. soru](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=41) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=43)

### 2025 ve 2026 TYT Matematik · fonksiyon, kombinasyon ve olasılık

| Kitapçık | Soru | Fiziksel sayfa | Anahtar | Uygulamadaki bağlantı |
| --- | ---: | ---: | --- | --- |
| 2025 TYT | 13 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=27) | C | AYT Fonksiyonlar, geçmiş TYT soruları |
| 2025 TYT | 27 | [31](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=31) | B | Sayı Problemleri |
| 2025 TYT | 30 | [32](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=32) | B | Olasılık |
| 2026 TYT | 12 | [28](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=28) | B | AYT Fonksiyonlar, geçmiş TYT soruları |
| 2026 TYT | 28 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=33) | B | Sayı Problemleri |
| 2026 TYT | 29 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=33) | B | Kombinasyon |
| 2026 TYT | 30 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=33) | A | Olasılık |

2026 TYT 29’da tabloda dört ve üç seçenek var. Birer, ikişer, üçer seçim için yasak çift çıkarılınca 11 + 12 + 1 = 24. Özgün Kombinasyon örneği iki üçlü liste kullanır. Grafik ve seçilebilir tablo, ders ile ayrı Kopya Kağıdı’nda gösterilir. 2025 TYT 30’da 15 ikilinin 6’sı iki hedef kişiyi de dışarıda bırakır. 2026 TYT 30’da 300 ikilinin 3’ü iki kusurlu örnek içerir. Kusurlu üç örnek kalınca 22 kusursuz örnekten 231 ikili ve %77 çıkar. [2025 cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=43) · [2026 cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=45)

2026 TYT 28’in koridorunda her çıkışın önünde dört oda var. Yolda toplam 20 ancak üç farklı numarayla, 5 + 7 + 8 ile oluşur. Oda numaraları 1–8 arasında birer kez kullanılarak iki yol toplamı denetlendi. Seçeneklerdeki 5, 7, 8 ve 9 mümkün, 6 mümkün değil. Özgün derste her kanatta üç oda bulunur. Seçilen oda, geçilen odalar ve ayrı çıkış yönleri aynı çizimden okunur. [Koridor şekli](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=33)

2025 TYT 27’de 61 ile üst komşusu 70 toplam 131 verir. İki satır arasındaki numaralar 65 ve 66’dır. Sütun sayısı 65’in böleni olmalı. En az iki sütun ve altta bir satır bulunması 1 ile 65’i, 60 ve 61’in aynı satırda olması 5’i eler. 13 sütunda önceki sınır 52, alt satırla ortak toplam 105 ve aranan 44’tür. Özgün altı sütunlu model farklı satır çiftlerinin toplamını aynı çizimde karşılaştırır. [Dolap şekli](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=31)

### 2025 TYT Fen Bilimleri sayfaları

Fen Bilimleri’nin 20 sorusunun fiziksel sayfası 36–41, kitapçıkta basılı 34–39. Kimya ve Biyoloji’den 13 eksik adres, şekiller ve fiziksel 43’teki yanıt sütunu karşılaştırılarak tamamlandı. 10. soru etkileşim tablosu, 13. soru donma tablosu, 15. soru zar kesiti, 19. soru soy ağacı içeriyor. Bu adres denetimi bütün uygulama karşılıklarının tamamlandığını göstermez. [İlk fen sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=36) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=43)

Fiziksel 40’taki 13. soruda saf su, K ve L’nin donma başlangıçları 0, −1,86 ve −3,72 °C. Sabit çözücüde yalnız II doğru, anahtar B. Uygulamadaki mevcut özgün şeker ve tuz sorusunda verilenler ve i değerleri kökteki tabloda. İlk ipucu iki işleme yönlendirir. Tanecik molü ve donma alçalması oranı ayrı çözüm adımlarında görünür. [Donma tablosu](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=40)

2025 TYT Fen 15’in fiziksel 40’taki çizimi, I glikoprotein, II kolesterol, III taşıyıcı, IV kanal ve V fosfolipit olarak okundu. V için lipoprotein ve reseptör denildiği için anahtar E. Uygulamadaki özgün zar kesitinde beş yapı yeni numara sırasıyla ayrı seçilir. Aynı çizim ders ile ayrı Kopya Kağıdı’ndaki çözümlü örnekte kullanılır. [Zar kesiti](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=40)

2025 TYT Fen 19’un soy ağacında 2 numara aa. Etkilenen kızı 4, annesi 1’in de a verdiğini kanıtlar. Etkilenmemiş oğlu 5 babadan a, anneden A aldığı için Aa. 6 aa ise 5 ve 6’nın her çocuğu en az bir a taşır. 3 numaranın AA veya Aa olduğu kesinleşmediğinden II zorunlu çıkmaz. Fiziksel 43 anahtarı C. Uygulamadaki özgün soy ağacı aynı çıkarımı farklı kişilerle gösterir, çocuk sonuçları AA ve Aa eş için ayrı açılır. [Soru çizimi](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=41)

2025 TYT Fen 15’teki taşıyıcı yapı, mevcut özgün glikoz sorusunda verilenlerden yararlanarak çizildi. Soru kökünde 6 ve 2 birim ile taşıyıcı var. İpucu derişim, yön ve enerji gözlemini ayırır. Net ok ve kolaylaştırılmış difüzyonla uyumluluk gerekçesi çözüm açılınca görünür. [ÖSYM zar çizimi](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=40)

### 2026 TYT 36 · Deltoid ve dik üçgen

Fiziksel 35. sayfada iki şekil ve fiziksel 45. sayfada B anahtarı görüldü. Birincil uygulama karşılığı Yamuk ve Deltoid, ortak karşılık Dik Üçgen. Üç kanadın kısa kenarı 6 ve uzun kenarı 14. Ortak 120° açıdan 3 ve 13 birimlik köşegen parçaları bulunur. [Kaynak görsel](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=35)

### 2025 TYT kutu, grup ve yol problemleri

Üç soruda verilenler ve Matematik cevap anahtarı asıl kitapçıkta incelendi. Üçü de Sayı Problemleri’ne bağlandı. Kutu sorusunun kökü ve seçenekleri şekillidir. Ders ve Kopya Kağıdı, aynı beceriyi farklı sayılarla çizimler ve tablo üzerinden öğretir. Diğer iki soru, koşulların karşılaştırıldığı özgün grup ve yol çizimlerine bağlanır. Sınav şekil ve şıkları asıl soru sayfasında bulunur.

| 2025 TYT soru | Fiziksel sayfa | Basılı sayfa | Anahtar sayfası / şık | Uygulama karşılığı |
| --- | --- | --- | --- | --- |
| 9 | [26](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=26) | 24 | 43 / A | Kutu adedi, parça toplamı ve eldeki stok |
| 20 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=29) | 27 | 43 / B | Eşit toplam ve grubun zorunlu fişi |
| 25 | [31](https://dokuman.osym.gov.tr/pdfdokuman/2025/YKS/TSK/yks_tyt_2025_kitapcik_d250.pdf#page=31) | 29 | 43 / D | İki uçtan çıkışta geçilen kutuların renkleri |

TYT Matematik’in doğrudan bağı olmayan dokuz kaydı güncel TYT anlatımına eklenmeden ilgili tarihsel AYT derslerinden açılır. Doğrudan ve tarihsel bağların her biri ders ve sınav başlığını korur.

### 2021 ve 2022 AYT Matematik ilk sayfa

Her iki kitapçığın Matematik 1–4. soruları fiziksel 26 ve basılı 24. sayfada. Eldeki kitapçıkların matematik cevap anahtarları fiziksel 49 ve 50’de doğrulandı. Her kayıt kendi AYT başlığı ve ayrı ortak ders bağlantısıyla açılır. [2021 soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=26) · [2021 anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=49) · [2022 soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=26) · [2022 anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=50)

| Yıl / soru | Cevap | Ortak ders becerisi |
| --- | --- | --- |
| 2021 / 1 | E | Üslü sayılarda asal tabanların kuvvetleri ve tam sayı koşulu |
| 2021 / 2 | D | Bir sayıyı bölen farklı asalların olası kümesi |
| 2021 / 3 | A | İki bilinmeyenli doğrusal sisteme dönüştürme |
| 2021 / 4 | A | EBOB ve EKOK için ortak çarpan ve aralarında asal katsayılar |
| 2022 / 1 | C | İki tabanın kuvvetlerini sırasıyla deneme |
| 2022 / 2 | B | Ardışık tam sayılarda sıfırın yeri ve işaret |
| 2022 / 3 | C | Faktöriyel kısaltma ve en küçük ortak kat |
| 2022 / 4 | A | İki yeni asal çarpanın ortak ve ayrı etkileri |

0.576.0 adayı asal kuvvetlerin farkını Üslü Sayılar’a, ortak faktöriyeli Faktöriyel ile EBOB ve EKOK’a bağlar. Özgün çizimler ilgili Kopya Kağıdı’nda da çalışır. 25 dosyada 3.555 birim kontrolü, 13 tarayıcı akışı ve 320 pikselde çevrimdışı kullanım doğrulandı.

### 2021 ve 2022 AYT kümeler, mantık ve sayma

İki kitapçığın Matematik sayfaları ve her yılın cevap anahtarı görsel olarak incelendi. 2022 / 12’de ayrık koordinat noktaları, 2022 / 15’te ise kap ve kapak sayıları şeklin içinde verilir. Özgün ders çizimleri bu bilgileri farklı küme ve kap verileriyle öğretir, kaynak sayfası bağlantıda açılır.

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar fiziksel sayfası / şık | Ortak ders |
| --- | --- | --- | --- | --- |
| 2021 / 8 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=27) | 25 | 49 / E | Mantık, bileşik önermeden koşul çıkarma |
| 2021 / 11 | [28](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=28) | 26 | 49 / A | Kartezyen çarpımda birleşim ve eleman sayısı |
| 2021 / 14 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=29) | 27 | 49 / D | Koşullu olasılık, uygun çiftlerin oluşturduğu payda |
| 2021 / 15 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=29) | 27 | 49 / D | Kombinasyon, seçim kapasitesini karşılaştırma |
| 2021 / 16 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=29) | 27 | 49 / C | Binomda katsayılar toplamı ve istenen terim |
| 2022 / 8 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=27) | 25 | 50 / D | Mantık, koşullu önermenin yanlışlık koşulu |
| 2022 / 12 | [28](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=28) | 26 | 50 / C | Kartezyen çarpım grafiğinde satır ve ortak sütun |
| 2022 / 13 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=29) | 27 | 50 / C | Binomda simetrik terimlerin katsayıları |
| 2022 / 14 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=29) | 27 | 50 / A | Kombinasyon, sınırı sağlayan ayrık çiftler |
| 2022 / 15 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=29) | 27 | 50 / C | Olasılık, nesneler arasındaki uyum tablosu |

0.577.0 adayında 26 dosyada 3.570 birim kontrolü ve 16 tarayıcı akışı geçti. Nokta sayısı, koşullu çiftlerin paydası ve uygun kap eşleşmeleri aynı verilerden hesaplanır. Üç çizim ve on kaynak bağlantısı, ders ve ayrı Kopya Kağıdı akışlarında 320 pikselde çevrimdışı denendi.


### 2021 ve 2022 AYT çember ve daire

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar fiziksel sayfası / şık | Ortak ders |
| --- | --- | --- | --- | --- |
| 2021 / 35 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=35) | 33 | 49 / B | Daire, yarıçaptan görünen kirişe geçiş |
| 2021 / 37 | [36](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36) | 34 | 49 / C | Çember, ortak merkez uzaklığında teğetlik |
| 2022 / 35 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=35) | 33 | 50 / C | Çember, kiriş ve merkezden indirilen dikme |

0.578.0 adayında 27 dosyada 3.577 birim kontrolü ve 17 tarayıcı akışı geçti. İki özgün çizim, ölçü değiştikçe kiriş ve teğetliği yeniden hesaplar. Ders ve ayrı Kopya Kağıdı aynı çizimi 320 pikselde çevrimdışı açar. Çizimle etkileşim öğrenci kaydına ilerleme yazmadı.

### 2021 ve 2022 AYT koni hacmi

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar fiziksel sayfası / şık | Ortak ders |
| --- | --- | --- | --- | --- |
| 2021 / 40 | [36](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36) | 34 | 49 / B | Silindirin ikinci ucunun koniye dönüşmesinde hacim farkı |
| 2022 / 40 | [37](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=37) | 35 | 50 / D | Aynı hacimdeki iki koninin dik kesitinden tepe yüksekliği |

Kitapçıklardaki önce ve sonra çizimi ile ortak dik kesit ayrı ayrı kontrol edildi. Ders ve Kopya Kağıdı için farklı ölçülerle iki özgün etkileşim üretildi. 0.579.0 adayında 28 dosyada 3.581 birim kontrolü ve 18 tarayıcı akışı geçti. 320 pikselde çevrimdışı açılış, klavyeyle ölçü değiştirme ve öğrenci kaydının korunması doğrulandı.

### 2021 ve 2022 AYT iç teğetlik ve kadran

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar fiziksel sayfası / şık | Ortak ders |
| --- | --- | --- | --- | --- |
| 2021 / 36 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=35) | 33 | 49 / A | Çokgenler, üç farklı açıklıktan kürenin temassız geçişi |
| 2022 / 36 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=35) | 33 | 50 / E | Çemberde açı ve kiriş, eşit aralıkların dik üçgene dönüşmesi |

Kaynakta açıklıkların büyüklükleri ve saat işaretleri şekilden okunur. Adayda özgün ölçülerle her açıklığın iç teğet çapı ve kadranın paralel kirişleri çizilir. 0.580.0 için 29 dosyada 3.585 birim kontrolü ve 19 tarayıcı akışı geçti. Şekiller, değişen değerlerin sonucu ve Kopya Kağıdı 320 pikselde çevrimdışı doğrulandı.

### 2021 ve 2022 AYT analitik geometri ve dönüşüm

| Yıl / soru | Fiziksel sayfa | Basılı sayfa | Anahtar fiziksel sayfası / şık | Ders |
| --- | --- | --- | --- | --- |
| 2021 / 38 | [36](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36) | 34 | 49 / A | Yansıma ve simetri, bir sabit noktadan iki olası görüntü |
| 2021 / 39 | [36](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36) | 34 | 49 / D | Çemberin analitiği, eğim değişirken iki kesişim |
| 2022 / 32 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=34) | 32 | 50 / B | Öteleme ve dönme, sabit açılarla dönen iki ışının dikliği |

İki analitik soru için farklı ölçülerle etkileşimli çizimler, dönen iki ışın için özgün bir adım karşılaştırması eklendi. 0.582.0 adayında 30 dosyada 3.593 birim kontrolü geçti. Tarayıcı paketinde 22 mevcut akış geçti. Yeni akışta saptanan etiket çakışması giderildi ve üç modelin mobil ders ile Kopya Kağıdı akışı aynı denetimle çevrimdışı tekrar geçti.

### 2021 ve 2022 AYT geometri kitapçık sayfaları

0.584.0 adayı, iki yılın Geometri dizinindeki 18 satırı ilgili derse ve fiziksel PDF sayfasına bağlar. Cevaplar asıl kitapçıkların Matematik cevap anahtarında kontrol edildi.

| Yıl | Soru numaraları | Fiziksel sayfa | Basılı sayfa |
| --- | --- | ---: | ---: |
| 2021 | 32, 33 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=34) | 32 |
| 2021 | 34, 35, 36 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=35) | 33 |
| 2021 | 37, 38, 39, 40 | [36](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=36) | 34 |
| 2022 | 32, 33 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=34) | 32 |
| 2022 | 34, 35, 36 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=35) | 33 |
| 2022 | 37, 38, 39 | [36](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=36) | 34 |
| 2022 | 40 | [37](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=37) | 35 |

2022 / 39’daki ayrılma ve yeniden birleşme çizimi, farklı ölçülerle özgün bir etkileşim olarak Dik Prizmalar dersi ve Kopya Kağıdı’nda açılır. İnce uçlar üst üste geldiğinde hacmin sabit kalışı ve dış yüzeyin değişimi aynı boyutlardan hesaplanır. 32 dosyada 3.598 birim kontrolü ve 11 tarayıcı akışı geçti. 320 pikselde çevrimdışı açılış, klavye ve öğrenci kaydı sınandı.

### 2021 ve 2022 AYT trigonometri

| Yıl | Matematik sorusu | Fiziksel sayfa | Basılı sayfa | Cevap anahtarı |
| --- | ---: | ---: | ---: | --- |
| 2021 | 31 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=34) | 32 | Fiziksel 49, D |
| 2022 | 31 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=34) | 32 | Fiziksel 50, E |

0.586.0’da 2021 kaydı Trigonometrik Fonksiyonlar ve Toplam, Fark ve Yarım Açı Formülleri’ne, 2022 kaydı Toplam, Fark ve Yarım Açı Formülleri’ne doğrudan bağlanıyor. Özgün modellerde kiriş uzunluklarından yarım açı oranı, ışınların eğimlerinden açı farkı bulunuyor. İki model de kendi dersinde ve Kopya Kağıdı’nda açılıyor. 33 dosyada 3.603 birim denetimi ve 13 tarayıcı akışı geçti. İki model 320 pikselde, klavyeyle ve çevrimdışı denendi.

### 2023 AYT geometri konu yerleşimleri

| Matematik sorusu | Fiziksel sayfa | Basılı sayfa | Anahtar | Ders |
| ---: | ---: | ---: | :---: | --- |
| 31 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=33) | 31 | C | Çemberde Açı ve Kiriş, Trigonometrik Oranlar |
| 32 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=33) | 31 | A | Üçgenlerde Eşlik ve Benzerlik |
| 33 | [33](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=33) | 31 | E | Üçgende Açılar |
| 34 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=34) | 32 | C | Dik Üçgen |
| 35 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=34) | 32 | B | Daire ve Daire Dilimi |
| 36 | [34](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=34) | 32 | E | Çemberde Açı ve Kiriş |
| 39 | [35](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=35) | 33 | B | Öteleme ve Dönme |
| 40 | [36](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=36) | 34 | C | Dik Prizmalar |

Cevaplar fiziksel 50. sayfadaki Matematik sütunundan doğrulandı. 37 ve 38’in önceki ders bağlarıyla birlikte 2023 Geometri dizinindeki on soru ilgili dersten açılır. 32. sorudaki benzerlik ilişkisi, kendi örneğinde iki ile beş şerit arasında eşit yükseklik ve eşit alanı karşılaştıran bir çizimle çalışılır. [Matematik cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=50)

Çizim, ders ve Kopya Kağıdı’nda 320 pikselde çevrimdışı çalıştı. Şerit sayısı ve kesim türü klavyeyle değişti. 45 birim denetimi ve yedi tarayıcı akışı geçti. [Öğrenci akışı](../tests/e2e/triangle-area-bands589.spec.ts)

### 2019 ve 2020 AYT matematik kitapçığının son on sorusu

| Yıl | Matematik soruları | Fiziksel sayfalar | Cevap anahtarı |
| --- | --- | --- | --- |
| 2019 | 31, 32–35, 36–39, 40 | [33–36](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=33) | [49](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=49) |
| 2020 | 31, 32–33, 34–36, 37–40 | [32–35](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=32) | [48](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=48) |

20 fiziksel sayfa bağlantısı ve 12 konu bağı eklendi. AYT Geometri dizinindeki 87 kayıt kendi kitapçık sayfasını açıyor. Dördünde tarihsel konu yerleşimi açık. 2020 / 31’de ölçülen iki eğik uzaklıktan ortak dik kenarı ayırma yöntemi özgün bir çizim ve örnekle çalışılır. [Dik Üçgen dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-dik-ucgen-031) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031)

107 birim denetimi ve sekiz tarayıcı akışı geçti. İki üçgen çizimi 320 pikselde, büyük yazıyla ve çevrimdışı ders ile Kopya Kağıdı’ndan açıldı. [Öğrenci akışı](../tests/e2e/sensor-right-triangle590.spec.ts)

### 2023 AYT temel matematik ve tezgâh düzeni

Fiziksel 26–28 ile Matematik anahtarının bulunduğu fiziksel 50 karşılaştırıldı. Önceden fiziksel adresi olan dokuz kayıt ilgili ortak derslere bağlandı.

| Sorular | Fiziksel / basılı sayfa | Anahtar | Ortak dersler |
| --- | --- | --- | --- |
| 5–8 | [26](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=26) / 24 | D, E, D, C | Eşitsizlik, mutlak değer, bölünebilme ve asal sayılar |
| 9, 10, 12 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=27) / 25 | A, E, A | Kartezyen çarpım, mantık ve binom |
| 13, 14 | [28](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=28) / 26 | B, B | Permütasyon ve olasılık |

13. sorudaki iki sıra üç sütun ve sabit arka orta yerleşimi, farklı fiyatlarla etkileşimli tezgâh çiziminde çalışılır. Her ön orta seçimi için altı sol sütun çifti oluşur. Aion’un mevcut Sıralı Sahne Biletleri bölümünde aynı model inceleme sırasında açılır. [Permütasyon](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-mat-permutasyon-kaynak-032) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-mat-permutasyon-kaynak-032) · [Hikâye](https://kaansavukduran.github.io/yksmania/#/academy?id=sirali-sahne-biletleri) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_ayt_2023_kitapcik_g5A2H.pdf#page=50)

### 2024 AYT ortak matematik ve eş merkezli kartlar

| Sorular | Fiziksel / basılı sayfa | Anahtar | Ortak dersler |
| --- | --- | --- | --- |
| 8 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=27) / 25 | A | Kartezyen çarpım |
| 9 | [28](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=28) / 26 | B | Mantık ve kümeler |
| 14–16 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=29) / 27 | C, B, E | Permütasyon, olasılık ve binom |

14. soruda üstten görünmeyen tam bir kart aranır. On farklı kartta küçük ve büyük yarıçap çiftini seçmenin 45 yolu vardır. Seçilen küçük kart büyük olanın hemen altına gelir. Görünen diğer kartlar küçükten büyüğe sıralanır. Uygulamadaki beş kartlı özgün model aynı sırayı yandan, görünen halkaları üstten gösterir. [Permütasyon](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-mat-permutasyon-kaynak-032) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-mat-permutasyon-kaynak-032) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=49)

### 2019 AYT ortak matematik · Venn bölgeleri ve koltuklar

| Sorular | Fiziksel / basılı sayfa | Anahtar | Ortak dersler |
| --- | --- | --- | --- |
| 2–4 | [26](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=26) / 24 | E, D, E | Temel Kavramlar, sayı basamakları, bölünebilme, kümeler ve asal sayılar |
| 5–6 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=27) / 25 | A, B | Sayı basamakları ve mantık |
| 11 | [28](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=28) / 26 | B | Mutlak değer |
| 18–20 | [30](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=30) / 28 | E, B, A | Kümeler, permütasyon ve olasılık |

4. soruda ortak asal 5, diğer asallar 7 ve 11. İki farklı asal çifti üçüncü kümenin dışındaki iki ayrı bölgede görünür. Özgün Venn çiziminde farklı asallar ve sayılar üzerinde her bölünebilme koşulu ayrı denetlenir. 19. soruda altı koltukta 15 sırasız çiftin 4’ü yan yana, 3’ü karşı karşıyadır. Kalan 8 çiftten 8 × 2 × 4! = 384 düzen çıkar. Etkileşimli masada sıra başına koltuk ve çift türü değiştirilebilir. [Kümeler](https://kaansavukduran.github.io/yksmania/#/lesson?id=kumeler) · [Permütasyon](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-mat-permutasyon-kaynak-032) · [Matematik cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=49)

### 2020 AYT ortak matematik · çokgen işlemleri

| Sorular | Fiziksel / basılı sayfa | Anahtar | Ortak dersler |
| --- | --- | --- | --- |
| 1–4 | [25](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=25) / 23 | B, B, E, D | Temel Kavramlar, Asal Sayılar ve Üslü Sayılar |
| 5–9 | [26](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=26) / 24 | D, B, D, A, E | Eşitsizlik, mutlak değer, basamak ve denklem, Kartezyen Çarpım ve Kümeler |
| 12 | [27](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=27) / 25 | B | Üslü Sayılar |
| 17 | [29](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=29) / 27 | E | Binom |
| 25–26 | [31](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=31) / 29 | D, D | Kombinasyon ve Olasılık |

4. soruda sekizgen ve altıgen iki çarpım listesine dönüşür. Ortak altı çarpan sadeleşince 5 × 12 = 60 kalır. Üç kenarlı, içinde 2 yazan seçenek 3 × 4 × 5 ile aynı sonucu verir. Özgün örnekte sekizgen ve altıgen farklı başlangıç değerleri kullanır. Çizimde kalan uçları bulup sonuçla aynı değerdeki üçgeni seçebilirsin. [Temel Kavramlar](https://kaansavukduran.github.io/yksmania/#/lesson?id=temel-kavramlar) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-194) · [Matematik cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=48)


### 2019–2022 AYT Matematik soru adresleri

Dört Matematik testi, fiziksel soru sayfaları ve Matematik cevap sütunları karşılaştırıldı. Dört kitapçıkta 160 kaydın cevap harfi ve önceden girilmiş 80 fiziksel adres doğruydu. Kalan 80 fiziksel adres eklendi. 2018–2026 AYT Matematik testi dizinindeki 360 kaydın (273 Matematik, 87 Geometri) tamamı fiziksel soru sayfası taşır.

| Yıl | Fiziksel soru sayfaları | Basılı sayfa | Fiziksel anahtar | Yeni adres |
| --- | --- | --- | --- | ---: |
| 2019 | [26–36](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=26) | 24–34 | [49](https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/ayt_yks_2019_web.pdf#page=49) | 21 |
| 2020 | [25–35](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=25) | 23–33 | [48](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/ayt_yks_2020.pdf#page=48) | 17 |
| 2021 | [26–36](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=26) | 24–34 | [49](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=49) | 21 |
| 2022 | [26–37](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=26) | 24–35 | [50](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_ayt.pdf#page=50) | 21 |

0.603.0 adayında fiziksel sayfa ve cevap eşleşmeleri 43 birim kontrolünün parçası olarak geçti. Her yıldan bir yeni bağlantı normal soru ekranında klavyeyle açıldı. Çevrimdışı ekran doğru kitapçık adresini verdi. Dış PDF bağlantısı internet gerektirir. Toplam 8 tarayıcı akışı geçti. [Tarayıcı denetimi](../tests/e2e/ayt-math-physical603.spec.ts)
