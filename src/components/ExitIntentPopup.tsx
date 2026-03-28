import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { X, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const lastViewedProduct = useStore((state) => state.lastViewedProduct);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !isVisible && !isMinimized && lastViewedProduct) {
        setIsVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [isVisible, isMinimized, lastViewedProduct]);

  if (!lastViewedProduct) return null;

  return (
    <AnimatePresence>
      {isVisible && !isMinimized && (
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a] border-t border-white/10 p-6 md:p-12 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]"
        >
          <div className="container mx-auto max-w-4xl relative">
            <button
              onClick={() => setIsMinimized(true)}
              className="absolute -top-4 -right-4 p-2 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/3 aspect-[4/5] overflow-hidden bg-gray-900">
                <img
                  src={lastViewedProduct.image}
                  alt={lastViewedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full md:w-2/3 flex flex-col justify-center">
                <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Don't Leave Yet</h3>
                <h2 className="text-4xl md:text-5xl font-display mb-4">{lastViewedProduct.name}</h2>
                <p className="text-xl text-gray-300 mb-8">{lastViewedProduct.price.toLocaleString()} DZD</p>
                <Link
                  to={`/product/${lastViewedProduct.id}`}
                  onClick={() => setIsVisible(false)}
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black font-bold uppercase tracking-widest overflow-hidden self-start"
                >
                  <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                    Complete Your Order
                  </span>
                  <div className="absolute inset-0 bg-black translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {isMinimized && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setIsMinimized(false)}
          className="fixed bottom-6 right-6 z-50 bg-white text-black px-6 py-3 rounded-full flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-shadow"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-2 h-2 bg-black rounded-full"
          />
          <span className="text-sm font-bold tracking-widest uppercase flex items-center gap-2">
            <Eye className="w-4 h-4" /> You left something behind
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
