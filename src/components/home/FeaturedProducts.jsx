import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';

const FeaturedProducts = () => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const featured = PRODUCTS.slice(0, 4); // Display first 4 products on the home screen

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 15 } },
  };

  return (
    <section className="py-24 px-4 md:px-8 bg-cream-dark/30">
      <div className="container mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block font-sans">
            Our Signature Selections
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary leading-tight">
            Featured Organic Harvests
          </h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
          <p className="text-sm text-secondary-light font-sans max-w-lg mx-auto font-light leading-relaxed">
            Discover our chemical-free, traditional products ethically sourced and hygienically packed to keep nutrients intact.
          </p>
        </div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto gap-8"
        >
          {featured.map((product) => {
            const favorited = isWishlisted(product.id);
            return (
              <motion.div
                key={product.id}
                variants={itemVariants}
                className="group bg-white rounded-xl border border-primary/5 shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-accent/10 transition-all duration-300 relative"
              >
                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/95 border border-primary/5 hover:bg-cream hover:text-red-500 shadow-sm transition-colors text-secondary cursor-pointer"
                  aria-label="Add to Wishlist"
                >
                  <Heart
                    className={`w-4 h-4 transition-transform group-active:scale-95 ${
                      favorited ? 'fill-red-500 text-red-500' : ''
                    }`}
                  />
                </button>

                {/* Product Image Panel */}
                <div className="relative aspect-square w-full bg-cream-dark/20 p-6 flex items-center justify-center overflow-hidden border-b border-primary/5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-[80%] max-w-[85%] object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)]"
                  />
                  {/* Quick Action Overlay */}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <Link
                      to={`/product/${product.id}`}
                      className="p-3 bg-white hover:bg-primary hover:text-cream text-primary rounded-full shadow-md transition-all duration-300"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

                {/* Content info */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                  <div>
                    {/* Category */}
                    <span className="text-[10px] uppercase font-sans font-bold tracking-widest text-accent">
                      {product.category}
                    </span>

                    {/* Product Name */}
                    <h3 className="font-serif text-base text-primary mt-1 group-hover:text-accent-light transition-colors line-clamp-1">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>

                    {/* Ratings */}
                    <div className="flex items-center gap-1 mt-1 text-[11px] font-sans text-secondary-light">
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-semibold text-primary ml-1">{product.rating}</span>
                      <span className="opacity-75">({product.reviews})</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-primary/5">
                    {/* Price and Weight */}
                    <div>
                      <span className="text-lg font-bold text-primary">₹{product.price}</span>
                      <span className="text-[10px] text-secondary-light block font-sans">
                        {product.weight}
                      </span>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => addToCart(product, 1)}
                      className="p-2.5 rounded-sm bg-primary text-cream hover:bg-accent hover:text-primary transition-all duration-300 cursor-pointer flex items-center justify-center shadow-xs"
                      aria-label="Add to Cart"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-primary text-primary hover:bg-primary hover:text-cream rounded-sm font-semibold transition-all tracking-wider text-xs uppercase font-sans"
          >
            Explore Full Catalog
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
