import { useState } from 'react';
import { MessageCircle, Minus, Plus } from 'lucide-react';
import { buildWhatsAppLink, formatRupiah } from '../config';
import { PACKAGES, PRODUCTS, VariantId } from '../data/catalog';
import { ProductPhoto } from '../components/ProductPhoto';
import { SpiceMeter } from '../components/SpiceMeter';

export function ProdukPage() {
  const [quantities, setQuantities] = useState<Record<VariantId, number>>({
    'bawang-klasik': 1,
    'terasi-bakar': 1,
    'cabai-hijau': 1,
  });

  const adjustQty = (id: VariantId, delta: number) => {
    setQuantities((prev) => {
      const next = Math.max(1, Math.min(20, prev[id] + delta));
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
      {/* Header Halaman */}
      <header className="max-w-2xl mb-10">
        <p className="text-xs font-semibold text-[#2E7D32] mb-2">Katalog Produk</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#8B1A10] mb-3">
          Sambal Botol 100 ml
        </h1>
        <p className="text-sm md:text-base text-[#664D43] leading-relaxed">
          Semua varian dibanderol Rp25.000 per botol 100 ml, dimasak dari bahan segar tanpa
          pengawet maupun pewarna buatan. Pilih jumlah botol lalu pesan langsung lewat WhatsApp.
        </p>
      </header>

      {/* Grid 3 Varian Satuan */}
      <section aria-label="Varian sambal satuan" className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16">
        {PRODUCTS.map((product) => {
          const qty = quantities[product.id];
          const subtotal = product.price * qty;
          const waUrl = buildWhatsAppLink(
            `Halo Sambal Gurih Enyoy, saya ingin pesan varian *${product.name}* (${product.volume} - ${formatRupiah(
              product.price
            )}) sebanyak *${qty} botol* (estimasi ${formatRupiah(
              subtotal
            )}). Mohon info ketersediaan dan pembayarannya.`
          );

          return (
            <article
              key={product.id}
              className="group rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-4 md:p-5 flex flex-col justify-between"
            >
              <div>
                <div className="mb-4">
                  <ProductPhoto
                    src={product.imageUrl}
                    alt={product.imageAlt}
                    title={product.name}
                    accentHex={product.accentHex}
                  />
                </div>
                <p className="text-xs text-[#664D43] tabular-nums mb-1">
                  Kemasan {product.volume} · Satuan
                </p>
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h2 className="font-display text-xl font-bold text-[#8B1A10]">
                    {product.name}
                  </h2>
                  <span className="font-semibold text-base text-[#241410] tabular-nums shrink-0">
                    {formatRupiah(product.price)}
                  </span>
                </div>
                <div className="mb-3">
                  <SpiceMeter
                    level={product.spiceLevel}
                    label={product.spiceLabel}
                    accentHex={product.accentHex}
                  />
                </div>
                <p className="text-sm text-[#664D43] leading-relaxed mb-3">
                  {product.description}
                </p>
                <p className="text-xs text-[#664D43] mb-5">
                  Pasangan lauk:{' '}
                  <span className="text-[#241410] font-medium">
                    {product.pairings.join(', ')}
                  </span>
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6D3BC]">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-medium text-[#664D43]">Jumlah botol</span>
                  <div className="inline-flex items-center border border-[#D4BC9F] rounded-lg bg-[#FFF3E0]">
                    <button
                      type="button"
                      onClick={() => adjustQty(product.id, -1)}
                      disabled={qty <= 1}
                      aria-label={`Kurangi jumlah ${product.name}`}
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#8B1A10] disabled:opacity-35 hover:bg-[#F5E1C8] rounded-l-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="min-w-[32px] text-center text-sm font-semibold text-[#241410] tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustQty(product.id, 1)}
                      disabled={qty >= 20}
                      aria-label={`Tambah jumlah ${product.name}`}
                      className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#8B1A10] disabled:opacity-35 hover:bg-[#F5E1C8] rounded-r-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#2E7D32] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#1F5B23] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span className="tabular-nums">
                    Pesan {qty} · {formatRupiah(subtotal)}
                  </span>
                </a>
              </div>
            </article>
          );
        })}
      </section>

      {/* Paket Hemat, Langganan Bulanan, Pre-Order & Hampers */}
      <section className="pt-12 border-t border-[#E6D3BC]">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#2E7D32] mb-1.5">Paket & Pesanan Khusus</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8B1A10]">
            Paket 3 Varian, Langganan Bulanan & Hampers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {PACKAGES.map((pkg) => {
            const waUrl = buildWhatsAppLink(pkg.waMessage);
            return (
              <article
                key={pkg.id}
                className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#2E7D32] font-medium mb-2 tabular-nums">
                    {pkg.detailLine}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#8B1A10] mb-1.5">
                    {pkg.name}
                  </h3>
                  <p className="font-display text-2xl font-bold text-[#D62D1B] tabular-nums mb-3">
                    {pkg.priceLabel}
                  </p>
                  <p className="text-sm text-[#664D43] leading-relaxed mb-6">
                    {pkg.description}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#8B1A10] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#70140C] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  Pesan via WhatsApp
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#8B1A10]">
              Ingin Menjadi Reseller Warung, Kantin, atau Katering?
            </h3>
            <p className="text-sm text-[#664D43] mt-1">
              Tersedia harga khusus reseller Rp20.000 per botol dengan garansi tukar produk bocor atau rusak.
            </p>
          </div>
          <a
            href="#gabung"
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#8B1A10] text-[#8B1A10] text-sm font-semibold inline-flex items-center justify-center hover:bg-[#FFF3E0] transition-colors whitespace-nowrap shrink-0"
          >
            Info Reseller
          </a>
        </div>
      </section>
    </div>
  );
}
