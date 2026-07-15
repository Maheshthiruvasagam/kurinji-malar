import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-primary py-20 px-4">
      {/* Background Image with slow zoom (Ken Burns effect) */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ scale: [1.02, 1.08] }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="w-full h-full bg-cover bg-center opacity-30"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1600&auto=format&fit=crop')",
          }}
        />
        {/* Soft overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/15 border border-accent/25"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-xs uppercase tracking-widest text-accent font-semibold font-sans">
                Authentic Country Sugar & Organic Sweeteners
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-cream leading-[1.1] tracking-tight"
            >
              Purity in Every <span className="text-accent italic font-light font-serif">Grain</span>, Wellness in Every Sip.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-cream/80 text-base md:text-lg max-w-xl font-sans font-light leading-relaxed"
            >
              Made through traditional hygienic processes directly on local farms. Replace processed white sugar with nutrient-rich Kurinji Malar country sugar.
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Link
                to="/products"
                className="px-8 py-4 bg-accent hover:bg-accent-light text-primary font-bold rounded-sm shadow-lg shadow-accent/20 transition-all flex items-center gap-2 group tracking-wide text-sm font-sans"
              >
                Shop Country Sugar
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 border border-cream/20 hover:border-cream/60 hover:bg-white/5 text-cream font-medium rounded-sm transition-all tracking-wide text-sm font-sans"
              >
                Our Brand Story
              </Link>
            </motion.div>
          </div>

          {/* Right Floating Product Card Column */}
          <div className="lg:col-span-5 flex justify-center items-center relative h-96 lg:h-auto">
            {/* Background glowing circle */}
            <div className="absolute w-72 h-72 rounded-full bg-accent/10 blur-3xl z-0" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="glass-card max-w-sm w-full p-6 md:p-8 rounded-2xl border border-white/10 shadow-2xl relative z-10 hover:shadow-accent/5 transition-all"
            >
              <div className="absolute -top-4 -right-4 bg-accent text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-sm shadow-md font-sans">
                Best Seller
              </div>

              <div className="relative aspect-square w-full bg-cream-dark/50 rounded-xl overflow-hidden mb-6 flex items-center justify-center p-4 border border-white/5 shadow-inner">
                <motion.img
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  src="https://kurinjimalar.in/wp-content/uploads/2019/07/KurinijMalar_Package-2.png"
                  alt="Kurinji Malar Country Sugar Package"
                  className="max-w-[75%] h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-xl text-cream">Country Sugar (Nattu Sakkarai)</h3>
                  <span className="font-sans font-bold text-accent">₹120</span>
                </div>
                <p className="text-xs text-cream/70 leading-relaxed font-sans font-light">
                  Directly sourced from sugarcane growers in Madurai and Virudhunagar. High purity, no chemicals.
                </p>
                <div className="pt-2">
                  <Link
                    to="/product/jaggery-powder"
                    className="w-full text-center py-2.5 bg-white/10 hover:bg-white/20 border border-white/10 text-cream rounded-sm font-medium transition-all text-xs block tracking-wider uppercase font-sans"
                  >
                    Quick View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/40 cursor-pointer hover:text-cream/80 transition-colors"
        onClick={() => window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-widest font-sans font-semibold">Scroll to discover</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};

export default Hero;
