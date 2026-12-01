# 99_ÖSYM işleme sayacı

Eski ÖSYM sınavları arşivi (Drive `02_YKS / 99_ÖSYM`) OGM/MEBİ arşivinden ayrı sayılır; çift sayım yapılmaz.
Yalnız TYT (10 ders) ve AYT Sayısal (5 ders) güncel müfredatına uyan soru kalıpları alınır. Ham PDF,
Drive kimliği ve bağlantısı depoya girmez. Çıkmış sorular uygulamada resmî soru olarak sunulmaz:
kalıp, tuzak ve öncül yapısı özgün anlatım, taktik ve özgün sorulara dönüştürülür. Kayıt yıl, sınav, test ve soru numarası taşır. Asıl kitapçıkta kontrol edilen fiziksel sayfa ayrıca bağlantı olarak açılır.

Bu bölüm 20 Kasım 2026 tarihli arşiv sayımını korur. Payda o gün Drive'da klasör klasör sayılarak doğrulandı: 10 klasör, 1.001 PDF; beyan edilen
sayıyla fark yok. Arşiv kataloğu (13 sütun, 1.001 satır) ve rehber PDF'i kökte durur, sayıya dahil değildir.
YKS dönemi kitapçıkları: 2018–2026 arası her yıl TYT ve AYT (cevap anahtarı aynı dosyada); ayrıca 2018 örnek
soru kitapçığı. 1999–2009 ÖSS, 2010–2017 YGS ve LYS aynı klasördedir.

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

0.365.0 çalışma ağacındaki 2018–2026 YKS veri dizini. Bir satırın `topic` veya `topic2` alanı varsa doğrudan konu bağı sayıldı. Ortak ders bağı, AYT Matematik veya Geometri sorusunu mevcut TYT dersine götüren ayrı kayıttır. İki tür burada çakışmıyor. Fiziksel sayfa sütunu resmî PDF’de soru sayfası kaydedilen satırları sayar. Tablo uygulama dizinini ölçer. Drive PDF sayımı, çözümlü soru sayısı ve bütün soru görsellerinin denetimi ayrı kapsamlar. [Soru dizini](../src/learning/osym/) · [2023–2026 AYT doğrulaması](OSYM_2025_2026_AYT_KITAPCIKLARI.md)

| Ders | Soru kaydı | Doğrudan konu bağı | Ortak ders bağı | Bu dizinde bağ yok | Fiziksel sayfa |
| --- | ---: | ---: | ---: | ---: | ---: |
| TYT Türkçe | 360 | 360 | 0 | 0 | 0 |
| TYT Matematik | 269 | 229 | 0 | 40 | 0 |
| TYT Geometri | 91 | 89 | 0 | 2 | 88 |
| TYT Fizik | 63 | 63 | 0 | 0 | 63 |
| TYT Kimya | 63 | 63 | 0 | 0 | 0 |
| TYT Biyoloji | 54 | 54 | 0 | 0 | 0 |
| TYT Tarih | 45 | 45 | 0 | 0 | 0 |
| TYT Coğrafya | 45 | 45 | 0 | 0 | 0 |
| TYT Felsefe | 90 | 90 | 0 | 0 | 1 |
| TYT Din Kültürü | 45 | 45 | 0 | 0 | 0 |
| AYT Matematik | 273 | 183 | 14 | 76 | 120 |
| AYT Geometri | 87 | 37 | 9 | 41 | 40 |
| AYT Fizik | 126 | 126 | 0 | 0 | 56 |
| AYT Kimya | 117 | 115 | 0 | 2 | 52 |
| AYT Biyoloji | 117 | 114 | 0 | 3 | 52 |
| **Toplam** | **1.845** | **1.658** | **23** | **164** | **472** |

TYT Geometri’deki iki satırın çözümlü öğretim örneği ayrı geçmiş soru kaydında bulunur. Fiziksel sayfa sütunundaki sıfır, bu dizinde sayfa bilgisi bulunmadığını gösterir. [TYT Geometri kaynak eşleşmeleri](OSYM_TYT_GEOMETRI_SORU_SAYFALARI.md)
