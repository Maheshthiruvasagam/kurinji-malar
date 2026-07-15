import { motion } from 'framer-motion';
import { Candy, Cookie, Droplets, Flame, Leaf, Combine, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/products';

const iconMap = {
  Candy: Candy,
  Cookie: Cookie,
  Droplets: Droplets,
  Flame: Flame,
  Leaf: Leaf,
  Combine: Combine,
  Sparkles: Sparkles,
};

const categoryDescriptions = {
  Sugars: 'Pure sugarcane syrups crystallised organically. Perfect healthy country brown sugar replacements.',
  Jaggery: 'Authentic palm jaggerys (Karupatti) packed with minerals and preparation methods from tradition.',
  Honey: '100% natural raw honeys extracted ethically from fresh wild forests and hills.',
  Spices: 'Rich, aromatic hand-picked spices from high altitude Western Ghat gardens.',
  'Traditional Foods': 'Traditional sprouted grains, multigrains, and nutrient-dense foods for balanced health.',
  'Organic Products': 'Cold-pressed virgin coconut oils and organic staples prepared hygienically.'
};

const CategoriesPage = () => {
  const navigate = useNavigate();
  
  // Exclude 'all'
  const displayCategories = CATEGORIES.filter(c => c.id !== 'all');

  const handleCategoryClick = (categoryId) => {
    navigate('/products', { state: { selectedCategory: categoryId } });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream pt-28 pb-20 font-sans"
    >
      {/* Banner */}
      <div className="bg-primary py-16 px-4 text-center text-cream mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-3xl relative z-10 space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif">Shop by Category</h1>
          <p className="text-sm md:text-base text-cream/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Find the perfect traditional sweetener, oil, or spice tailored to your family&apos;s wellness.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayCategories.map((category) => {
            const Icon = iconMap[category.icon] || Sparkles;
            const count = PRODUCTS.filter(p => p.category === category.id).length;
            const description = categoryDescriptions[category.id] || 'Explore our natural organic offerings.';

            return (
              <motion.div
                key={category.id}
                whileHover={{ y: -5 }}
                onClick={() => handleCategoryClick(category.id)}
                className="group cursor-pointer bg-white p-8 rounded-xl border border-primary/5 shadow-xs hover:border-accent hover:shadow-lg transition-all duration-300 flex gap-6 items-start"
              >
                {/* Icon Column */}
                <div className="w-14 h-14 rounded-sm bg-cream-dark flex-shrink-0 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-cream transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content Column */}
                <div className="space-y-3 flex-grow">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-accent transition-colors">
                      {category.name}
                    </h3>
                    <span className="text-[10px] text-secondary-light font-sans font-semibold bg-cream-dark px-2 py-0.5 rounded-full">
                      {count} {count === 1 ? 'Product' : 'Products'}
                    </span>
                  </div>

                  <p className="text-xs text-secondary-light font-light leading-relaxed">
                    {description}
                  </p>

                  <div className="flex items-center gap-1 text-[11px] text-accent uppercase font-bold tracking-wider pt-2 group-hover:translate-x-1 transition-transform">
                    <span>Browse Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default CategoriesPage;
