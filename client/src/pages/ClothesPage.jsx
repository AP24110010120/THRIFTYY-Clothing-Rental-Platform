import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clothService } from '../services';
import ClothCard from '../components/ClothCard';
import { getCategoryEmoji } from '../utils/helpers';

const CATEGORIES = ['wedding', 'party', 'ethnic', 'casual', 'festive', 'designer'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const ClothesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [size, setSize] = useState(searchParams.get('size') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');

  const fetchClothes = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      if (size) params.size = size;
      if (maxPrice) params.maxPrice = maxPrice;

      const res = await clothService.getAll(params);
      setClothes(res.data.clothes);
    } catch (err) {
      setError('Failed to load clothes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClothes();
  }, [search, category, size, maxPrice]);

  const updateFilter = (key, value) => {
    const params = {};
    if (search && key !== 'search') params.search = search;
    if (category && key !== 'category') params.category = category;
    if (size && key !== 'size') params.size = size;
    if (maxPrice && key !== 'maxPrice') params.maxPrice = maxPrice;
    if (value) params[key] = value;
    setSearchParams(params);
    if (key === 'search') setSearch(value);
    if (key === 'category') setCategory(value);
    if (key === 'size') setSize(value);
    if (key === 'maxPrice') setMaxPrice(value);
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setSize('');
    setMaxPrice('');
    setSearchParams({});
  };

  const hasFilters = search || category || size || maxPrice;

  return (
    <div className="min-h-screen bg-[#Fdfbf9] pt-20">
      {/* Header */}
      <div className="bg-white border-b border-brand-100 shadow-sm">
        <div className="page-container py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="section-title text-dark-900 mb-1">Browse Collection</h1>
            <p className="text-dark-600 font-medium">
              {loading ? 'Loading...' : `${clothes.length} items available`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="page-container py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="card-glass p-6 sticky top-24 bg-[#0a0a0a] rounded-[32px] border border-dark-700 shadow-xl">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-white uppercase tracking-wider text-sm">Filters</h3>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-brand-400 font-bold hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Search</label>
                <input
                  type="text"
                  placeholder="Search outfits..."
                  value={search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                  className="input-field text-sm"
                />
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Category</label>
                <div className="space-y-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => updateFilter('category', category === cat ? '' : cat)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all font-bold ${
                        category === cat
                          ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                          : 'text-gray-400 hover:bg-dark-700 border border-transparent'
                      }`}
                    >
                      <span>{getCategoryEmoji(cat)}</span>
                      <span className="capitalize">{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Size</label>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateFilter('size', size === s ? '' : s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        size === s
                          ? 'bg-brand-500 text-dark-900 shadow-[0_0_15px_rgba(45,212,191,0.3)]'
                          : 'bg-dark-700 text-gray-400 hover:bg-dark-600 border border-dark-600'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Price */}
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
                  Max Price/Day: <span className="text-brand-400">{maxPrice ? `₹${maxPrice}` : 'Any'}</span>
                </label>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="100"
                  value={maxPrice || 3000}
                  onChange={(e) => updateFilter('maxPrice', e.target.value === '3000' ? '' : e.target.value)}
                  className="w-full accent-brand-500"
                />
                <div className="flex justify-between text-xs font-bold text-gray-600 mt-2">
                  <span>₹100</span>
                  <span>₹3000</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {/* Active filter chips */}
            {hasFilters && (
              <div className="flex flex-wrap gap-2 mb-6">
                {category && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-600 text-xs font-bold">
                    {getCategoryEmoji(category)} <span className="capitalize">{category}</span>
                    <button onClick={() => updateFilter('category', '')} className="ml-1 hover:text-brand-800 text-brand-500">✕</button>
                  </span>
                )}
                {size && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-600 text-xs font-bold">
                    Size {size}
                    <button onClick={() => updateFilter('size', '')} className="ml-1 hover:text-brand-800 text-brand-500">✕</button>
                  </span>
                )}
                {search && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-600 text-xs font-bold">
                    "{search}"
                    <button onClick={() => updateFilter('search', '')} className="ml-1 hover:text-brand-800 text-brand-500">✕</button>
                  </span>
                )}
              </div>
            )}

            {/* States */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="card-glass overflow-hidden animate-pulse bg-white border border-brand-100 rounded-[32px]">
                    <div className="aspect-[3/4] bg-brand-50" />
                    <div className="p-4 space-y-3">
                      <div className="h-3 bg-brand-100 rounded w-2/3" />
                      <div className="h-4 bg-brand-100 rounded w-full" />
                      <div className="h-3 bg-brand-100 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-20 card-glass bg-white border border-brand-100 rounded-[32px] shadow-sm">
                <p className="text-rose-500 font-bold text-lg">{error}</p>
                <button onClick={fetchClothes} className="btn-primary mt-4">Retry</button>
              </div>
            ) : clothes.length === 0 ? (
              <div className="text-center py-20 card-glass bg-white border border-brand-100 rounded-[32px] shadow-sm">
                <div className="mb-4 opacity-50 flex justify-center text-dark-400">
                  <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="font-sans text-xl font-black text-dark-900 mb-2">No items found</h3>
                <p className="text-dark-600 mb-6 font-medium">Try adjusting your filters or search terms.</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {clothes.map((cloth, i) => (
                  <ClothCard key={cloth._id} cloth={cloth} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClothesPage;
