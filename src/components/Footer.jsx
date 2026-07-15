import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    alert(`Thank you! ${email} has been subscribed to our newsletter for farm updates.`);
    setEmail('');
  };

  return (
    <footer className="bg-primary text-cream pt-20 pb-8 border-t border-white/5 font-sans">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="text-xl font-serif font-black tracking-wider text-cream flex items-center gap-2">
              <span className="text-accent">🌾</span> Kurinji <span className="font-light text-cream/70">Malar</span>
            </Link>
            <p className="text-xs text-cream/60 leading-relaxed font-light">
              We are the premier traditional sugar manufacturer in Madurai, Karaikudi, Theni, and Virudhunagar. Sourcing nutrient-dense country sugar directly from organic farm cooperatives.
            </p>
            <div className="flex space-x-3 pt-2">
              {/* Facebook Icon Inline SVG */}
              <a
                href="https://www.facebook.com/kurinjimalarjaggerypowder/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              {/* Instagram Icon Inline SVG */}
              <a
                href="https://www.instagram.com/kurinjimalar_product/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 text-current" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-accent font-bold">Quick Links</h4>
            <div className="flex flex-col gap-2.5 text-xs text-cream/70">
              <Link to="/" className="hover:text-cream transition-colors">Home</Link>
              <Link to="/products" className="hover:text-cream transition-colors">The Organic Shop</Link>
              <Link to="/categories" className="hover:text-cream transition-colors">Categories</Link>
              <Link to="/gallery" className="hover:text-cream transition-colors">Photo Gallery</Link>
              <Link to="/blog" className="hover:text-cream transition-colors">Organic Journal</Link>
              <Link to="/about" className="hover:text-cream transition-colors">Our Story</Link>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-accent font-bold">Contact Details</h4>
            <div className="flex flex-col gap-3.5 text-xs text-cream/70 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span>2/118, M.A.V. Nagar, Poolankulam, Madurai – 625 020.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a href="tel:+918778501383" className="hover:text-cream transition-colors">+91 87785 01383</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a href="mailto:kurinjimalar.mdu@gmail.com" className="hover:text-cream transition-colors">kurinjimalar.mdu@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-accent font-bold">Newsletter</h4>
            <p className="text-xs text-cream/60 leading-relaxed font-light">
              Subscribe to get updates on organic harvests, special pricing, and healthy sugar recipes.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center mt-2">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-sm text-xs outline-hidden focus:border-accent text-cream placeholder:text-cream/40"
                required
              />
              <div className="absolute right-1.5 flex items-center">
                <button
                  type="submit"
                  className="p-1.5 bg-accent hover:bg-accent-light text-primary rounded-xs transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream/40">
          <p>&copy; {new Date().getFullYear()} Kurinji Malar. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-cream transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cream transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
