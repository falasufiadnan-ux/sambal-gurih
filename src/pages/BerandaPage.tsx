import { ArrowRight, BookOpen } from 'lucide-react';
import { ENYOY_CONFIG, formatRupiah } from '../config';
import { ADVANTAGES, HERO_IMAGE_URL, PRODUCTS, RECIPES } from '../data/catalog';
import { ProductPhoto } from '../components/ProductPhoto';
import { SpiceMeter } from '../components/SpiceMeter';
import { RecipeVisual } from '../components/RecipeVisual';

export function BerandaPage() {
  // Pilih 3 resep unggulan (menampilkan dua foto resep utama + satu kartu katalog literasi)
  const featuredRecipes = [RECIPES[0], RECIPES[3], RECIPES[1]];

  return (
    <div>
      {/* 1. Hero Editorial */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#2E7D32] mb-3">
              {ENYOY_CONFIG.CONCEPT} · {ENYOY_CONFIG.LOCATION}
            </p>
            <h1 className="font-display text-[clamp(2rem,4.5vw,3.35rem)] font-bold leading-[1.12] text-[#8B1A10] mb-4">
              {ENYOY_CONFIG.TAGLINE}
            </h1>
            <p className="text-[15px] md:text-base text-[#664D43] leading-relaxed max-w-xl mb-7">
              Sambal bawang nusantara kemasan botol 100 ml buatan mahasiswa Jakarta Timur.
              Setiap botol membawa skala kepedasan jelas, catatan pasangan lauk, dan katalog
              resep terindeks agar kamu tahu persis rasa sebelum membeli.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#produk"
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#8B1A10] text-[#FFFBF4] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#70140C] transition-colors whitespace-nowrap"
              >
                Lihat 3 Varian Sambal
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#resep"
                className="min-h-[46px] px-4 py-2.5 rounded-xl text-[#8B1A10] text-sm font-semibold inline-flex items-center gap-1.5 border border-[#D4BC9F] hover:bg-[#FFFBF4] transition-colors whitespace-nowrap"
              >
                Jelajahi 12 Resep
              </a>
            </div>
            <p className="text-xs text-[#664D43] mt-5 tabular-nums">
              Botol 100 ml · Rp25.000/botol · Tanpa pengawet & pewarna buatan
            </p>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden bg-[#F6E6CF] border border-[#E6D3BC] min-h-[240px] lg:min-h-[380px]">
              <img
                src={HERO_IMAGE_URL}
                alt="Tiga botol Sambal Gurih Enyoy berdampingan dengan buku resep terbuka di meja kayu hangat"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pratinjau 3 Varian Produk */}
      <section className="bg-[#FFFBF4] border-y border-[#E6D3BC] py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#2E7D32] mb-1.5">Tiga Varian Rasa</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8B1A10]">
                Pilih Pedas Sesuai Selera
              </h2>
            </div>
            <a
              href="#produk"
              className="text-sm font-semibold text-[#8B1A10] inline-flex items-center gap-1.5 hover:underline whitespace-nowrap shrink-0"
            >
              Lihat paket & langganan
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {PRODUCTS.map((product) => (
              <article key={product.id} className="group flex flex-col">
                <a href="#produk" className="block mb-4">
                  <ProductPhoto
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    title={product.name}
                    accentHex={product.accentHex}
                  />
                </a>
                <div className="flex items-baseline justify-between gap-3 mb-1.5">
                  <h3 className="font-display text-xl font-semibold text-[#8B1A10]">
                    {product.name}
                  </h3>
                  <span className="text-sm font-semibold text-[#241410] tabular-nums shrink-0">
                    {formatRupiah(product.price)}
                  </span>
                </div>
                <div className="mb-2.5">
                  <SpiceMeter
                    level={product.spiceLevel}
                    label={product.spiceLabel}
                    accentHex={product.accentHex}
                  />
                </div>
                <p className="text-sm text-[#664D43] leading-relaxed mb-3 flex-1">
                  {product.description}
                </p>
                <p className="text-xs text-[#664D43] pt-3 border-t border-[#E6D3BC]">
                  Cocok untuk: <span className="text-[#241410] font-medium">{product.pairings.join(', ')}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Keunggulan Produk (Editorial Index) */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#2E7D32] mb-1.5">Mengapa Enyoy</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8B1A10] mb-3">
              Sambal yang Membawa Cerita & Informasi
            </h2>
            <p className="text-sm text-[#664D43] leading-relaxed">
              Kami merancang setiap botol dengan kejelasan informasi seperti katalog buku — agar
              pembeli mahasiswa maupun keluarga kecil tidak lagi menebak-nebak rasa pedas.
            </p>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#E6D3BC] border-y border-[#E6D3BC]">
            {ADVANTAGES.map((adv) => (
              <div
                key={adv.number}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
              >
                <span className="sm:col-span-1 text-xs font-semibold text-[#2E7D32] tabular-nums">
                  {adv.number}
                </span>
                <h3 className="sm:col-span-4 font-display text-base font-semibold text-[#8B1A10]">
                  {adv.title}
                </h3>
                <p className="sm:col-span-7 text-sm text-[#664D43] leading-relaxed">
                  {adv.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Resep Pilihan */}
      <section className="bg-[#FFFBF4] border-y border-[#E6D3BC] py-14 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#2E7D32] mb-1.5">Katalog Resep Pilihan</p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8B1A10]">
                Ide Masak Praktis dari Dapur Kami
              </h2>
            </div>
            <a
              href="#resep"
              className="text-sm font-semibold text-[#8B1A10] inline-flex items-center gap-1.5 hover:underline whitespace-nowrap shrink-0"
            >
              Buka semua 12 resep
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {featuredRecipes.map((recipe) => (
              <a
                key={recipe.slug}
                href={`#resep/${recipe.slug}`}
                className="group flex flex-col"
              >
                <div className="mb-3.5">
                  <RecipeVisual recipe={recipe} />
                </div>
                <p className="text-xs text-[#664D43] mb-1 tabular-nums">
                  {recipe.code} · {recipe.cookTimeLabel} · {recipe.dishType}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#8B1A10] group-hover:underline mb-1.5">
                  {recipe.title}
                </h3>
                <p className="text-sm text-[#664D43] leading-relaxed">
                  {recipe.summary}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ringkasan Program Rak Aksara */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-14 md:pt-16">
        <div className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2E7D32] mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Program Literasi Rak Aksara</span>
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8B1A10] mb-3">
              Rp1.000 dari Setiap Botol untuk Buku Taman Baca
            </h2>
            <p className="text-sm md:text-base text-[#664D43] leading-relaxed mb-5 max-w-2xl">
              Karena Sambal Gurih Enyoy masih berada pada tahap awal usaha, penghitung donasi
              kami dimulai secara jujur dari angka nol dan akan diperbarui mengikuti realisasi
              penjualan pertama.
            </p>
            <a
              href="#rak-aksara"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#2E7D32] text-[#FFFBF4] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#1F5B23] transition-colors whitespace-nowrap"
            >
              Lihat Transparansi Rak Aksara
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 pt-6 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#E6D3BC]">
            <div>
              <p className="font-display text-3xl md:text-4xl font-bold text-[#2E7D32] tabular-nums">
                {ENYOY_CONFIG.INITIAL_BOTTLES_SOLD}
              </p>
              <p className="text-xs text-[#664D43] mt-1">Botol terjual tercatat</p>
            </div>
            <div>
              <p className="font-display text-3xl md:text-4xl font-bold text-[#2E7D32] tabular-nums">
                {formatRupiah(ENYOY_CONFIG.INITIAL_DONATION_RP)}
              </p>
              <p className="text-xs text-[#664D43] mt-1">Dana buku terkumpul</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
