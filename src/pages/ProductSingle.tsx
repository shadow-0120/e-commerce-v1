import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { ChevronDown, ChevronUp, Check, ArrowRight, Plus, Minus, ShoppingBag } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';

const WILAYAS = [
  { id: 1, name: 'Adrar', price: 800 },
  { id: 2, name: 'Chlef', price: 600 },
  { id: 3, name: 'Laghouat', price: 700 },
  { id: 4, name: 'Oum El Bouaghi', price: 650 },
  { id: 5, name: 'Batna', price: 650 },
  { id: 16, name: 'Alger', price: 400 },
  { id: 31, name: 'Oran', price: 500 },
  { id: 69, name: 'El Meniaa', price: 1200 },
];

const PRODUCT = {
  id: '1',
  name: 'Obsidian Chronograph',
  price: 125000,
  images: [
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=2000',
    'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=2000',
  ],
  category: 'Watches',
  description: 'A masterpiece of horology, forged from pure obsidian and titanium. Water resistant to 200m. The Obsidian Chronograph represents the pinnacle of our design philosophy—where raw, natural materials meet uncompromising precision engineering.',
  materials: 'Case: 316L Stainless Steel with Obsidian PVD coating.\nGlass: Domed Sapphire Crystal with anti-reflective coating.\nStrap: Premium Italian Calf Leather or Titanium Bracelet.\nMovement: Automatic Caliber 8900, 60-hour power reserve.',
};

