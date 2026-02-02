'use client';

import Image from 'next/image';
import Button from '@/components/ui/Button';

interface HeroProps {
  onBookingClick: () => void;
}

export default function Hero({ onBookingClick }: HeroProps) {
  return (
    <section className="relative flex h-screen min-h-[600px] items-center justify-center md:h-screen">
      {/* Background Image */}
      <Image
        src="/images/hero/hero-main.jpg"
        alt="The Linden Hotel - Historic Charleston boutique hotel"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(30, 58, 95, 0.3) 0%, rgba(30, 58, 95, 0.6) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
        {/* Pre-title */}
        <p className="text-sm font-medium uppercase tracking-widest text-sand-300">
          Charleston, South Carolina
        </p>

        {/* Title */}
        <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl lg:text-6xl">
          The Linden
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-xl text-lg font-light md:text-xl">
          Where history whispers and comfort speaks. Experience Southern hospitality in a restored 1890s mansion.
        </p>

        {/* CTA */}
        <div className="mt-8">
          <Button variant="primary" size="large" onClick={onBookingClick}>
            Reserve Your Stay
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
