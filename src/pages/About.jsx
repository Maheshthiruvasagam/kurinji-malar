import { motion } from 'framer-motion';
import { Sprout, ShieldCheck, Heart, Users } from 'lucide-react';

const VALUES = [
  {
    icon: Sprout,
    title: 'Earth-First Sourcing',
    desc: 'We support local micro-farms practicing eco-friendly, chemical-free sugarcane cultivation and traditional harvesting.'
  },
  {
    icon: ShieldCheck,
    title: 'Absolute Cleanliness',
    desc: 'Each batch is processed in certified hygienic facilities without standard industrial bleaching agents.'
  },
  {
    icon: Heart,
    title: 'Nutritional Care',
    desc: 'By avoiding high-heat industrial refining, we preserve the healthy iron and calcium found in natural molasses.'
  },
  {
    icon: Users,
    title: 'Direct-to-Farmer Livelihoods',
    desc: 'We purchase crops directly from growers in Tamil Nadu, securing premium payouts for their harvests.'
  }
];

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream pt-28 pb-20 font-sans text-secondary"
    >
      {/* Banner */}
      <div className="bg-primary py-16 px-4 text-center text-cream mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-3xl relative z-10 space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif">Our Heritage</h1>
          <p className="text-sm md:text-base text-cream/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            The story of Kurinji Malar: bringing clean, unrefined sweetness back to Indian households.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 md:px-8 space-y-20">
        
        {/* Core Vision Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-4xl font-serif text-primary leading-tight">
              Honoring Natural Methods
            </h2>
            <div className="w-12 h-[2px] bg-accent" />
            <div className="space-y-4 text-sm font-sans font-light text-secondary-light leading-relaxed">
              <p>
                Kurinji Malar was established in Madurai with a straightforward mission: to eliminate chemically treated refined sugars and modern preservatives from daily tea, coffee, and home cooking.
              </p>
              <p>
                We realized that while modern sugars look uniformly white and clean, they are devoid of raw nutritional components. Traditional Indian sugarcane processors (country mills) preserved vitamins, iron, and digestive catalysts. We wanted to revive that purity.
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-cream-dark shadow-md border border-primary/5">
            <img
              src="https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=800&auto=format&fit=crop"
              alt="Organic farm harvesting"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Brand Values Grid */}
        <div className="space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent">Foundational Pillars</span>
            <h2 className="text-2xl md:text-3xl font-serif text-primary">What We Live By</h2>
            <div className="w-12 h-[2px] bg-accent mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-xl border border-primary/5 shadow-xs flex gap-5"
                >
                  <div className="w-12 h-12 rounded-sm bg-cream-dark flex-shrink-0 flex items-center justify-center text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-base font-bold text-primary">{val.title}</h3>
                    <p className="text-xs text-secondary-light font-sans font-light leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
