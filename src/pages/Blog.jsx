import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';

const POSTS = [
  {
    id: 1,
    title: 'The Health Benefits of Palm Jaggery vs Refined Sugar',
    category: 'Nutrition',
    date: 'July 12, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Discover why switching to Palm Jaggery (Karupatti) is an excellent choice for stabilizing energy levels and supplying key minerals to your body.'
  },
  {
    id: 2,
    title: 'Sustaining Smallholder Farmers in Madurai & Theni',
    category: 'Agriculture',
    date: 'June 28, 2026',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    excerpt: 'An inside look at our sustainable direct-from-farm model, boosting local rural livelihoods while preserving agricultural purity.'
  },
  {
    id: 3,
    title: '5 Creative Recipes: Cooking with Organic Country Sugar',
    category: 'Recipes',
    date: 'May 15, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1587049352847-4d4b126a35d9?q=80&w=800&auto=format&fit=crop',
    excerpt: 'From refreshing Country Sugar Mojitos to traditional coconut sweets, explore modern ways to bake and cook with unrefined sugars.'
  }
];

const Blog = () => {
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
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-3xl relative z-10 space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif">Organic Journal</h1>
          <p className="text-sm md:text-base text-cream/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Exploring traditional remedies, nutritional wellness guides, and sustainable farming methods.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-xl overflow-hidden border border-primary/5 shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-accent/15 transition-all duration-300"
            >
              <div>
                {/* Image Section */}
                <div className="aspect-[16/10] overflow-hidden bg-cream-dark/50 border-b border-primary/5 relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 text-primary text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-sm shadow-sm">
                    {post.category}
                  </span>
                </div>

                {/* Info Text */}
                <div className="p-6 space-y-3">
                  {/* Meta Details */}
                  <div className="flex items-center gap-4 text-[10px] text-secondary-light font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-accent" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-accent" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg md:text-xl font-bold text-primary group-hover:text-accent-light transition-colors leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-xs text-secondary-light font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => alert("This premium article will be unlocked soon!")}
                  className="w-full py-2.5 border border-primary text-primary hover:bg-primary hover:text-cream rounded-sm font-semibold tracking-wider text-[10px] uppercase transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Blog;
