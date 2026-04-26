import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => (
  <footer className="bg-black border-t border-dark-700 mt-0">
    <div className="page-container py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="text-brand-400">
              <Logo className="w-8 h-8" />
            </div>
            <span className="text-xl font-bold text-white">Thriftyy</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            Rent premium outfits for every occasion. Sustainable fashion, effortless style.
          </p>
          <p className="mt-4 text-xs text-gray-600">© {new Date().getFullYear()} Thriftyy. All rights reserved.</p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-sm font-bold text-gray-300 mb-3 tracking-wider uppercase">Explore</h4>
          <ul className="space-y-2">
            {['Browse', 'Wedding', 'Party', 'Ethnic', 'Designer'].map((item) => (
              <li key={item}>
                <Link
                  to={item === 'Browse' ? '/clothes' : `/clothes?category=${item.toLowerCase()}`}
                  className="text-sm text-gray-500 hover:text-brand-400 transition-colors font-medium"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-gray-300 mb-3 tracking-wider uppercase">Account</h4>
          <ul className="space-y-2">
            {[
              { label: 'Sign In', href: '/login' },
              { label: 'Register', href: '/register' },
              { label: 'Dashboard', href: '/dashboard' },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className="text-sm text-gray-500 hover:text-brand-400 transition-colors font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
