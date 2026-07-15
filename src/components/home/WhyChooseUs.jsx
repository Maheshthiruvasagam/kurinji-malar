import { motion } from 'framer-motion';
import { Leaf, Shield, Activity, Sprout, Truck, Box } from 'lucide-react';

const WhyChooseUs = () => {
  const cards = [
    {
      icon: Leaf,
      title: '100% Natural',
      desc: 'Hand-picked raw ingredients, processed without artificial sweeteners or additives.',
    },
    {
      icon: Shield,
      title: 'Chemical Free',
      desc: 'No sulfur, no chemical colors, no preservatives. Safe for the entire family.',
    },
    {
      icon: Activity,
      title: 'Traditional Process',
      desc: 'Produced using authentic, time-tested methods that preserve molasses and nutrients.',
    },
    {
      icon: Sprout,
      title: 'Farm Fresh',
      desc: 'Sourced directly from organic sugarcane farms and honey collectors in Tamil Nadu.',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      desc: 'Freshly packed orders dispatched within 24 hours with scheduled updates.',
    },
    {
      icon: Box,
      title: 'Secure Packaging',
      desc: 'Hygienic moisture-resistant packaging that preserves natural flavor and shelf-life.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <section className="py-24 px-4 md:px-8 bg-cream-dark/20 border-t border-primary/5">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block font-sans">
            Our Quality Standards
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary leading-tight">
            Why Kurinji Malar Stands Apart
          </h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
        </div>

        {/* Feature Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="group bg-white p-8 rounded-xl border border-primary/5 shadow-xs hover:border-accent hover:shadow-lg transition-all duration-300 flex items-start gap-5"
              >
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-sm bg-cream-dark flex-shrink-0 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-cream transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-primary group-hover:text-accent transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-secondary-light font-sans font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
