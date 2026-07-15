import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart
  } = useCart();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-cream shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-primary/5 flex items-center justify-between bg-primary text-cream">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-accent" />
                <h2 className="text-xl font-serif tracking-wide">Shopping Bag ({cart.length})</h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors text-cream"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-cream-dark flex items-center justify-center text-secondary-light">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif text-primary">Your bag is empty</h3>
                    <p className="text-sm text-secondary-light mt-1">Explore our premium organic products and find something pure today.</p>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-4 px-6 py-2.5 bg-primary text-cream rounded-sm font-medium hover:bg-primary-light transition-all flex items-center gap-2 group text-sm"
                  >
                    Continue Shopping
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex gap-4 p-4 bg-white rounded-lg border border-primary/5 shadow-xs relative group"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 bg-cream rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center border border-primary/5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-primary leading-tight line-clamp-1">{item.name}</h4>
                        <span className="text-xs text-secondary-light font-medium bg-cream-dark px-2 py-0.5 rounded-sm inline-block mt-1">
                          {item.weight || '500g'}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-primary/10 rounded-sm bg-cream">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-primary hover:bg-cream-dark transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-primary">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-primary hover:bg-cream-dark transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-sm font-semibold text-primary">
                          ₹{item.price * item.quantity}
                        </div>
                      </div>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-2 right-2 p-1 text-secondary-light hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-primary/5 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary-light">Subtotal</span>
                  <span className="text-lg font-bold text-primary">₹{cartTotal}</span>
                </div>
                <p className="text-xs text-secondary-light">Taxes and shipping calculated at checkout. Enjoy free shipping on orders above ₹500!</p>
                
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={clearCart}
                    className="px-4 py-3 border border-red-200 text-red-600 rounded-sm font-medium hover:bg-red-50 transition-colors text-xs text-center"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => {
                      alert("Thank you! Connecting you to checkout...");
                      setCartOpen(false);
                    }}
                    className="px-4 py-3 bg-primary text-cream rounded-sm font-medium hover:bg-primary-light transition-all text-xs text-center flex items-center justify-center gap-2 group shadow-md"
                  >
                    Checkout
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
