import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, Plus, Minus, CheckCircle, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [quantity, setQuantity] = useState(1);

  // Retrieve matching product
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0]; // fallback if not found
  const favorited = isWishlisted(product.id);

  const handleQuantityChange = (val) => {
    if (val < 1) return;
    setQuantity(val);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  // Get related products (same category or general fallback)
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const fallbackRelated = relatedProducts.length > 0 
    ? relatedProducts 
    : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream pt-28 pb-20 font-sans"
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary-light hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Organic Shop
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Product Image Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-square bg-white rounded-2xl border border-primary/5 shadow-md flex items-center justify-center p-8 relative overflow-hidden group">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[90%] max-w-[90%] object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)]"
              />
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-cream border border-primary/5 hover:text-red-500 hover:bg-white shadow-xs transition-colors cursor-pointer text-secondary"
              >
                <Heart className={`w-5 h-5 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>
          </div>

          {/* Right Product Details Info */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-accent">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-5xl font-serif text-primary leading-tight mt-1">
                {product.name}
              </h1>
              
              {/* Reviews & Star Rating */}
              <div className="flex items-center gap-2 mt-2 text-sm text-secondary-light">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-semibold text-primary">{product.rating}</span>
                <span>({product.reviews} customer reviews)</span>
              </div>
            </div>

            {/* Price & Weight */}
            <div className="flex items-baseline gap-4 py-4 border-t border-b border-primary/5">
              <span className="text-3xl font-black text-primary">₹{product.price}</span>
              <span className="text-xs text-secondary-light font-medium bg-cream-dark px-3 py-1 rounded-sm">
                Weight: {product.weight}
              </span>
            </div>

            <p className="text-sm md:text-base font-light leading-relaxed text-secondary-light">
              {product.description}
            </p>

            {/* Health Benefits Bullet Points */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase font-bold tracking-wider text-primary">Key Benefits</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.benefits?.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-secondary-light font-medium">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add to Cart Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {/* Quantity Selectors */}
              <div className="flex items-center border border-primary/10 rounded-sm bg-white shadow-xs">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="p-3 text-primary hover:bg-cream-dark transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 text-sm font-bold text-primary">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="p-3 text-primary hover:bg-cream-dark transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-grow px-8 py-4 bg-primary text-cream hover:bg-accent hover:text-primary transition-all duration-300 font-semibold tracking-wider text-xs uppercase rounded-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                Add to Cart
              </button>
            </div>

            {/* Nutrition Facts Table */}
            {product.nutrition && (
              <div className="bg-white p-6 rounded-xl border border-primary/5 shadow-xs max-w-md">
                <h3 className="text-sm font-serif text-primary font-bold mb-3">Nutrition Facts (Per 100g)</h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {Object.entries(product.nutrition).map(([key, val]) => (
                    <div key={key} className="flex justify-between py-1.5 border-b border-primary/5 last:border-0">
                      <span className="text-secondary-light capitalize">{key}</span>
                      <span className="font-semibold text-primary">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Carousel/Grid */}
        <div className="mt-24 border-t border-primary/5 pt-16">
          <h2 className="text-2xl md:text-3xl font-serif text-primary mb-8 text-center">
            You May Also Enjoy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {fallbackRelated.map((relProduct) => (
              <div
                key={relProduct.id}
                className="bg-white p-4 rounded-xl border border-primary/5 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative"
              >
                <Link to={`/product/${relProduct.id}`} className="block">
                  <div className="aspect-square bg-cream-dark/20 p-4 rounded-lg flex items-center justify-center mb-4">
                    <img
                      src={relProduct.image}
                      alt={relProduct.name}
                      className="max-h-[85%] max-w-[85%] object-contain"
                    />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-primary hover:text-accent transition-colors line-clamp-1">
                    {relProduct.name}
                  </h4>
                  <span className="text-xs text-secondary-light font-sans">{relProduct.weight}</span>
                </Link>
                <div className="flex justify-between items-center mt-3 pt-2 border-t border-primary/5">
                  <span className="text-sm font-extrabold text-primary">₹{relProduct.price}</span>
                  <Link
                    to={`/product/${relProduct.id}`}
                    className="text-xs uppercase text-accent font-semibold tracking-wider hover:underline"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
