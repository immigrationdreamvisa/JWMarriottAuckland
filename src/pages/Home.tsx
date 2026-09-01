import React from 'react';
import { Hero } from '../components/shared/Hero';
import { Section, SectionHeader } from '../components/shared/Section';
import { ImageCard } from '../components/shared/ImageCard';
import { Button } from '../components/ui/Button';
import { BookingBar } from '../components/shared/BookingBar';
import { HOTEL_INFO } from '../data';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { handleCheckAvailability } from '../utils/booking';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Hero
        image={[
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1542314831-c6a420325142?w=1920&q=85&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=85&auto=format&fit=crop"
        ]}
        status={HOTEL_INFO.status}
        title="WELCOME TO JW MARRIOTT AUCKLAND"
        subtitle="A luxury oasis of calm in the heart of Auckland City."
        buttons={
          <>
            
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-charcoal" onClick={() => navigate('/experiences')}>Explore The Hotel</Button>
            <Button variant="link" className="text-white hover:text-gray-200 mt-4 sm:mt-0 sm:ml-4" onClick={() => window.open('https://maps.google.com/?q=JW+Marriott+Auckland', '_blank')}>View Map</Button>
          </>
        }
        height="full"
      />
      
      <BookingBar />

      {/* Welcome Section */}
      <Section background="cream">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="aspect-[4/5] w-full overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop" 
                alt="Welcome to JW Marriott Auckland" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif">Welcome to JW Marriott Auckland</h2>
            <p className="text-xl font-light text-gray-700">A luxury oasis of calm in the heart of Auckland City.</p>
            <p className="font-light leading-relaxed text-gray-600">
              Discover unparalleled modern luxury designed for relaxation and connection. 
              Featuring 271 guestrooms and 15 suites, our fully renovated property offers rooms beginning from 36m². 
              Enjoy breathtaking terrace views or iconic Sky Tower vistas, surrounded by bespoke New Zealand-inspired design.
            </p>
            <Button variant="outline" onClick={() => navigate('/rooms')}>Learn More</Button>
          </div>
        </div>
      </Section>

      {/* Overview Gallery */}
      <Section background="stone" className="py-20">
        <SectionHeader title="A Glimpse of Luxury" subtitle="Gallery" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {[
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", // Hotel exterior/resort
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80", // Fine dining food
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", // Hotel room
            "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80", // Sushi/Teppan
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", // Spa/Wellness
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80", // Cocktails
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", // Pool/Luxury
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"  // High-end dish
          ].map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`overflow-hidden relative group ${i === 0 || i === 3 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img 
                src={src} 
                alt={`JW Marriott Auckland Gallery Image ${i + 1}`} 
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${i === 0 || i === 3 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-square'}`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="outline" onClick={() => navigate('/gallery')}>View Full Gallery</Button>
        </div>
      </Section>

      {/* Accommodation Preview */}
      <Section background="white">
        <SectionHeader 
          title="Accommodation" 
          subtitle="Stay"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ImageCard 
            title="Guest Rooms & Executive Rooms"
            image="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop"
            linkTo="/rooms"
            actionText="Explore Guest Rooms"
          />
          <ImageCard 
            title="Suites & Presidential Suites"
            image="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop"
            linkTo="/rooms/suites"
            actionText="Discover Suites"
          />
        </div>
        <div className="text-center">
          <Button onClick={() => navigate('/rooms')}>Explore Accommodations</Button>
        </div>
      </Section>

      {/* Wellness Preview */}
      <Section background="stone">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500">Wellness</p>
            <h2 className="text-4xl md:text-5xl font-serif">Inhale, Exhale</h2>
            <p className="font-light leading-relaxed text-gray-600">
              Find your balance with our dedicated Wellness Concierge. Experience a calming 
              scent journey throughout the hotel, restorative turndown service, mindfulness practices, 
              and magnesium-infused water upon request to aid your relaxation.
            </p>
            <Button variant="outline" onClick={() => navigate('/experiences')}>Explore Wellness</Button>
          </div>
          <div className="lg:w-1/2">
            <div className="aspect-square w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop" 
                alt="Wellness at JW" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Meetings Preview */}
      <Section background="charcoal">
        <SectionHeader 
          title="In Good Company" 
          subtitle="Meetings & Events"
          description="Sophisticated Meetings & Events spaces designed to inspire."
          className="text-white"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-4xl font-serif">7</h3>
            <p className="text-sm tracking-widest uppercase opacity-80">Event Rooms</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-serif">614 <span className="text-xl">SQM</span></h3>
            <p className="text-sm tracking-widest uppercase opacity-80">Total Event Space</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-serif">300</h3>
            <p className="text-sm tracking-widest uppercase opacity-80">Max Capacity</p>
          </div>
        </div>
        <div className="mt-16 text-center">
          <Button variant="outline" onClick={() => navigate('/meetings-weddings')} className="border-white text-white hover:bg-white hover:text-charcoal">Learn More</Button>
        </div>
      </Section>

      {/* Location Preview */}
      <Section background="white">
        <SectionHeader title="Our Location" />
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center justify-center">
          <div className="text-center md:text-left space-y-4">
            <p className="font-serif text-2xl">{HOTEL_INFO.name}</p>
            <p className="font-light text-gray-600">{HOTEL_INFO.address.split(',')[0]}<br/>{HOTEL_INFO.address.split(',').slice(1).join(',')}</p>
            <p className="font-light text-gray-600">{HOTEL_INFO.phone}</p>
          </div>
          <div className="w-[1px] h-32 bg-gray-200 hidden md:block"></div>
          <div className="text-center md:text-left space-y-4">
            <p className="font-serif text-2xl">Airport</p>
            <p className="font-light text-gray-600">{HOTEL_INFO.airport}</p>
            <p className="font-light text-gray-600">Distance: {HOTEL_INFO.airportDistance}</p>
          </div>
        </div>
        <div className="mt-16 max-w-5xl mx-auto h-[400px] bg-black/5 border border-black/10 overflow-hidden relative">
          <iframe 
            src="https://maps.google.com/maps?q=JW%20Marriott%20Auckland&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="JW Marriott Auckland Map"
            className="grayscale-[30%] contrast-[1.1] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500 absolute inset-0"
          />
        </div>
        <div className="mt-12 text-center">
          <Button variant="outline" onClick={() => window.open('https://maps.google.com/?q=JW+Marriott+Auckland', '_blank')}>Get Directions</Button>
        </div>
      </Section>

    </div>
  );
};
