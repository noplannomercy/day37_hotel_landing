'use client';

import { useState, useMemo } from 'react';
import RoomCard from '@/components/ui/RoomCard';
import CategoryFilter from '@/components/ui/CategoryFilter';
import type { Room, RoomCategory } from '@/lib/rooms';

// Static room data (mirrors CSV)
const allRooms: Room[] = [
  {
    category: 'Suite',
    room_name: 'The Charleston Suite',
    description: 'Panoramic harbor view with private balcony and clawfoot tub',
    price_per_night: 450,
    capacity: 2,
    size_sqft: 850,
    badge: 'Signature',
    image: 'charleston-suite.jpg',
  },
  {
    category: 'Suite',
    room_name: 'The Garden Suite',
    description: 'Ground floor suite with private garden terrace',
    price_per_night: 380,
    capacity: 2,
    size_sqft: 720,
    badge: '',
    image: 'garden-suite.jpg',
  },
  {
    category: 'Deluxe',
    room_name: 'The Magnolia Room',
    description: 'King bed with restored fireplace and bay window',
    price_per_night: 280,
    capacity: 2,
    size_sqft: 550,
    badge: 'Most Popular',
    image: 'magnolia-room.jpg',
  },
  {
    category: 'Deluxe',
    room_name: 'The Azalea Room',
    description: 'Queen bed with courtyard view and reading nook',
    price_per_night: 240,
    capacity: 2,
    size_sqft: 480,
    badge: '',
    image: 'azalea-room.jpg',
  },
  {
    category: 'Deluxe',
    room_name: 'The Palmetto Room',
    description: 'King bed with rooftop access and city view',
    price_per_night: 300,
    capacity: 2,
    size_sqft: 520,
    badge: 'New',
    image: 'palmetto-room.jpg',
  },
  {
    category: 'Standard',
    room_name: 'The Jasmine Room',
    description: 'Cozy queen room with garden view',
    price_per_night: 180,
    capacity: 2,
    size_sqft: 380,
    badge: '',
    image: 'jasmine-room.jpg',
  },
  {
    category: 'Standard',
    room_name: 'The Ivy Room',
    description: 'Twin beds with courtyard view',
    price_per_night: 160,
    capacity: 2,
    size_sqft: 350,
    badge: '',
    image: 'ivy-room.jpg',
  },
  {
    category: 'Standard',
    room_name: 'The Wisteria Room',
    description: 'Queen bed with street view and writing desk',
    price_per_night: 190,
    capacity: 2,
    size_sqft: 400,
    badge: '',
    image: 'wisteria-room.jpg',
  },
];

const categories: RoomCategory[] = ['Suite', 'Deluxe', 'Standard'];

export default function RoomsPage() {
  const [activeCategory, setActiveCategory] = useState<RoomCategory | null>(null);

  const filteredRooms = useMemo(() => {
    if (activeCategory === null) {
      return allRooms;
    }
    return allRooms.filter((room) => room.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen pt-20">
      {/* Page Header */}
      <section className="bg-sand-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-linden-800 md:text-5xl">
            Our Rooms
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-linden-500">
            Eight distinctive rooms, each with its own character and story. Find your perfect retreat at The Linden.
          </p>
        </div>
      </section>

      {/* Filter and Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="mb-12">
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          {/* Room Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <RoomCard
                key={room.room_name}
                image={`/images/rooms/${room.image}`}
                title={room.room_name}
                category={room.category}
                description={room.description}
                price={room.price_per_night}
                badge={room.badge || undefined}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredRooms.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-lg text-linden-500">
                No rooms found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Room Info Section */}
      <section className="bg-linden-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center text-sand-400">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="24" cy="24" r="18" />
                  <path d="M24 14v10l6 6" />
                </svg>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-linden-800">
                Flexible Check-in
              </h3>
              <p className="mt-2 text-sm text-linden-500">
                Check-in from 3 PM, check-out by 11 AM. Early arrival available upon request.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center text-sand-400">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="8" y="16" width="32" height="24" rx="2" />
                  <path d="M16 16V12a8 8 0 1 1 16 0v4" />
                </svg>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-linden-800">
                Secure Parking
              </h3>
              <p className="mt-2 text-sm text-linden-500">
                Complimentary valet parking for all guests during their stay.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center text-sand-400">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M8 40V20l16-12 16 12v20H8z" />
                  <path d="M20 40V28h8v12" />
                </svg>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-linden-800">
                Historic Charm
              </h3>
              <p className="mt-2 text-sm text-linden-500">
                Original 1890s architecture thoughtfully preserved with modern amenities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
