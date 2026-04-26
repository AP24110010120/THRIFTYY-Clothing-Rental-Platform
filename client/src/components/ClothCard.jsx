import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getCategoryColor, getCategoryEmoji, formatCurrency } from '../utils/helpers';

const ClothCard = ({ cloth, index = 0 }) => {
  const { _id, title, imageUrl, category, size, pricePerDay, availability, brand } = cloth;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
      className="group card-glass overflow-hidden bg-white border border-brand-100 shadow-sm rounded-[32px]"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4] bg-brand-50">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/${_id}/600/800`;
          }}
        />
        
        {/* Availability badge */}
        <div className="absolute top-3 left-3">
          <span className={`badge border ${availability ? 'badge-available' : 'badge-unavailable'}`}>
            {availability ? '● Available' : '● Unavailable'}
          </span>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 right-3">
          <span className={`badge border ${getCategoryColor(category)}`}>
            {getCategoryEmoji(category)} {category}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4">
          <Link
            to={`/clothes/${_id}`}
            className="btn-primary text-xs px-5 py-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-[0_0_15px_rgba(45,212,191,0.5)]"
          >
            View Details
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {brand && (
          <p className="text-xs text-brand-600 font-bold mb-1 tracking-wider uppercase">{brand}</p>
        )}
        <h3 className="font-sans font-bold text-dark-900 text-sm leading-snug mb-2 line-clamp-2">
          {title}
        </h3>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-black text-dark-900">{formatCurrency(pricePerDay)}</span>
            <span className="text-xs text-dark-500 ml-1 font-medium">/day</span>
          </div>
          <span className="text-xs font-bold bg-brand-50 text-dark-600 px-2 py-1 rounded-full border border-brand-100">
            Size {size}
          </span>
        </div>

        <Link
          to={`/clothes/${_id}`}
          className="mt-4 w-full btn-secondary text-xs py-2 px-4 block text-center"
        >
          Rent Now
        </Link>
      </div>
    </motion.div>
  );
};

export default ClothCard;
