import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    id: 1,
    title: "FORM FOLLOWS FUNCTION.",
    subtitle: "The New Standard",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=2000",
    details: "Uncompromising precision. Essential design. The new standard for modern utility."
  },
  {
    id: 2,
    title: "OBSIDIAN AESTHETIC.",
    subtitle: "Pure Material",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=2000",
    details: "Crafted from the finest materials. Designed to last a lifetime."
  },
  {
    id: 3,
    title: "ENGINEERED ELEGANCE.",
    subtitle: "Swiss Precision",
    image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=2000",
    details: "Every stitch, every cut, every pixel is intentional."
  }
];

const FEATURED_PRODUCTS = [
  { id: '1', name: 'Obsidian Chronograph', price: 125000, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800', colSpan: 2, rowSpan: 2 },
  { id: '2', name: 'Noir Leather Tote', price: 45000, image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800', colSpan: 1, rowSpan: 1 },
  { id: '3', name: 'Onyx Sunglasses', price: 18000, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800', colSpan: 1, rowSpan: 1 },
  { id: '4', name: 'Carbon Wallet', price: 12000, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800', colSpan: 1, rowSpan: 2 },
  { id: '5', name: 'Graphite Pen', price: 8500, image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&q=80&w=800', colSpan: 1, rowSpan: 1 },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(parallaxProgress, [0, 1], [150, -150]);
  const y2 = useTransform(parallaxProgress, [0, 1], [-100, 100]);
  const y3 = useTransform(parallaxProgress, [0, 1], [250, -250]);
  const opacity = useTransform(parallaxProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(parallaxProgress, [0, 0.5, 1], [0.8, 1, 1.1]);

  const specialOfferRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation (plays once when scrolled into view)
      gsap.from(".drop-in", {
        y: -100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: specialOfferRef.current,
          start: "top 60%",
        }
      });

      gsap.from(".corner-in", {
        x: 150,
        y: 150,
        rotation: 90,
        scale: 0.5,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: {
          trigger: specialOfferRef.current,
          start: "top 60%",
        }
      });

      // Parallax scrubbing
      gsap.to(".parallax-bg-text", {
        x: "-30%",
        ease: "none",
        scrollTrigger: {
          trigger: specialOfferRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      gsap.to(".parallax-image", {
        y: "20%",
        ease: "none",
        scrollTrigger: {
          trigger: specialOfferRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    }, specialOfferRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white dark:bg-black min-h-screen text-black dark:text-white transition-colors duration-300">
      {/* Vertical Auto-Sliding Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <motion.div
          className="absolute inset-0 flex flex-col w-full"
          animate={{ y: `-${currentSlide * 100}vh` }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        >
          {HERO_SLIDES.map((slide, index) => (
            <div key={slide.id} className="relative h-screen w-full shrink-0">
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover opacity-60 grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end pb-32 px-6 md:px-24">
                <div className="container mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: index === currentSlide ? 1 : 0, y: index === currentSlide ? 0 : 50 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    <p className="text-swiss-red font-bold tracking-widest uppercase mb-4">{slide.subtitle}</p>
                    <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[120px] font-display font-bold leading-[0.85] tracking-tighter text-white mb-8 max-w-4xl break-words">
                      {slide.title}
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl font-medium max-w-md leading-tight text-gray-300 mb-12">
                      {slide.details}
                    </p>
                    <Link
                      to="/products"
                      className="inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 bg-white text-black font-bold text-base md:text-lg hover:bg-swiss-red hover:text-white transition-colors"
                    >
                      Explore Collection
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Slide Indicators */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-1 transition-all duration-500 ${idx === currentSlide ? 'h-16 bg-swiss-red' : 'h-4 bg-white/30 hover:bg-white'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Advanced Parallax Section */}
      <section ref={parallaxRef} className="relative py-32 md:py-48 min-h-[120vh] border-b border-black dark:border-white overflow-hidden bg-gray-100 dark:bg-[#050505] flex items-center">
        {/* Background Parallax Elements */}
        <motion.div style={{ y: y1, opacity }} className="absolute top-20 left-10 md:left-20 w-64 md:w-96 aspect-[3/4] grayscale opacity-20 dark:opacity-40">
          <img src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Parallax 1" />
        </motion.div>
        <motion.div style={{ y: y2, opacity }} className="absolute bottom-20 right-10 md:right-20 w-48 md:w-80 aspect-square grayscale opacity-20 dark:opacity-40">
          <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Parallax 2" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div style={{ scale }} className="max-w-4xl mx-auto text-center mix-blend-difference dark:mix-blend-normal">
            <h2 className="text-lg md:text-2xl font-bold tracking-widest uppercase text-swiss-red mb-6 md:mb-8">01 / Philosophy</h2>
            <h3 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8 md:mb-12 text-black dark:text-white">
              WE DON'T FOLLOW TRENDS.<br className="hidden sm:block" />WE FORGE THEM IN OBSIDIAN.
            </h3>
            <p className="text-lg sm:text-xl md:text-3xl font-medium text-gray-700 dark:text-gray-300 leading-tight max-w-2xl mx-auto">
              Every stitch, every cut, every pixel is intentional. Sourced globally, assembled locally.
            </p>
          </motion.div>
        </div>

        {/* Huge background text parallax */}
        <motion.div style={{ x: y3 }} className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap pointer-events-none z-0 opacity-5 dark:opacity-10">
          <span className="text-[150px] md:text-[250px] font-display font-bold tracking-tighter leading-none">PRECISION • LEGACY • MATERIAL • </span>
        </motion.div>
      </section>

      {/* Cinematic Special Offer Section */}
      <section ref={specialOfferRef} className="relative min-h-[120vh] bg-[#050505] text-white overflow-hidden flex items-center justify-center py-32 border-b border-white/10">
        {/* Huge Background Text */}
        <div className="absolute top-1/3 left-0 w-full overflow-hidden pointer-events-none z-0">
          <h2 className="parallax-bg-text text-[150px] md:text-[250px] font-display font-bold tracking-tighter leading-none text-white/5 whitespace-nowrap">
            LIMITED EDITION • THE VAULT • EXCLUSIVE DROP •
          </h2>
        </div>

        <div className="container mx-auto px-6 relative z-10 w-full h-full flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24">

          {/* Left Content */}
          <div className="flex-1 relative z-20 w-full">
            <div className="overflow-hidden mb-6">
              <p className="drop-in text-swiss-red font-bold tracking-widest uppercase text-sm md:text-base">02 / The Vault</p>
            </div>
            <div className="overflow-hidden mb-6 md:mb-8">
              <h3 className="drop-in text-5xl sm:text-6xl md:text-8xl font-display font-bold tracking-tighter leading-[0.85]">
                NIGHTFALL<br className="hidden sm:block" />CHRONO.
              </h3>
            </div>
            <div className="overflow-hidden mb-8 md:mb-12">
              <p className="drop-in text-lg sm:text-xl md:text-2xl text-gray-400 max-w-md font-medium leading-tight">
                Only 50 pieces forged globally. A masterclass in stealth aesthetics and mechanical perfection.
              </p>
            </div>
            <div className="overflow-hidden">
              <div className="drop-in">
                <Link to="/product/1" className="inline-flex items-center justify-center px-6 py-4 md:px-8 md:py-5 bg-swiss-red text-white font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-white hover:text-black transition-colors">
                  Claim Yours
                </Link>
              </div>
            </div>
          </div>

          {/* Right Image (Parallax) */}
          <div className="flex-1 relative w-full aspect-[3/4] md:aspect-square max-w-lg mx-auto z-10 mt-12 md:mt-0">
            <div className="w-full h-full overflow-hidden border border-white/10 relative bg-black">
              <img
                src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1000"
                alt="Nightfall Chrono"
                className="parallax-image w-full h-[130%] object-cover absolute top-[-15%] left-0 grayscale contrast-125 mix-blend-lighten"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            </div>

            {/* Corner Element */}
            <div className="corner-in absolute -bottom-6 -right-6 md:-bottom-12 md:-right-12 bg-white text-black rounded-full w-24 h-24 md:w-48 md:h-48 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)] z-30">
              <span className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-gray-500 mb-0.5 md:mb-1">Price</span>
              <span className="text-xl md:text-4xl font-display font-bold tracking-tighter leading-none mb-0.5 md:mb-1">185K</span>
              <span className="text-[10px] md:text-xs font-bold text-swiss-red">DZD</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Grid - Strict Grid */}
      <section className="py-16 md:py-40 border-b border-black dark:border-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-8">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight uppercase leading-none">Curated<br className="hidden sm:block" />Selection</h2>
            <Link to="/products" className="text-base md:text-lg font-bold hover:text-swiss-red transition-colors flex items-center gap-2">
              View All <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black dark:bg-white border border-black dark:border-white">
            {FEATURED_PRODUCTS.map((product) => (
              <Link
                to={`/product/${product.id}`}
                key={product.id}
                className="group relative bg-white dark:bg-black p-6 flex flex-col justify-between h-[350px] md:h-[400px]"
              >
                <div className="absolute top-6 left-6 z-10">
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight bg-white/90 dark:bg-black/90 px-2 py-1">{product.name}</h3>
                  <p className="text-base md:text-lg font-medium mt-1 bg-white/90 dark:bg-black/90 px-2 py-1 inline-block">{product.price.toLocaleString()} DZD</p>
                </div>
                <div className="absolute inset-0 p-6 pt-28 md:pt-32">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Newsletter */}
      <section className="py-16 md:py-40">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight leading-none mb-6 md:mb-8">Join the<br className="hidden sm:block" />Inner Circle</h2>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 md:mb-12 max-w-md leading-snug">
                Subscribe to receive exclusive access to limited releases, private events, and editorial content.
              </p>
              <form className="relative max-w-md flex border-b-2 border-black dark:border-white" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent py-3 md:py-4 text-lg md:text-xl font-medium text-black dark:text-white placeholder-gray-400 focus:outline-none"
                />
                <button type="submit" className="text-black dark:text-white hover:text-swiss-red transition-colors px-2 md:px-4">
                  <ArrowRight className="w-6 h-6 md:w-8 md:h-8" />
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-12 md:gap-y-16">
              {[
                { icon: ShieldCheck, title: "Secure Payment", desc: "Bank-grade encryption for all transactions." },
                { icon: Truck, title: "Nationwide Delivery", desc: "Fast, insured shipping to all 69 Wilayas." },
                { icon: CreditCard, title: "Flexible Returns", desc: "14-day complimentary return policy." }
              ].map((feature, i) => (
                <div key={i}>
                  <feature.icon className="w-8 h-8 md:w-10 md:h-10 mb-4 md:mb-6 text-black dark:text-white" strokeWidth={1.5} />
                  <h4 className="text-xl md:text-2xl font-bold tracking-tight mb-2 md:mb-3">{feature.title}</h4>
                  <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-snug">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
