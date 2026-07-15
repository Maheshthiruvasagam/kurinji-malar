import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutBrand = () => {
  return (
    <section className="py-24 px-4 md:px-8 bg-cream overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Visual Showcase Side */}
          <div className="lg:col-span-6 relative">
            {/* Background elements */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/10 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl z-0" />

            <div className="grid grid-cols-2 gap-4 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-cream-dark shadow-md border border-primary/5">
                  <img
                    src="https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=600&auto=format&fit=crop"
                    alt="Sugarcane fields"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden bg-cream-dark shadow-md border border-primary/5">
                  <img
                    src="https://images.unsplash.com/photo-1594900711588-466d79a29e24?q=80&w=600&auto=format&fit=crop"
                    alt="Traditional preparation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-4 pt-8"
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-cream-dark shadow-md border border-primary/5">
                  <img
                    src="https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600&auto=format&fit=crop"
                    alt="Organics assembly"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-cream-dark shadow-md border border-primary/5">
                  <img
                    src="https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=600&auto=format&fit=crop"
                    alt="Natural palm sugar"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Storytelling Content Side */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-accent font-semibold flex items-center gap-1.5 font-sans">
                <Leaf className="w-3.5 h-3.5" /> Our Heritage & Roots
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-primary leading-tight">
                Authentic Taste, Hand-Crafted Traditions
              </h2>
              <div className="w-16 h-[2px] bg-accent mt-2" />
            </div>

            <div className="space-y-4 font-sans font-light text-secondary-light leading-relaxed text-sm md:text-base">
              <p>
                Kurinji Malar is established with a single vision: bringing clean, unadulterated, farm-fresh sweetness back to Indian households. We operate in the traditional centers of Tamil Nadu—including Madurai, Virudhunagar, Karaikudi, and Theni—collaborating directly with regional cane and palm growers.
              </p>
              <p className="border-l-2 border-accent/40 pl-4 py-1.5 italic text-primary/80 bg-accent/5">
                &quot;என்றும் உங்கள் ஆரோக்கியத்தை காக்கும் ஊட்டச்சத்து அதிகம் நிறைந்த குறிஞ்சி மலர் நாட்டு சர்க்கரை...&quot;
              </p>
              <p>
                By avoiding modern refining chemicals, sulfur bleaching, and synthetic additions, we preserve the molasses, micronutrients, iron, and minerals that exist naturally in sugarcane sap. The outcome is a deep, complex caramel sweetness that nourishes your body.
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-cream hover:bg-primary-light rounded-sm font-semibold transition-all tracking-wide text-xs uppercase font-sans"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBrand;
