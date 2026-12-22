import { ReactNode, useState } from 'react';
import {
  BookOpen,
  Home,
  Menu,
  MessageCircle,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppLink, ENYOY_CONFIG } from '../config';

export type RouteKey =
  | 'beranda'
  | 'produk'
  | 'resep'
  | 'tanya-enyoy'
  | 'rak-aksara'
  | 'gabung'
  | 'tentang';

interface LayoutProps {
  activeRoute: RouteKey;
  children: ReactNode;
}

const DESKTOP_LINKS: Array<{ key: RouteKey; label: string; href: string }> = [
  { key: 'produk', label: 'Produk', href: '#produk' },
  { key: 'resep', label: 'Resep', href: '#resep' },
  { key: 'rak-aksara', label: 'Rak Aksara', href: '#rak-aksara' },
  { key: 'gabung', label: 'Gabung', href: '#gabung' },
  { key: 'tentang', label: 'Tentang', href: '#tentang' },
];

export function Layout({ activeRoute, children }: LayoutProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const footerWaUrl = buildWhatsAppLink(
    'Halo Sambal Gurih Enyoy, saya ingin bertanya tentang produk dan layanan.'
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF3E0] text-[#241410]">
      {/* Header: 3-zone Top Bar Contract pada desktop, ringkas 56px pada mobile */}
      <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#FFF3E0]/95 backdrop-blur-md border-b border-[#E6D3BC]">
        <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand wordmark satu baris */}
          <a
            href="#beranda"
            onClick={() => setSheetOpen(false)}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
            aria-label="Beranda Sambal Gurih Enyoy"
          >
            <BrandLogo size={32} />
            <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[#8B1A10]">
              Sambal Gurih Enyoy
            </span>
          </a>

          {/* Zone 2: 5 tautan navigasi ringkas */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#664D43]"
          >
            {DESKTOP_LINKS.map((link) => {
              const isActive = activeRoute === link.key;
              return (
                <a
                  key={link.key}
                  href={link.href}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#8B1A10] font-semibold border-[#8B1A10]'
                      : 'border-transparent hover:text-[#8B1A10] hover:border-[#E6D3BC]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 tombol aksi utama di desktop */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#tanya-enyoy"
              className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeRoute === 'tanya-enyoy'
                  ? 'bg-[#1F5B23] text-[#FFFBF4]'
                  : 'bg-[#2E7D32] text-[#FFFBF4] hover:bg-[#1F5B23]'
              }`}
            >
              Tanya Enyoy
            </a>
          </div>

          {/* Mobile action: tombol WhatsApp ringkas */}
          <a
            href={footerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#2E7D32] hover:bg-[#E9F3EA] transition-colors shrink-0"
            aria-label="Chat WhatsApp Sambal Gurih Enyoy"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Footer Editorial */}
      <footer className="bg-[#8B1A10] text-[#FFF3E0] mt-16 pb-20 md:pb-0">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <BrandLogo size={32} />
              <span className="font-display text-xl font-bold text-[#FFF3E0]">
                {ENYOY_CONFIG.BRAND_NAME}
              </span>
            </div>
            <p className="text-sm text-[#FFF3E0]/90 font-medium mb-2">
              {ENYOY_CONFIG.TAGLINE}
            </p>
            <p className="text-sm text-[#FFF3E0]/75 leading-relaxed max-w-xs">
              Usaha mahasiswa di {ENYOY_CONFIG.LOCATION} dengan konsep {ENYOY_CONFIG.CONCEPT}.
              Dimasak dari bahan segar tanpa pengawet dan pewarna buatan.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#FFF3E0] mb-3">
              Halaman
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#FFF3E0]/85">
              <li><a href="#beranda" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#produk" className="hover:text-white transition-colors">Produk</a></li>
              <li><a href="#resep" className="hover:text-white transition-colors">Katalog Resep</a></li>
              <li><a href="#tanya-enyoy" className="hover:text-white transition-colors">Tanya Enyoy</a></li>
              <li><a href="#rak-aksara" className="hover:text-white transition-colors">Rak Aksara</a></li>
              <li><a href="#gabung" className="hover:text-white transition-colors">Gabung</a></li>
              <li><a href="#tentang" className="hover:text-white transition-colors">Tentang & Kontak</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-[#FFF3E0] mb-3">
              Layanan Pelanggan
            </h3>
            <p className="text-sm text-[#FFF3E0]/85 mb-1 tabular-nums">
              Jam layanan: {ENYOY_CONFIG.SERVICE_HOURS}
            </p>
            <p className="text-sm text-[#FFF3E0]/75 mb-4">
              Garansi tukar produk bocor atau rusak tanpa biaya tambahan.
            </p>
            <a
              href={footerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#FFF3E0] text-[#8B1A10] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
        <div className="border-t border-[#FFF3E0]/15">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 text-xs text-[#FFF3E0]/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <span>© 2026 {ENYOY_CONFIG.BRAND_NAME} · {ENYOY_CONFIG.LOCATION}</span>
            <span>Tahap awal usaha · {ENYOY_CONFIG.CONCEPT}</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (56px, ramah jempol) */}
      <nav
        aria-label="Navigasi ponsel"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFBF4]/95 backdrop-blur-md border-t border-[#E6D3BC] pb-safe"
      >
        <div className="grid grid-cols-5 h-14 items-center">
          <MobileTab href="#beranda" label="Beranda" active={activeRoute === 'beranda'}>
            <Home className="w-5 h-5" />
          </MobileTab>
          <MobileTab href="#produk" label="Produk" active={activeRoute === 'produk'}>
            <ShoppingBag className="w-5 h-5" />
          </MobileTab>
          <MobileTab href="#resep" label="Resep" active={activeRoute === 'resep'}>
            <BookOpen className="w-5 h-5" />
          </MobileTab>
          <MobileTab href="#tanya-enyoy" label="Tanya AI" active={activeRoute === 'tanya-enyoy'}>
            <MessageCircle className="w-5 h-5" />
          </MobileTab>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              sheetOpen ||
              activeRoute === 'rak-aksara' ||
              activeRoute === 'gabung' ||
              activeRoute === 'tentang'
                ? 'text-[#8B1A10] font-semibold'
                : 'text-[#664D43]'
            }`}
            aria-expanded={sheetOpen}
            aria-controls="mobile-menu-sheet"
          >
            <Menu className="w-5 h-5" />
            <span>Menu</span>
          </button>
        </div>
      </nav>

      {/* Bottom Sheet Menu Lainnya untuk Mobile */}
      {sheetOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setSheetOpen(false)}
            className="flex-1 bg-[#241410]/40 backdrop-blur-[2px]"
          />
          <div
            id="mobile-menu-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Menu lainnya"
            className="bg-[#FFFBF4] rounded-t-3xl border-t border-[#E6D3BC] px-5 pt-3 pb-8 pb-safe"
          >
            <div className="w-10 h-1 bg-[#D7BEA3] rounded-full mx-auto mb-4" aria-hidden="true" />
            <div className="flex items-center justify-between mb-4">
              <span className="font-display text-lg font-bold text-[#8B1A10]">
                Menu Lainnya
              </span>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#664D43] hover:bg-[#FFF3E0]"
                aria-label="Tutup menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y divide-[#E6D3BC]">
              <SheetLink
                href="#rak-aksara"
                title="Program Rak Aksara"
                subtitle="Rp1.000 per botol untuk buku taman baca"
                active={activeRoute === 'rak-aksara'}
                onSelect={() => setSheetOpen(false)}
              />
              <SheetLink
                href="#gabung"
                title="Gabung Klub & Reseller"
                subtitle="Klub Enyoy & kemitraan Rp20.000/botol"
                active={activeRoute === 'gabung'}
                onSelect={() => setSheetOpen(false)}
              />
              <SheetLink
                href="#tentang"
                title="Tentang & Kontak"
                subtitle="Cerita usaha, 10 langkah produksi & garansi"
                active={activeRoute === 'tentang'}
                onSelect={() => setSheetOpen(false)}
              />
            </div>
            <a
              href={footerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setSheetOpen(false)}
              className="mt-5 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E7D32] text-[#FFFBF4] text-sm font-semibold active:scale-[0.99] transition-transform"
            >
              <MessageCircle className="w-4 h-4" />
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileTab({
  href,
  label,
  active,
  children,
}: {
  href: string;
  label: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
        active ? 'text-[#8B1A10] font-semibold' : 'text-[#664D43]'
      }`}
    >
      {children}
      <span>{label}</span>
    </a>
  );
}

function SheetLink({
  href,
  title,
  subtitle,
  active,
  onSelect,
}: {
  href: string;
  title: string;
  subtitle: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onSelect}
      className="flex flex-col py-3.5 min-h-[56px] justify-center"
    >
      <span
        className={`text-base font-semibold ${
          active ? 'text-[#8B1A10]' : 'text-[#241410]'
        }`}
      >
        {title}
      </span>
      <span className="text-xs text-[#664D43] mt-0.5">{subtitle}</span>
    </a>
  );
}
