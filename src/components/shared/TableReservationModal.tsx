import React, { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, Clock, Users, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { RESTAURANTS } from '../../data';

export const TableReservationModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [restaurantId, setRestaurantId] = useState(RESTAURANTS[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('2');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleOpen = (e: any) => {
      if (e.detail?.restaurantId) {
        setRestaurantId(e.detail.restaurantId);
      }
      setIsOpen(true);
      setIsSubmitted(false);
    };
    window.addEventListener('open-table-modal', handleOpen);
    return () => window.removeEventListener('open-table-modal', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const selectedRestaurant = RESTAURANTS.find(r => r.id === restaurantId) || RESTAURANTS[0];
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#FCFBF8] w-full max-w-lg shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-black/10">
          <h2 className="font-serif text-2xl text-[#121212]">Reserve a Table</h2>
          <button onClick={() => setIsOpen(false)} className="text-black/50 hover:text-black transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 md:p-8 overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-8">
              <h3 className="font-serif text-3xl mb-4">Contacting Restaurant</h3>
              <p className="text-black/60 mb-8 leading-relaxed">
                Thank you for your interest in dining with us. To confirm availability and finalize your reservation, please contact {selectedRestaurant.name} directly.
              </p>
              <div className="bg-black/5 p-6 border border-black/10 inline-block text-left w-full max-w-sm">
                <p className="font-serif text-xl mb-2">{selectedRestaurant.name}</p>
                <div className="flex items-center text-black/70 mb-4">
                  <Phone className="w-4 h-4 mr-3 shrink-0" />
                  <a href={`tel:${selectedRestaurant.phone.replace(/[^0-9+]/g, '')}`} className="hover:underline">{selectedRestaurant.phone}</a>
                </div>
              </div>
              <Button onClick={() => setIsOpen(false)} className="mt-8 w-full tracking-[0.15em] h-14 bg-[#121212] text-[#FAF9F6]">
                CLOSE
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Restaurant</label>
                <select 
                  value={restaurantId}
                  onChange={(e) => setRestaurantId(e.target.value)}
                  className="w-full px-4 py-4 bg-transparent border border-black/20 text-[#121212] focus:outline-none focus:border-black/50 transition-colors font-sans appearance-none"
                >
                  {RESTAURANTS.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Date</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-5 h-5" />
                  <input 
                    type="date" 
                    required
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-transparent border border-black/20 text-[#121212] focus:outline-none focus:border-black/50 transition-colors font-sans"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-5 h-5" />
                    <input 
                      type="time"
                      required 
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-transparent border border-black/20 text-[#121212] focus:outline-none focus:border-black/50 transition-colors font-sans"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-5 h-5" />
                    <select 
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-transparent border border-black/20 text-[#121212] focus:outline-none focus:border-black/50 transition-colors font-sans appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full tracking-[0.15em] h-14 bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212] border border-[#121212] transition-colors mt-4">
                CHECK AVAILABILITY
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
