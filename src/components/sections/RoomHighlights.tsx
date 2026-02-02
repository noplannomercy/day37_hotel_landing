import RoomCard from '@/components/ui/RoomCard';
import Link from 'next/link';

// Featured rooms data - signature rooms for homepage
const featuredRooms = [
  {
    image: '/images/rooms/charleston-suite.jpg',
    title: 'The Charleston Suite',
    category: 'Suite' as const,
    description: 'Panoramic harbor view with private balcony and clawfoot tub',
    price: 450,
    badge: 'Signature' as const,
  },
  {
    image: '/images/rooms/magnolia-room.jpg',
    title: 'The Magnolia Room',
    category: 'Deluxe' as const,
    description: 'King bed with restored fireplace and bay window',
    price: 280,
    badge: 'Most Popular' as const,
  },
  {
    image: '/images/rooms/palmetto-room.jpg',
    title: 'The Palmetto Room',
    category: 'Deluxe' as const,
    description: 'King bed with rooftop access and city view',
    price: 300,
    badge: 'New' as const,
  },
];

export default function RoomHighlights() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold text-linden-800 md:text-4xl">
            Our Signature Rooms
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-linden-500">
            Each room tells its own story, blending historic charm with modern luxury for an unforgettable Charleston experience.
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredRooms.map((room) => (
            <RoomCard
              key={room.title}
              image={room.image}
              title={room.title}
              category={room.category}
              description={room.description}
              price={room.price}
              badge={room.badge}
              href="/rooms"
            />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/rooms"
            className="inline-flex items-center gap-2 text-base font-medium text-teal-600 transition-colors hover:text-teal-700"
          >
            View All Rooms
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 15l5-5-5-5" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
