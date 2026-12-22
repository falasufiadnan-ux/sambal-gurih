interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Logo Sambal Gurih Enyoy: cabai merah di atas buku terbuka.
 */
export function BrandLogo({ size = 36, className = '' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" fill="#FFFBF4" stroke="#8B1A10" strokeWidth="4" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#8B1A10" strokeWidth="1.2" strokeOpacity="0.45" />
      {/* Cabai merah melengkung */}
      <path
        d="M28 28 C46 16, 72 25, 60 55 C55 40, 42 33, 28 32 Z"
        fill="#D62D1B"
        stroke="#8B1A10"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Tangkai & kelopak hijau daun */}
      <path
        d="M22 32 L30 26 L33 34 L25 38 Z"
        fill="#2E7D32"
        stroke="#1F5B23"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M26 29 C22 24, 21 21, 19 19" fill="none" stroke="#2E7D32" strokeWidth="2.4" strokeLinecap="round" />
      {/* Buku terbuka */}
      <path
        d="M22 57 Q36 53 50 60 Q64 53 78 57 L74 75 Q62 71 50 76 Q38 71 26 75 Z"
        fill="#FFF3E0"
        stroke="#8B1A10"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="50" y1="60" x2="50" y2="76" stroke="#8B1A10" strokeWidth="2" />
      <line x1="30" y1="63" x2="44" y2="65.5" stroke="#8B1A10" strokeWidth="1.2" strokeOpacity="0.5" />
      <line x1="30" y1="68.5" x2="44" y2="71" stroke="#8B1A10" strokeWidth="1.2" strokeOpacity="0.5" />
      <line x1="56" y1="65.5" x2="70" y2="63" stroke="#8B1A10" strokeWidth="1.2" strokeOpacity="0.5" />
      <line x1="56" y1="71" x2="70" y2="68.5" stroke="#8B1A10" strokeWidth="1.2" strokeOpacity="0.5" />
    </svg>
  );
}
