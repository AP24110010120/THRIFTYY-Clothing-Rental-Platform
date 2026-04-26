import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clothService } from '../services';
import BookingModal from '../components/BookingModal';
import { formatCurrency, getCategoryColor, getCategoryEmoji } from '../utils/helpers';
import useAuthStore from '../context/authStore';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [cloth, setCloth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const fetchCloth = async () => {
      try {
        setLoading(true);
        const res = await clothService.getById(id);
        setCloth(res.data.cloth);
      } catch (err) {
        setError('Item not found or unavailable.');
      } finally {
        setLoading(false);
      }
    };
    fetchCloth();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-4 border-dark-700 border-t-brand-500 animate-spin" />
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center flex-col gap-4">
      <div className="text-6xl opacity-50">
        <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p className="text-gray-400 font-bold">{error}</p>
      <Link to="/clothes" className="btn-primary">Back to Browse</Link>
    </div>
  );

  if (!cloth) return null;

  const { title, description, category, size, pricePerDay, availability, imageUrl, brand, color, material } = cloth;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20">
      {/* Breadcrumb */}
      <div className="page-container pt-6 pb-2">
        <nav className="flex items-center gap-2 text-sm font-bold text-gray-500 uppercase tracking-wider">
          <Link to="/" className="hover:text-brand-400 transition-colors">Home</Link>
          <span className="text-dark-600">/</span>
          <Link to="/clothes" className="hover:text-brand-400 transition-colors">Browse</Link>
          <span className="text-dark-600">/</span>
          <span className="text-gray-300 truncate max-w-xs">{title}</span>
        </nav>
      </div>

      <div className="page-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden aspect-[3/4] bg-dark-900 border border-dark-700 shadow-card">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${id}/600/800`;
                }}
              />
            </div>

            {/* Badge */}
            <div className="absolute top-4 left-4">
              <span className={`badge border ${availability ? 'badge-available shadow-[0_0_10px_rgba(45,212,191,0.3)]' : 'badge-unavailable'}`}>
                {availability ? '● Available to Rent' : '● Currently Unavailable'}
              </span>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            {/* Category */}
            <div className="flex items-center gap-3 mb-4">
              <span className={`badge border ${getCategoryColor(category)}`}>
                {getCategoryEmoji(category)} <span className="capitalize">{category}</span>
              </span>
              <span className="text-sm font-bold text-gray-400">Size {size}</span>
            </div>

            {/* Title & Brand */}
            {brand && <p className="text-sm text-brand-400 font-bold mb-1 uppercase tracking-widest">{brand}</p>}
            <h1 className="font-sans text-3xl lg:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
              {title}
            </h1>

            {/* Price */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-black text-white">{formatCurrency(pricePerDay)}</span>
              <span className="text-gray-400 mb-1 font-bold">per day</span>
            </div>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed mb-8 font-medium">{description}</p>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { label: 'Category', value: category },
                { label: 'Size', value: size },
                { label: 'Color', value: color || 'N/A' },
                { label: 'Material', value: material || 'N/A' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-dark-800 rounded-xl p-4 border border-dark-700">
                  <p className="text-xs text-gray-500 mb-1 font-bold uppercase tracking-wider">{label}</p>
                  <p className="text-sm font-black text-gray-200 capitalize">{value}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex gap-4">
              {availability ? (
                <button
                  onClick={() => setBookingOpen(true)}
                  id="rent-btn"
                  className="btn-primary flex-1 py-4 text-base shadow-[0_0_20px_rgba(45,212,191,0.3)]"
                >
                  Rent This Look
                </button>
              ) : (
                <div className="flex-1 px-6 py-4 bg-dark-800 border border-dark-700 rounded-full text-center text-gray-500 font-bold">
                  Currently Unavailable
                </div>
              )}
              <Link to="/clothes" className="btn-secondary px-6 py-4">
                ← Browse
              </Link>
            </div>

            {/* Success banner */}
            {bookingSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 bg-brand-500/10 border border-brand-500/30 text-brand-400 rounded-xl p-4 text-sm font-bold shadow-[0_0_15px_rgba(45,212,191,0.1)]"
              >
                Booking confirmed! Check your dashboard for details.
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Booking Modal */}
      {cloth && (
        <BookingModal
          cloth={cloth}
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          onSuccess={() => {
            setBookingOpen(false);
            setBookingSuccess(true);
          }}
        />
      )}
    </div>
  );
};

export default ProductDetailPage;
