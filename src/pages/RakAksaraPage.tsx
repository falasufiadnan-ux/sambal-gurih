import { ArrowRight, BookOpen } from 'lucide-react';
import { ENYOY_CONFIG, formatRupiah } from '../config';

export function RakAksaraPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
      <header className="max-w-2xl mb-10">
        <p className="text-xs font-semibold text-[#2E7D32] mb-2">Program Literasi</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#8B1A10] mb-3">
          Rak Aksara
        </h1>
        <p className="text-sm md:text-base text-[#664D43] leading-relaxed">
          Rp1.000 dari setiap botol Sambal Gurih Enyoy yang terjual disisihkan untuk pengadaan
          buku bacaan bagi taman baca komunitas.
        </p>
      </header>

      {/* Catatan Transparansi Usaha Tahap Awal */}
      <div className="rounded-2xl bg-[#E9F3EA] border border-[#CFE3D1] p-5 md:p-6 mb-10 max-w-4xl">
        <p className="text-sm text-[#1F5B23] leading-relaxed">
          <strong className="font-semibold">Transparansi tahap awal:</strong> Sambal Gurih
          Enyoy baru memulai tahap awal usaha. Seluruh penghitung di bawah ini dimulai secara
          jujur dari angka <strong>0</strong> dan akan diperbarui mengikuti penjualan nyata batch
          pertama.
        </p>
      </div>

      {/* Penghitung Donasi (Dimulai dari 0) */}
      <section aria-label="Penghitung donasi Rak Aksara" className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
        <CounterCard
          value={String(ENYOY_CONFIG.INITIAL_BOTTLES_SOLD)}
          label="Botol terjual tercatat"
          detail="Dimulai dari 0"
        />
        <CounterCard
          value={formatRupiah(ENYOY_CONFIG.INITIAL_DONATION_RP)}
          label="Dana buku terkumpul"
          detail="Rp1.000 disisihkan per botol"
        />
        <CounterCard
          value={String(ENYOY_CONFIG.INITIAL_DISTRIBUTIONS)}
          label="Penyaluran buku terlaksana"
          detail="Menunggu batch perdana"
        />
      </section>

      {/* Galeri Penyaluran (Masih Kosong) */}
      <section>
        <div className="mb-6">
          <p className="text-xs font-semibold text-[#2E7D32] mb-1">Dokumentasi</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8B1A10]">
            Galeri Penyaluran Buku
          </h2>
        </div>

        <div className="rounded-2xl bg-[#FFFBF4] border border-dashed border-[#CDB293] px-6 py-14 text-center">
          <BookOpen className="w-8 h-8 text-[#2E7D32] mx-auto mb-3" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-[#8B1A10] mb-2">
            Belum ada dokumentasi penyaluran
          </h3>
          <p className="text-sm text-[#664D43] leading-relaxed max-w-lg mx-auto mb-6">
            Galeri ini masih kosong karena program Rak Aksara baru dimulai bersamaan dengan usaha
            tahap awal. Foto dan ringkasan penyaluran buku pertama akan ditampilkan di sini begitu
            terlaksana.
          </p>
          <a
            href="#produk"
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#2E7D32] text-[#FFFBF4] text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#1F5B23] transition-colors whitespace-nowrap"
          >
            Dukung lewat Pembelian Produk
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

function CounterCard({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-6">
      <p className="font-display text-4xl font-bold text-[#2E7D32] tabular-nums mb-2">
        {value}
      </p>
      <p className="text-sm font-semibold text-[#241410]">{label}</p>
      <p className="text-xs text-[#664D43] mt-0.5">{detail}</p>
    </div>
  );
}
