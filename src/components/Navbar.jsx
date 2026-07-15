import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Heart, ShoppingBag, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { cartCount, wishlist, setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'JAGGERY POWDER', path: '/jaggery-powder' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="bg-primary text-cream text-[11px] md:text-xs py-2 px-4 md:px-8 flex justify-between items-center font-sans tracking-wider border-b border-white/5">
        <div className="flex gap-4">
          <span>🌿 100% Organic & Chemical Free</span>
          <span className="hidden sm:inline">✨ Freshly Farm Sourced</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:+918778501383" className="hover:text-accent transition-colors flex items-center gap-1 font-medium">
            <PhoneCall className="w-3.5 h-3.5 text-accent" /> +91 87785 01383
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`fixed top-10 w-full z-40 transition-all duration-300 ${
          scrolled 
            ? 'glass-effect shadow-xs py-3' 
            : 'bg-cream/40 backdrop-blur-xs py-5'
        }`}
        style={{ top: scrolled ? '0' : '36px' }}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className="text-xl md:text-2xl font-serif font-black tracking-wider text-primary flex items-center gap-2">
              <span className="text-accent">🌾</span> Kurinji <span className="font-light text-secondary-light">Malar</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold tracking-wide hover:text-accent relative py-1 transition-colors ${
                    isActive ? 'text-accent' : 'text-primary/80'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 w-full h-[1.5px] bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Actions (Search, Wishlist, Cart, Mobile Toggle) */}
          <div className="flex items-center gap-3 md:gap-5 text-primary">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-1.5 hover:text-accent transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="p-1.5 hover:text-accent transition-colors relative cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary-light text-cream text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 hover:text-accent transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-cream border-t border-primary/5 shadow-inner overflow-hidden"
            >
              <div className="px-6 py-6 space-y-3 flex flex-col">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-semibold py-1.5 transition-colors border-b border-primary/5 ${
                      location.pathname === link.path ? 'text-accent font-bold' : 'text-primary/80 hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Global Search Overlay Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-primary/95 flex flex-col justify-start pt-32 px-4 backdrop-blur-md"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-8 right-8 text-cream/70 hover:text-cream hover:rotate-90 transition-all p-2"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="max-w-2xl w-full mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-serif text-cream mb-6">Discover Organic Wellness</h2>
              
              <div className="relative border-b-2 border-cream/20 focus-within:border-accent transition-colors flex items-center py-3">
                <Search className="w-6 h-6 text-cream/50 mr-3" />
                <input
                  type="text"
                  placeholder="Search for Jaggery Powder..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-hidden text-cream placeholder:text-cream/40 text-lg md:text-xl w-full font-sans"
                  autoFocus
                />
              </div>

              {searchQuery && (
                <div className="mt-8 text-left max-h-96 overflow-y-auto bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-xs text-cream/50 uppercase tracking-wider mb-3">Press Enter to search for &quot;{searchQuery}&quot;</p>
                  <Link
                    to="/jaggery-powder"
                    onClick={() => setSearchOpen(false)}
                    className="text-accent font-semibold hover:underline block text-sm cursor-pointer"
                  >
                    View products in the showcase &rarr;
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
