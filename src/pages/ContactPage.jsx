import { motion } from 'framer-motion';
import ContactSection from '../components/home/ContactSection';

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-cream pt-20"
    >
      <ContactSection />
    </motion.div>
  );
};

export default ContactPage;