const RELATED = [
  { id: '2', name: 'Noir Leather Tote', price: 45000, image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Onyx Sunglasses', price: 18000, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800' },
  { id: '4', name: 'Carbon Wallet', price: 12000, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800' },
];

export default function ProductSingle() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedWilaya, setSelectedWilaya] = useState<typeof WILAYAS[0] | null>(null);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [displayedShipping, setDisplayedShipping] = useState(0);

  const addToCart = useStore((state) => state.addToCart);
  const setCartOpen = useStore((state) => state.setCartOpen);
  const setLastViewedProduct = useStore((state) => state.setLastViewedProduct);

  useEffect(() => {
    setLastViewedProduct({
      id: PRODUCT.id,
      name: PRODUCT.name,
      price: PRODUCT.price,
      image: PRODUCT.images[0],
    });
  }, [setLastViewedProduct]);

  useEffect(() => {
    if (selectedWilaya) {
      const target = selectedWilaya.price;
      const duration = 500;
      const steps = 20;
      const stepTime = duration / steps;
      const increment = target / steps;
      
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setDisplayedShipping(target);
          clearInterval(timer);
        } else {
          setDisplayedShipping(Math.floor(current));
        }
      }, stepTime);

      return () => clearInterval(timer);
    } else {
      setDisplayedShipping(0);
    }
  }, [selectedWilaya]);

  const total = (PRODUCT.price * quantity) + (selectedWilaya ? selectedWilaya.price : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // NOTE: We do NOT add to cart here per user request.
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  const handleAddToCart = () => {
    addToCart({
      id: PRODUCT.id,
      name: PRODUCT.name,
      price: PRODUCT.price,
      image: PRODUCT.images[0],
    }, quantity);
    setCartOpen(true);
  };

  return (
    <div className="bg-white dark:bg-black min-h-screen pt-32 text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Gallery - Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Desktop: Vertical Stack */}
            <div className="hidden lg:flex flex-col gap-4">
              {PRODUCT.images.map((img, idx) => (
                <div key={idx} className="w-full bg-gray-100 dark:bg-[#0a0a0a] overflow-hidden aspect-[4/5] relative">
                  <img 
                    src={img} 
                    alt={`${PRODUCT.name} view ${idx + 1}`} 
                    className="w-full h-full object-cover absolute inset-0" 
                  />
                </div>
              ))}
            </div>

            {/* Mobile: Horizontal Scroll with Snap */}
            <div className="lg:hidden flex overflow-x-auto gap-4 pb-4 no-scrollbar snap-x snap-mandatory">
              {PRODUCT.images.map((img, idx) => (
                <div key={idx} className="w-full shrink-0 bg-gray-100 dark:bg-[#0a0a0a] overflow-hidden aspect-[4/5] relative snap-center">
                  <img 
                    src={img} 
                    alt={`${PRODUCT.name} view ${idx + 1}`} 
                    className="w-full h-full object-cover absolute inset-0" 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Details & Form - Right Column (Sticky) */}
          <div className="lg:col-span-5 flex flex-col lg:sticky lg:top-32">
            <div className="mb-6 md:mb-8">
              <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-swiss-red mb-2 md:mb-4">{PRODUCT.category}</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-3 md:mb-4 tracking-tighter">
                <AnimatedText text={PRODUCT.name} />
              </h1>
              <h2 className="text-xl md:text-2xl font-medium mb-4 md:mb-6">{PRODUCT.price.toLocaleString()} DZD</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base md:text-lg">{PRODUCT.description}</p>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12">
              <div className="flex items-center justify-between border border-black/20 dark:border-white/20 px-4 py-3 md:py-2 sm:w-1/3">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 text-gray-500 hover:text-swiss-red transition-colors"><Minus className="w-4 h-4" /></button>
                <span className="w-8 text-center font-mono font-medium">{quantity}</span>
                <button type="button" onClick={() => setQuantity(quantity + 1)} className="p-2 text-gray-500 hover:text-swiss-red transition-colors"><Plus className="w-4 h-4" /></button>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 bg-swiss-red text-white py-4 font-bold uppercase tracking-widest hover:bg-red-700 transition-colors flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base"
              >
                <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" /> Add to Cart
              </button>
            </div>

            {/* Accordion */}
            <div className="border-t border-black/10 dark:border-white/20 mb-12">
              <button
                onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <span className="text-sm uppercase tracking-widest font-bold">Materials & Specs</span>
                {isAccordionOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </button>
              <AnimatePresence>
                {isAccordionOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-gray-600 dark:text-gray-400 whitespace-pre-line leading-relaxed">
                      {PRODUCT.materials}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Form */}
            <div className="bg-gray-50 dark:bg-[#0a0a0a] p-6 md:p-8 border border-black/10 dark:border-white/10 mt-auto">
              <h3 className="text-xl md:text-2xl font-display font-bold mb-6 md:mb-8 tracking-tight">Express Checkout</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <input type="text" id="name" required className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white peer transition-colors" placeholder=" " />
                    <label htmlFor="name" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-black dark:peer-focus:text-white peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs">Full Name</label>
                  </div>
                  <div className="relative group">
                    <input type="tel" id="phone" required className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white peer transition-colors" placeholder=" " />
                    <label htmlFor="phone" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-black dark:peer-focus:text-white peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs">Phone Number</label>
                  </div>
                </div>

                <div className="relative">
                  <select 
                    required
                    className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-3 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white appearance-none cursor-pointer"
                    onChange={(e) => {
                      const w = WILAYAS.find(w => w.id === parseInt(e.target.value));
                      setSelectedWilaya(w || null);
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-white dark:bg-black text-gray-500">Select Wilaya (1-69)</option>
                    {WILAYAS.map(w => (
                      <option key={w.id} value={w.id} className="bg-white dark:bg-black text-black dark:text-white">
                        {w.id.toString().padStart(2, '0')} - {w.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-200 dark:border-gray-800">
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>Subtotal ({quantity} items)</span>
                    <span>{(PRODUCT.price * quantity).toLocaleString()} DZD</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>Shipping</span>
                    <span className="font-mono">{displayedShipping > 0 ? `+${displayedShipping.toLocaleString()} DZD` : 'Select Wilaya'}</span>
                  </div>
                  <div className="flex justify-between text-xl font-display font-bold pt-4 border-t border-gray-200 dark:border-gray-800">
                    <span>Total</span>
                    <span>{total.toLocaleString()} DZD</span>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className="w-full bg-black text-white dark:bg-white dark:text-black py-5 font-bold uppercase tracking-widest flex items-center justify-center disabled:opacity-70 hover:bg-swiss-red hover:text-white dark:hover:bg-swiss-red dark:hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      {isSubmitting ? 'Processing...' : isSuccess ? <><Check className="w-5 h-5" /> Order Placed</> : 'Complete Order'}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="py-16 md:py-24 border-t border-black/10 dark:border-white/10 overflow-hidden bg-gray-50 dark:bg-black">
        <div className="container mx-auto px-6 mb-8 md:mb-12 flex justify-between items-end">
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tighter">Pair With</h2>
          <Link to="/products" className="text-xs md:text-sm font-bold uppercase tracking-widest hover:text-swiss-red transition-colors flex items-center gap-2">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        {/* Horizontal Scroll Strip */}
        <div className="flex overflow-x-auto no-scrollbar px-6 pb-12 gap-px snap-x">
          {RELATED.map((item) => (
            <Link to={`/product/${item.id}`} key={item.id} className="group min-w-[240px] md:min-w-[280px] snap-start bg-white dark:bg-black border border-black/10 dark:border-white/10 flex flex-col">
              <div className="aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-gray-900 relative flex-1">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-screen transition-transform duration-1000 group-hover:scale-105" />
              </div>
              <div className="p-6 border-t border-black/10 dark:border-white/10">
                <h3 className="text-xl font-display font-bold mb-2 tracking-tight">{item.name}</h3>
                <p className="text-base font-medium text-gray-600 dark:text-gray-400">{item.price.toLocaleString()} DZD</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
