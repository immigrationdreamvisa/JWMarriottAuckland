import React, { useState } from 'react';
import { Hero } from '../components/shared/Hero';
import { Section } from '../components/shared/Section';
import { ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const FAQs = [
  { question: 'What are the check-in and check-out times?', answer: 'Check-in is at 3:00 PM and check-out is at 11:00 AM.' },
  { question: 'Is parking available at the hotel?', answer: 'Yes, we offer valet parking for NZD $70 per day.' },
  { question: 'Is JW Marriott Auckland pet-friendly?', answer: 'Service animals are permitted, but pets are generally not allowed. Please contact us for specific accommodations.' },
  { question: 'Is Wi-Fi free for guests?', answer: 'Yes, complimentary high-speed Wi-Fi is available for all guests in their rooms and public areas.' },
  { question: 'How far is the hotel from Auckland Airport?', answer: 'We are located 25.5 km North of Auckland Airport. Estimated travel time is 35-45 minutes depending on traffic.' },
  { question: 'Do you offer airport transportation?', answer: 'Yes, transportation can be arranged through our concierge. The estimated one-way fare is NZD $145.' },
  { question: 'Is the hotel accessible?', answer: 'Yes, the hotel is fully accessible, offering wheelchair-friendly rooms, elevators, and public spaces.' },
  { question: 'What dining options are available?', answer: 'We offer fine dining at Trivet, casual drinks at Forum Bar, and a unique experience at Kureta. In-room dining is also available 24/7.' },
  { question: 'Does the hotel have a pool and fitness center?', answer: 'Yes, we have an indoor heated pool and a state-of-the-art fitness center available for guest use.' },
  { question: 'Who has access to the Executive Lounge?', answer: 'Guests staying in our Suites or designated Executive Rooms have exclusive access to the Executive Lounge.' },
  { question: 'Can I host an event or wedding at the hotel?', answer: 'Absolutely. We offer versatile meeting rooms and a grand ballroom. Please visit our Meetings & Weddings page or contact our events team.' },
  { question: 'Where can I find career opportunities?', answer: 'You can explore current openings and apply directly through our Careers page.' }
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <Hero 
        title="Frequently Asked Questions" 
        image="https://images.unsplash.com/photo-1542314831-c6a420325142?q=80&w=2070&auto=format&fit=crop"
        subtitle="Everything you need to know about your stay."
        height="60vh"
      />

      <Section background="cream" className="py-20 lg:py-32">
        <div className="max-w-[800px] mx-auto">
          <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-12 text-center">Guest Information</p>
          
          <div className="space-y-4">
            {FAQs.map((faq, idx) => (
              <div key={idx} className="border border-black/10 bg-transparent">
                <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none hover:bg-black/[0.02] transition-colors"
                >
                  <h3 className="font-serif text-xl text-[#121212] pr-8">{faq.question}</h3>
                  <ChevronDown className={cn("w-5 h-5 text-black/40 transition-transform duration-300", openIndex === idx && "transform rotate-180")} />
                </button>
                <div 
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openIndex === idx ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <div className="px-6 pb-6 pt-2 text-black/70 font-medium leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Section>
    </div>
  );
};
