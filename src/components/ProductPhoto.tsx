import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ProductPhotoProps {
  src: string;
  alt: string;
  title: string;
  aspectClass?: string;
  accentHex?: string;
}

/**
 * Pembungkus foto produk dengan fallback visual otomatis (Zero-Broken-Image Policy).
 */
export function ProductPhoto({
  src,
  alt,
  title,
  aspectClass = 'aspect-[4/3]',
  accentHex = '#8B1A10',
}: ProductPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${aspectClass} w-full rounded-xl bg-[#FBEBD4] border border-[#E6D3BC] flex flex-col items-center justify-center p-6 text-center`}
      >
        <Flame className="w-8 h-8 mb-2" style={{ color: accentHex }} />
        <span className="font-display text-base font-semibold text-[#8B1A10]">{title}</span>
        <span className="text-xs text-[#664D43] mt-1">Foto produk siap ditambahkan</span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden rounded-xl bg-[#F6E6CF]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}
