import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatINR, type CategorySlug } from '../data/products';
import ProductGrid from '../components/ProductGrid';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

const MAX_CATALOG_PRICE = 25000;

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategorySlug | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    CATEGORIES.some((c) => c.slug === initialCategory) ? initialCategory : 'all'
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    document.title = 'Shop All Gadgets — Easy Gadgets';
  }, []);

  useEffect(() => {
    const paramCategory = searchParams.get('category') as CategorySlug | null;
    const paramQuery = searchParams.get('q') || '';
    if (paramCategory && CATEGORIES.some((c) => c.slug === paramCategory)) {
      setSelectedCategory(paramCategory);
    } else if (!paramCategory) {
      setSelectedCategory('all');
    }
    setSearchQuery(paramQuery);
  }, [searchParams]);

  const updateUrlParams = (category: CategorySlug | 'all', query: string) => {
    const next = new URLSearchParams();
    if (category !== 'all') next.set('category', category);
    if (query.trim()) next.set('q', query.trim());
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (category: CategorySlug | 'all') => {
    setSelectedCategory(category);
    updateUrlParams(category, searchQuery);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    updateUrlParams(selectedCategory, value);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setMaxPrice(MAX_CATALOG_PRICE);
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price <= maxPrice;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);
      return matchesCategory && matchesPrice && matchesQuery;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return sorted;
  }, [selectedCategory, searchQuery, maxPrice, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'all' || searchQuery.trim() !== '' || maxPrice < MAX_CATALOG_PRICE;

  return (
    <div className="min-h-[70vh] bg-[#FAFAF8]">
      {/* Page Header */}
      <section className="border-b border-[#E8E8E5] bg-[#F3F2EE]/60">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#191919] sm:text-4xl">
            Shop Collection
          </h1>
          <p className="mt-2.5 max-w-[56ch] text-sm text-[#666666] sm:text-base">
            Explore our complete range of wireless audio, titanium wearables, desk peripherals, and
            everyday charging tools.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* Controls Bar */}
        <div className="flex flex-col gap-5 border-b border-[#E8E8E5] pb-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search gadgets by name..."
                aria-label="Search gadgets by name"
                className="h-11 w-full rounded-lg border border-[#E8E8E5] bg-white pl-10 pr-4 text-sm text-[#191919] placeholder:text-[#777777] focus:border-[#4169E1] focus:outline-none"
              />
            </div>

            {/* Price Range + Sort Controls */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
              <div className="flex items-center gap-3">
                <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#777777]" aria-hidden="true" />
                <label
                  htmlFor="price-range"
                  className="whitespace-nowrap text-xs font-medium text-[#666666]"
                >
                  Max price:{' '}
                  <span className="tabular-nums font-semibold text-[#191919]">
                    {formatINR(maxPrice)}
                  </span>
                </label>
                <input
                  id="price-range"
                  type="range"
                  min={1000}
                  max={MAX_CATALOG_PRICE}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="h-1.5 w-28 cursor-pointer appearance-none rounded-full bg-[#E8E8E5] accent-[#4169E1] sm:w-36"
                />
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="whitespace-nowrap text-xs text-[#666666]">
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 rounded-lg border border-[#E8E8E5] bg-white px-3 text-sm font-medium text-[#191919] focus:border-[#4169E1] focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`h-9 shrink-0 whitespace-nowrap rounded-lg px-3.5 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#191919] text-white'
                  : 'border border-[#E8E8E5] bg-white text-[#666666] hover:border-[#191919] hover:text-[#191919]'
              }`}
            >
              All Products
            </button>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`h-9 shrink-0 whitespace-nowrap rounded-lg px-3.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#191919] text-white'
                      : 'border border-[#E8E8E5] bg-white text-[#666666] hover:border-[#191919] hover:text-[#191919]'
                  }`}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Meta */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#666666]">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#191919]">{filteredProducts.length}</span>{' '}
            of {PRODUCTS.length} products
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1 font-medium text-[#4169E1] hover:underline"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          )}
        </div>

        {/* Product Grid or Empty State */}
        <div className="mt-6">
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} columns={3} />
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E8E8E5] bg-white px-6 py-20 text-center">
              <Search className="h-8 w-8 stroke-[1.5] text-[#777777]" aria-hidden="true" />
              <h2 className="font-display mt-4 text-xl font-semibold text-[#191919]">
                No matching gadgets found
              </h2>
              <p className="mt-2 max-w-sm text-sm text-[#666666]">
                Try broadening your search term, increasing the maximum price range, or exploring a
                different category.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-[#191919] px-5 text-sm font-medium text-white transition-colors hover:bg-[#4169E1]"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
