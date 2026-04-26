import { differenceInDays, format, parseISO } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return '';
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM dd, yyyy');
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const calculateTotalDays = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  const end = typeof endDate === 'string' ? parseISO(endDate) : endDate;
  return Math.max(1, differenceInDays(end, start));
};

export const calculateTotalPrice = (pricePerDay, startDate, endDate) => {
  const days = calculateTotalDays(startDate, endDate);
  return days * pricePerDay;
};

// Updated colors for dark theme
export const getCategoryColor = (category) => {
  const colors = {
    wedding: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    party: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    ethnic: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    casual: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    festive: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    designer: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  };
  return colors[category] || 'bg-dark-700 text-gray-400 border-dark-600';
};

export const getCategoryEmoji = (category) => {
  return '';
};

export const getStatusColor = (status) => {
  const colors = {
    booked: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    cancelled: 'bg-dark-600 text-gray-400 border-dark-500',
    returned: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  };
  return colors[status] || 'bg-dark-700 text-gray-400 border-dark-600';
};

export const truncate = (str, n = 80) => {
  if (!str || str.length <= n) return str;
  return str.slice(0, n) + '...';
};
