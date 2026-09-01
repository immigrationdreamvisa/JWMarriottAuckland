import React from 'react';
import { Link } from 'react-router-dom';
import { Hero } from '../components/shared/Hero';
import { Section, SectionHeader } from '../components/shared/Section';
import { ImageCard } from '../components/shared/ImageCard';
import { Utensils, Mic, Maximize, Briefcase, ArrowRight } from 'lucide-react';

export const MeetingsWeddings = () => {
  return (
    <div>
      <Hero
        image={[
          "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop"
        ]}
        title="Artfully Designed Event Spaces"
        subtitle="Where extraordinary gatherings come to life."
        height="large"
      />

      <Section background="cream">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-b border-gray-200 pb-16 mb-16">
          <div>
            <h3 className="text-5xl font-serif mb-2">7</h3>
            <p className="text-xs tracking-widest uppercase text-gray-500">Event Rooms</p>
          </div>
          <div>
            <h3 className="text-5xl font-serif mb-2">614 <span className="text-2xl">SQM</span></h3>
            <p className="text-xs tracking-widest uppercase text-gray-500">Total Space</p>
          </div>
          <div>
            <h3 className="text-5xl font-serif mb-2">300</h3>
            <p className="text-xs tracking-widest uppercase text-gray-500">Max Capacity</p>
          </div>
        </div>

        <SectionHeader 
          title="Meetings & Conferences" 
          description="Elevate your corporate events with our state-of-the-art facilities featuring dynamic lighting, Bose professional speakers, and flexible pillarless spaces."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <ImageCard 
            title="JW Ballroom"
            image="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop"
            description="Our grandest venue, perfect for major conferences and galas."
            meta="Capacity: 300 | Size: 295 SQM"
            actionText="View Details"
          />
          <ImageCard 
            title="Auckland Room"
            image="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2069&auto=format&fit=crop"
            description="A sophisticated space for mid-sized meetings and presentations."
            meta="Capacity: 80 | Size: 105 SQM"
            actionText="View Details"
          />
        </div>

        <SectionHeader 
          title="Weddings & Occasions" 
          subtitle="Celebrate"
          description="Create unforgettable memories with bespoke catering featuring local New Zealand produce, impeccable service, and a truly luxurious setting for your special day."
        />

        <div className="bg-white overflow-hidden flex flex-col lg:flex-row group border border-gray-100">
          <div className="lg:w-1/2 aspect-[4/3] lg:aspect-auto overflow-hidden">
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ backgroundImage: `url(https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop)` }}
            />
          </div>
          <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center text-center lg:text-left">
            <h3 className="text-3xl md:text-4xl font-serif mb-6">Your Perfect Day</h3>
            <p className="font-light text-gray-600 leading-relaxed mb-8">
              From intimate ceremonies to grand receptions in our ballroom, our dedicated wedding planners will ensure every detail is flawless, allowing you to simply enjoy the moment.
            </p>
            <div>
              <Link to="/contact" className="text-xs tracking-widest uppercase font-semibold hover:text-gray-500 transition-colors inline-flex items-center gap-2">Start Planning <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>

        {/* Culinary Excellence */}
        <div className="bg-white overflow-hidden flex flex-col lg:flex-row-reverse group border border-gray-100 mt-16">
          <div className="lg:w-1/2 aspect-[4/3] lg:aspect-auto overflow-hidden relative">
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
              style={{ backgroundImage: `url(https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop)` }}
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>
          <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center text-center lg:text-left">
            <Utensils className="w-8 h-8 text-black/40 mb-6 mx-auto lg:mx-0" />
            <h3 className="text-3xl md:text-4xl font-serif mb-6">Culinary Excellence</h3>
            <p className="font-light text-gray-600 leading-relaxed mb-8">
              Elevate your event with bespoke catering crafted by our executive culinary team. 
              We utilize sustainable, locally sourced New Zealand produce to create unforgettable dining experiences tailored exactly to your guests' palates.
            </p>
            <div>
              <Link to="/dining" className="text-xs tracking-widest uppercase font-semibold hover:text-gray-500 transition-colors inline-flex items-center gap-2">View Sample Menus <ArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </div>

        {/* Wedding & Events Gallery */}
        <div className="py-24 max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-serif mb-4">Unforgettable Moments</h3>
            <p className="text-gray-600 font-light">A glimpse into the magical weddings and grand events hosted at our venue.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070&auto=format&fit=crop"
            ].map((src, i) => (
              <div key={i} className="relative overflow-hidden group aspect-square">
                <img 
                  src={src} 
                  alt={`Wedding and Event Inspiration ${i + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>

        {/* State-of-the-Art Technology */}
        <div className="py-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-serif mb-4">State-of-the-Art Amenities</h3>
            <p className="text-gray-600 max-w-2xl mx-auto font-light">Flawless execution driven by the latest technology and sophisticated spatial design.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto text-center">
            <div className="p-6">
              <Mic className="w-10 h-10 mx-auto text-black/60 mb-6" />
              <h4 className="text-xl font-serif mb-3">Premium Audio Visual</h4>
              <p className="font-light text-gray-600 text-sm leading-relaxed">Equipped with Bose professional sound systems, dynamic mood lighting, and high-resolution projection screens.</p>
            </div>
            <div className="p-6">
              <Maximize className="w-10 h-10 mx-auto text-black/60 mb-6" />
              <h4 className="text-xl font-serif mb-3">Pillarless Design</h4>
              <p className="font-light text-gray-600 text-sm leading-relaxed">Our JW Ballroom boasts a completely pillarless layout, ensuring unobstructed views from every angle.</p>
            </div>
            <div className="p-6">
              <Briefcase className="w-10 h-10 mx-auto text-black/60 mb-6" />
              <h4 className="text-xl font-serif mb-3">Dedicated Business Center</h4>
              <p className="font-light text-gray-600 text-sm leading-relaxed">Full-service administrative support, printing facilities, and dedicated high-speed Wi-Fi networks.</p>
            </div>
          </div>
        </div>

        {/* Expert Event Planners CTA */}
        <div className="relative overflow-hidden mt-8">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop)` }}
          />
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
          
          <div className="relative z-10 py-24 px-6 text-center text-[#FAF9F6] max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-5xl font-serif mb-6">Expert Event Planners</h3>
            <p className="text-lg font-light text-white/80 mb-10 leading-relaxed">
              Our dedicated Marriott Certified Wedding and Event Planners are trained to help. 
              From setting a budget to deciding on a menu, arranging table settings, and finding florists—we handle every detail.
            </p>
            <Link to="/contact">
              <button className="bg-[#FAF9F6] text-[#121212] px-8 py-4 text-xs tracking-[0.15em] font-semibold hover:bg-transparent hover:text-[#FAF9F6] border border-[#FAF9F6] transition-colors duration-300">
                SUBMIT A PROPOSAL
              </button>
            </Link>
          </div>
        </div>

      </Section>
    </div>
  );
};
