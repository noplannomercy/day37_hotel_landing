'use client';

import { useState } from 'react';
import Hero from '@/components/sections/Hero';
import RoomHighlights from '@/components/sections/RoomHighlights';
import Experiences from '@/components/sections/Experiences';
import Reviews from '@/components/sections/Reviews';
import BookingModal from '@/components/ui/BookingModal';

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <Hero onBookingClick={() => setIsBookingModalOpen(true)} />

      {/* Room Highlights Section */}
      <RoomHighlights />

      {/* Experiences Section */}
      <Experiences />

      {/* Reviews Section */}
      <Reviews />

      {/* CTA Section */}
      <section className="bg-linden-600 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
            Ready to Experience The Linden?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-linden-200">
            Book your stay today and discover why The Linden is Charleston&apos;s most cherished boutique retreat.
          </p>
          <button
            onClick={() => setIsBookingModalOpen(true)}
            className="mt-8 rounded-sm bg-sand-400 px-8 py-4 text-base font-medium text-white transition-all hover:bg-sand-500 hover:shadow-lg"
          >
            Reserve Your Stay
          </button>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </>
  );
}
