import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { RECIPES } from '../data/catalog';
import { RecipeVisual } from '../components/RecipeVisual';
import { SpiceMeter } from '../components/SpiceMeter';

interface ResepPageProps {
  initialQuery?: string;
}

export function ResepPage({ initialQuery = '' }: ResepPageProps) {
  const [search, setSearch] = useState(initialQuery);
  const [mainIngredient, setMainIngredient] = useState('Semua');
  const [spiceLevel, setSpiceLevel] = useState('Semua');
  const [cookTime, setCookTime] = useState('Semua');
  const [dishType, setDishType] = useState('Semua');
  const [diet, setDiet] = useState('Semua');

  useEffect(() => {
    if (initialQuery) {
      setSearch(initialQuery);
    }
  }, [initialQuery]);

  const options = useMemo(() => {
    return {
      mainIngredient: ['Semua', ...new Set(RECIPES.map((r) => r.mainIngredient))],
      spiceLevel: ['Semua', ...new Set(RECIPES.map((r) => r.spiceLabel))],
      cookTime: ['Semua', ...new Set(RECIPES.map((r) => r.cookTimeLabel))],
      dishType: ['Semua', ...new Set(RECIPES.map((r) => r.dishType))],
      diet: ['Semua', ...new Set(RECIPES.flatMap((r) => r.dietTags))],
    };
  }, []);

  const filteredRecipes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RECIPES.filter((r) => {
      if (q) {
        const haystack = [
          r.code,
          r.title,
          r.summary,
          r.mainIngredient,
          r.recommendedVariant,
          r.dishType,
          ...r.ingredients,
          ...r.dietTags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (mainIngredient !== 'Semua' && r.mainIngredient !== mainIngredient) return false;
      if (spiceLevel !== 'Semua' && r.spiceLabel !== spiceLevel) return false;
      if (cookTime !== 'Semua' && r.cookTimeLabel !== cookTime) return false;
      if (dishType !== 'Semua' && r.dishType !== dishType) return false;
      if (diet !== 'Semua' && !r.dietTags.includes(diet)) return false;
      return true;
    });
  }, [search, mainIngredient, spiceLevel, cookTime, dishType, diet]);

  const hasActiveFilter =
    search.trim() !== '' ||
    mainIngredient !== 'Semua' ||
    spiceLevel !== 'Semua' ||
    cookTime !== 'Semua' ||
    dishType !== 'Semua' ||
    diet !== 'Semua';

  const resetAll = () => {
    setSearch('');
    setMainIngredient('Semua');
    setSpiceLevel('Semua');
    setCookTime('Semua');
    setDishType('Semua');
    setDiet('Semua');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-12">
      <header className="max-w-2xl mb-8">
        <p className="text-xs font-semibold text-[#2E7D32] mb-2">Katalog 12 Resep</p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#8B1A10] mb-3">
          Cari Resep dari Bahan di Dapurmu
        </h1>
        <p className="text-sm md:text-base text-[#664D43] leading-relaxed">
          Setiap resep dikatalogkan berdasarkan bahan utama, tingkat pedas, waktu masak, jenis
          hidangan, dan kebutuhan diet — lengkap dengan saran varian Sambal Gurih Enyoy.
        </p>
      </header>

      {/* Panel Pencarian & 5 Filter */}
      <section
        aria-label="Filter katalog resep"
        className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-4 md:p-5 mb-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <label
              htmlFor="recipe-search"
              className="block text-xs font-semibold text-[#8B1A10] mb-1.5"
            >
              Cari resep, bahan, atau varian
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#664D43] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="recipe-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Telur, kangkung, Cabai Hijau..."
                className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410] placeholder:text-[#8E7366]"
              />
            </div>
          </div>

          <FilterSelect
            id="filter-main"
            label="Bahan Utama"
            value={mainIngredient}
            onChange={setMainIngredient}
            options={options.mainIngredient}
          />
          <FilterSelect
            id="filter-spice"
            label="Tingkat Pedas"
            value={spiceLevel}
            onChange={setSpiceLevel}
            options={options.spiceLevel}
          />
          <FilterSelect
            id="filter-time"
            label="Waktu Masak"
            value={cookTime}
            onChange={setCookTime}
            options={options.cookTime}
          />
          <FilterSelect
            id="filter-dish"
            label="Jenis Hidangan"
            value={dishType}
            onChange={setDishType}
            options={options.dishType}
          />
          <FilterSelect
            id="filter-diet"
            label="Kebutuhan Diet"
            value={diet}
            onChange={setDiet}
            options={options.diet}
          />
        </div>
      </section>

      {/* Baris Jumlah Hasil & Reset */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="text-sm font-medium text-[#664D43] tabular-nums">
          Menampilkan <strong className="text-[#241410]">{filteredRecipes.length}</strong> dari{' '}
          {RECIPES.length} resep
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={resetAll}
            className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#8B1A10] inline-flex items-center gap-1.5 hover:bg-[#FFFBF4] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset filter
          </button>
        )}
      </div>

      {/* Daftar Resep */}
      {filteredRecipes.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFBF4] border border-[#E6D3BC] p-10 text-center">
          <h2 className="font-display text-xl font-bold text-[#8B1A10] mb-2">
            Belum ada resep yang cocok
          </h2>
          <p className="text-sm text-[#664D43] mb-5">
            Coba ubah kata kunci atau longgarkan salah satu filter di atas.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#8B1A10] text-[#FFFBF4] text-sm font-semibold hover:bg-[#70140C] transition-colors"
          >
            Tampilkan Semua Resep
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredRecipes.map((recipe) => {
            const accentHex =
              recipe.recommendedVariantId === 'cabai-hijau'
                ? '#2E7D32'
                : recipe.recommendedVariantId === 'terasi-bakar'
                ? '#8B1A10'
                : '#D62D1B';

            return (
              <a
                key={recipe.slug}
                href={`#resep/${recipe.slug}`}
                className="group flex flex-col"
              >
                <div className="mb-3.5">
                  <RecipeVisual recipe={recipe} />
                </div>
                <p className="text-xs text-[#664D43] mb-1 tabular-nums">
                  {recipe.code} · {recipe.mainIngredient} · {recipe.cookTimeLabel}
                </p>
                <h2 className="font-display text-lg font-semibold text-[#8B1A10] group-hover:underline mb-1.5 leading-snug">
                  {recipe.title}
                </h2>
                <div className="mb-2">
                  <SpiceMeter
                    level={recipe.spiceLevel}
                    label={recipe.spiceLabel}
                    accentHex={accentHex}
                  />
                </div>
                <p className="text-sm text-[#664D43] leading-relaxed flex-1 mb-2.5">
                  {recipe.summary}
                </p>
                <p className="text-xs text-[#664D43] pt-2.5 border-t border-[#E6D3BC]">
                  {recipe.dietTags.join(' · ')}
                </p>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-[#8B1A10] mb-1.5">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#D4BC9F] bg-[#FFF3E0]/55 text-sm text-[#241410]"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
