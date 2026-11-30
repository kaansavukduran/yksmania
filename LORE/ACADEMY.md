# Absürd Akademi

ÖSYM Mania tek öğrenci kaydını kullanır. Hikâye bölümleri Bugün, Konu Anlatımı, Kopya Kağıtları, Sınavlar ve videolarla birlikte açılır. Hikâye, öğrenci için isteğe bağlıdır. Aion hareketi mevcut tercih ve sistemin azaltılmış hareket ayarına uyar.

## Yapı ve kayıt

İlk üç bölüm özgün uyarlama. BİYO-KAOS `fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1` bölüm 05 ve Absürd Akademi `03a3bffe6914eb650af1a8b9c175aa5b3b108f7d` TYT Biyoloji 05, Türkçe 08 ve Temel İnşa 01 yaratıcı referanslardır. Bölüm haritasında aynı depodaki `public/art/hero_cover.webp` yerel olarak paketlenir. Pilotlar bütün kaynak bölümlerini kapsamaz. Osmoz ve polinom grafikleri klasik dersle aynı modelden üretilir. [BİYO-KAOS](https://github.com/kaansavukduran/biyoloji/tree/fb3c22f1bf4065ca0d42b9b6ad5c60e766d895d1) · [Absürd Akademi](https://github.com/kaansavukduran/yksmaniaabsurd/tree/03a3bffe6914eb650af1a8b9c175aa5b3b108f7d)

- `academy:<bölüm>` kayıtları IndexedDB içindeki mevcut `explorations` alanındadır. Bölüm geçişi kalıcı yazım onayıyla görünür. Hikâyeyi yeniden oynatma eski tamamlanmayı korur. Soru denemeleri öğretim amaçlıdır. Ustalık için klasik bağımsız alıştırma kullanılır.
- Eski Absürd Akademi v1 dışa aktarımı önizlenip onaylanır. Tanınan 114 bölüm kimliğinden geçerli tarihler `academy-legacy:<bölüm>` olarak eklenebilir. Eski ve yeni bölüm ilerlemesi ayrı tutulur. Kaydedilmiş arşiv girdileri tekrar içe almada korunur. Klasik notlar, ayarlar, puanlar, sınavlar ve tekrarlar aynı kalır.
- `tests/e2e/academy.spec.ts` normal rota, etkileşimli figürler, metin kanıtı, klavye, 320 px ve büyük yazı, çevrimdışı kayıt ve yedek arşivlemeyi kapsar. Pages kabulü ayrıca 535 bölümün üretim yolunda çevrimdışı açılıp bitmesini sınar.
- Klasik katalogda 313 TYT ve 197 AYT Sayısal başlık var. Temel İnşa 25 ayrı giriş. Hikâye kapsamına yalnız baştan sona oynanıp denetlenen bölümü yaz. Klasik dersin, prototip başlık eşleşmesinin ve bir PDF'nin tam aktarım kanıtının kendi kayıtları vardır.

## Konu kapsamı

Temel İnşa ve TYT konu bağları tamamlandı. AYT Matematik, Geometri, Fizik ve Kimya konu bağları tamamlandı. AYT Biyoloji uyarlamaları BİYO-KAOS EP13–29 ile eşlenir. BİYO-KAOS EP13 altı sinir sistemi görevine uyarlandı. BİYO-KAOS EP14 yedi endokrin görevine uyarlandı. BİYO-KAOS EP14 deri, koku–tat, göz ve kulak için dört duyu görevine uyarlandı. BİYO-KAOS EP15 kemik, eklem ve kas için üç göreve uyarlandı. BİYO-KAOS EP16 sindirim kanalını, yardımcı organları ve emilimi altı göreve bağladı. BİYO-KAOS EP17 kalp, damarlar, kan doku, lenf ve bağışıklığı beş göreve bağladı. BİYO-KAOS EP18 alveol, soluk alışverişi ve gaz taşınmasını üç göreve bağladı. BİYO-KAOS EP19 idrar yolu ve nefron bilançosunu iki göreve bağladı. BİYO-KAOS EP20 üreme organları, gamet oluşumu, döngü ve embriyo için beş göreve uyarlandı. BİYO-KAOS EP21 komünite ilişkileri ve popülasyon bilançosunu iki göreve bağladı. BİYO-KAOS EP22 yapı, bileşim kanıtı ve DNA eşlenmesini üç göreve bağladı. BİYO-KAOS EP23 kodon, protein sentezi ve biyoteknoloji kanıtını üç göreve bağladı. BİYO-KAOS EP24 ATP, fotosentez ve kemosentezi beş göreve bağladı. BİYO-KAOS EP25 oksijenli ve oksijensiz solunum, fermantasyon ve gaz bilançosunu dört göreve bağladı. BİYO-KAOS EP26 yedi yapı görevine uyarlandı. BİYO-KAOS EP26–27 taşınma, ortaklık, hormon ve hareketi beş göreve bağladı. BİYO-KAOS EP28 çiçek, tozlaşma ve çift döllenmeyi üç göreve bağladı. BİYO-KAOS EP29 çeşitlilik ve seçilim görevlerini aldı. Uygulama konu haritası 25 Temel İnşa, 313 TYT ve 197 AYT Sayısal bağına ulaştı. Kapsam ve canlı yayın denetimi sürüyor.

Açılabilir konu bağları için kapsam tablosuna, kaynak ve bölüm geçmişi için bölüm dizinine bak. Üretim sürümünü GitHub Pages ve ilgili kaynak SHA üzerinden doğrula.

Yeni bölüm için kaynak sürümünü, görsel verisini, bağımsız soruyu, öğrenci akışını ve yayın SHA’sını kaydet.

- [Bölüm dizini ve müfredat dayanakları](../docs/ACADEMY_BOLUMLERI.md)
- [Konu kapsamı ve hikâye bağları](../docs/KONU_KAPSAMI.md) `node scripts/export-theory-coverage.mjs` ile koddan üretilir.
