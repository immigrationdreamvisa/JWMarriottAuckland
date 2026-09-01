import React from 'react';
import { Hero } from '../components/shared/Hero';
import { Section, SectionHeader } from '../components/shared/Section';
import { ImageCard } from '../components/shared/ImageCard';
import { BookingBar } from '../components/shared/BookingBar';
import { ROOMS } from '../data';
import { Check } from 'lucide-react';

export const Rooms = () => {
  const rooms = ROOMS.filter(r => r.category === 'room');

  return (
    <div>
      <Hero
        image={[
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?q=80&w=2073&auto=format&fit=crop"
        ]}
        title="Accommodation at JW Marriott Auckland"
        subtitle="Experience modern luxury in the heart of the city."
        height="large"
      />
      <BookingBar />

      <Section background="cream">
        <SectionHeader 
          title="Our Rooms" 
          description="Discover our thoughtfully designed guest rooms featuring contemporary décor, luxury bedding, and calming Aotearoa-inspired touches. Each space is crafted to provide a true sanctuary for our guests."
        />
        
        <div className="space-y-16">
          {rooms.map(room => (
            <div key={room.id} className="bg-white overflow-hidden flex flex-col md:flex-row group border border-gray-100">
              <div className="md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url(${room.image})` }}
                />
              </div>
              <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <h3 className="text-3xl font-serif mb-6">{room.name}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm tracking-wider uppercase text-gray-500 font-semibold">
                  <div>Size: <span className="font-light text-gray-700">{room.size}</span></div>
                  <div>Guests: <span className="font-light text-gray-700">Up to {room.occupancy}</span></div>
                  <div>Bed: <span className="font-light text-gray-700">{room.bed}</span></div>
                  <div>View: <span className="font-light text-gray-700">{room.view}</span></div>
                </div>

                <p className="font-light text-gray-600 leading-relaxed mb-8">
                  {room.description}
                </p>

                <div className="mb-10">
                  <h4 className="text-xs tracking-widest uppercase mb-4 text-gray-400">Amenities</h4>
                  <ul className="grid grid-cols-2 gap-3">
                    {room.amenities.map(amenity => (
                      <li key={amenity} className="flex items-center text-sm font-light text-gray-600">
                        <Check className="w-4 h-4 mr-2 text-charcoal" /> {amenity}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <button className="text-xs tracking-widest uppercase font-semibold flex items-center hover:text-gray-500 transition-colors">
                    Check Rates & Availability <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section background="dark" className="py-24 text-white bg-[#1a1a1a]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6">JW Signature Amenities</h2>
            <p className="text-white/70 font-light leading-relaxed mb-8">
              Every stay at JW Marriott Auckland is accompanied by our signature standard of luxury. 
              From the moment you arrive, experience thoughtful touches designed to nourish your soul 
              and leave you feeling enriched.
            </p>
            <ul className="space-y-4 mb-10 text-white/80 font-light">
              <li className="flex items-center"><Check className="w-5 h-5 mr-4 text-white/50" /> 24-hour In-Room Dining</li>
              <li className="flex items-center"><Check className="w-5 h-5 mr-4 text-white/50" /> Luxury Aromatherapy Associates bath products</li>
              <li className="flex items-center"><Check className="w-5 h-5 mr-4 text-white/50" /> Twice-daily housekeeping including turndown service</li>
              <li className="flex items-center"><Check className="w-5 h-5 mr-4 text-white/50" /> Access to our heated indoor pool & fitness centre</li>
            </ul>
          </div>
          <div className="relative aspect-[4/5] md:aspect-square">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2000&auto=format&fit=crop)' }}
            />
          </div>
        </div>
      </Section>
    </div>
  );
};
