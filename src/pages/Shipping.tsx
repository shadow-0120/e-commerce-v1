import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';

const WILAYAS_DATA = [
  { id: 1, name: 'Adrar', ar: 'أدرار', price: 800, time: '3-5 Days' },
  { id: 2, name: 'Chlef', ar: 'الشلف', price: 600, time: '1-2 Days' },
  { id: 3, name: 'Laghouat', ar: 'الأغواط', price: 700, time: '2-3 Days' },
  { id: 4, name: 'Oum El Bouaghi', ar: 'أم البواقي', price: 650, time: '2-3 Days' },
  { id: 5, name: 'Batna', ar: 'باتنة', price: 650, time: '2-3 Days' },
  { id: 6, name: 'Béjaïa', ar: 'بجاية', price: 500, time: '1-2 Days' },
  { id: 7, name: 'Biskra', ar: 'بسكرة', price: 700, time: '2-3 Days' },
  { id: 8, name: 'Béchar', ar: 'بشار', price: 800, time: '3-5 Days' },
  { id: 9, name: 'Blida', ar: 'البليدة', price: 400, time: '24 Hours' },
  { id: 10, name: 'Bouira', ar: 'البويرة', price: 500, time: '1-2 Days' },
  { id: 16, name: 'Alger', ar: 'الجزائر', price: 400, time: '24 Hours' },
  { id: 31, name: 'Oran', ar: 'وهران', price: 500, time: '1-2 Days' },
  { id: 69, name: 'El Meniaa', ar: 'المنيعة', price: 1200, time: '4-7 Days' },
  // Adding enough to show the grid, simulating 69
];

export default function Shipping() {
  const [search, setSearch] = useState('');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredWilayas = useMemo(() => {
    return WILAYAS_DATA.filter(w => 
      w.name.toLowerCase().includes(search.toLowerCase()) || 
      w.ar.includes(search) ||
      w.id.toString().includes(search)
    );
  }, [search]);

  return (
    <div className="bg-white dark:bg-black min-h-screen pt-32 pb-24 text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-6">
        
        <header className="mb-16 md:mb-24 relative">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold mb-6 md:mb-8 tracking-tighter">
            <AnimatedText text="NATIONWIDE DELIVERY" />
          </h1>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8">
            <p className="text-gray-600 dark:text-gray-400 max-w-xl text-base md:text-lg font-medium leading-relaxed">
              We deliver to all 69 Wilayas across Algeria. Find your region below for precise shipping rates and estimated delivery times.
            </p>
            
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search Wilaya (e.g. Alger, 16)" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-gray-50 dark:bg-[#0a0a0a] border border-black/20 dark:border-white/20 py-3 md:py-4 pl-10 md:pl-12 pr-4 text-black dark:text-white focus:outline-none focus:border-swiss-red dark:focus:border-swiss-red transition-colors font-medium text-sm md:text-base"
              />
            </div>
          </div>

          {/* Animated Line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute -bottom-12 left-0 w-full h-[1px] bg-black/20 dark:bg-white/20 origin-left"
          />
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-black/10 dark:bg-white/10 border border-black/10 dark:border-white/10">
          <AnimatePresence>
            {filteredWilayas.map((wilaya) => {
              const isHovered = hoveredId === wilaya.id;
              const isOtherHovered = hoveredId !== null && hoveredId !== wilaya.id;

              return (
                <motion.div
                  key={wilaya.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ 
                    opacity: isOtherHovered ? 0.3 : 1, 
                    scale: isHovered ? 1.05 : 1,
                    filter: isOtherHovered ? 'blur(4px)' : 'blur(0px)',
                  }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onMouseEnter={() => setHoveredId(wilaya.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`relative p-6 md:p-8 transition-colors duration-300 flex flex-col h-full bg-white dark:bg-black ${
                    isHovered 
                      ? 'text-swiss-red z-10 shadow-[0_0_30px_rgba(255,0,0,0.1)]' 
                      : 'text-black dark:text-white z-0'
                  }`}
                >
                  <div className="flex justify-between items-start mb-6 md:mb-8">
                    <span className={`text-xs md:text-sm font-mono font-medium ${isHovered ? 'text-swiss-red/70' : 'text-gray-500 dark:text-gray-600'}`}>
                      {wilaya.id.toString().padStart(2, '0')}
                    </span>
                    <span className="text-xl md:text-2xl font-display font-bold" dir="rtl">{wilaya.ar}</span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-display font-bold mb-auto tracking-tight">{wilaya.name}</h3>
                  
                  <div className={`mt-6 md:mt-8 pt-4 md:pt-6 border-t ${isHovered ? 'border-swiss-red/20' : 'border-black/10 dark:border-white/10'} flex justify-between items-end`}>
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${isHovered ? 'text-swiss-red/70' : 'text-gray-500'}`}>Est. Time</p>
                      <p className="font-mono font-medium text-sm">{wilaya.time}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${isHovered ? 'text-swiss-red/70' : 'text-gray-500'}`}>Rate</p>
                      <p className="text-lg font-display font-bold tracking-tight">{wilaya.price} DZD</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredWilayas.length === 0 && (
          <div className="text-center py-24 text-gray-500">
            <p className="text-2xl font-display font-bold tracking-tight">No Wilayas found matching "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
