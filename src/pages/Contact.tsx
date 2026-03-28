import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, MessageCircle, Send, MapPin, Phone, Mail, Check } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';

const SOCIALS = [
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'WhatsApp', icon: MessageCircle, href: '#' },
  { name: 'TikTok', icon: Send, href: '#' }, // Using Send as a placeholder for TikTok
  { name: 'Telegram', icon: Send, href: '#' },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="bg-white dark:bg-black min-h-screen pt-32 pb-24 relative text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-6">
        <header className="mb-16 md:mb-24">
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-display font-bold mb-4 md:mb-6 tracking-tighter">
            <AnimatedText text="GET IN TOUCH" />
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl text-base md:text-lg font-medium leading-relaxed">
            For bespoke inquiries, press, or client services, our team is at your disposal.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          
          {/* Left Column - Socials & Info */}
          <div className="space-y-16">
            <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-swiss-red mb-8">Connect</h3>
              {SOCIALS.map((social) => (
                <a 
                  key={social.name} 
                  href={social.href}
                  className="group flex items-center gap-4 md:gap-6 py-4 border-b border-black/10 dark:border-white/10 hover:border-swiss-red dark:hover:border-swiss-red transition-colors"
                >
                  <social.icon className="w-5 h-5 md:w-6 md:h-6 text-gray-400 group-hover:text-swiss-red transition-colors" />
                  <span className="text-xl md:text-2xl font-display font-bold tracking-tight group-hover:translate-x-4 transition-transform duration-500 ease-out">{social.name}</span>
                </a>
              ))}
            </div>

            <div className="space-y-8">
              <h3 className="text-sm font-bold uppercase tracking-widest text-swiss-red mb-8">Headquarters</h3>
              
              <div className="flex items-start gap-6">
                <MapPin className="w-6 h-6 text-gray-400 shrink-0" />
                <div>
                  <p className="text-lg font-display font-bold tracking-tight mb-2">Aura Luxury Maison</p>
                  <p className="text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                    14 Rue Didouche Mourad<br />
                    Alger Centre, 16000<br />
                    Algeria
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <Phone className="w-6 h-6 text-gray-400 shrink-0" />
                <p className="text-gray-600 dark:text-gray-400 font-medium">+213 555 12 34 56</p>
              </div>

              <div className="flex items-center gap-6">
                <Mail className="w-6 h-6 text-gray-400 shrink-0" />
                <p className="text-gray-600 dark:text-gray-400 font-medium">concierge@auraluxury.dz</p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-gray-50 dark:bg-[#0a0a0a] p-6 sm:p-8 md:p-12 border border-black/10 dark:border-white/10 h-fit">
            <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tighter mb-8 md:mb-12">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="relative group">
                <input 
                  type="text" 
                  id="name" 
                  required 
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-4 text-black dark:text-white focus:outline-none focus:border-swiss-red dark:focus:border-swiss-red peer transition-colors font-medium" 
                  placeholder=" " 
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 top-4 text-gray-500 text-sm font-bold transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-swiss-red dark:peer-focus:text-swiss-red peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Full Name
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="tel" 
                  id="phone" 
                  required 
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-4 text-black dark:text-white focus:outline-none focus:border-swiss-red dark:focus:border-swiss-red peer transition-colors font-medium" 
                  placeholder=" " 
                />
                <label 
                  htmlFor="phone" 
                  className="absolute left-0 top-4 text-gray-500 text-sm font-bold transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-swiss-red dark:peer-focus:text-swiss-red peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Phone Number
                </label>
              </div>

              <div className="relative group">
                <textarea 
                  id="message" 
                  required 
                  rows={4}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-gray-700 py-4 text-black dark:text-white focus:outline-none focus:border-swiss-red dark:focus:border-swiss-red peer transition-colors resize-none font-medium" 
                  placeholder=" " 
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-0 top-4 text-gray-500 text-sm font-bold transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-swiss-red dark:peer-focus:text-swiss-red peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Your Message
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full bg-black text-white dark:bg-white dark:text-black py-5 font-bold uppercase tracking-widest mt-8 flex items-center justify-center disabled:opacity-70 hover:bg-swiss-red hover:text-white dark:hover:bg-swiss-red dark:hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2">
                  {isSubmitting ? 'Sending...' : isSuccess ? <><Check className="w-5 h-5" /> Message Sent</> : 'Submit Inquiry'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="#" 
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute top-0 right-0 w-3 h-3 bg-white rounded-full border-2 border-[#25D366] animate-pulse" />
      </a>
    </div>
  );
}
