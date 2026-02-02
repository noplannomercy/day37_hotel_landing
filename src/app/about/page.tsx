import Image from 'next/image';

const galleryImages = [
  { src: '/images/gallery/exterior-1.jpg', alt: 'The Linden exterior facade' },
  { src: '/images/gallery/lobby-1.jpg', alt: 'Hotel lobby with original chandelier' },
  { src: '/images/gallery/restoration-1.jpg', alt: 'Restoration work in progress' },
  { src: '/images/gallery/detail-1.jpg', alt: 'Architectural detail of crown molding' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src="/images/gallery/exterior-1.jpg"
          alt="The Linden Hotel exterior"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(30, 58, 95, 0.4) 0%, rgba(30, 58, 95, 0.7) 100%)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="font-display text-4xl font-bold md:text-5xl">
              Our Story
            </h1>
            <p className="mt-4 text-lg font-light">
              Where history meets modern comfort
            </p>
          </div>
        </div>
      </section>

      {/* The Story Section */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/gallery/lobby-1.jpg"
                alt="James and Clara Mitchell in the hotel lobby"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <h2 className="font-display text-3xl font-semibold text-linden-800 md:text-4xl">
                A Dream Realized
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-linden-600">
                <p>
                  When James and Clara Mitchell first stepped into the abandoned mansion on Meeting Street in 2019, they saw more than crumbling plaster and overgrown gardens. They saw potential—a chance to restore a piece of Charleston&apos;s history while creating a sanctuary for modern travelers.
                </p>
                <p>
                  James, a former architect with a passion for historic preservation, and Clara, a hospitality veteran with an eye for design, had spent years dreaming of opening their own boutique hotel. The 1890s mansion, built by a prominent Charleston merchant, spoke to them immediately.
                </p>
                <p>
                  &ldquo;The moment we walked through those doors, we knew this was it,&rdquo; Clara recalls. &ldquo;Yes, the roof leaked and the floors creaked, but the bones were extraordinary. We could feel the stories these walls held.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-sand-50 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-linden-800 md:text-4xl">
            Our Philosophy
          </h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-linden-600">
            <p>
              At The Linden, we believe that true luxury isn&apos;t about opulence—it&apos;s about authenticity, attention to detail, and genuine warmth. Every decision we make, from the locally sourced breakfast to the hand-selected art on our walls, reflects our commitment to creating an experience that feels both special and sincere.
            </p>
            <p>
              We&apos;re not just preserving a building; we&apos;re preserving a way of life. The slow pace of a Southern afternoon. The pleasure of a perfectly crafted cocktail at sunset. The joy of discovering a city through the eyes of those who love it.
            </p>
          </div>
          <div className="mt-8 border-t border-sand-300 pt-8">
            <p className="font-display text-xl italic text-linden-700">
              &ldquo;We want every guest to feel like they&apos;re visiting old friends who happen to have an extraordinary house.&rdquo;
            </p>
            <p className="mt-4 text-sm font-medium text-sand-600">
              — James & Clara Mitchell, Founders
            </p>
          </div>
        </div>
      </section>

      {/* Restoration Journey */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold text-linden-800 md:text-4xl">
              The Restoration
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-linden-500">
              Two years of meticulous work transformed a forgotten mansion into Charleston&apos;s newest landmark.
            </p>
          </div>

          {/* Timeline */}
          <div className="mt-12 space-y-12">
            {/* Timeline Item 1 */}
            <div className="grid gap-8 md:grid-cols-2">
              <div className="relative aspect-video overflow-hidden rounded-lg md:order-1">
                <Image
                  src="/images/gallery/restoration-1.jpg"
                  alt="Early restoration work"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center md:order-2">
                <span className="text-sm font-semibold uppercase tracking-wide text-sand-500">
                  2019
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-linden-800">
                  Discovery & Acquisition
                </h3>
                <p className="mt-4 text-base text-linden-600">
                  After months of searching, James and Clara discovered the abandoned Hartley Mansion. Despite its deteriorated state, they recognized its potential and secured the property, beginning the journey to save this architectural treasure.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="grid gap-8 md:grid-cols-2">
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <Image
                  src="/images/gallery/detail-1.jpg"
                  alt="Craftsmen restoring original details"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-sm font-semibold uppercase tracking-wide text-sand-500">
                  2020
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-linden-800">
                  Careful Restoration
                </h3>
                <p className="mt-4 text-base text-linden-600">
                  Working with local artisans and preservation specialists, every original detail was carefully restored—from the hand-carved banisters to the intricate crown moldings. Modern amenities were thoughtfully integrated without compromising historic integrity.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="grid gap-8 md:grid-cols-2">
              <div className="relative aspect-video overflow-hidden rounded-lg md:order-1">
                <Image
                  src="/images/gallery/lobby-1.jpg"
                  alt="The finished hotel lobby"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center md:order-2">
                <span className="text-sm font-semibold uppercase tracking-wide text-sand-500">
                  2021
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-linden-800">
                  Grand Opening
                </h3>
                <p className="mt-4 text-base text-linden-600">
                  The Linden opened its doors in spring 2021, welcoming guests to experience Charleston through a new lens. The response was immediate—travelers seeking authentic experiences found their home away from home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-linden-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold text-linden-800 md:text-4xl">
              Gallery
            </h2>
            <p className="mt-4 text-lg text-linden-500">
              Glimpses of The Linden experience
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linden-900/0 transition-colors group-hover:bg-linden-900/20" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-linden-600 py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
            Come Visit Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-linden-200">
            We&apos;d love to welcome you to The Linden. Let us share our corner of Charleston with you.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="/rooms"
              className="rounded-sm bg-sand-400 px-8 py-4 text-base font-medium text-white transition-all hover:bg-sand-500 hover:shadow-lg"
            >
              View Our Rooms
            </a>
            <a
              href="mailto:stay@thelinden.com"
              className="rounded-sm border border-white/30 px-8 py-4 text-base font-medium text-white transition-all hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
