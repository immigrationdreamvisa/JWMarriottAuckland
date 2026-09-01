import React from 'react';
import { Hero } from '../components/shared/Hero';
import { Section } from '../components/shared/Section';
import { ATTRACTIONS } from '../data';
import { Button } from '../components/ui/Button';

import { useNavigate } from 'react-router-dom';
export const Experiences = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <Hero
        image={[
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2070&auto=format&fit=crop"
        ]}
        title="Experiences & Wellness"
        subtitle="Find your balance in the heart of Auckland."
        height="70vh"
      />
      
      <Section background="cream" className="py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto text-center mb-24">
           <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6">Equilibrium</p>
           <h2 className="text-3xl md:text-5xl font-serif text-[#121212] mb-8 leading-tight">Find Your Balance</h2>
           <p className="text-black/70 font-medium leading-relaxed max-w-2xl mx-auto">
             Find your equilibrium in our dedicated wellness spaces. Rejuvenate in our 14-metre heated indoor pool featuring Auckland Harbour Bridge views, unwind in the traditional dry sauna, or maintain your routine in our state-of-the-art Technogym fitness centre.
           </p>
        </div>

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-32">
          <div className="group cursor-pointer">
            <div className="aspect-[4/5] overflow-hidden mb-8 relative bg-black/5">
              <img 
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop" 
                alt="Swimming Pool" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <h3 className="text-2xl font-serif text-[#121212] mb-4">Swimming Pool & Whirlpool</h3>
            <p className="text-black/70 font-medium leading-relaxed mb-6">Take a refreshing dip in our heated indoor pool or relax in the whirlpool while taking in city views.</p>
            <Button onClick={() => navigate('/contact')} variant="outline" className="border-[#121212] tracking-[0.15em] h-[48px] px-8">EXPLORE FACILITIES</Button>
          </div>
          
          <div className="group cursor-pointer md:mt-24">
            <div className="aspect-[4/5] overflow-hidden mb-8 relative bg-black/5">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
                alt="Fitness Centre" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <h3 className="text-2xl font-serif text-[#121212] mb-4">Fitness Centre</h3>
            <p className="text-black/70 font-medium leading-relaxed mb-6">Fully equipped with Technogym cardio and strength equipment for a comprehensive workout.</p>
            <Button onClick={() => navigate('/contact')} variant="outline" className="border-[#121212] tracking-[0.15em] h-[48px] px-8">VIEW EQUIPMENT</Button>
          </div>
        </div>

        {/* Family by JW */}
        <div className="max-w-[1400px] mx-auto border-t border-b border-black/10 py-24 mb-32">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6">Family by JW</p>
              <h2 className="text-4xl md:text-5xl font-serif text-[#121212] mb-8 leading-tight">Birds & Beaks</h2>
              <p className="text-black/70 font-medium leading-relaxed mb-8">
                A hands-on family experience inspired by nature and sustainability. Learn about Harakeke (New Zealand flax) and connect with the local environment. Curated experiences designed to foster connection and create lasting memories for families.
              </p>
              <p className="text-[10px] uppercase tracking-widest text-black/40 mb-8 border-l border-black/20 pl-4 py-2">
                By request and availability. 7 days advance notice required.
              </p>
              <Button onClick={() => window.open('https://www.aucklandnz.com', '_blank')} className="tracking-[0.15em] h-[54px] px-10 border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212]">
                INQUIRE NOW
              </Button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="aspect-square bg-black/5">
                <img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=2038&auto=format&fit=crop" className="w-full h-full object-cover" alt="Family Experience" />
              </div>
            </div>
          </div>
        </div>

        {/* Local Attractions */}
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6">Auckland City</p>
            <h2 className="text-3xl md:text-5xl font-serif text-[#121212] mb-6 leading-tight">Local Attractions</h2>
            <p className="text-black/70 font-medium leading-relaxed max-w-2xl mx-auto">
              Auckland city is right at our doorstep. Explore the vibrant Viaduct Harbour, upscale Britomart, or take in the views from the iconic Sky Tower.
            </p>
          </div>

          <div className="w-full aspect-[21/9] overflow-hidden mb-16 bg-black/5">
            <img 
              src="https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=2071&auto=format&fit=crop" 
              alt="Auckland Skyline" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
            {ATTRACTIONS.filter((attr, index, self) => index === self.findIndex((t) => t.image === attr.image)).map(attr => (
              <div key={attr.id} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden mb-6 bg-black/5 flex items-center justify-center relative">
                  <span className="text-xs tracking-widest uppercase text-black/20 absolute">Image Unavailable</span>
                  <img src={attr.image} alt={attr.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 relative z-10" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                </div>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/40 mb-2">{attr.distance}</p>
                <h4 className="font-serif text-2xl text-[#121212] mb-2">{attr.name}</h4>
                <p className="text-black/60 font-medium">{attr.address}</p>
              </div>
            ))}
          </div>
        </div>

      </Section>
    </div>
  );
};
