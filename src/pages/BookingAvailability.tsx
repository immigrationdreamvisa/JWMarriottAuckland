import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ROOMS, SUITES, RESTAURANTS } from '../data';
import { Button } from '../components/ui/Button';
import { Check, ChevronLeft, Calendar as CalendarIcon, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_PRICES: Record<string, number> = {
  'guest-room': 350,
  'executive-room': 450,
  'premier-room': 550,
  'junior-suite': 750,
  'executive-suite': 950,
  'presidential-suite': 2500,
};

const ADD_ONS = [
  { id: 'breakfast', name: 'Breakfast Buffet', description: 'Enjoy our signature full breakfast buffet at TRIVET.', price: 45, image: 'https://images.unsplash.com/photo-1495214787375-cece048cf827?q=80&w=800&auto=format&fit=crop' },
  { id: 'dinner', name: '3-Course Dinner', description: 'A curated 3-course dinner experience featuring local Aotearoa produce.', price: 120, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop' },
  { id: 'champagne', name: 'Welcome Champagne', description: 'A chilled bottle of premium champagne awaiting in your room upon arrival.', price: 150, image: 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=800&auto=format&fit=crop' },
];

type Step = 'rooms' | 'dining' | 'review';

export const BookingAvailability = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const roomsCount = parseInt(searchParams.get('rooms') || '1');
  const adults = parseInt(searchParams.get('adults') || '2');
  const children = parseInt(searchParams.get('children') || '0');

  const [step, setStep] = useState<Step>('rooms');
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, number>>({});
  const [specialRequests, setSpecialRequests] = useState('');
  
  // Calculate total nights
  let totalNights = 1;
  if (checkIn && checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    totalNights = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
  }

  const allRooms = [...ROOMS, ...SUITES];

  const handleEditSearch = () => {
    // Open the booking modal to edit search
    window.dispatchEvent(new Event('open-booking-modal'));
  };

  const handleAddOnToggle = (id: string) => {
    setSelectedAddOns(prev => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = 1; // Default quantity 1, could be expanded to support quantity selection
      }
      return next;
    });
  };

  // Format date helper
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  };

  const getSelectedRoomDetails = () => allRooms.find(r => r.id === selectedRoom);

  const calculateTotal = () => {
    let total = 0;
    if (selectedRoom) {
      total += (MOCK_PRICES[selectedRoom] || 400) * totalNights * roomsCount;
    }
    Object.keys(selectedAddOns).forEach(id => {
      const addon = ADD_ONS.find(a => a.id === id);
      if (addon) {
        total += addon.price * selectedAddOns[id] * adults; // Assuming price per adult for dining
      }
    });
    return total;
  };

  useEffect(() => {
    // Scroll to top on step change
    window.scrollTo(0, 0);
  }, [step]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-24">
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[300px] w-full">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1574096079513-d8259312b78a?q=80&w=2070&auto=format&fit=crop"
          alt="JW Marriott Auckland Lobby"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Check Availability</h1>
          <p className="text-white/90 font-medium tracking-wide">Find the perfect room for your stay at JW Marriott Auckland.</p>
        </div>
      </div>

      {/* Search Summary Bar */}
      <div className="bg-white border-b border-black/10 sticky top-[80px] z-40 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-black/50" />
              <span className="font-bold text-[#121212]">{formatDate(checkIn)} &mdash; {formatDate(checkOut)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-black/50" />
              <span className="font-bold text-[#121212]">{roomsCount} {roomsCount === 1 ? 'Room' : 'Rooms'}, {adults + children} {adults + children === 1 ? 'Guest' : 'Guests'}</span>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={handleEditSearch} className="shrink-0 tracking-[0.15em] text-[10px]">
            EDIT SEARCH
          </Button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-12 flex flex-col lg:flex-row gap-12">
        {/* Main Content Area */}
        <div className="flex-1 lg:max-w-[65%]">
          
          {/* STEP 1: ROOMS */}
          {step === 'rooms' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif text-[#121212] mb-2">Available Rooms</h2>
                <p className="text-black/60 font-medium text-sm">Select a room to begin crafting your stay.</p>
              </div>

              <div className="space-y-6">
                {allRooms.map((room) => {
                  const isSelected = selectedRoom === room.id;
                  const price = MOCK_PRICES[room.id] || 400;

                  return (
                    <div key={room.id} className={`flex flex-col md:flex-row bg-white border transition-colors ${isSelected ? 'border-black' : 'border-black/10 hover:border-black/30'}`}>
                      <div className="md:w-2/5 aspect-[4/3] md:aspect-auto relative shrink-0">
                        <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex flex-col sm:flex-row justify-between items-start mb-2 gap-2">
                          <h3 className="text-2xl font-serif text-[#121212]">{room.name}</h3>
                          <div className="text-left sm:text-right">
                            <span className="block text-xl font-medium text-[#121212]">${price}</span>
                            <span className="text-[10px] uppercase tracking-widest text-black/50">/ NIGHT</span>
                          </div>
                        </div>
                        <p className="text-sm text-black/70 mb-4 line-clamp-2">{room.description}</p>
                        
                        <div className="grid grid-cols-2 gap-y-2 text-xs text-black/60 font-medium mb-6">
                          <div>• {room.bed}</div>
                          <div>• Up to {room.occupancy} Guests</div>
                          <div>• {room.size}</div>
                          <div>• {room.view}</div>
                        </div>

                        <div className="mt-auto pt-4 border-t border-black/5 flex justify-between items-center">
                          <div className="flex gap-2 items-center text-xs text-black/60">
                            {room.amenities.slice(0, 2).map((amenity, idx) => (
                              <span key={idx} className="bg-black/5 px-2 py-1 rounded">{amenity}</span>
                            ))}
                            {room.amenities.length > 2 && <span>+{room.amenities.length - 2} more</span>}
                          </div>
                          
                          <Button 
                            onClick={() => setSelectedRoom(room.id)}
                            className={`tracking-widest text-[10px] ${isSelected ? 'bg-black text-white' : 'bg-transparent text-black border border-black hover:bg-black hover:text-white'}`}
                          >
                            {isSelected ? (
                              <span className="flex items-center gap-2"><Check className="w-4 h-4" /> SELECTED</span>
                            ) : (
                              'SELECT ROOM →'
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2: DINING & ADD-ONS */}
          {step === 'dining' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <button onClick={() => setStep('rooms')} className="flex items-center gap-2 text-sm font-medium text-black/60 hover:text-black mb-4">
                <ChevronLeft className="w-4 h-4" /> Back to Rooms
              </button>
              
              <div>
                <h2 className="text-3xl font-serif text-[#121212] mb-2">Enhance Your Stay</h2>
                <p className="text-black/60 font-medium text-sm">Add dining experiences and special amenities to your reservation.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ADD_ONS.map((addon) => {
                  const isSelected = !!selectedAddOns[addon.id];
                  return (
                    <div key={addon.id} className={`bg-white border transition-colors flex flex-col ${isSelected ? 'border-black' : 'border-black/10'}`}>
                      <div className="aspect-[16/9] relative">
                        <img src={addon.image} alt={addon.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex flex-col sm:flex-row justify-between items-start mb-2 gap-2">
                          <h4 className="text-lg font-serif font-semibold">{addon.name}</h4>
                          <span className="font-medium">${addon.price}</span>
                        </div>
                        <p className="text-sm text-black/60 mb-6">{addon.description}</p>
                        
                        <Button 
                          onClick={() => handleAddOnToggle(addon.id)}
                          className={`mt-auto w-full tracking-widest text-[10px] ${isSelected ? 'bg-black/5 text-black border border-black' : 'bg-transparent text-black border border-black/20 hover:border-black'}`}
                        >
                          {isSelected ? (
                            <span className="flex items-center justify-center gap-2"><Check className="w-4 h-4" /> ADDED</span>
                          ) : (
                            'ADD +'
                          )}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-12 pt-8 border-t border-black/10">
                <h3 className="text-xl font-serif font-semibold mb-4">Special Requests</h3>
                <p className="text-sm text-black/60 mb-4">Please note that while we do our best to accommodate special requests, they cannot be guaranteed.</p>
                <textarea 
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Dietary requirements, celebration, room preferences, or other requests."
                  className="w-full h-32 p-4 bg-white border border-black/20 focus:border-black outline-none font-sans text-sm resize-none"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 3: REVIEW */}
          {step === 'review' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <button onClick={() => setStep('dining')} className="flex items-center gap-2 text-sm font-medium text-black/60 hover:text-black mb-4">
                <ChevronLeft className="w-4 h-4" /> Back to Enhancements
              </button>
              
              <div>
                <h2 className="text-3xl font-serif text-[#121212] mb-2">Review Your Stay</h2>
                <p className="text-black/60 font-medium text-sm">Please review your selections before confirming your reservation.</p>
              </div>

              <div className="bg-white border border-black/10 p-8 space-y-8">
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-4">Dates & Guests</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm font-medium">
                    <div>
                      <span className="block text-black/50 text-xs mb-1">Check-in</span>
                      {formatDate(checkIn)}
                    </div>
                    <div>
                      <span className="block text-black/50 text-xs mb-1">Check-out</span>
                      {formatDate(checkOut)}
                    </div>
                    <div>
                      <span className="block text-black/50 text-xs mb-1">Rooms</span>
                      {roomsCount}
                    </div>
                    <div>
                      <span className="block text-black/50 text-xs mb-1">Guests</span>
                      {adults} Adults{children > 0 ? `, ${children} Children` : ''}
                    </div>
                  </div>
                </div>

                <div className="h-px bg-black/10 w-full" />

                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-4">Accommodation</h3>
                  {getSelectedRoomDetails() && (
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 shrink-0 bg-black/5">
                        <img src={getSelectedRoomDetails()?.image} alt={getSelectedRoomDetails()?.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-serif text-lg">{getSelectedRoomDetails()?.name}</p>
                        <p className="text-sm text-black/60">{roomsCount} Room(s) x {totalNights} Night(s)</p>
                      </div>
                    </div>
                  )}
                </div>

                {Object.keys(selectedAddOns).length > 0 && (
                  <>
                    <div className="h-px bg-black/10 w-full" />
                    <div>
                      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-4">Enhancements</h3>
                      <ul className="space-y-2">
                        {Object.keys(selectedAddOns).map(id => {
                          const addon = ADD_ONS.find(a => a.id === id);
                          return addon ? (
                            <li key={id} className="text-sm font-medium flex justify-between">
                              <span>{addon.name}</span>
                              <span className="text-black/60">${addon.price} x {adults}</span>
                            </li>
                          ) : null;
                        })}
                      </ul>
                    </div>
                  </>
                )}

                {specialRequests && (
                  <>
                    <div className="h-px bg-black/10 w-full" />
                    <div>
                      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 mb-4">Special Requests</h3>
                      <p className="text-sm font-medium italic">"{specialRequests}"</p>
                    </div>
                  </>
                )}

              </div>
              
              <div className="flex justify-end pt-4">
                <Button 
                  size="lg" 
                  onClick={() => alert('Booking successfully confirmed! (Mock Implementation)')} 
                  className="w-full md:w-auto tracking-[0.15em] min-w-[240px]"
                >
                  CONFIRM RESERVATION
                </Button>
              </div>
            </motion.div>
          )}

        </div>

        {/* Sticky Booking Summary Sidebar */}
        <div className="lg:w-[35%] w-full relative">
          <div className="sticky top-[160px] bg-white border border-black/10 p-6 md:p-8">
            <h3 className="font-serif text-xl mb-6">Your Selection</h3>
            
            <div className="space-y-4 text-sm font-medium">
              
              {/* Room Price breakdown */}
              {selectedRoom ? (
                <div className="flex justify-between items-start">
                  <div>
                    <span className="block">{getSelectedRoomDetails()?.name}</span>
                    <span className="text-black/50 text-xs">{totalNights} Night(s)</span>
                  </div>
                  <span>${(MOCK_PRICES[selectedRoom] || 400) * totalNights * roomsCount}</span>
                </div>
              ) : (
                <p className="text-black/50 italic text-sm">Please select a room</p>
              )}

              {/* Dining breakdown */}
              {Object.keys(selectedAddOns).length > 0 && (
                <div className="pt-4 border-t border-black/10 space-y-2">
                  {Object.keys(selectedAddOns).map(id => {
                    const addon = ADD_ONS.find(a => a.id === id);
                    if (!addon) return null;
                    return (
                      <div key={id} className="flex justify-between items-start text-xs">
                        <span className="text-black/70">{addon.name}</span>
                        <span>${addon.price * adults}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Total */}
              <div className="pt-6 mt-6 border-t border-black/10 flex justify-between items-center text-lg font-bold">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
              <p className="text-[10px] text-right text-black/50 uppercase tracking-widest mt-1">Includes Taxes & Fees</p>

            </div>

            <div className="mt-8">
              {step === 'rooms' && (
                <Button 
                  className="w-full tracking-[0.15em]" 
                  disabled={!selectedRoom}
                  onClick={() => setStep('dining')}
                >
                  {selectedRoom ? 'CONTINUE TO DINING' : 'SELECT A ROOM TO CONTINUE'}
                </Button>
              )}
              {step === 'dining' && (
                <Button 
                  className="w-full tracking-[0.15em]" 
                  onClick={() => setStep('review')}
                >
                  CONTINUE TO REVIEW
                </Button>
              )}
              {step === 'review' && (
                <p className="text-xs text-black/50 text-center">Click Confirm Reservation on the left to finalize your booking.</p>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
