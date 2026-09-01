import React from 'react';
import { Hero } from '../components/shared/Hero';
import { Section, SectionHeader } from '../components/shared/Section';
import { BookingBar } from '../components/shared/BookingBar';
import { SUITES } from '../data';
import { Check } from 'lucide-react';

export const Suites = () => {
  return (
    <div>
      <Hero
        image={[
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
        ]}
        title="Discover the Luxury of Our Suites"
        subtitle="Elevated living with unparalleled views."
        height="large"
      />
      <BookingBar />

      <Section background="cream">
        <SectionHeader 
          title="Suite Collection" 
          description="Experience the pinnacle of luxury in Auckland. Our suites offer expansive living areas, breathtaking views, and exclusive access to the Executive Lounge for an unforgettable stay."
        />
        
        <div className="space-y-16">
          {SUITES.map(suite => (
            <div key={suite.id} className="bg-white overflow-hidden flex flex-col md:flex-row group border border-gray-100">
              <div className="md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url(${suite.image})` }}
                />
              </div>
              <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <h3 className="text-3xl font-serif mb-6">{suite.name}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm tracking-wider uppercase text-gray-500 font-semibold">
                  <div>Size: <span className="font-light text-gray-700">{suite.size}</span></div>
                  <div>Guests: <span className="font-light text-gray-700">Up to {suite.occupancy}</span></div>
                  <div>Bed: <span className="font-light text-gray-700">{suite.bed}</span></div>
                  <div>View: <span className="font-light text-gray-700">{suite.view}</span></div>
                </div>

                <p className="font-light text-gray-600 leading-relaxed mb-8">
                  {suite.description}
                </p>

                <div className="mb-10">
                  <h4 className="text-xs tracking-widest uppercase mb-4 text-gray-400">Premium Amenities</h4>
                  <ul className="grid grid-cols-2 gap-3">
                    {suite.amenities.map(amenity => (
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
            <h2 className="text-3xl md:text-5xl font-serif mb-8 text-[#FAF9F6]">Executive Lounge Access</h2>
            <p className="text-gray-300 font-light leading-relaxed mb-8">
              All suite reservations include exclusive access to the JW Executive Lounge. Start your day with a complimentary buffet breakfast, enjoy all-day refreshments, and unwind in the evening with canapés and drinks while taking in panoramic views of the Auckland skyline.
            </p>
            <ul className="space-y-4 mb-8 text-gray-300 font-light">
              <li className="flex items-center"><Check className="w-5 h-5 mr-3 text-white" /> Complimentary breakfast</li>
              <li className="flex items-center"><Check className="w-5 h-5 mr-3 text-white" /> Evening canapés and beverages</li>
              <li className="flex items-center"><Check className="w-5 h-5 mr-3 text-white" /> Private check-in and check-out</li>
              <li className="flex items-center"><Check className="w-5 h-5 mr-3 text-white" /> Dedicated concierge service</li>
            </ul>
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=2070&auto=format&fit=crop" 
              alt="Executive Lounge" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>
        </div>
      </Section>
    </div>
  );
};
