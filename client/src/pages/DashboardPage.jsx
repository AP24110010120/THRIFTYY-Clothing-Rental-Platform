import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { bookingService } from '../services';
import useAuthStore from '../context/authStore';
import { formatDate, formatCurrency, calculateTotalDays, getStatusColor } from '../utils/helpers';

const DashboardPage = () => {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingService.getAll();
      setBookings(res.data.bookings);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      setCancellingId(bookingId);
      await bookingService.cancel(bookingId);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const filtered = bookings.filter((b) => {
    if (activeTab === 'active') return b.status === 'booked';
    if (activeTab === 'past') return b.status === 'returned' || b.status === 'cancelled';
    return true;
  });

  const stats = {
    total: bookings.length,
    active: bookings.filter((b) => b.status === 'booked').length,
    returned: bookings.filter((b) => b.status === 'returned').length,
    spent: bookings.filter((b) => b.status !== 'cancelled').reduce((sum, b) => sum + b.totalPrice, 0),
  };

  return (
    <div className="min-h-screen bg-[#Fdfbf9] pt-20">
      <div className="page-container py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="section-title text-dark-900">
            Welcome, <span className="text-brand-500">{user?.name?.split(' ')[0]}</span>
          </h1>
          <p className="text-dark-600 mt-1 font-medium">Manage your rentals and profile</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Bookings', value: stats.total, icon: '' },
            { label: 'Active Rentals', value: stats.active, icon: '' },
            { label: 'Returned', value: stats.returned, icon: '' },
            { label: 'Total Spent', value: formatCurrency(stats.spent), icon: '' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card-glass p-5 border-t border-brand-200 bg-white shadow-sm rounded-3xl"
            >
              <div className="text-2xl mb-2 opacity-80">{stat.icon}</div>
              <div className="text-3xl font-black text-dark-900">{stat.value}</div>
              <div className="text-xs text-dark-500 mt-1 font-bold uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Profile card */}
        <div className="card-glass p-6 mb-8 border border-brand-100 bg-white shadow-sm rounded-3xl">
          <h2 className="font-bold text-dark-900 uppercase tracking-wider text-sm mb-4">My Profile</h2>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600 text-2xl font-black">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-dark-900 text-lg">{user?.name}</p>
              <p className="text-sm text-dark-600 font-medium mb-2">{user?.email}</p>
              <span className={`badge ${user?.role === 'admin' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'bg-brand-500/10 text-brand-400 border border-brand-500/30'}`}>
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        {/* Bookings */}
        <div className="card-glass overflow-hidden border border-brand-100 bg-white shadow-sm rounded-3xl">
          {/* Tabs */}
          <div className="flex border-b border-brand-100">
            {[
              { key: 'active', label: 'Active', count: stats.active },
              { key: 'past', label: 'Past', count: stats.returned + (bookings.filter(b => b.status === 'cancelled').length) },
              { key: 'all', label: 'All', count: stats.total },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-wider transition-colors border-b-2 ${
                  activeTab === tab.key
                    ? 'border-brand-500 text-brand-600'
                    : 'border-transparent text-dark-500 hover:text-dark-800 hover:bg-brand-50'
                }`}
              >
                {tab.label}
                <span className="px-2 py-0.5 rounded-md bg-brand-100 text-brand-700 text-xs">{tab.count}</span>
              </button>
            ))}
          </div>

          <div className="p-6">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="w-8 h-8 rounded-full border-4 border-dark-600 border-t-brand-500 animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12">
                <div className="mb-4 opacity-50 flex justify-center text-dark-400">
                  <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </div>
                <h3 className="font-black text-dark-900 text-xl mb-2">No bookings yet</h3>
                <p className="text-dark-600 font-medium mb-6">Start renting your perfect look today!</p>
                <Link to="/clothes" className="btn-primary">Browse Collection</Link>
              </div>
            ) : (
              <div className="space-y-4">
                <AnimatePresence>
                  {filtered.map((booking, i) => (
                    <motion.div
                      key={booking._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 p-4 bg-[#Fdfbf9] rounded-2xl border border-brand-100 hover:border-brand-300 transition-colors"
                    >
                      {/* Image */}
                      <img
                        src={booking.clothId?.imageUrl}
                        alt={booking.clothId?.title}
                        className="w-16 h-20 rounded-xl object-cover flex-shrink-0 border border-brand-200"
                        onError={(e) => { e.target.src = `https://picsum.photos/seed/${booking.clothId?._id}/200/300`; }}
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/clothes/${booking.clothId?._id}`}
                          className="font-bold text-dark-900 text-sm hover:text-brand-600 transition-colors line-clamp-1"
                        >
                          {booking.clothId?.title}
                        </Link>
                        <p className="text-xs text-dark-600 mt-1 font-medium">
                          {formatDate(booking.startDate)} <span className="text-brand-300 mx-1">→</span> {formatDate(booking.endDate)}
                          <span className="ml-2 text-brand-600">
                            ({calculateTotalDays(booking.startDate, booking.endDate)} days)
                          </span>
                        </p>
                        <p className="text-sm font-black text-brand-600 mt-1">{formatCurrency(booking.totalPrice)}</p>
                      </div>

                      {/* Status & Actions */}
                      <div className="flex flex-col items-end gap-2">
                        <span className={`badge border text-xs ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                        {booking.status === 'booked' && (
                          <button
                            onClick={() => handleCancel(booking._id)}
                            disabled={cancellingId === booking._id}
                            className="text-xs text-rose-400 hover:text-rose-300 transition-colors font-bold disabled:opacity-50"
                          >
                            {cancellingId === booking._id ? 'Cancelling...' : 'Cancel Booking'}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
