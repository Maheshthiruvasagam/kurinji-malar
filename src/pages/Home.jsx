import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from 'lucide-react';
import Hero from '../components/home/Hero';
import WhyChooseUs from '../components/home/WhyChooseUs';
import AboutBrand from '../components/home/AboutBrand';
import Testimonials from '../components/home/Testimonials';
import FAQ from '../components/home/FAQ';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream text-secondary"
    >
      <Hero />

      {/* Premium Teaser for Jaggery Powder Collection */}
      <section className="py-24 px-4 md:px-8 bg-cream border-b border-primary/5">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Image teaser */}
            <div className="flex justify-center relative">
              <div className="absolute w-64 h-64 rounded-full bg-accent/5 blur-2xl z-0" />
              <img
                src="https://kurinjimalar.in/wp-content/uploads/2019/07/KurinijMalar_Package-2.png"
                alt="Country Sugar Teaser"
                className="max-w-[70%] h-auto z-10 drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content teaser */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-accent font-bold flex items-center gap-1.5 font-sans">
                <Leaf className="w-4.5 h-4.5 text-accent" /> Premium Health Sweeteners
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-primary leading-tight">
                Our Signature Jaggery Powder
              </h2>
              <p className="text-sm font-sans font-light text-secondary-light leading-relaxed">
                Experience Kurinji Malar country sugar, prepared hygienically under traditional conditions. Directly sourced from farm cooperatives in Madurai, Virudhunagar, Karaikudi, and Theni.
              </p>
              <div className="pt-2">
                <Link
                  to="/jaggery-powder"
                  className="px-8 py-4 bg-primary text-cream hover:bg-accent hover:text-primary transition-all duration-300 font-semibold tracking-wider text-xs uppercase rounded-sm inline-flex items-center gap-2 shadow-md"
                >
                  View Jaggery Powder Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      <WhyChooseUs />
      <AboutBrand />
      
      {/* Dynamic Recipe Banner */}
      <section className="py-24 px-4 md:px-8 bg-primary text-cream relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop')" }} />
        <div className="container mx-auto max-w-5xl relative z-10 text-center space-y-6">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold font-sans">Fresh Recipe Suggestion</span>
          <h2 className="text-3xl md:text-5xl font-serif leading-tight">Country Sugar Mojito Mocktail</h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
          <p className="max-w-xl mx-auto text-xs md:text-sm font-sans font-light leading-relaxed text-cream/80">
            இப்பொழுது ! கிளாசிக் மொஜிடோவை நம் குறிஞ்சி மலர் நாட்டுச்சர்க்கரை உடன் சுவைத்து மகிழுங்கள்! Add fresh lime juice, crushed mint leaves, club soda, and 2 spoonfuls of Kurinji Malar Country Sugar over ice. Stir and relish the organic, chemical-free freshness.
          </p>
        </div>
      </section>

      <Testimonials />
      <FAQ />
    </motion.div>
  );
};

export default Home;
