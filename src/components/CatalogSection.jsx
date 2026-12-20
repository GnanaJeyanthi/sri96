import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, X, Plus, Check } from 'lucide-react';
import { BRAND_CATALOG } from '../data/products';

const CATEGORY_TABS = [
  'All',
  'Energy',
  'Hydration',
  'Sodas',
  'Fresh Juices',
  'Snacks',
  'Kunafa & Desserts',
  'Premium Chocolates',
  'Mojito & Mocktails',
  'Falooda',
  'Ice Cream',
];

function BrandGridSection({ shelf, cartItems, onAddToCart }) {
  return (
    <div id={`shelf-${shelf.id}`} className="py-12 sm:py-16 scroll-mt-24">
      {/* Centered Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45 }}
        className="text-center mb-10"
      >
        <p
          className="text-xs font-bold uppercase tracking-[0.22em] mb-2"
          style={{ color: shelf.accentColor || '#10b981' }}
        >
          {shelf.tagline}
        </p>
        <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-wider">
          {shelf.brand}
        </h3>
      </motion.div>

      {/* 4-Column Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {shelf.items.map((product) => {
          const qtyInCart =
            cartItems.find((c) => c.id === product.id)?.quantity || 0;

          return (
            <div key={product.id} className="group flex flex-col items-center">
              {/* Clean Boxed Product Image Frame */}
              <div className="relative w-full aspect-square rounded-2xl border border-white/15 group-hover:border-white/35 bg-white/[0.02] p-6 flex items-center justify-center overflow-hidden transition-colors duration-300">
                {product.badge && (
                  <span
                    className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{
                      backgroundColor: `${product.accentColor || '#10b981'}33`,
                      border: `1px solid ${product.accentColor || '#10b981'}66`,
                    }}
                  >
                    {product.badge}
                  </span>
                )}

                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 ${
                    product.image.includes('-Photoroom')
                      ? ''
                      : '[mask-image:radial-gradient(closest-side,black_62%,transparent_100%)]'
                  }`}
                />
              </div>

              {/* Text & Actions Directly Below the Frame */}
              <div className="mt-4 flex flex-col items-center text-center w-full">
                <h4 className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-wide leading-snug">
                  {product.name}
                </h4>

                <p className="text-sm text-white/60 mt-1">
                  {product.price > 0 ? `₹${product.price}/-` : 'Price TBD'}
                </p>

                <button
                  onClick={() => onAddToCart({ ...product, brand: shelf.brand })}
                  className={`mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    qtyInCart > 0
                      ? 'bg-emerald-500 text-[#040907] shadow-[0_0_16px_rgba(16,185,129,0.45)]'
                      : 'bg-white/10 hover:bg-emerald-500 text-white hover:text-[#040907]'
                  }`}
                >
                  {qtyInCart > 0 ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Added ({qtyInCart})</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CatalogSection({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartItems,
  onAddToCart,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredShelves = useMemo(() => {
    return BRAND_CATALOG.map((shelf) => {
      const matchesCategory =
        activeCategory === 'All' || shelf.category === activeCategory;
      if (!matchesCategory) return null;

      const matchingItems = shelf.items.filter((item) => {
        if (!normalizedQuery) return true;
        return (
          item.name.toLowerCase().includes(normalizedQuery) ||
          shelf.brand.toLowerCase().includes(normalizedQuery) ||
          shelf.category.toLowerCase().includes(normalizedQuery) ||
          (item.description && item.description.toLowerCase().includes(normalizedQuery)) ||
          (item.badge && item.badge.toLowerCase().includes(normalizedQuery))
        );
      });

      if (matchingItems.length === 0) return null;
      return { ...shelf, items: matchingItems };
    }).filter(Boolean);
  }, [activeCategory, normalizedQuery]);

  return (
    <section
      id="catalog"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[#040907] text-white overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Header + Search + Category Pills */}
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-[0.26em] text-emerald-400 uppercase">
                Curated Shelves
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mt-1">
                Explore Our Menu
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-white/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Monster, Pepsi, Fanta, Kunafa..."
                className="w-full bg-white/5 border border-white/15 rounded-full pl-10 pr-9 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORY_TABS.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-emerald-500 text-[#040907] border-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.4)]'
                      : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Brand-Wise 4-Column Grids */}
        {filteredShelves.length > 0 ? (
          <div className="divide-y divide-white/10">
            {filteredShelves.map((shelf) => (
              <BrandGridSection
                key={shelf.id}
                shelf={shelf}
                cartItems={cartItems}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="font-display text-lg font-bold text-white/80">
              No products matched your search.
            </p>
            <button
              onClick={() => {
                onSelectCategory('All');
                onSearchChange('');
              }}
              className="mt-4 px-5 py-2 rounded-full bg-emerald-500 text-[#040907] text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
