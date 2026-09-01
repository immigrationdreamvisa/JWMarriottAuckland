import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, User, Globe, HelpCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { handleCheckAvailability } from '../../utils/booking';
import { HOTEL_INFO } from '../../data';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const hotelNavLinks = [
    { label: 'Home', to: '/' },
    { label: 'Accommodations', to: '/rooms' },
    { label: 'Suites', to: '/rooms/suites' },
    { label: 'Dining', to: '/dining' },
    { label: 'Experiences', to: '/experiences' },
    { label: 'Meetings & Weddings', to: '/meetings-weddings' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Careers', to: '/careers' },
  ];

  return (
    <>
      <header className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b border-black/10",
        isScrolled ? "bg-[#F8F7F3] shadow-sm h-[72px] lg:h-[84px]" : "bg-[#F8F7F3] h-[72px] lg:h-[84px]"
      )}>
        <div className="h-full px-4 md:px-8 lg:px-10 max-w-[1600px] mx-auto flex items-center justify-between">
          
          {/* Mobile Menu Toggle & Brand */}
          <div className="flex items-center shrink-0">
            <button 
              className="lg:hidden mr-4 p-2 text-[#121212]"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link to="/" className="flex items-center gap-3 text-[#121212]">
              <img
                src="/jw-logo-official.png"
                alt="JW Marriott"
                className="w-12 h-12 lg:w-14 lg:h-14 object-cover object-top mix-blend-darken"
                style={{ filter: 'invert(1) contrast(1.5)' }}
              />
              <span className="font-serif leading-none tracking-tight flex flex-col justify-center">
                <span className="text-2xl lg:text-3xl">JW Marriott</span>
                <span className="text-base lg:text-lg text-black/60">Auckland</span>
              </span>
            </Link>
          </div>

          {/* Desktop Links - Hidden on smaller screens */}
          <nav className="hidden lg:flex items-center justify-center gap-3 lg:gap-4 xl:gap-6 flex-1 px-4">
            {hotelNavLinks.map((link) => (
              <Link 
                key={link.label} 
                to={link.to}
                className={cn(
                  "text-[10px] lg:text-[11px] xl:text-[12px] tracking-[0.1em] lg:tracking-[0.15em] font-medium hover:text-black/60 transition-colors uppercase whitespace-nowrap h-full py-4 relative",
                  location.pathname === link.to && "after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-[#121212]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Tablet Nav - Collapsed slightly if needed, or we just rely on XL breakpoint. For large tablets, we can show a subset or keep it hidden until XL */}
          
          {/* Right Actions Removed */}
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 xl:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-[85%] sm:w-80 bg-[#F8F7F3] z-50 overflow-y-auto shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-black/10">
                <div className="font-serif leading-none tracking-tight flex flex-col justify-center text-[#121212]">
                  <span className="text-xl">JW Marriott</span>
                  <span className="text-[14px]">Auckland</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-black/50 hover:text-black">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 flex flex-col space-y-2 flex-1">
                <Button onClick={handleCheckAvailability} className="w-full mb-6 border-[#121212] text-[#121212] tracking-[0.15em]" variant="outline">
                  CHECK AVAILABILITY
                </Button>
                
                {hotelNavLinks.map((link) => (
                  <Link 
                    key={link.label} 
                    to={link.to}
                    className="text-[13px] py-3 border-b border-black/5 uppercase tracking-[0.18em] font-medium"
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="mt-8 pt-8 border-t border-black/10 flex flex-col space-y-4">
                  <Link to="/contact" className="text-[12px] uppercase tracking-[0.18em] text-black/60 font-medium">Contact</Link>
                  <Link to="/location" className="text-[12px] uppercase tracking-[0.18em] text-black/60 font-medium">Location</Link>
                  <Link to="/faq" className="text-[12px] uppercase tracking-[0.18em] text-black/60 font-medium">FAQ</Link>
                  
                  <div className="flex space-x-6 pt-4">
                     <button className="text-black/60 hover:text-black"><User className="w-5 h-5" /></button>
                     <button className="text-black/60 hover:text-black"><Globe className="w-5 h-5" /></button>
                     <button className="text-black/60 hover:text-black"><HelpCircle className="w-5 h-5" /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
