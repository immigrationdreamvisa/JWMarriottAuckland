import { handleCheckAvailability } from '../../utils/booking';
import React from 'react';
import { Link } from 'react-router-dom';
import { HOTEL_INFO } from '../../data';
import { InstagramIcon } from './SocialIcons';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF9F6] text-[#121212] pt-16 pb-8 border-t border-black/10">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          {/* Col 1: Hotel Nav */}
          <div>
            <h3 className="font-serif italic text-xl tracking-tight font-semibold mb-6">{HOTEL_INFO.name}</h3>
            <ul className="space-y-3 font-medium text-[11px] tracking-[0.2em] uppercase opacity-80">
              <li><Link to="/" className="hover:opacity-100 transition-opacity">Overview</Link></li>
              <li><Link to="/rooms" className="hover:opacity-100 transition-opacity">Accommodations</Link></li>
              <li><Link to="/rooms/suites" className="hover:opacity-100 transition-opacity">Suites</Link></li>
              <li><Link to="/dining" className="hover:opacity-100 transition-opacity">Dining</Link></li>
              <li><Link to="/experiences" className="hover:opacity-100 transition-opacity">Experiences</Link></li>

              <li><Link to="/meetings-weddings" className="hover:opacity-100 transition-opacity">Meetings & Weddings</Link></li>
              <li><Link to="/gallery" className="hover:opacity-100 transition-opacity">Gallery</Link></li>
            </ul>
          </div>

          {/* Col 2: Plan Your Stay */}
          <div>
            <h3 className="uppercase text-[10px] tracking-[0.3em] font-bold mb-6 text-black/50">Plan Your Stay</h3>
            <ul className="space-y-3 font-medium text-[11px] tracking-[0.2em] uppercase opacity-80">
              <li><button onClick={handleCheckAvailability} className="hover:opacity-100 transition-opacity">Check Availability</button></li>
              <li><Link to="/location" className="hover:opacity-100 transition-opacity">Location</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>

              <li><Link to="/location" className="hover:opacity-100 transition-opacity">Accessibility</Link></li>
              <li><Link to="/faq" className="hover:opacity-100 transition-opacity">FAQ</Link></li>
            </ul>
          </div>

          {/* Col 3: Careers */}
          <div>
            <h3 className="uppercase text-[10px] tracking-[0.3em] font-bold mb-6 text-black/50">Careers</h3>
            <ul className="space-y-3 font-medium text-[11px] tracking-[0.2em] uppercase opacity-80">
              <li><Link to="/careers" className="hover:opacity-100 transition-opacity">JW Marriott Careers</Link></li>
              <li><Link to="/careers/jobs" className="hover:opacity-100 transition-opacity">Search Openings</Link></li>
              <li><a href="/careers#life-at-jw" className="hover:opacity-100 transition-opacity">Life at JW</a></li>
            </ul>
          </div>

          {/* Col 4: Social */}
          <div>
            <h3 className="uppercase text-[10px] tracking-[0.3em] font-bold mb-6 text-black/50">Social</h3>
            <ul className="space-y-3 font-medium text-[11px] tracking-[0.2em] uppercase opacity-80">
              <li>
                <a href={HOTEL_INFO.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-100 transition-opacity group">
                  <InstagramIcon className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} /> Instagram
                </a>
              </li>
            </ul>
          </div>
          {/* Col 5: Contact */}
          <div>
            <h3 className="uppercase text-[10px] tracking-[0.3em] font-bold mb-6 text-black/50">Contact</h3>
            <div className="space-y-2 font-medium text-[11px] opacity-80">
              <p>{HOTEL_INFO.address.split(',').map((line, i) => <React.Fragment key={i}>{line.trim()}<br/></React.Fragment>)}</p>
              <p className="pt-2"><a href={`tel:${HOTEL_INFO.phone.replace(/[^0-9+]/g, '')}`} className="hover:underline">{HOTEL_INFO.phone}</a></p>
              <p className="pt-2"><a href={`mailto:${HOTEL_INFO.contacts.reservations}`} className="hover:underline break-all">{HOTEL_INFO.contacts.reservations}</a></p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-black/10 pt-8 flex flex-col md:flex-row items-center justify-between font-medium text-[9px] uppercase tracking-widest opacity-60">
          <p>&copy; {currentYear} Marriott International, Inc. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 mt-4 md:mt-0 uppercase tracking-widest">
            <Link to="/privacy" className="hover:opacity-100 transition-opacity">Privacy</Link>
            <Link to="/terms" className="hover:opacity-100 transition-opacity">Terms</Link>
            <Link to="/location" className="hover:opacity-100 transition-opacity">Accessibility</Link>
            <button className="hover:opacity-100 transition-opacity">Cookie Preferences</button>
            <Link to="/" className="hover:opacity-100 transition-opacity">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
