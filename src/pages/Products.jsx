import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, ShoppingBag, Eye, Search, SlidersHorizontal, Grid } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS, CATEGORIES } from '../data/products';

const Products = () => {
  const location = useLocation();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  // State
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  // Sync category and search states from React Router navigation state
  useEffect(() => {
    if (location.state) {
      if (location.state.selectedCategory) {
        setSelectedCategory(location.state.selectedCategory);
      }
      if (location.state.initialSearch) {
        setSearchQuery(location.state.initialSearch);
      }
      if (location.state.filterWishlist) {
        setShowWishlistOnly(true);
      }
    }
  }, [location.state]);

  // Filter products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesWishlist = !showWishlistOnly || isWishlisted(product.id);
    return matchesCategory && matchesSearch && matchesWishlist;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default sorting
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream pt-28 pb-20"
    >
      {/* Banner */}
      <div className="bg-primary py-16 px-4 text-center text-cream mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-3xl relative z-10 space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif">
            {showWishlistOnly ? 'Your Saved Treasures' : 'The Organic Shop'}
          </h1>
          <p className="text-sm md:text-base text-cream/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            {showWishlistOnly 
              ? 'A collection of your favorite premium organic items selected for natural wellness.' 
              : 'Browse our range of country sugars, wild raw honeys, traditional health mixes, and spices.'}
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Filters Panel */}
          <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-28">
            
            {/* Search Input */}
            <div className="bg-white p-5 rounded-lg border border-primary/5 shadow-xs space-y-3">
              <h3 className="text-xs uppercase font-sans font-bold tracking-widest text-primary flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-accent" /> Search Catalog
              </h3>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 bg-cream border border-primary/10 rounded-sm focus:border-accent outline-hidden text-xs font-sans"
              />
            </div>

            {/* Categories */}
            <div className="bg-white p-5 rounded-lg border border-primary/5 shadow-xs space-y-4">
              <h3 className="text-xs uppercase font-sans font-bold tracking-widest text-primary flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-accent" /> Filter Categories
              </h3>
              <div className="flex flex-col gap-2.5">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setShowWishlistOnly(false); // Reset wishlist filter when categories are selected
                    }}
                    className={`text-left text-xs font-sans py-1 px-2.5 rounded-sm transition-all flex items-center justify-between ${
                      selectedCategory === category.id && !showWishlistOnly
                        ? 'bg-primary text-cream font-semibold'
                        : 'text-primary/70 hover:bg-cream hover:text-primary'
                    }`}
                  >
                    <span>{category.name}</span>
                    {selectedCategory === category.id && <Grid className="w-3 h-3 text-accent" />}
                  </button>
                ))}

                <button
                  onClick={() => setShowWishlistOnly(!showWishlistOnly)}
                  className={`text-left text-xs font-sans py-1 px-2.5 rounded-sm transition-all flex items-center justify-between border ${
                    showWishlistOnly
                      ? 'bg-red-50 border-red-200 text-red-700 font-semibold'
                      : 'border-transparent text-red-600/80 hover:bg-red-50/50'
                  }`}
                >
                  <span>❤️ Wishlist Only</span>
                  <span className="bg-red-100/50 text-red-700 px-1.5 py-0.5 rounded-full text-[10px]">
                    {PRODUCTS.filter(p => isWishlisted(p.id)).length}
                  </span>
                </button>
              </div>
            </div>

            {/* Sorting */}
            <div className="bg-white p-5 rounded-lg border border-primary/5 shadow-xs space-y-3">
              <h3 className="text-xs uppercase font-sans font-bold tracking-widest text-primary">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 bg-cream border border-primary/10 rounded-sm focus:border-accent outline-hidden text-xs font-sans"
              >
                <option value="default">Featured / Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="lg:col-span-9">
            
            {sortedProducts.length === 0 ? (
              <div className="bg-white p-12 rounded-lg border border-primary/5 text-center space-y-4">
                <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto text-secondary-light">
                  <Grid className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-serif text-primary">No products found</h3>
                <p className="text-xs text-secondary-light font-sans max-w-sm mx-auto">
                  We couldn&apos;t find any items matching your selected criteria. Try adjusting your search query or filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setShowWishlistOnly(false);
                    setSortBy('default');
                  }}
                  className="px-6 py-2.5 bg-primary text-cream hover:bg-accent hover:text-primary rounded-sm font-semibold transition-all text-xs tracking-wider uppercase font-sans"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <AnimatePresence>
                  {sortedProducts.map((product) => {
                    const favorited = isWishlisted(product.id);
                    return (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="group bg-white rounded-xl border border-primary/5 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-accent/15 transition-all duration-300 relative"
                      >
                        {/* Wishlist */}
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/95 border border-primary/5 hover:bg-cream hover:text-red-500 shadow-xs transition-colors cursor-pointer text-secondary"
                        >
                          <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>

                        {/* Image Panel */}
                        <div className="relative aspect-square w-full bg-cream-dark/25 p-5 flex items-center justify-center overflow-hidden border-b border-primary/5">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-[85%] max-w-[85%] object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_8px_16px_rgba(0,0,0,0.12)]"
                          />
                          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                            <Link
                              to={`/product/${product.id}`}
                              className="p-2.5 bg-white hover:bg-primary hover:text-cream text-primary rounded-full shadow-md transition-all duration-300"
                            >
                              <Eye className="w-4.5 h-4.5" />
                            </Link>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="p-4 flex-grow flex flex-col justify-between space-y-2.5">
                          <div>
                            <span className="text-[9px] uppercase font-sans font-bold tracking-widest text-accent">
                              {product.category}
                            </span>
                            <h3 className="font-serif text-sm font-semibold text-primary mt-0.5 group-hover:text-accent-light transition-colors line-clamp-1">
                              <Link to={`/product/${product.id}`}>{product.name}</Link>
                            </h3>

                            {/* Rating */}
                            <div className="flex items-center gap-1 mt-1 text-[10px] font-sans text-secondary-light">
                              <div className="flex text-amber-500">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="font-semibold text-primary">{product.rating}</span>
                              <span className="opacity-70">({product.reviews})</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-primary/5">
                            <div>
                              <span className="text-base font-bold text-primary">₹{product.price}</span>
                              <span className="text-[9px] text-secondary-light block font-sans">
                                {product.weight}
                              </span>
                            </div>

                            <button
                              onClick={() => addToCart(product, 1)}
                              className="p-2 bg-primary text-cream hover:bg-accent hover:text-primary transition-all duration-300 cursor-pointer rounded-sm"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Products;
