import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 min-h-screen bg-cream font-sans text-secondary-light"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-serif text-primary mb-8">Terms & Conditions</h1>
        <div className="space-y-6 text-sm leading-relaxed">
          <p className="font-semibold text-primary">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-xl font-serif text-primary mt-8">1. Acceptance of Terms</h2>
          <p>By accessing and using the Kurinji Malar digital storefront, you agree to be bound by the terms and provisions of this agreement.</p>
          
          <h2 className="text-xl font-serif text-primary mt-8">2. Products and Pricing</h2>
          <p>All organic and natural products listed are subject to seasonal availability. We reserve the right to limit quantities or reject requests based on harvest quality, even after a request is submitted. Prices for sugar, honey, and oils may change depending on seasonal crop yields.</p>

          <h2 className="text-xl font-serif text-primary mt-8">3. Quality Assurance</h2>
          <p>We guarantee our country sugar and jaggery products are prepared traditional, without artificial clarifications or bleaching. Natural variations in color and texture may occur between batches due to climatic differences.</p>

          <h2 className="text-xl font-serif text-primary mt-8">4. Liability</h2>
          <p>Kurinji Malar is not responsible for any adverse health issues resulting from dietary allergies or medical sugar restrictions. Please consult a qualified practitioner if you have health conditions like diabetes.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Terms;
