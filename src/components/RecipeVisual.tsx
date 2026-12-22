import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { RecipeItem } from '../data/catalog';

interface RecipeVisualProps {
  recipe: RecipeItem;
  aspectClass?: string;
}

const TONE_MAP = {
  'warm-red': {
    bg: 'bg-[#F8E7DC]',
    accent: '#D62D1B',
    ink: '#8B1A10',
    rule: '#E6CBB9',
  },
  'deep-crimson': {
    bg: 'bg-[#F3E2DF]',
    accent: '#8B1A10',
    ink: '#5E110A',
    rule: '#DEC3BE',
  },
  'fresh-leaf': {
    bg: 'bg-[#E8F1E7]',
    accent: '#2E7D32',
    ink: '#1F5B23',
    rule: '#C9DCC8',
  },
} as const;

/**
 * Menampilkan foto resep bila tersedia, atau kartu indeks resep bergaya katalog
 * perpustakaan untuk menjaga identitas "Sambal + Resep + Literasi".
 */
export function RecipeVisual({ recipe, aspectClass = 'aspect-[4/3]' }: RecipeVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const tone = TONE_MAP[recipe.cardTone];

  if (recipe.imageUrl && !imgFailed) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden rounded-xl bg-[#F6E6CF]`}>
        <img
          src={recipe.imageUrl}
          alt={recipe.imageAlt || recipe.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`${aspectClass} w-full rounded-xl ${tone.bg} border p-5 flex flex-col justify-between overflow-hidden relative`}
      style={{ borderColor: tone.rule }}
    >
      <div className="flex items-center justify-between gap-2 text-xs tabular-nums" style={{ color: tone.ink }}>
        <span className="font-semibold tracking-wide">{recipe.code}</span>
        <span>{recipe.cookTimeMinutes} menit</span>
      </div>

      <div className="my-auto py-2">
        <div
          className="w-10 h-0.5 mb-3"
          style={{ backgroundColor: tone.accent }}
          aria-hidden="true"
        />
        <p className="font-display text-lg font-semibold leading-snug line-clamp-2" style={{ color: tone.ink }}>
          {recipe.mainIngredient} · {recipe.dishType}
        </p>
        <p className="text-xs mt-1.5 text-[#664D43]">
          Saran sambal: <strong className="font-semibold text-[#241410]">{recipe.recommendedVariant}</strong>
        </p>
      </div>

      <div
        className="flex items-center justify-between pt-2.5 border-t text-xs text-[#664D43]"
        style={{ borderColor: tone.rule }}
      >
        <span>{recipe.servings}</span>
        <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: tone.accent }} aria-hidden="true" />
      </div>
    </div>
  );
}
