import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';
import gsap from 'gsap';

const PRODUCTS = [
  { id: '1', name: 'Obsidian Chronograph', price: 125000, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800', category: 'Watches', description: 'A masterpiece of horology, forged from pure obsidian and titanium. Water resistant to 200m.' },
  { id: '2', name: 'Noir Leather Tote', price: 45000, image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800', category: 'Bags', description: 'Hand-stitched Italian calf leather, treated for a matte noir finish. Spacious interior with suede lining.' },
  { id: '3', name: 'Onyx Sunglasses', price: 18000, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800', category: 'Accessories', description: 'Polarized lenses set in a lightweight, durable onyx-infused acetate frame.' },
  { id: '4', name: 'Carbon Wallet', price: 12000, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800', category: 'Accessories', description: 'Minimalist carbon fiber cardholder with RFID protection. Holds up to 8 cards.' },
  { id: '5', name: 'Graphite Pen', price: 8500, image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=800', category: 'Accessories', description: 'Machined from a solid block of aerospace-grade aluminum. Smooth, consistent ink flow.' },
  { id: '6', name: 'Slate Briefcase', price: 65000, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800', category: 'Bags', description: 'The ultimate executive companion. Features a padded laptop compartment and secure combination lock.' },
];

export default function Products() {
  const [quickViewProduct, setQuickViewProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [quantity, setQuantity] = useState(1);
  const addToCart = useStore((state) => state.addToCart);
  const setLastViewedProduct = useStore((state) => state.setLastViewedProduct);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (quickViewProduct) {
      setLastViewedProduct(quickViewProduct);
    }
  }, [quickViewProduct, setLastViewedProduct]);

  const handleAddToCart = () => {
    if (quickViewProduct) {
      addToCart(quickViewProduct, quantity);
      setQuickViewProduct(null);
      setQuantity(1);
      
      // Fly to cart animation
      const cartIcon = document.querySelector('.lucide-shopping-bag');
      if (cartIcon) {
        gsap.fromTo(cartIcon, 
          { scale: 1.5, color: '#fff' }, 
          { scale: 1, color: 'currentColor', duration: 0.5, ease: 'back.out(1.7)' }
        );
      }
    }
  };

  return (
    <div className="bg-white dark:bg-black min-h-screen pt-32 pb-24 text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-6">
        <header className="mb-16 md:mb-24 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-display font-bold mb-4 md:mb-6 overflow-hidden tracking-tighter">
            <AnimatedText text="THE COLLECTION" />
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-base md:text-lg font-medium">
            Curated artifacts for the modern aesthete. Explore our latest arrivals.
          </p>
        </header>

        {/* Strict Grid Layout */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/10">
          {PRODUCTS.map((product, index) => {
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="group relative bg-white dark:bg-black overflow-hidden h-[400px] md:h-[450px] flex flex-col shadow-sm hover:shadow-2xl hover:z-10 transition-all duration-500 border border-transparent hover:border-black/10 dark:hover:border-white/10"
              >
                
                <Link to={`/product/${product.id}`} className="block w-full h-full flex flex-col">
                  <div className="relative flex-1 overflow-hidden bg-gray-100 dark:bg-gray-900">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-screen"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 dark:group-hover:bg-white/5 transition-colors duration-500" />
                  </div>
                  
                  <div className="p-6 md:p-8 bg-white dark:bg-black border-t border-black/10 dark:border-white/10 flex flex-col justify-between relative z-20 transform transition-transform duration-500">
                    <div className="transform group-hover:-translate-y-2 transition-transform duration-500">
                      <p className="text-xs uppercase tracking-widest text-swiss-red mb-2 font-bold">{product.category}</p>
                      <h2 className="text-2xl md:text-3xl font-display font-bold mb-2 text-black dark:text-white tracking-tight">{product.name}</h2>
                    </div>
                      
                    <div className="flex items-center justify-between mt-6 transform group-hover:-translate-y-2 transition-transform duration-500">
                      <p className="text-lg font-medium text-gray-800 dark:text-gray-300">{product.price.toLocaleString()} DZD</p>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          setQuickViewProduct(product);
                        }}
                        className="text-sm font-bold uppercase tracking-widest text-black dark:text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 hover:text-swiss-red transition-all duration-500"
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick View Panel */}
      <AnimatePresence>
        {quickViewProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="fixed inset-0 bg-white/80 dark:bg-black/80 backdrop-blur-sm z-50 cursor-pointer"
            />
            <motion.div
              initial={{ y: '100%', x: '100%', scale: 0.8, opacity: 0 }}
              animate={{ y: 0, x: 0, scale: 1, opacity: 1 }}
              exit={{ y: '100%', x: '100%', scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 sm:inset-4 md:inset-12 bg-gray-50 dark:bg-[#050505] z-50 border border-black/10 dark:border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl text-black dark:text-white"
            >
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2 bg-white/50 dark:bg-black/50 backdrop-blur-md rounded-full text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-1/2 h-2/5 md:h-full relative bg-gray-100 dark:bg-gray-900 group/zoom overflow-hidden">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/zoom:scale-110 cursor-zoom-in"
                />
              </div>

              {/* Content Side */}
              <div className="w-full md:w-1/2 h-3/5 md:h-full p-6 sm:p-8 md:p-16 overflow-y-auto flex flex-col justify-start md:justify-center bg-white dark:bg-black">
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-swiss-red mb-2 md:mb-4">{quickViewProduct.category}</p>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold mb-3 md:mb-6 tracking-tighter">{quickViewProduct.name}</h2>
                <p className="text-lg md:text-2xl font-medium text-gray-800 dark:text-gray-300 mb-4 md:mb-8">{quickViewProduct.price.toLocaleString()} DZD</p>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 md:mb-12 text-sm md:text-lg">
                  {quickViewProduct.description}
                </p>

                <div className="space-y-6 md:space-y-8 mb-8 md:mb-12">
                  <div>
                    <h4 className="text-xs md:text-sm font-bold uppercase tracking-widest text-gray-500 mb-3 md:mb-4">Color</h4>
                    <div className="flex gap-3 md:gap-4">
                      {['bg-black', 'bg-gray-800', 'bg-gray-400'].map((color, i) => (
                        <button key={i} className={`w-6 h-6 md:w-8 md:h-8 rounded-full ${color} border-2 border-transparent hover:border-swiss-red transition-colors focus:border-swiss-red outline-none ring-offset-2 ring-offset-white dark:ring-offset-black`} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs md:text-sm font-bold uppercase tracking-widest text-gray-500 mb-3 md:mb-4">Quantity</h4>
                    <div className="flex items-center border border-black/20 dark:border-white/20 w-max">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 md:p-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors hover:text-swiss-red"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 md:w-12 text-center font-mono font-medium text-sm md:text-base">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 md:p-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors hover:text-swiss-red"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-auto">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-swiss-red text-white py-4 md:py-5 font-bold uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2 md:gap-3 text-xs md:text-sm"
                  >
                    <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" /> Add to Cart
                  </button>
                  <Link
                    to={`/product/${quickViewProduct.id}`}
                    className="flex-1 border border-black/20 dark:border-white/20 py-4 md:py-5 font-bold uppercase tracking-widest hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-center text-xs md:text-sm flex items-center justify-center"
                  >
                    Full Details
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
