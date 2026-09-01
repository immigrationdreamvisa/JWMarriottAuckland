import React from 'react';
import { Hero } from '../components/shared/Hero';
import { Section } from '../components/shared/Section';
import { MapPin, Phone, Car, Plane } from 'lucide-react';
import { Button } from '../components/ui/Button';

import { HOTEL_INFO } from '../data';

import { useNavigate } from 'react-router-dom';
export const Location = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <Hero 
        title="Location & Directions" 
        image="https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=2071&auto=format&fit=crop"
        subtitle="Perfectly situated in the heart of Auckland City."
        height="60vh"
      />

      <Section background="cream" className="py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div className="space-y-16">
            <div>
              <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6">Address</p>
              <h2 className="text-3xl md:text-4xl font-serif text-[#121212] mb-6">JW Marriott Auckland</h2>
              <div className="text-black/70 font-medium leading-relaxed mb-6">
                <p>22-26 Albert Street</p>
                <p>Auckland, New Zealand 1010</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={`tel:${HOTEL_INFO.phone.replace(/[^0-9+]/g, '')}`} className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full border-[#121212] tracking-[0.15em] h-[48px] px-4 sm:px-8 text-xs sm:text-sm">
                    <Phone className="w-4 h-4 mr-2" /> CALL HOTEL
                  </Button>
                </a>
                <a href="https://maps.google.com/?q=JW+Marriott+Auckland" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button className="w-full tracking-[0.15em] h-[48px] px-4 sm:px-8 border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212] text-xs sm:text-sm">
                    GET DIRECTIONS
                  </Button>
                </a>
              </div>
            </div>

            <div>
              <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6 border-b border-black/10 pb-4">Airport Information</p>
              <h3 className="text-2xl font-serif text-[#121212] mb-4">Auckland Airport (AKL)</h3>
              <p className="text-black/70 font-medium mb-6">Hotel direction: 25.5 km North</p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Plane className="w-5 h-5 text-black/40 mr-4 mt-1" />
                  <div>
                    <p className="font-bold text-[13px] tracking-wider uppercase mb-1">Airport Phone</p>
                    <p className="text-black/70 font-medium">+64 9-275-0789</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Car className="w-5 h-5 text-black/40 mr-4 mt-1" />
                  <div>
                    <p className="font-bold text-[13px] tracking-wider uppercase mb-1">Transportation</p>
                    <ul className="text-black/70 font-medium space-y-2">
                      <li>Concierge arranged transport available</li>
                      <li>Estimated one-way taxi fare: NZD $145</li>
                      <li>Estimated round-trip fare: NZD $290</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6 border-b border-black/10 pb-4">Parking</p>
              <div className="text-black/70 font-medium">
                <p className="mb-2">Valet parking available</p>
                <p>NZD $70 per day</p>
              </div>
            </div>
          </div>

          <div className="w-full h-[400px] lg:h-auto min-h-[500px] bg-black/5 border border-black/10 overflow-hidden">
            <iframe 
              src="https://maps.google.com/maps?q=JW%20Marriott%20Auckland&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="JW Marriott Auckland Map"
              className="grayscale-[30%] contrast-[1.1] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            />
          </div>

        </div>
      </Section>
    </div>
  );
};
