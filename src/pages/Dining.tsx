import React from 'react';
import { Hero } from '../components/shared/Hero';

import { handleCheckAvailability } from '../utils/booking';
import { Section, SectionHeader } from '../components/shared/Section';
import { RESTAURANTS } from '../data';
import { Button } from '../components/ui/Button';

import { useNavigate } from 'react-router-dom';
export const Dining = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Hero
        image={[
          "https://images.unsplash.com/photo-1414235077428-338988a2e8c0?w=1920&q=85&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=85&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1920&q=85&auto=format&fit=crop"
        ]}
        title="Dining at JW Marriott Auckland"
        subtitle="A culinary journey inspired by Aotearoa's heritage."
        height="large"
      />

      <Section background="cream">
        <SectionHeader
          title="Culinary Excellence"
          description="Experience our diverse dining destinations, where traditional techniques meet the finest local New Zealand produce. From global inspirations to authentic Japanese Teppan, our restaurants offer extraordinary moments."
        />

        <div className="space-y-24">
          {RESTAURANTS.map((restaurant, index) => (
            <div key={restaurant.id} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
              <div className="w-full md:w-1/2">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                    onError={(e) => {
                      const fallbacks: Record<string, string> = {
                        trivet: 'https://images.unsplash.com/photo-1414235077428-338988a2e8c0?w=1200&q=85&auto=format&fit=crop',
                        'forum-bar': 'https://images.unsplash.com/photo-1574096079513-d8259312b78a?w=1200&q=85&auto=format&fit=crop',
                        kureta: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&q=85&auto=format&fit=crop',
                      };
                      e.currentTarget.src = fallbacks[restaurant.id] ?? 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=85&auto=format&fit=crop';
                    }}
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-500">{restaurant.category}</p>
                <h2 className="text-4xl md:text-5xl font-serif">{restaurant.name}</h2>
                <p className="text-lg font-light leading-relaxed text-gray-600">{restaurant.description}</p>

                <div className="grid grid-cols-2 gap-x-4 gap-y-6 pt-6 border-t border-gray-200">
                  {restaurant.chef && (
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Chef</h4>
                      <p className="text-sm">{restaurant.chef}</p>
                    </div>
                  )}
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Cuisine</h4>
                    <p className="text-sm">{restaurant.cuisine}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Dress Code</h4>
                    <p className="text-sm">{restaurant.dressCode}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Contact</h4>
                    <p className="text-sm">{restaurant.phone}</p>
                  </div>
                </div>

                <div className="pt-6">
                  <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Hours</h4>
                  {restaurant.hours.map((h, i) => (
                    <div key={i} className="mb-2 text-sm">
                      <span className="font-medium mr-2">{h.days}:</span>
                      <span className="font-light text-gray-600">{h.times.join(' | ')}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-8 flex gap-4">
                  <Button onClick={() => window.dispatchEvent(new CustomEvent("open-table-modal", { detail: { restaurantId: restaurant.id } }))}>Book a Table</Button>
                  <Button variant="outline" onClick={() => window.open('/menu.pdf', '_blank')}>Menu</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};
