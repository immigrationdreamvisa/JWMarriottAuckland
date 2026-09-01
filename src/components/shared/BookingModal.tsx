import React, { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, Users, ChevronDown, Minus, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const BookingModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  
  const [showGuests, setShowGuests] = useState(false);
  const [error, setError] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-booking-modal', handleOpen);
    return () => window.removeEventListener('open-booking-modal', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleCheck = () => {
    setError('');
    
    if (!checkIn) {
      setError('Please select your check-in date.');
      return;
    }
    if (!checkOut) {
      setError('Please select your check-out date.');
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Please select a valid date range.');
      return;
    }

    setIsChecking(true);
    
    setTimeout(() => {
      setIsChecking(false);
      setIsOpen(false);
      navigate(`/booking/availability?checkIn=${checkIn}&checkOut=${checkOut}&rooms=${rooms}&adults=${adults}&children=${children}`) ;
    }, 500);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#FCFBF8] w-full max-w-lg shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-black/10 shrink-0">
          <h2 className="font-serif text-2xl text-[#121212]">Check Availability</h2>
          <button onClick={() => setIsOpen(false)} className="text-black/50 hover:text-black transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 md:p-8 overflow-y-auto">
          <div className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Check-In</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-4 h-4" />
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
                    className="w-full pl-10 pr-2 py-3 bg-transparent border border-black/20 text-[#121212] focus:outline-none focus:border-black/50 transition-colors font-sans text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Check-Out</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-4 h-4" />
                  <input 
                    type="date" 
                    min={checkIn ? new Date(new Date(checkIn).getTime() + 86400000).toISOString().split('T')[0] : today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full pl-10 pr-2 py-3 bg-transparent border border-black/20 text-[#121212] focus:outline-none focus:border-black/50 transition-colors font-sans text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="relative">
              <label className="block text-[11px] uppercase tracking-[0.2em] font-bold text-black/50 mb-2">Rooms & Guests</label>
              <div 
                className="w-full pl-10 pr-4 py-3 bg-transparent border border-black/20 text-[#121212] flex items-center justify-between cursor-pointer hover:border-black/50 transition-colors"
                onClick={() => setShowGuests(!showGuests)}
              >
                <div className="flex items-center">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40 w-4 h-4" />
                  <span className="text-sm">
                    {rooms} {rooms === 1 ? 'Room' : 'Rooms'}, {adults} {adults === 1 ? 'Adult' : 'Adults'}, {children} {children === 1 ? 'Child' : 'Children'}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-black/40 transition-transform ${showGuests ? 'rotate-180' : ''}`} />
              </div>

              <AnimatePresence>
                {showGuests && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white shadow-xl border border-gray-100 p-6 z-10"
                  >
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-[#121212]">Rooms</p>
                        <div className="flex items-center gap-4">
                          <button onClick={() => setRooms(Math.max(1, rooms - 1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"><Minus className="w-4 h-4" /></button>
                          <span className="w-4 text-center font-medium text-sm">{rooms}</span>
                          <button onClick={() => setRooms(rooms + 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"><Plus className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-[#121212]">Adults</p>
                          <p className="text-[10px] text-gray-500">Guests aged 18+</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <button onClick={() => setAdults(Math.max(1, adults - 1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"><Minus className="w-4 h-4" /></button>
                          <span className="w-4 text-center font-medium text-sm">{adults}</span>
                          <button onClick={() => setAdults(adults + 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"><Plus className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-[#121212]">Children</p>
                          <p className="text-[10px] text-gray-500">Guests under 18</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <button onClick={() => setChildren(Math.max(0, children - 1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"><Minus className="w-4 h-4" /></button>
                          <span className="w-4 text-center font-medium text-sm">{children}</span>
                          <button onClick={() => setChildren(children + 1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"><Plus className="w-4 h-4" /></button>
                        </div>
                      </div>
                      <Button onClick={() => setShowGuests(false)} className="w-full h-12 bg-[#121212] text-[#FAF9F6] tracking-[0.15em] text-xs hover:bg-black/80">
                        DONE
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 border border-red-100">
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}
            
            <Button onClick={handleCheck} disabled={isChecking} className="w-full tracking-[0.15em] h-14 bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212] border border-[#121212] transition-colors">
              {isChecking ? 'CHECKING AVAILABILITY...' : 'CHECK AVAILABILITY'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
