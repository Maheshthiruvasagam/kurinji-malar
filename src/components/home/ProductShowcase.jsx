import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';

const ProductShowcase = () => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  return (
    <section id="jaggery-powder" className="py-24 px-4 md:px-8 bg-cream">
      <div className="container mx-auto max-w-6xl space-y-24 md:space-y-32">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block font-sans">
            Our Signature Heritage Sweetener
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary leading-tight">
            Nattu Sakkarai Showcase
          </h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
        </div>

        {PRODUCTS.map((product, idx) => {
          const isEven = idx % 2 === 0;
          const favorited = isWishlisted(product.id);

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center border-b border-primary/5 pb-16 last:border-b-0 last:pb-0"
            >
              {/* Product Image - Left on odd, Right on even */}
              <div className={`w-full lg:w-1/2 flex justify-center items-center relative order-1 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                {/* Visual Accent Glow */}
                <div className="absolute w-72 h-72 rounded-full bg-accent/5 blur-3xl z-0" />
                
                <div className="bg-white p-8 md:p-12 rounded-2xl border border-primary/5 shadow-md max-w-sm w-full relative z-10 group hover:shadow-xl transition-all duration-300">
                  {/* Wishlist toggle */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-cream border border-primary/5 hover:text-red-500 hover:bg-white transition-colors cursor-pointer text-secondary"
                  >
                    <Heart className={`w-4.5 h-4.5 ${favorited ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-[85%] h-auto mx-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.18)] group-hover:scale-103 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Product Details & Content */}
              <div className={`w-full lg:w-1/2 space-y-6 order-2 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="space-y-2">
                  <span className="text-xs uppercase font-sans font-bold tracking-widest text-accent">
                    Organic Cane Sugar
                  </span>
                  <h3 className="text-3xl md:text-4xl font-serif text-primary leading-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-baseline gap-3 pt-2">
                    <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                    <span className="text-xs text-secondary-light font-medium bg-cream-dark px-2.5 py-0.5 rounded-sm">
                      {product.weight}
                    </span>
                  </div>
                </div>

                <p className="text-sm font-sans font-light text-secondary-light leading-relaxed">
                  {product.description}
                </p>

                {/* Benefits Checkmarks */}
                <ul className="space-y-3 font-sans text-xs md:text-sm text-secondary-light font-medium">
                  {product.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/5 flex items-center justify-center text-accent mt-0.5 flex-shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{benefit.replace('🍴 ', '')}</span>
                    </li>
                  ))}
                </ul>

                {/* Nutrition Facts Luxury Table */}
                <div className="bg-white rounded-xl border border-primary/5 shadow-xs overflow-hidden max-w-md">
                  <div className="px-4 py-3 bg-primary text-cream font-serif text-xs font-semibold tracking-wide">
                    Nutrition Facts (Per 100g)
                  </div>
                  <div className="grid grid-cols-2 text-xs font-sans">
                    <div className="flex justify-between p-3 border-b border-r border-primary/5 bg-cream/10">
                      <span className="text-secondary-light">Energy</span>
                      <span className="font-semibold text-primary">{product.nutrition.energy}</span>
                    </div>
                    <div className="flex justify-between p-3 border-b border-primary/5">
                      <span className="text-secondary-light">Fat</span>
                      <span className="font-semibold text-primary">{product.nutrition.fat}</span>
                    </div>
                    <div className="flex justify-between p-3 border-r border-primary/5 bg-cream/10">
                      <span className="text-secondary-light">Protein</span>
                      <span className="font-semibold text-primary">{product.nutrition.protein}</span>
                    </div>
                    <div className="flex justify-between p-3">
                      <span className="text-secondary-light">Carbohydrates</span>
                      <span className="font-semibold text-primary">{product.nutrition.carbs}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2">
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="px-8 py-3.5 bg-primary text-cream hover:bg-accent hover:text-primary transition-all duration-300 font-semibold tracking-wider text-xs uppercase rounded-sm flex items-center gap-2.5 cursor-pointer shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default ProductShowcase;
