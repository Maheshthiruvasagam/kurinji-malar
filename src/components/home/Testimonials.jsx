import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Karthikeyan R.',
    role: 'Nutritionist, Madurai',
    rating: 5,
    text: 'Kurinji Malar country sugar has become a staple in my household and for my clients. Unlike standard white sugar, it doesn\'t cause sharp insulin spikes and keeps energy levels steady. Plus, the caramel flavor is unmatched!',
  },
  {
    id: 2,
    name: 'Meenakshi Sundaram',
    role: 'Home Baker, Karaikudi',
    rating: 5,
    text: 'I use their Palm Jaggery (Karupatti) for traditional sweets and their country sugar in coffee. The quality is incredibly consistent. The fact that they pack it hygienically directly from farms gives great peace of mind.',
  },
  {
    id: 3,
    name: 'Dr. Anand Kumar',
    role: 'Ayurvedic Practitioner, Theni',
    rating: 5,
    text: 'Their Wild Honey is truly raw and unfiltered. In Ayurveda, honey is a carrier for medicines, and finding honey of this purity is extremely rare. Highly recommend their entire organic lineup.',
  }
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex === 0 ? TESTIMONIALS.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex === TESTIMONIALS.length - 1 ? 0 : prevIndex + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    }),
  };

  const current = TESTIMONIALS[index];

  return (
    <section className="py-24 px-4 md:px-8 bg-cream-dark/20 relative overflow-hidden border-t border-b border-primary/5">
      {/* Decorative quotes background */}
      <Quote className="absolute top-12 left-12 w-48 h-48 text-primary/5 -rotate-12 pointer-events-none" />
      <Quote className="absolute bottom-12 right-12 w-48 h-48 text-primary/5 rotate-180 pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Header */}
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block font-sans">
            Client Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-primary">
            Loved By Families
          </h2>
          <div className="w-16 h-[2px] bg-accent mx-auto mt-2" />
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[280px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-center space-y-6 max-w-2xl px-6 md:px-12 flex flex-col items-center"
            >
              {/* Stars */}
              <div className="flex text-amber-500 gap-1 justify-center">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base md:text-xl font-serif text-primary/95 italic leading-relaxed">
                &ldquo;{current.text}&rdquo;
              </p>

              {/* Profile */}
              <div>
                <h4 className="font-sans font-bold text-primary tracking-wide text-sm">{current.name}</h4>
                <p className="text-xs text-secondary-light font-sans mt-0.5">{current.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="p-2.5 rounded-full border border-primary/10 hover:border-accent hover:bg-white text-primary transition-all cursor-pointer"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-accent' : 'bg-primary/20'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="p-2.5 rounded-full border border-primary/10 hover:border-accent hover:bg-white text-primary transition-all cursor-pointer"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
