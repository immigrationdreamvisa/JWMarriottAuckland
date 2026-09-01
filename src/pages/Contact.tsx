import React from 'react';
import { Hero } from '../components/shared/Hero';
import { Section } from '../components/shared/Section';
import { HOTEL_INFO } from '../data';
import { Button } from '../components/ui/Button';
import { Phone, Mail, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <Hero
        image={[
          "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1974&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2074&auto=format&fit=crop"
        ]}
        title="Contact Us"
        subtitle="We're here to assist you with any enquiry."
        height="60vh"
      />

      <Section background="cream" className="py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div className="space-y-16">
            <div>
              <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6">Hotel Information</p>
              <h2 className="text-3xl font-serif text-[#121212] mb-6">JW Marriott Auckland</h2>
              
              <div className="space-y-6 text-black/70 font-medium">
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-black/40 mr-4 mt-1" />
                  <div>
                    <p>{HOTEL_INFO.address.split(',')[0]}</p>
                    <p>{HOTEL_INFO.address.split(',').slice(1).join(',')}</p>
                    <a href="https://maps.google.com/?q=JW+Marriott+Auckland" target="_blank" rel="noopener noreferrer" className="text-[11px] uppercase tracking-widest text-[#121212] font-bold mt-2 inline-block hover:underline">Get Directions</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-black/40 mr-4 mt-1" />
                  <div>
                    <p>Main Hotel</p>
                    <a href={`tel:${HOTEL_INFO.phone.replace(/[^0-9+]/g, '')}`} className="hover:underline text-[#121212]">{HOTEL_INFO.phone}</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-6 border-b border-black/10 pb-4">Direct Contacts</p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-black/40 mr-4 mt-1" />
                  <div>
                    <p className="font-bold text-[13px] tracking-wider uppercase mb-1">Reservations</p>
                    <a href={`mailto:${HOTEL_INFO.contacts.reservations}`} className="text-black/70 font-medium hover:underline break-all">{HOTEL_INFO.contacts.reservations}</a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-black/40 mr-4 mt-1" />
                  <div>
                    <p className="font-bold text-[13px] tracking-wider uppercase mb-1">Sales & Events</p>
                    <a href={`mailto:${HOTEL_INFO.contacts.sales}`} className="text-black/70 font-medium hover:underline break-all">{HOTEL_INFO.contacts.sales}</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-black/40 mr-4 mt-1" />
                  <div className="space-y-2">
                    <p className="font-bold text-[13px] tracking-wider uppercase mb-1">Dining</p>
                    <p className="text-black/70 font-medium">Trivet: <a href={`tel:${HOTEL_INFO.contacts.trivet.replace(/[^0-9+]/g, '')}`} className="hover:underline">{HOTEL_INFO.contacts.trivet}</a></p>
                    <p className="text-black/70 font-medium">Kureta: <a href={`tel:${HOTEL_INFO.contacts.kureta.replace(/[^0-9+]/g, '')}`} className="hover:underline">{HOTEL_INFO.contacts.kureta}</a></p>
                    <p className="text-black/70 font-medium">Forum: <a href={`tel:${HOTEL_INFO.contacts.forum.replace(/[^0-9+]/g, '')}`} className="hover:underline">{HOTEL_INFO.contacts.forum}</a></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-transparent p-8 md:p-12 border border-black/10">
            <h3 className="text-3xl font-serif mb-12 text-[#121212]">Send an Enquiry</h3>
            <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert("Enquiry Sent Successfully"); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">First Name</label>
                  <input type="text" required className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Last Name</label>
                  <input type="text" required className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Email</label>
                  <input type="email" required className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Phone</label>
                  <input type="tel" className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Subject</label>
                <select className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors appearance-none">
                  <option value="general">General Enquiry</option>
                  <option value="reservations">Reservations</option>
                  <option value="dining">Dining</option>
                  <option value="events">Meetings & Events</option>
                  <option value="careers">Careers</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-3">Message</label>
                <textarea required rows={5} className="w-full p-4 border bg-transparent text-[#121212] border-black/10 focus:outline-none focus:border-[#121212] font-serif italic text-lg transition-colors"></textarea>
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full h-[54px] tracking-[0.15em] border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212]">
                  SEND MESSAGE
                </Button>
              </div>
            </form>
          </div>

        </div>
      </Section>
    </div>
  );
};
