# Yayın

Web dalı `main`. GitHub Pages aynı commit'in başarılı Verify and build packages çalışmasından sonra dağıtır, ardından canlı alt dizini doğrular. Cloudflare Pages aynı dalı izler. [İş akışı](../.github/workflows/pages.yml) · [GitHub Pages](https://kaansavukduran.github.io/yksmania/) · [Cloudflare Pages](https://yksmania.pages.dev/)

Ürün sürümü, değişiklik notu ve kaynak commit eşleşir. Web, yerel paket ve fiziksel cihaz kabullerini ayrı kaydet. Özel kaynak belgelerini, kişisel kayıtları ve imzalama sırlarını Git dışında tut. [Sürümler](https://github.com/kaansavukduran/yksmania/releases) · [Yayın notu şablonu](../docs/RELEASE_ALPHA.md) · [Kaynak incelemesi](../docs/SOURCE_REVIEW.md)

Web’de “Çevrimdışı hazır” bilgisi, sayfayı etkin bir servis işçisi denetlediğinde gösterilir. Bağlantı göstergesi ağ durumunu ayrı bildirir. Yeni profil denetimi önbellek hazırlığı sürerken ve hazırlık bittikten sonra aynı sayfayı sınar. [Tarayıcı denetimi](../tests/e2e/sw-registration-retry.spec.ts)

`npm run progress` geçici dönüştürülmüş modülleri diskte biriktirmeden dört ilerleme belgesini ve [atölye çizelgesini](../docs/anatomy/atolyeler.csv) üretir. Çizelge yeni ders ve kağıt kayıtlarıyla birlikte güncellenir. Tek kullanımlık çalışma ağaçlarında tam birim testleri için de `npm run test -- --no-fsModuleCache` kullanılabilir.

Ana dalın tarayıcı denetimi işlev ve Akademi testlerini sekiz gruba böler. Yerleşim üç grupta kalır. Eski kaynak SHA’larıyla da çalışan yayın sonrası komut, varsayılan dört grubu kullanır. Grup sayısı değiştiğinde test kimliklerinin eksiksiz ve tekrarsız kaldığını Playwright listelemesiyle karşılaştır. [Denetim iş akışı](../.github/workflows/ci.yml) · [Grup betiği](../scripts/test-browser-group.sh)

Tarayıcı testleri varsayılan olarak azaltılmış hareketle koşar; figür geçişi ölçümün ortasına denk gelmez. Hareketi sınayan test `emulateMedia` ile kendisi açar. [Yapılandırma](../playwright.config.ts)
