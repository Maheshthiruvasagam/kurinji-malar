import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Eye } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=800&auto=format&fit=crop',
    title: 'Lush Sugarcane Farms',
    tag: 'Farms'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=800&auto=format&fit=crop',
    title: 'Ethical Sap Collection',
    tag: 'Production'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=800&auto=format&fit=crop',
    title: 'Traditional Spices Sun-drying',
    tag: 'Production'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=800&auto=format&fit=crop',
    title: 'Pure Forest Wild Honey',
    tag: 'Products'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=800&auto=format&fit=crop',
    title: 'Premium Jaggery Packaging',
    tag: 'Products'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
    title: 'Aromatic Cardamoms & Cloves',
    tag: 'Products'
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1594900711588-466d79a29e24?q=80&w=800&auto=format&fit=crop',
    title: 'Organic Farm Harvest',
    tag: 'Farms'
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=800&auto=format&fit=crop',
    title: 'Cold Pressed Virgin Oils',
    tag: 'Products'
  }
];

const FILTERS = ['All', 'Farms', 'Production', 'Products'];

const Gallery = () => {
  const [selectedTag, setSelectedTag] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => selectedTag === 'All' || item.tag === selectedTag
  );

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
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-3xl relative z-10 space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif">Brand Gallery</h1>
          <p className="text-sm md:text-base text-cream/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            A visual documentation of our organic sugarcane fields, traditional processing facilities, and natural products.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Filters */}
        <div className="flex justify-center gap-3 md:gap-5 mb-12 flex-wrap">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedTag(filter)}
              className={`px-5 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm transition-all duration-300 border cursor-pointer ${
                selectedTag === filter
                  ? 'bg-primary border-primary text-cream shadow-md'
                  : 'bg-white border-primary/10 text-primary hover:border-primary'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Columns */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group overflow-hidden rounded-xl bg-white border border-primary/5 shadow-xs break-inside-avoid cursor-pointer"
                onClick={() => setLightboxImage(item)}
              >
                {/* Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Overlay Panel */}
                <div className="absolute inset-0 bg-primary/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-accent self-start bg-cream/15 px-2 py-0.5 rounded-sm">
                    {item.tag}
                  </span>
                  
                  <div className="flex justify-between items-center text-cream">
                    <div>
                      <h4 className="font-serif text-sm font-semibold">{item.title}</h4>
                      <span className="text-[10px] text-cream/70 font-sans font-light">Click to zoom</span>
                    </div>
                    <ZoomIn className="w-5 h-5 text-accent" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-xs"
            onClick={() => setLightboxImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white hover:rotate-90 transition-all rounded-full bg-white/5"
            >
              <X className="w-7 h-7" />
            </button>

            {/* Lightbox Card */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-4xl w-full max-h-[80vh] flex flex-col justify-center items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-h-[70vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
              <div className="mt-4 text-center text-cream space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-accent font-bold font-sans">
                  {lightboxImage.tag}
                </span>
                <h3 className="font-serif text-lg md:text-xl font-semibold">{lightboxImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Gallery;
