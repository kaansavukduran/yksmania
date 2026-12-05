# Yayın

Web dalı `main`. GitHub Pages aynı commit'in başarılı Verify and build packages çalışmasından sonra dağıtır, ardından canlı alt dizini doğrular. Cloudflare Pages aynı dalı izler. [İş akışı](../.github/workflows/pages.yml) · [GitHub Pages](https://kaansavukduran.github.io/yksmania/) · [Cloudflare Pages](https://yksmania.pages.dev/)

Ürün sürümü, değişiklik notu ve kaynak commit eşleşir. Web, yerel paket ve fiziksel cihaz kabullerini ayrı kaydet. Özel kaynak belgelerini, kişisel kayıtları ve imzalama sırlarını Git dışında tut. [Sürümler](https://github.com/kaansavukduran/yksmania/releases) · [Yayın notu şablonu](../docs/RELEASE_ALPHA.md) · [Kaynak incelemesi](../docs/SOURCE_REVIEW.md)

Web’de “Çevrimdışı hazır” bilgisi, sayfayı etkin bir servis işçisi denetlediğinde gösterilir. Bağlantı göstergesi ağ durumunu ayrı bildirir. Yeni profil denetimi önbellek hazırlığı sürerken ve hazırlık bittikten sonra aynı sayfayı sınar. [Tarayıcı denetimi](../tests/e2e/sw-registration-retry.spec.ts)

`npm run progress` geçici dönüştürülmüş modülleri diskte biriktirmeden dört ilerleme belgesini üretir. Tek kullanımlık çalışma ağaçlarında tam birim testleri için de `npm run test -- --no-fsModuleCache` kullanılabilir.
