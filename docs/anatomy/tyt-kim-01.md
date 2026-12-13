# TYT-KIM-01 · Simyadan kimyaya

**Öğrenci görevi** `#/lesson?id=simyadan-kimyaya` içinde **Lavoisier’nin üç kaydını karşılaştır** bölümünü aç. Başlangıçta yalnız II görülür. I ve III’ü tek tek ekle. Gaz gözlemi, kömürün zorunlu olduğu savı ve yalnızca katı türünün değiştirilip değiştirilmediği hakkında karar ver. Kayıt ya da iddia değiştiğinde öğrenci yeniden seçim yapar.

| Kaynakta görülenler | Gözlem ve çıkarım |
| --- | --- |
| Yalnız II | Kömürlü deneyde ek gaz toplandı. Kömürün zorunlu olup olmadığı belirsiz. |
| I ve II | Yazar diğer işlemlerin korunduğunu bildirir. Katı eklenmediğinde gaz toplanmazken kömürlü deneyde toplanır. |
| II ve III | Demirle de gaz toplanır. Kömürün zorunlu olduğu iddiası çürür. İki katının kütlesi farklı olduğundan türün etkisi tek başına belirlenemez. |

**Kaynak kontrolü** [Lavoisier, Elements of Chemistry, Robert Kerr çevirisi, Edinburgh, 1790, I. kısım, VIII. bölüm](https://www.gutenberg.org/files/30775/30775-h/30775-h.htm#Page_83). [s. 85](https://www.gutenberg.org/files/30775/30775-h/30775-h.htm#Page_85) ilk deneyde suyun geri toplandığını ve ikinci deneyin diğer işlemlerini, [s. 86](https://www.gutenberg.org/files/30775/30775-h/30775-h.htm#Page_86) ikinci deneyde çıkan gazı, [s. 88](https://www.gutenberg.org/files/30775/30775-h/30775-h.htm#Page_88) demirli üçüncü deneyi açıklar. Kaynaktaki 28 ve 274 değerleri tarihsel kütle birimi grain cinsindendir. Şema yalnızca ek gazın toplanmasını işaretler. Miktar veya tür eşitliği anlatmaz. İddialar ve çizim özgün ders malzemesidir. 1790 İngilizce çevirinin tarihidir. HTML SHA-256 değeri `0628184a9ddbe4f6bda026b5801ab305f7cf21a82caef6c8d08a410633ff2aaf`.

**Dersle bağı** [TTKB 2026 YKS, Kimya s. 183, 9.1.1.1 (a, c)](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=183) kimyanın bilim olma sürecini ve Lavoisier’nin katkılarını kapsar. 13 Aralık 2026’da incelenen PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. [Ders](../../src/learning/guides/alchemy.ts#L72) nicel ölçümü tanıtır. [Ölçümden açıklamaya](../../src/learning/mebiChemistryHistory.ts#L54) tartılan sistemin sınırını inceler. Yeni bölüm ve çözümlü örnek bu içeriklerden sonra eklenir. `#/cheatsheets?topic=detail-139` üç kaydı, kontrolü, karşı örneği ve yöntem sınırını birlikte gösterir. Kimya disiplinleri ayrı ders olarak korunur.

[Model testi](../../tests/gas-records.test.ts) dört kayıt seçimi ve üç iddianın 12 birleşimini, [tarayıcı testi](../../tests/e2e/gas-records.spec.ts) 320 pikselde klavye, seçim değişimi, çizim, çevrimdışı Kopya Kağıdı ve XP denetimini kapsar.
