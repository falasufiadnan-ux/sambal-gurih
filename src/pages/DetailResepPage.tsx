import { useState } from 'react';
import { ArrowLeft, Check, Copy, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, formatRupiah } from '../config';
import { PRODUCTS, RECIPES } from '../data/catalog';
import { RecipeVisual } from '../components/RecipeVisual';
import { SpiceMeter } from '../components/SpiceMeter';

interface DetailResepPageProps {
  slug: string;
}

export function DetailResepPage({ slug }: DetailResepPageProps) {
  const [copied, setCopied] = useState(false);

  const recipe = RECIPES.find((item) => item.slug === slug);

  if (!recipe) {
    return (
      <div className="max-w-3xl mx-auto px-4 md:px-6 pt-12">
        <div className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-[#8B1A10] mb-3">
            Resep tidak ditemukan
          </h1>
          <p className="text-sm text-[#664D43] mb-6">
            Tautan resep mungkin berubah. Silakan pilih dari 12 resep yang tersedia di katalog.
          </p>
          <a
            href="#resep"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#8B1A10] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center"
          >
            Kembali ke Katalog Resep
          </a>
        </div>
      </div>
    );
  }

  const variant = PRODUCTS.find((p) => p.id === recipe.recommendedVariantId) ?? PRODUCTS[0];
  const waUrl = buildWhatsAppLink(
    `Halo Sambal Gurih Enyoy, saya habis membaca resep *${recipe.title}* (${recipe.code}) dan ingin pesan varian yang disarankan: *${variant.name}* (${formatRupiah(
      variant.price
    )}).`
  );

  const handleCopyIngredients = async () => {
    const text = [
      `${recipe.title} (${recipe.code})`,
      `Varian sambal: ${variant.name}`,
      '',
      'Bahan:',
      ...recipe.ingredients.map((item) => `- ${item}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 pt-6 md:pt-10">
      <a
        href="#resep"
        className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#8B1A10] hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Katalog Resep
      </a>

      <article className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-5 md:p-8">
        <p className="text-xs text-[#664D43] tabular-nums mb-2">
          {recipe.code} · {recipe.dishType} · {recipe.cookTimeMinutes} menit · {recipe.servings}
        </p>
        <h1 className="font-display text-2xl md:text-4xl font-bold text-[#8B1A10] mb-3 leading-tight">
          {recipe.title}
        </h1>
        <div className="mb-4">
          <SpiceMeter
            level={recipe.spiceLevel}
            label={recipe.spiceLabel}
            accentHex={variant.accentHex}
          />
        </div>
        <p className="text-sm md:text-base text-[#664D43] leading-relaxed mb-6">
          {recipe.summary}
        </p>

        <div className="mb-6">
          <RecipeVisual recipe={recipe} aspectClass="aspect-[16/10]" />
        </div>

        <p className="text-xs text-[#664D43] pb-6 border-b border-[#E6D3BC] mb-8">
          Bahan utama: <strong className="text-[#241410] font-medium">{recipe.mainIngredient}</strong>
          {' · '}
          Kebutuhan diet:{' '}
          <strong className="text-[#241410] font-medium">{recipe.dietTags.join(', ')}</strong>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          <section className="md:col-span-5">
            <h2 className="font-display text-xl font-bold text-[#8B1A10] mb-3">Bahan-Bahan</h2>
            <ul className="space-y-2 text-sm text-[#241410] leading-relaxed list-disc pl-5 mb-4">
              {recipe.ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={handleCopyIngredients}
              className="min-h-[42px] px-4 py-2 rounded-lg border border-[#D4BC9F] text-xs font-semibold text-[#8B1A10] inline-flex items-center gap-1.5 hover:bg-[#FFF3E0] transition-colors whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#2E7D32]" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Daftar bahan disalin' : 'Salin daftar bahan'}
            </button>
          </section>

          <section className="md:col-span-7">
            <h2 className="font-display text-xl font-bold text-[#8B1A10] mb-3">
              Langkah Memasak
            </h2>
            <ol className="space-y-4">
              {recipe.steps.map((step, index) => (
                <li key={step} className="flex gap-3.5 text-sm text-[#241410] leading-relaxed">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[#FFF3E0] border border-[#D4BC9F] text-xs font-bold text-[#8B1A10] flex items-center justify-center tabular-nums">
                    {index + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Saran Varian Sambal */}
        <section className="pt-8 border-t border-[#E6D3BC] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-semibold text-[#2E7D32] mb-1">
              Varian Sambal yang Disarankan
            </p>
            <h3 className="font-display text-xl font-bold text-[#8B1A10]">
              {variant.name} ·{' '}
              <span className="tabular-nums">{formatRupiah(variant.price)}</span>
            </h3>
            <p className="text-sm text-[#664D43] mt-1 max-w-md">{variant.character}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#2E7D32] text-[#FFFBF4] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#1F5B23] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Pesan via WhatsApp
            </a>
            <a
              href="#tanya-enyoy"
              className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#8B1A10] text-[#8B1A10] text-sm font-semibold inline-flex items-center justify-center hover:bg-[#FFF3E0] transition-colors whitespace-nowrap"
            >
              Tanya Alternatif
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
