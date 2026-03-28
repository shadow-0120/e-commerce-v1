import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Sun, Moon } from 'lucide-react';
import { useStore } from '../store';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import gsap from 'gsap';

const FEATURED_PRODUCTS = [
  { id: '1', name: 'Obsidian Chronograph', price: 125000, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800' },
  { id: '2', name: 'Noir Leather Tote', price: 45000, image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Onyx Sunglasses', price: 18000, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const { cart, setCartOpen, theme, toggleTheme } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const location = useLocation();
  const { scrollY } = useScroll();
  
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Determine if scrolled past top
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Hide navbar when scrolling down, show when scrolling up
    if (latest > 150 && latest > previous) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  });

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isMegaMenuOpen && megaMenuRef.current) {
      gsap.fromTo(
        megaMenuRef.current.querySelectorAll('.mega-item'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' }
      );
    }
  }, [isMegaMenuOpen]);

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ${
          isScrolled ? 'pt-4 md:pt-6' : 'pt-0'
        }`}
      >
        <div 
          className={`w-full transition-all duration-500 flex items-center justify-between ${
            isScrolled 
              ? 'max-w-5xl mx-auto px-6 py-4 bg-white/80 dark:bg-black/80 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.05)] rounded-full' 
              : 'px-6 py-6 bg-transparent'
          }`}
        >
          <Link to="/" className="text-2xl md:text-3xl font-display font-bold tracking-tighter z-50">
            AURA
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <div 
              className="relative group h-full flex items-center"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <Link to="/products" className="text-sm font-bold tracking-widest uppercase hover:text-swiss-red transition-colors relative overflow-hidden group-hover:after:scale-x-100 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-swiss-red after:origin-left after:scale-x-0 after:transition-transform after:duration-300">
                Shop
              </Link>
              
              {/* Mega Menu */}
              <AnimatePresence>
                {isMegaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-6 w-[800px] bg-white dark:bg-[#0a0a0a] border border-black/10 dark:border-white/10 p-8 grid grid-cols-3 gap-8 shadow-2xl ${isScrolled ? 'rounded-3xl' : ''}`}
                    ref={megaMenuRef}
                  >
                    {FEATURED_PRODUCTS.map((product) => (
                      <Link to={`/product/${product.id}`} key={product.id} className="mega-item group/card block">
                        <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-gray-900 mb-4">
                          <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
                        </div>
                        <h3 className="font-display font-bold text-lg mb-1 tracking-tight">{product.name}</h3>
                        <p className="text-base font-medium text-gray-600 dark:text-gray-400">{product.price.toLocaleString()} DZD</p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <Link to="/shipping" className="text-sm font-bold tracking-widest uppercase hover:text-swiss-red transition-colors relative overflow-hidden group-hover:after:scale-x-100 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-swiss-red after:origin-left after:scale-x-0 after:transition-transform after:duration-300">
              Shipping
            </Link>
            <Link to="/contact" className="text-sm font-bold tracking-widest uppercase hover:text-swiss-red transition-colors relative overflow-hidden group-hover:after:scale-x-100 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-swiss-red after:origin-left after:scale-x-0 after:transition-transform after:duration-300">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-6 z-50">
            <button onClick={toggleTheme} className="hover:text-swiss-red transition-colors">
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="relative group hover:text-swiss-red transition-colors" onClick={() => setCartOpen(true)}>
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-2 -right-2 bg-swiss-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button 
              className="md:hidden hover:text-swiss-red transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-white dark:bg-black flex flex-col items-center justify-center space-y-8"
          >
            {['Shop', 'Shipping', 'Contact'].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <Link 
                  to={item === 'Shop' ? '/products' : `/${item.toLowerCase()}`}
                  className="text-5xl font-display font-bold tracking-tighter hover:text-swiss-red transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
