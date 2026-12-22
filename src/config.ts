/**
 * SATU FILE KONFIGURASI UTAMA — Sambal Gurih Enyoy
 * Ubah WHATSAPP_NUMBER di sini agar semua tombol pesan, formulir Klub Enyoy,
 * formulir Reseller, dan pengalihan dari chatbot otomatis memakai nomor aktif.
 */
export const ENYOY_CONFIG = {
  BRAND_NAME: 'Sambal Gurih Enyoy',
  CONCEPT: 'Sambal + Resep + Literasi',
  TAGLINE: 'Pedas yang bisa dipahami sebelum dibeli',
  /**
   * Ganti '[NOMOR_WA]' dengan nomor WhatsApp format internasional tanpa '+' atau spasi.
   * Contoh: '6281234567890'
   */
  WHATSAPP_NUMBER: '[NOMOR_WA]',
  SERVICE_HOURS: '08.00–21.00 WIB',
  LOCATION: 'Jakarta Timur, DKI Jakarta',
  RAK_AKSARA_PER_BOTTLE: 1000,
  /** Usaha masih tahap awal — dimulai jujur dari 0 */
  INITIAL_BOTTLES_SOLD: 0,
  INITIAL_DONATION_RP: 0,
  INITIAL_DISTRIBUTIONS: 0,
} as const;

export function buildWhatsAppLink(message: string): string {
  const num = ENYOY_CONFIG.WHATSAPP_NUMBER.trim();
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${num}?text=${encoded}`;
}

export function formatRupiah(amount: number): string {
  return `Rp${Number(amount).toLocaleString('id-ID')}`;
}
