import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../store';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { cart, isCartOpen, setCartOpen, removeFromCart, updateQuantity } = useStore();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white dark:bg-[#0a0a0a] border-l border-black/10 dark:border-white/10 z-[70] flex flex-col shadow-2xl text-black dark:text-white"
          >
            <div className="p-6 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
              <h2 className="text-3xl font-display font-bold tracking-tighter flex items-center gap-3">
                <ShoppingBag className="w-6 h-6" /> CART
              </h2>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors hover:text-swiss-red">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                  <ShoppingBag className="w-12 h-12 opacity-20" />
                  <p className="font-display font-bold text-2xl tracking-tight">Your cart is empty</p>
                  <button onClick={() => setCartOpen(false)} className="text-sm font-bold uppercase tracking-widest border-b-2 border-transparent hover:border-swiss-red hover:text-swiss-red transition-colors">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-24 h-32 bg-gray-100 dark:bg-gray-900 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-screen" />
                    </div>
                    <div className="flex flex-col flex-grow justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-display font-bold text-lg leading-tight pr-4 tracking-tight">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-swiss-red transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-base font-medium text-gray-500 dark:text-gray-400">{item.price.toLocaleString()} DZD</p>
                      </div>
                      <div className="flex items-center border border-black/20 dark:border-white/20 w-max">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors hover:text-swiss-red">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-mono font-medium text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors hover:text-swiss-red">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-black/10 dark:border-white/10 bg-gray-50 dark:bg-[#050505]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm font-bold uppercase tracking-widest text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="text-2xl font-display font-bold tracking-tight">{total.toLocaleString()} DZD</span>
                </div>
                <Link
                  to="/shipping"
                  onClick={() => setCartOpen(false)}
                  className="w-full bg-black dark:bg-white text-white dark:text-black py-4 font-bold uppercase tracking-widest flex items-center justify-center hover:bg-swiss-red hover:text-white dark:hover:bg-swiss-red dark:hover:text-white transition-colors"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
