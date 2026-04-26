import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { bookingService } from '../services';
import { formatCurrency, calculateTotalDays, calculateTotalPrice } from '../utils/helpers';
import useAuthStore from '../context/authStore';
import { useNavigate } from 'react-router-dom';

const BookingModal = ({ cloth, isOpen, onClose, onSuccess }) => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const totalDays = startDate && endDate ? calculateTotalDays(new Date(startDate), new Date(endDate)) : 0;
  const totalPrice = totalDays > 0 ? calculateTotalPrice(cloth.pricePerDay, new Date(startDate), new Date(endDate)) : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    if (new Date(endDate) <= new Date(startDate)) {
      setError('End date must be after start date');
      return;
    }

    try {
      setLoading(true);
      const res = await bookingService.create({
        clothId: cloth._id,
        startDate,
        endDate,
      });
      onSuccess?.(res.data.booking);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStartDate('');
    setEndDate('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-dark-800 border border-dark-600 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.8)] w-full max-w-md overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-dark-700 bg-dark-900/50">
                <div>
                  <h2 className="font-sans font-black text-xl text-white">Rent this Look</h2>
                  <p className="text-sm font-bold text-gray-500 mt-0.5">{cloth.title}</p>
                </div>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full bg-dark-700 hover:bg-dark-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {/* Price info */}
                <div className="bg-brand-500/10 border border-brand-500/20 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-brand-400 font-bold uppercase tracking-wider">Rental Rate</p>
                    <p className="text-2xl font-black text-white mt-1">{formatCurrency(cloth.pricePerDay)}<span className="text-sm font-bold text-gray-400">/day</span></p>
                  </div>
                  <div className="opacity-80 text-brand-400">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                </div>

                {/* Date pickers */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">Start Date</label>
                    <input
                      type="date"
                      min={today}
                      value={startDate}
                      onChange={(e) => {
                        setStartDate(e.target.value);
                        if (endDate && e.target.value >= endDate) setEndDate('');
                      }}
                      className="input-field"
                      style={{ colorScheme: 'dark' }}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wider">End Date</label>
                    <input
                      type="date"
                      min={startDate || today}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="input-field"
                      style={{ colorScheme: 'dark' }}
                      required
                    />
                  </div>
                </div>

                {/* Summary */}
                <AnimatePresence>
                  {totalDays > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-dark-900 rounded-2xl p-4 border border-dark-700"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-gray-400">Duration</span>
                        <span className="font-bold text-white">{totalDays} day{totalDays > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-gray-400">Total Amount</span>
                        <span className="text-xl font-black text-brand-400">{formatCurrency(totalPrice)}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Error */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold text-sm rounded-xl p-4"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={loading || !startDate || !endDate}
                  className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed text-base shadow-[0_0_15px_rgba(45,212,191,0.2)]"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Booking...
                    </span>
                  ) : (
                    '✓ Confirm Booking'
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
