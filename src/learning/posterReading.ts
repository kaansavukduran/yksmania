import type { WorkedExample } from "./guides/types";

export const posterReadingTitle = "Afişte bilgi ve koşulları ayır";
export const workshopPoster = {
  title: "Harita Atölyesi",
  details: [
    { label: "Zaman", value: "12 Şubat · 14.00" },
    { label: "Yaş", value: "16 yaş ve üzeri" },
    { label: "Kayıt", value: "Ön kayıt zorunlu" },
    { label: "Ücret", value: "Giriş ücretsiz" },
    { label: "Kontenjan", value: "20 kişi" },
  ],
} as const;

const [time, age, signUp, fee, capacity] = workshopPoster.details;

export const posterReadingExample: WorkedExample = {
  title: "Ücretsiz giriş için ön kayıt gerekir mi?",
  prompt: "Deniz 17 yaşında ve ön kayıt yaptırmadı. Afişte girişin ücretsiz olduğunu görünce doğrudan katılabileceğini düşünüyor. Afişe göre bu yorumu değerlendir.",
  strategy: "Ücret alanından sonra yaş, kayıt ve kontenjan koşullarını da oku.",
  steps: [
    { label: "Amacı ve hedef kitleyi bul", explanation: `“${workshopPoster.title}” başlığı bir etkinliği duyurur. “${age.value}” satırı hedef kitlenin yaş koşulunu belirtir.`, figureTitle: posterReadingTitle },
    { label: "Koşulları birlikte uygula", explanation: `Deniz yaş koşulunu sağlıyor. “${signUp.value}” satırı ayrıca kayıt istiyor. “${fee.value}” satırı ücret hakkındadır.` },
    { label: "Afişin neyi söylemediğini kontrol et", explanation: `“${capacity.value}” etkinliğin kapasitesidir. Kaç yer kaldığını ve bir kaydın kabul edilip edilmediğini afişten çıkaramayız.` },
  ],
  answer: "Deniz yaş koşulunu sağlıyor. Ön kayıt yaptırmadığı için afişteki kayıt koşulunu sağlamıyor.",
  check: `Zamanı “${time.value}” satırında bul. Saat bilgisi katılım koşulunu değiştirmez.`,
  pitfall: "Ücretsiz girişi kayıtsız girişle karıştırma.",
};
