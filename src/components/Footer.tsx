import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <Link to="/" className="text-4xl font-display font-bold tracking-tighter mb-6 block text-white">
              AURA
            </Link>
            <p className="text-gray-400 text-base font-medium leading-relaxed max-w-xs">
              Obsidian Luxury. The intersection of editorial grace and cinematic commerce.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-swiss-red mb-6">Pages</h4>
            <ul className="space-y-4">
              {['Shop', 'Collections', 'About', 'Journal'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Shop' ? '/products' : '#'} className="text-base font-medium text-gray-300 hover:text-white transition-colors relative overflow-hidden group inline-block">
                    <span className="relative z-10">{item}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-swiss-red origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-swiss-red mb-6">Support</h4>
            <ul className="space-y-4">
              {['Shipping (69 Wilayas)', 'Returns', 'FAQ', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={item.includes('Shipping') ? '/shipping' : item === 'Contact' ? '/contact' : '#'} className="text-base font-medium text-gray-300 hover:text-white transition-colors relative overflow-hidden group inline-block">
                    <span className="relative z-10">{item}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-swiss-red origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-swiss-red mb-6">Social</h4>
            <ul className="space-y-4">
              {['Instagram', 'TikTok', 'Facebook', 'Telegram'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-base font-medium text-gray-300 hover:text-white transition-colors relative overflow-hidden group inline-block">
                    <span className="relative z-10">{item}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-swiss-red origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-sm font-medium text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Aura Luxury. All rights reserved.
          </p>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            We deliver to all 69 Wilayas across Algeria
          </p>
        </div>
      </div>
    </footer>
  );
}
