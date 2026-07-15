import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 min-h-screen bg-cream font-sans text-secondary-light"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-serif text-primary mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-sm leading-relaxed">
          <p className="font-semibold text-primary">Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-xl font-serif text-primary mt-8">1. Information We Collect</h2>
          <p>We collect information you provide directly to us when you fill out our contact enquiry form, place simulated orders, or otherwise communicate with us. This information may include: name, email, phone number, delivery address, and details of products you are interested in purchasing.</p>
          
          <h2 className="text-xl font-serif text-primary mt-8">2. How We Use Your Information</h2>
          <p>We use the information we collect about you to provide, maintain, and improve our services, including to facilitate shipping, respond to enquiries, arrange direct farm delivery coordination, and send news updates about our harvest season.</p>

          <h2 className="text-xl font-serif text-primary mt-8">3. Cookies & Tracking</h2>
          <p>We utilize standard local storage cookies to remember items in your shopping bag and items on your wishlist to improve your browsing experience.</p>

          <h2 className="text-xl font-serif text-primary mt-8">4. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at kurinjimalar.mdu@gmail.com.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicy;
