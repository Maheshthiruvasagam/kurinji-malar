import { motion } from 'framer-motion';
import { Candy, Cookie, Droplets, Flame, Leaf, Combine, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../data/products';

const iconMap = {
  Candy: Candy,
  Cookie: Cookie,
  Droplets: Droplets,
  Flame: Flame,
  Leaf: Leaf,
  Combine: Combine,
  Sparkles: Sparkles,
};

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId) => {
    // Navigate to shop/products page with initial category state filter
    navigate('/products', { state: { selectedCategory: categoryId } });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } },
  };

  // Exclude 'all' category for the homepage grid, only show actual categories
  const homeCategories = CATEGORIES.filter(cat => cat.id !== 'all');

  return (
    <section className="py-24 px-4 md:px-8 bg-cream">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block font-sans">
            Curated Categories
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary leading-tight">
            Explore Our Organic Pantry
          </h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {homeCategories.map((category) => {
            const IconComponent = iconMap[category.icon] || Sparkles;
            return (
              <motion.div
                key={category.id}
                variants={cardVariants}
                onClick={() => handleCategoryClick(category.id)}
                className="group cursor-pointer bg-white p-6 rounded-xl border border-primary/5 shadow-xs text-center flex flex-col items-center justify-center gap-4 hover:border-accent hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              >
                {/* Decorative hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-full bg-cream-dark/50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-cream transition-all duration-300 shadow-inner">
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Name */}
                <h3 className="font-serif text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                  {category.name}
                </h3>

                {/* Micro Link */}
                <span className="text-[10px] text-accent uppercase font-sans tracking-wider font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Discover &rarr;
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
