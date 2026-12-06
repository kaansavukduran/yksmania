/*
 * F7b · Hafif içerik kipi. Testlerde, betiklerde ve geliştirme sunucusunda
 * kapalıdır (tüm içerik eşzamanlı yüklenir). Uygulama derlemesinde
 * scripts/vite-content-split.mjs bu modülü `LITE_CONTENT = true` ile değiştirir.
 * `YKS_LITE_STRICT=1 npm run build` tanılama derlemesidir: tam içerik
 * gelmeden bir ağır alan okunursa hata fırlatır (tarayıcı testlerinde yakalanır).
 */
export const LITE_CONTENT: boolean = false;
export const LITE_STRICT: boolean = false;
