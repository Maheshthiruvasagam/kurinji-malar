import { motion } from 'framer-motion';
import FAQ from '../components/home/FAQ';

const FAQPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream pt-20"
    >
      <FAQ />
    </motion.div>
  );
};

export default FAQPage;
