# TYT-TUR-04 · Cümlede anlam, yargı ve çıkarım

**Öğrenci görevi** İskele görevlisinin iki notundan sayıyı sınırlayanı seç. İleri sürülen yargının bütün olasılıklarda mı, bir bölümünde mi, hiçbirinde mi doğru olduğunu dene. Örneğin denize açılan tekne sayısını dörtten beşe çıkar. Not hâlâ geçerliyken “tam dört” yargısının bozulduğunu göster.

- Ders yolu `#/lesson?id=cumlede-anlam`. **Araçlar ve içindekiler → İçindekiler → Cümlenin izin verdiği sonuçları bul**.
- Kopya Kağıdı yolu `#/cheatsheets?topic=detail-268`. Aynı başlıkta iki sınır durumu ve altı gerekçeli yargı yer alır.
- [TTKB 2026 YKS, Türk Dili ve Edebiyatı, fiziksel s. 11, A.4.9](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=11) bilgi ve yorumu ayırmayı ve kanıtın geçerliliğini değerlendirmeyi kapsar. [S. 12, A.4.12](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=12) açık ve örtük iletileri metne dayanarak gerekçelendirmeyi kapsar. 13 Aralık 2026 tarihinde resmî belgenin bu iki sayfası yeniden okundu. 581 sayfa, 21.896.317 bayt, SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.
- Nicelik sözcüklerinin anlamı için dersin [mevcut açıklaması](../../src/learning/forge018Turkish.ts#L300) ve [alt sınır sorusu](../../src/learning/forge018Turkish.ts#L1014) temel alındı. İskele sahneleri ve sorular özgündür. Eşleşme kısmi. Bu çalışma 2027 sınav kapsamını ve TYT-TUR-04 ile ilişkili diğer paragraf derslerini doğrulamaz.

| Not | Mümkün sayılar | Kesin | Olabilir ama kesin değil | Metinle çelişir |
| --- | --- | --- | --- | --- |
| Altı tekneden en az dördü açıldı. | 4, 5, 6 | Çoğu açıldı. | Tam dördü açıldı. | En fazla üçü açıldı. |
| Altı lambadan en çok ikisi yandı. | 0, 1, 2 | En az dördü sönük kaldı. | Hiçbiri yanmadı. | Çoğu yandı. |

[Model](../../src/learning/inferenceScope.ts) sıfırdan altıya kadar olası bütün sayıları inceler. [Çizim](../../src/learning/InferencePier.tsx) öğrencinin denediği sayıyı gösterir. Yargıyı belirleyen, verilen nota uyan durumların tümüdür. Denenen sayıyı değiştirince yalnızca o durumun açıklaması değişir. Kanıt, yargı ya da yanıt değişince eski sonuç silinir. Keşif elle yürür, zamanlayıcı ve ödül yoktur.

[Model denetimi](../../tests/inference-scope.test.ts) altı yargının izin verilen değerlerini ve kanıt ile yanıtın 36 eşleşmesini sınar. [Tarayıcı denetimi](../../tests/e2e/inference-scope.spec.ts) ders ve kağıtta klavye, geri dönüş, dar ekran, erişilebilirlik, çevrimdışı yeniden açma ve XP kaydını karşılaştırır. Üretim adreslerindeki kabul ayrı izlenir.
