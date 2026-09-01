import React from 'react';
import { Hero } from '../components/shared/Hero';
import { Section } from '../components/shared/Section';

import { Star } from 'lucide-react';
import { Button } from '../components/ui/Button';

const REVIEWS = [
  {
    name: 'Sarah M.',
    location: 'Sydney, Australia',
    date: 'August 2023',
    rating: 5,
    title: 'An Exceptional Stay in Auckland',
    text: 'From the moment we arrived, the service was impeccable. The room was stunning with beautiful views of the city. We particularly enjoyed dining at Trivet. Highly recommended for a luxury stay.'
  },
  {
    name: 'David L.',
    location: 'London, UK',
    date: 'July 2023',
    rating: 5,
    title: 'Perfect Location and Beautiful Suites',
    text: 'Stayed in the Executive Suite for a business trip. The lounge access made a huge difference. The staff were attentive without being intrusive. Will definitely return.'
  },
  {
    name: 'Emma W.',
    location: 'New York, USA',
    date: 'June 2023',
    rating: 4,
    title: 'Great Experience',
    text: 'Very comfortable beds and excellent location for exploring Auckland. The pool area is lovely. Check-in was a bit busy, but they handled it well.'
  },
  {
    name: 'James C.',
    location: 'Wellington, NZ',
    date: 'May 2023',
    rating: 5,
    title: 'A true JW Marriott experience',
    text: 'The recent refurbishments are magnificent. The lobby bar (Forum) is a great place to unwind. Flawless service throughout our weekend stay.'
  }
];

import { useNavigate } from 'react-router-dom';
export const Reviews = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <Hero 
        title="Guest Reviews" 
        image="https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2000&auto=format&fit=crop"
        subtitle="Hear what our guests have to say about their stay."
        height="60vh"
      />

      <Section background="cream" className="py-20 lg:py-32">
        <div className="max-w-[1200px] mx-auto">
          
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-black/10 pb-12 mb-12">
            <div className="text-center md:text-left mb-8 md:mb-0">
              <p className="uppercase text-[10px] tracking-[0.3em] font-bold text-black/50 mb-4">Overall Rating</p>
              <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                <span className="text-5xl font-serif text-[#121212]">4.8</span>
                <div className="flex text-[#121212]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-black/60 font-medium">Based on 1,248 reviews</p>
            </div>
            
            <div>
              <Button onClick={() => window.open('https://www.marriott.com/en-us/hotels/aklms-jw-marriott-auckland/reviews/', '_blank')} className="tracking-[0.15em] h-[54px] px-10 border-[#121212] bg-[#121212] text-[#FAF9F6] hover:bg-transparent hover:text-[#121212]">
                WRITE A REVIEW
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="p-8 border border-black/10 bg-transparent">
                <div className="flex items-center gap-1 text-[#121212] mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <h3 className="text-2xl font-serif text-[#121212] mb-4">{review.title}</h3>
                <p className="text-black/70 font-medium leading-relaxed mb-8">{review.text}</p>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-black/50 pt-6 border-t border-black/10">
                  <span>{review.name} - {review.location}</span>
                  <span>{review.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
             <Button onClick={() => {}} variant="outline" className="border-[#121212] tracking-[0.15em] h-[48px] px-8">LOAD MORE REVIEWS</Button>
          </div>

        </div>
      </Section>
    </div>
  );
};
