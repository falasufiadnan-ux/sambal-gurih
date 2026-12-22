import { FormEvent, useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../config';

type JoinTab = 'klub' | 'reseller';

interface PreparedMessage {
  title: string;
  text: string;
  waUrl: string;
}

export function GabungPage() {
  const [tab, setTab] = useState<JoinTab>('klub');
  const [prepared, setPrepared] = useState<PreparedMessage | null>(null);
  const [copied, setCopied] = useState(false);

  // Klub Enyoy fields
  const [klubNama, setKlubNama] = useState('');
  const [klubArea, setKlubArea] = useState('');
  const [klubVarian, setKlubVarian] = useState('Bawang Klasik (Pedas Sedang 3/5)');
  const [klubCatatan, setKlubCatatan] = useState('');

  // Reseller fields
  const [resNama, setResNama] = useState('');
  const [resJenis, setResJenis] = useState('Warung Makan');
  const [resLokasi, setResLokasi] = useState('');
  const [resQty, setResQty] = useState('10');

  const switchTab = (next: JoinTab) => {
    setTab(next);
    setPrepared(null);
    setCopied(false);
  };

  const handleKlubSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Halo Sambal Gurih Enyoy, saya ingin mendaftar *Klub Enyoy*:',
      `- Nama panggilan: ${klubNama.trim()}`,
      `- Domisili: ${klubArea.trim()}`,
      `- Varian diminati: ${klubVarian}`,
    ];
    if (klubCatatan.trim()) {
      lines.push(`- Catatan: ${klubCatatan.trim()}`);
    }
    const text = lines.join('\n');
    setPrepared({
      title: 'Pesan pendaftaran Klub Enyoy siap dikirim',
      text,
      waUrl: buildWhatsAppLink(text),
    });
    setCopied(false);
  };

  const handleResellerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      'Halo Sambal Gurih Enyoy, saya ingin mendaftar *Program Reseller (Rp20.000/botol)*:',
      `- Nama usaha/PJ: ${resNama.trim()}`,
      `- Jenis usaha: ${resJenis}`,
      `- Lokasi usaha: ${resLokasi.trim()}`,
      `- Estimasi pengambilan awal: ${resQty} botol`,
    ].join('\n');
    setPrepared({
      title: 'Pengajuan reseller siap dikirim',
      text,
      waUrl: buildWhatsAppLink(text),
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
      <header className="max-w-2xl mb-8">
        <p className="text-xs font-semibold text-[#2E7D32] mb-2">Komunitas & Kemitraan</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#8B1A10] mb-3">
          Gabung Bersama Kami
        </h1>
        <p className="text-sm md:text-base text-[#664D43] leading-relaxed">
          Pilih Klub Enyoy untuk pelanggan setia atau Program Reseller bagi warung, kantin, dan
          katering. Formulir akan menyiapkan pesan otomatis untuk dikirim lewat WhatsApp.
        </p>
      </header>

      {/* Segmented Control */}
      <div
        role="tablist"
        aria-label="Pilih program pendaftaran"
        className="inline-flex w-full sm:w-auto p-1 rounded-xl bg-[#F3E2C7] border border-[#E6D3BC] mb-8"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'klub'}
          onClick={() => switchTab('klub')}
          className={`flex-1 sm:flex-initial min-h-[42px] px-5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
            tab === 'klub'
              ? 'bg-[#FFFBF4] text-[#8B1A10] shadow-xs'
              : 'text-[#664D43] hover:text-[#241410]'
          }`}
        >
          Klub Enyoy
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'reseller'}
          onClick={() => switchTab('reseller')}
          className={`flex-1 sm:flex-initial min-h-[42px] px-5 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
            tab === 'reseller'
              ? 'bg-[#FFFBF4] text-[#8B1A10] shadow-xs'
              : 'text-[#664D43] hover:text-[#241410]'
          }`}
        >
          Reseller (Rp20.000/botol)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Ringkasan Keuntungan */}
        <section className="lg:col-span-5 rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6">
          {tab === 'klub' ? (
            <>
              <p className="text-xs font-semibold text-[#2E7D32] mb-1.5">Komunitas Pelanggan</p>
              <h2 className="font-display text-2xl font-bold text-[#8B1A10] mb-3">
                Keuntungan Klub Enyoy
              </h2>
              <ul className="space-y-3 text-sm text-[#664D43] leading-relaxed divide-y divide-[#E6D3BC]">
                <li className="pt-2 first:pt-0">
                  <strong className="text-[#241410] font-semibold">Poin pembelian ulang:</strong>{' '}
                  kumpulkan poin dari setiap pembelian sambal untuk ditukar potongan berikutnya.
                </li>
                <li className="pt-3">
                  <strong className="text-[#241410] font-semibold">Akses awal varian baru:</strong>{' '}
                  dapatkan kabar dan kesempatan mencoba racikan musiman lebih dulu.
                </li>
                <li className="pt-3">
                  <strong className="text-[#241410] font-semibold">Resep eksklusif:</strong>{' '}
                  kiriman ide menu rumahan dan tips masak hemat secara berkala.
                </li>
              </ul>
            </>
          ) : (
            <>
              <p className="text-xs font-semibold text-[#2E7D32] mb-1.5">Kemitraan Usaha</p>
              <h2 className="font-display text-2xl font-bold text-[#8B1A10] mb-3">
                Program Reseller Rp20.000/botol
              </h2>
              <p className="text-sm text-[#664D43] leading-relaxed mb-4">
                Terbuka untuk warung makan, kantin kampus atau kantor, toko kecil, dan katering
                rumahan di sekitar Jakarta Timur.
              </p>
              <ul className="space-y-3 text-sm text-[#664D43] leading-relaxed divide-y divide-[#E6D3BC]">
                <li className="pt-2 first:pt-0">
                  <strong className="text-[#241410] font-semibold">Harga mitra khusus:</strong>{' '}
                  Rp20.000 per botol (harga jual eceran yang disarankan Rp25.000).
                </li>
                <li className="pt-3">
                  <strong className="text-[#241410] font-semibold">Label siap pajang:</strong>{' '}
                  mencantumkan skala pedas, tanggal produksi, kode batch, dan tautan katalog resep.
                </li>
                <li className="pt-3">
                  <strong className="text-[#241410] font-semibold">Garansi tukar:</strong>{' '}
                  botol bocor atau segel rusak saat diterima diganti tanpa biaya tambahan.
                </li>
              </ul>
            </>
          )}
        </section>

        {/* Formulir Pendaftaran */}
        <section className="lg:col-span-7 rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6">
          {tab === 'klub' ? (
            <form onSubmit={handleKlubSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#8B1A10] mb-2">
                Formulir Pendaftaran Klub Enyoy
              </h2>
              <FormField label="Nama panggilan" htmlFor="klub-nama">
                <input
                  id="klub-nama"
                  type="text"
                  required
                  value={klubNama}
                  onChange={(e) => setKlubNama(e.target.value)}
                  placeholder="Contoh: Raka"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
                />
              </FormField>
              <FormField label="Area domisili" htmlFor="klub-area">
                <input
                  id="klub-area"
                  type="text"
                  required
                  value={klubArea}
                  onChange={(e) => setKlubArea(e.target.value)}
                  placeholder="Contoh: Rawamangun, Jakarta Timur"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
                />
              </FormField>
              <FormField label="Varian yang paling diminati" htmlFor="klub-varian">
                <select
                  id="klub-varian"
                  value={klubVarian}
                  onChange={(e) => setKlubVarian(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
                >
                  <option value="Bawang Klasik (Pedas Sedang 3/5)">Bawang Klasik (Pedas Sedang 3/5)</option>
                  <option value="Terasi Bakar (Pedas Tinggi 4/5)">Terasi Bakar (Pedas Tinggi 4/5)</option>
                  <option value="Cabai Hijau (Pedas Tajam 4/5)">Cabai Hijau (Pedas Tajam 4/5)</option>
                  <option value="Semua Varian">Semua Varian</option>
                </select>
              </FormField>
              <FormField label="Catatan tambahan (opsional)" htmlFor="klub-catatan">
                <textarea
                  id="klub-catatan"
                  rows={2}
                  value={klubCatatan}
                  onChange={(e) => setKlubCatatan(e.target.value)}
                  placeholder="Preferensi masakan atau pertanyaan singkat..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
                />
              </FormField>
              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-[#8B1A10] text-[#FFFBF4] text-sm font-semibold hover:bg-[#70140C] transition-colors"
              >
                Siapkan Pesan WhatsApp
              </button>
            </form>
          ) : (
            <form onSubmit={handleResellerSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#8B1A10] mb-2">
                Formulir Pendaftaran Reseller
              </h2>
              <FormField label="Nama usaha / penanggung jawab" htmlFor="res-nama">
                <input
                  id="res-nama"
                  type="text"
                  required
                  value={resNama}
                  onChange={(e) => setResNama(e.target.value)}
                  placeholder="Contoh: Warung Mbak Sari"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
                />
              </FormField>
              <FormField label="Jenis usaha" htmlFor="res-jenis">
                <select
                  id="res-jenis"
                  value={resJenis}
                  onChange={(e) => setResJenis(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
                >
                  <option value="Warung Makan">Warung Makan</option>
                  <option value="Kantin">Kantin</option>
                  <option value="Katering">Katering</option>
                  <option value="Toko Kecil / Lainnya">Toko Kecil / Lainnya</option>
                </select>
              </FormField>
              <FormField label="Lokasi usaha" htmlFor="res-lokasi">
                <input
                  id="res-lokasi"
                  type="text"
                  required
                  value={resLokasi}
                  onChange={(e) => setResLokasi(e.target.value)}
                  placeholder="Contoh: Cipinang Timur, Jakarta Timur"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
                />
              </FormField>
              <FormField label="Estimasi pengambilan awal (botol)" htmlFor="res-qty">
                <input
                  id="res-qty"
                  type="number"
                  min={5}
                  max={500}
                  required
                  value={resQty}
                  onChange={(e) => setResQty(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410] tabular-nums"
                />
              </FormField>
              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-[#8B1A10] text-[#FFFBF4] text-sm font-semibold hover:bg-[#70140C] transition-colors"
              >
                Siapkan Pesan Reseller
              </button>
            </form>
          )}

          {/* Panel Siap Kirim ke WhatsApp */}
          {prepared && (
            <div className="mt-6 pt-6 border-t border-[#E6D3BC]">
              <p className="text-xs font-semibold text-[#2E7D32] mb-2">{prepared.title}</p>
              <pre className="rounded-xl bg-[#FFF3E0] border border-[#E6D3BC] p-4 text-xs text-[#241410] whitespace-pre-wrap font-sans leading-relaxed mb-4">
                {prepared.text}
              </pre>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={prepared.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#2E7D32] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#1F5B23] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  Kirim lewat WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D4BC9F] text-[#8B1A10] text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#FFF3E0] transition-colors whitespace-nowrap"
                >
                  {copied ? <Check className="w-4 h-4 text-[#2E7D32]" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Disalin' : 'Salin pesan'}
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function FormField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-xs font-semibold text-[#8B1A10] mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}
