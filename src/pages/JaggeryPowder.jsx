import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Check, Shield, Flame, Candy, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

const JaggeryPowder = () => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream pt-28 pb-20 font-sans text-secondary"
    >
      {/* Premium Header Banner */}
      <div className="bg-primary py-20 px-4 text-center text-cream mb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-3xl relative z-10 space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block">Signature Product</span>
          <h1 className="text-4xl md:text-6xl font-serif leading-tight">Jaggery Powder Collection</h1>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
          <p className="text-sm md:text-base text-cream/70 font-light max-w-xl mx-auto leading-relaxed">
            Our traditional Parampariya Sakkarai is chemical-free and rich in natural nutrients. Discover our 1 KG and 1/2 KG offerings.
          </p>
        </div>
      </div>

      {/* Main Stacked Products Showcase */}
      <div className="container mx-auto max-w-5xl px-4 md:px-8 space-y-24 md:space-y-32">
        {PRODUCTS.map((product, idx) => {
          const isEven = idx % 2 === 0;
          const favorited = isWishlisted(product.id);

          return (
            <div
              key={product.id}
              className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center border-b border-primary/5 pb-16 last:border-b-0 last:pb-0"
            >
              {/* Product Image */}
              <div className={`w-full lg:w-1/2 flex justify-center items-center relative order-1 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                <div className="absolute w-72 h-72 rounded-full bg-accent/5 blur-3xl z-0" />
                
                <div className="bg-white p-8 md:p-12 rounded-2xl border border-primary/5 shadow-md max-w-sm w-full relative z-10 group hover:shadow-xl transition-all duration-300">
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

              {/* Product Content Details */}
              <div className={`w-full lg:w-1/2 space-y-6 order-2 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="space-y-2">
                  <span className="text-xs uppercase font-bold tracking-widest text-accent flex items-center gap-1.5">
                    <Candy className="w-3.5 h-3.5" /> Traditional Sugars
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif text-primary leading-tight">
                    {product.name}
                  </h2>
                  <div className="flex items-baseline gap-3 pt-2">
                    <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                    <span className="text-xs text-secondary-light font-medium bg-cream-dark px-2.5 py-0.5 rounded-sm">
                      {product.weight}
                    </span>
                  </div>
                </div>

                <p className="text-sm font-light text-secondary-light leading-relaxed">
                  {product.description}
                </p>

                {/* Benefits Bullet Points */}
                <ul className="space-y-3 text-xs md:text-sm text-secondary-light font-medium">
                  {product.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/5 flex items-center justify-center text-accent mt-0.5 flex-shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{benefit.replace('🍴 ', '')}</span>
                    </li>
                  ))}
                </ul>

                {/* Nutrition facts table */}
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
            </div>
          );
        })}
      </div>

      {/* Dynamic Recipe Showcase (Redesign feature using live website data) */}
      <section className="py-24 px-4 md:px-8 bg-primary text-cream relative overflow-hidden mt-24">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-5xl relative z-10 text-center space-y-6">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">Fresh Recipe Suggestion</span>
          <h2 className="text-3xl md:text-5xl font-serif leading-tight">Country Sugar Mojito Mocktail</h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
          <p className="max-w-xl mx-auto text-xs md:text-sm font-light leading-relaxed text-cream/80">
            இப்பொழுது ! கிளாசிக் மொஜிடோவை நம் குறிஞ்சி மலர் நாட்டுச்சர்க்கரை உடன் சுவைத்து மகிழுங்கள்! Add fresh lime juice, crushed mint leaves, club soda, and 2 spoonfuls of Kurinji Malar Country Sugar over ice. Stir and relish the organic, chemical-free freshness.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default JaggeryPowder;
