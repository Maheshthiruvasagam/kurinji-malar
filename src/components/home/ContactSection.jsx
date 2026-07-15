import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your name and phone number.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
      alert("Thank you! Your enquiry has been received. Our team will contact you shortly.");
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-24 px-4 md:px-8 bg-cream-dark/20 border-t border-primary/5 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Contact Details & Map Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-accent font-semibold block font-sans">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-primary leading-tight">
                Connect With Us
              </h2>
              <div className="w-16 h-[2px] bg-accent mt-2" />
            </div>

            <p className="text-sm font-sans font-light text-secondary-light leading-relaxed">
              Have questions about bulk orders, wholesale rates, or delivery slots? Send us a message or reach out through our details.
            </p>

            <div className="space-y-6 font-sans">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-secondary-light font-bold">Call / WhatsApp</h4>
                  <a href="tel:+918778501383" className="text-base text-primary font-semibold hover:underline">
                    +91 87785 01383
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-secondary-light font-bold">Email Support</h4>
                  <a href="mailto:kurinjimalar.mdu@gmail.com" className="text-base text-primary font-semibold hover:underline">
                    kurinjimalar.mdu@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-secondary-light font-bold">Address</h4>
                  <p className="text-sm text-secondary-light font-light leading-relaxed">
                    2/118, M.A.V. Nagar, Poolankulam, Madurai – 625 020.
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Map */}
            <div className="rounded-xl overflow-hidden shadow-md border border-primary/5 h-64 bg-cream-dark">
              <iframe
                title="Kurinji Malar Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.1384074211105!2d78.183499!3d9.922133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c5c3639e44d3%3A0xe5e13d7a8e526c48!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-none"
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl border border-primary/5 shadow-md flex flex-col justify-between">
            <h3 className="font-serif text-2xl text-primary mb-6">Send an Enquiry</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5 font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="text-xs uppercase tracking-wider text-secondary-light font-bold mb-1.5 block">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-cream border border-primary/10 rounded-sm focus:border-accent outline-hidden text-sm transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-xs uppercase tracking-wider text-secondary-light font-bold mb-1.5 block">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your contact number"
                    className="w-full px-4 py-3 bg-cream border border-primary/10 rounded-sm focus:border-accent outline-hidden text-sm transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="text-xs uppercase tracking-wider text-secondary-light font-bold mb-1.5 block">Email Address (Optional)</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 bg-cream border border-primary/10 rounded-sm focus:border-accent outline-hidden text-sm transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-xs uppercase tracking-wider text-secondary-light font-bold mb-1.5 block">Enquiry details / Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe what product or bulk rates you are looking for..."
                  className="w-full px-4 py-3 bg-cream border border-primary/10 rounded-sm focus:border-accent outline-hidden text-sm transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary hover:bg-accent text-cream hover:text-primary transition-all duration-300 font-semibold tracking-wider text-xs uppercase rounded-sm flex items-center justify-center gap-2 cursor-pointer shadow-md group"
              >
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/918778501383?text=Hello%20Kurinji%20Malar,%20I'm%20interested%20in%20your%20organic%20products!"
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-30 p-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-colors"
        aria-label="Contact on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-white text-emerald-500" />
      </motion.a>
    </section>
  );
};

export default ContactSection;
