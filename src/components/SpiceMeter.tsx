interface SpiceMeterProps {
  level: number;
  label: string;
  accentHex?: string;
}

/**
 * Indikator skala pedas 1–5 yang bersih tanpa kapsul berlebihan (zero-pill metadata).
 */
export function SpiceMeter({ level, label, accentHex = '#D62D1B' }: SpiceMeterProps) {
  return (
    <div className="inline-flex items-center gap-2 text-xs text-[#664D43]" aria-label={`Tingkat pedas ${level} dari 5, ${label}`}>
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((idx) => (
          <span
            key={idx}
            className="h-1.5 w-3 rounded-[2px] transition-colors"
            style={{
              backgroundColor: idx <= level ? accentHex : '#E6D3BC',
            }}
          />
        ))}
      </span>
      <span className="tabular-nums font-medium text-[#241410]">
        {level}/5 · {label}
      </span>
    </div>
  );
}
