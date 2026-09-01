import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Calendar, Users, ChevronDown, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const BookingBar = () => {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  
  const [showGuests, setShowGuests] = useState(false);
  const guestRef = useRef<HTMLDivElement>(null);
  
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (guestRef.current && !guestRef.current.contains(event.target as Node)) {
        setShowGuests(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCheckAvailability = () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates.");
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Please select a valid date range.");
      return;
    }

    setIsChecking(true);
    
    setTimeout(() => {
      setIsChecking(false);
      navigate(`/booking/availability?checkIn=${checkIn}&checkOut=${checkOut}&rooms=${rooms}&adults=${adults}&children=${children}`);
    }, 500);
  };

  const today = new Date().toISOString().split('T')[0];
  
  return (
    <div className="bg-white border-y border-gray-200 py-4 px-4 w-full relative z-[60] shadow-sm">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-4">
        
        {/* Check-In */}
        <div className="flex-1 w-full relative">
          <div className="flex items-center border-b border-gray-300 pb-2 hover:border-charcoal transition-colors">
            <Calendar className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-1">Check-In</p>
              <input 
                type="date"
                min={today}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  if (checkOut && new Date(e.target.value) >= new Date(checkOut)) {
                    setCheckOut('');
                  }
                }}
                className="w-full bg-transparent text-sm font-medium focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Check-Out */}
        <div className="flex-1 w-full relative">
          <div className="flex items-center border-b border-gray-300 pb-2 hover:border-charcoal transition-colors">
            <Calendar className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-1">Check-Out</p>
              <input 
                type="date"
                min={checkIn ? new Date(new Date(checkIn).getTime() + 86400000).toISOString().split('T')[0] : today}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-transparent text-sm font-medium focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Rooms & Guests */}
        <div className="flex-1 w-full relative" ref={guestRef}>
          <div 
            className="flex items-center border-b border-gray-300 pb-2 hover:border-charcoal transition-colors cursor-pointer"
            onClick={() => setShowGuests(!showGuests)}
          >
            <Users className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
            <div className="flex-1">
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-1">Rooms & Guests</p>
              <p className="text-sm font-medium">
                {rooms} {rooms === 1 ? 'Room' : 'Rooms'}, {adults} {adults === 1 ? 'Adult' : 'Adults'}, {children} {children === 1 ? 'Child' : 'Children'}
              </p>
            </div>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showGuests ? 'rotate-180' : ''}`} />
          </div>

          <AnimatePresence>
            {showGuests && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 md:w-80 md:left-auto md:right-0 mt-4 bg-white shadow-2xl border border-gray-100 p-6 z-50"
              >
                <div className="space-y-6">
                  {/* Rooms */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#121212]">Rooms</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setRooms(Math.max(1, rooms - 1))}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-4 text-center font-medium text-sm">{rooms}</span>
                      <button 
                        onClick={() => setRooms(rooms + 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#121212]">Adults</p>
                      <p className="text-[10px] text-gray-500">Guests aged 18+</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-4 text-center font-medium text-sm">{adults}</span>
                      <button 
                        onClick={() => setAdults(adults + 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#121212]">Children</p>
                      <p className="text-[10px] text-gray-500">Guests under 18</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-4 text-center font-medium text-sm">{children}</span>
                      <button 
                        onClick={() => setChildren(children + 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <Button 
                    onClick={() => setShowGuests(false)} 
                    className="w-full h-12 bg-[#121212] text-[#FAF9F6] tracking-[0.15em] text-xs hover:bg-black/80"
                  >
                    DONE
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-full md:w-auto mt-4 md:mt-0">
          <Button size="lg" onClick={handleCheckAvailability} disabled={isChecking} className="w-full md:w-auto tracking-widest min-w-[200px]">
            {isChecking ? 'CHECKING AVAILABILITY...' : 'CHECK AVAILABILITY'}
          </Button>
        </div>
      </div>
    </div>
  );
};
