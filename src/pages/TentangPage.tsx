import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, ENYOY_CONFIG } from '../config';
import { HERO_IMAGE_URL, PRODUCTION_STEPS } from '../data/catalog';

export function TentangPage() {
  const waUrl = buildWhatsAppLink(
    'Halo Sambal Gurih Enyoy, saya ingin menghubungi layanan pelanggan.'
  );

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
      <header className="max-w-2xl mb-10">
        <p className="text-xs font-semibold text-[#2E7D32] mb-2">Tentang & Kontak</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#8B1A10] mb-3">
          Cerita di Balik Sambal Gurih Enyoy
        </h1>
        <p className="text-sm md:text-base text-[#664D43] leading-relaxed">
          Berangkat dari ruang kos dan semangat literasi mahasiswa Jakarta Timur untuk membuat
          sambal rumahan yang jelas rasa, tingkat pedas, dan cara penyajiannya.
        </p>
      </header>

      {/* Cerita Usaha */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
        <div className="lg:col-span-6 rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6 md:p-8 flex flex-col justify-center">
          <h2 className="font-display text-2xl font-bold text-[#8B1A10] mb-4">
            {ENYOY_CONFIG.CONCEPT}
          </h2>
          <p className="text-sm md:text-base text-[#664D43] leading-relaxed mb-4">
            Sambal Gurih Enyoy lahir dari pengamatan sederhana: banyak pembeli sambal kemasan
            ragu sebelum membeli karena tidak tahu seberapa pedas rasanya dan cocok dipadukan
            dengan lauk apa.
          </p>
          <p className="text-sm md:text-base text-[#664D43] leading-relaxed">
            Karena itu kami menggabungkan pengolahan sambal rumahan dengan prinsip pengorganisasian
            informasi: setiap botol 100 ml mencantumkan skala pedas 1–5, tanggal produksi, kode
            batch, serta terhubung ke katalog 12 resep ber-metadata.
          </p>
        </div>

        <div className="lg:col-span-6 flex">
          <div className="w-full rounded-2xl overflow-hidden border border-[#E6D3BC] bg-[#F6E6CF] min-h-[240px]">
            <img
              src={HERO_IMAGE_URL}
              alt="Koleksi botol Sambal Gurih Enyoy dan buku resep"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Alur Produksi 10 Langkah */}
      <section className="mb-16">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#2E7D32] mb-1.5">Standar Proses</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8B1A10]">
            Alur Produksi 10 Langkah
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[#E6D3BC]">
          {PRODUCTION_STEPS.map((item) => (
            <li
              key={item.step}
              className="py-4 border-b border-[#E6D3BC] flex gap-4 items-start"
            >
              <span className="shrink-0 w-7 h-7 rounded-full bg-[#FFFBF4] border border-[#D4BC9F] text-xs font-bold text-[#8B1A10] flex items-center justify-center tabular-nums mt-0.5">
                {String(item.step).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-[#8B1A10] mb-0.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#664D43] leading-relaxed">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Garansi & Kontak */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <article className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6 md:p-8">
          <p className="text-xs font-semibold text-[#D62D1B] mb-2">Komitmen Layanan</p>
          <h2 className="font-display text-xl md:text-2xl font-bold text-[#8B1A10] mb-3">
            Garansi Tukar Produk Bocor atau Rusak
          </h2>
          <p className="text-sm text-[#664D43] leading-relaxed">
            Apabila paket sambal diterima dalam kondisi botol bocor atau segel rusak, kami akan
            menggantinya tanpa biaya tambahan. Cukup kirimkan foto atau video kondisi paket ke
            WhatsApp kami dalam waktu 2×24 jam setelah barang diterima.
          </p>
        </article>

        <article className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6 md:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#2E7D32] mb-2">Hubungi Kami</p>
            <h2 className="font-display text-xl md:text-2xl font-bold text-[#8B1A10] mb-3">
              Kontak & Jam Layanan
            </h2>
            <dl className="space-y-2 text-sm text-[#664D43] mb-6">
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-[#241410]">Jam layanan:</dt>
                <dd className="tabular-nums">{ENYOY_CONFIG.SERVICE_HOURS}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-[#241410]">Lokasi:</dt>
                <dd>{ENYOY_CONFIG.LOCATION}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-[#241410]">WhatsApp:</dt>
                <dd className="tabular-nums">{ENYOY_CONFIG.WHATSAPP_NUMBER}</dd>
              </div>
            </dl>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#2E7D32] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#1F5B23] transition-colors whitespace-nowrap w-full sm:w-auto self-start"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            Chat WhatsApp
          </a>
        </article>
      </section>
    </div>
  );
}
