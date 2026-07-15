import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    question: 'What is Country Sugar (Nattu Sakkarai) and how is it made?',
    answer: 'Country Sugar (Nattu Sakkarai) is a natural, unrefined brown sugar made by boiling organic sugarcane juice until it thickens, followed by cooling and crushing it into powder. Unlike processed white sugar, it doesn\'t undergo chemical clarification or sulfur bleaching, which preserves its organic minerals.',
  },
  {
    question: 'Can I use Kurinji Malar country sugar as a direct replacement for white sugar?',
    answer: 'Yes, absolutely! It can be used in a 1:1 ratio for tea, coffee, milk, juices, baking recipes, baby foods, dosa toppings, and traditional Indian sweets. It adds a delicious deep caramel sweetness to your beverages and dishes.',
  },
  {
    question: 'Do you add any chemicals, colors, or artificial preservatives?',
    answer: 'None at all. All Kurinji Malar products are 100% natural, organic, and chemical-free. We prioritize health and hygiene, ensuring our sugarcane extracts and palm jaggerys are kept completely pure from farm to kitchen.',
  },
  {
    question: 'What makes Palm Jaggery (Karupatti) beneficial for health?',
    answer: 'Palm Jaggery has a lower glycemic index compared to white sugar, meaning it releases glucose slowly without spiking blood sugar levels. It is rich in iron, potassium, calcium, and magnesium, making it an excellent remedy for anemia and active digestion.',
  },
  {
    question: 'Where do you deliver and how long does it take?',
    answer: 'We deliver all across India, with special express delivery in Tamil Nadu (including Madurai, Karaikudi, Virudhunagar, and Theni). Orders are dispatched within 24 hours and usually arrive at your doorstep in 2 to 5 business days.',
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (idx) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 px-4 md:px-8 bg-cream">
      <div className="container mx-auto max-w-4xl">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block font-sans">
            Have Questions?
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-lg border border-primary/5 shadow-xs overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-serif text-base md:text-lg text-primary focus:outline-hidden cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="font-semibold">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-secondary-light transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-accent' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs md:text-sm font-sans font-light leading-relaxed text-secondary-light border-t border-cream-dark">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-xs text-secondary-light font-sans">
            Still have questions? Visit our{' '}
            <Link to="/faq" className="text-accent font-semibold hover:underline">
              extended FAQ page
            </Link>{' '}
            or{' '}
            <Link to="/contact" className="text-accent font-semibold hover:underline">
              contact our support team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
