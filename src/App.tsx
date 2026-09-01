/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ScrollToTop } from './components/utils/ScrollToTop';
import { Home } from './pages/Home';
import { Careers } from './pages/Careers';
import { JobsSearch } from './pages/Careers/JobsSearch';
import { JobDetail } from './pages/Careers/JobDetail';
import { JobApplication } from './pages/Careers/JobApplication';
import { OfferLetter } from './pages/Careers/OfferLetter';
import { Rooms } from './pages/Rooms';
import { Suites } from './pages/Suites';
import { Dining } from './pages/Dining';
import { Gallery } from './pages/Gallery';
import { Experiences } from './pages/Experiences';
import { MeetingsWeddings } from './pages/MeetingsWeddings';
import { Contact } from './pages/Contact';
import { Location } from './pages/Location';
import { FAQ } from './pages/FAQ';


import { Reviews } from './pages/Reviews';
import { BookingAvailability } from './pages/BookingAvailability';

// Placeholder components for other routes to ensure they exist
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-[60vh] flex items-center justify-center pt-32">
    <div className="text-center">
      <h1 className="text-4xl font-serif mb-4">{title}</h1>
      <p className="text-gray-500 font-light">This page is under construction.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          
          <Route path="rooms" element={<Rooms />} />
          <Route path="rooms/suites" element={<Suites />} />
          
          <Route path="dining" element={<Dining />} />
          
          <Route path="experiences" element={<Experiences />} />


          
          <Route path="meetings-weddings" element={<MeetingsWeddings />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="booking/availability" element={<BookingAvailability />} />
          
          <Route path="location" element={<Location />} />
          <Route path="contact" element={<Contact />} />
          
          <Route path="faq" element={<FAQ />} />
          <Route path="privacy" element={<Placeholder title="Privacy Policy" />} />
          <Route path="terms" element={<Placeholder title="Terms of Use" />} />

          {/* Careers Routes */}
          <Route path="careers">
            <Route index element={<Careers />} />
            <Route path="jobs" element={<JobsSearch />} />
            <Route path="job/:referenceId" element={<JobDetail />} />
            <Route path="apply/:referenceId" element={<JobApplication />} />
            <Route path="offer-letter" element={<OfferLetter />} />
            <Route path="offer-letter/:referenceNo" element={<OfferLetter />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
