import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import useAuthStore from '../context/authStore';
import Logo from './Logo';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-dark-900/95 backdrop-blur-xl border-b border-dark-700 shadow-sm"
    >
      <div className="page-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="text-white hover:text-brand-400 transition-colors">
              <Logo className="w-10 h-10" />
            </div>
            <span className="text-xl font-bold text-white tracking-wide">
              Thriftyy
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/clothes" active={isActive('/clothes')}>Browse</NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard" active={isActive('/dashboard')}>Dashboard</NavLink>
            )}
            {user?.role === 'admin' && (
              <NavLink to="/admin" active={location.pathname.startsWith('/admin')}>Admin</NavLink>
            )}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-400">
                  Hi, <span className="font-bold text-white">{user?.name?.split(' ')[0]}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-gray-300">Sign in</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-900/95 backdrop-blur-xl border-b border-dark-700"
          >
            <div className="page-container py-4 flex flex-col gap-2">
              <Link to="/clothes" className="btn-ghost justify-start text-left text-gray-200">Browse</Link>
              {isAuthenticated && (
                <Link to="/dashboard" className="btn-ghost justify-start text-left text-gray-200">Dashboard</Link>
              )}
              {user?.role === 'admin' && (
                <Link to="/admin" className="btn-ghost justify-start text-left text-gray-200">Admin</Link>
              )}
              <div className="border-t border-dark-700 pt-3 mt-1 flex flex-col gap-3">
                {isAuthenticated ? (
                  <button onClick={handleLogout} className="btn-secondary w-full">Logout</button>
                ) : (
                  <>
                    <Link to="/login" className="btn-secondary w-full text-center">Sign in</Link>
                    <Link to="/register" className="btn-primary w-full text-center">Get Started</Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const NavLink = ({ to, children, active }) => (
  <Link
    to={to}
    className={`relative px-4 py-2 text-sm font-bold transition-colors duration-200 rounded-lg ${
      active
        ? 'text-brand-400 bg-brand-500/10'
        : 'text-gray-300 hover:text-brand-400 hover:bg-dark-800'
    }`}
  >
    {children}
  </Link>
);

export default Navbar;
